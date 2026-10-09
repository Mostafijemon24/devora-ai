/**
 * Running-server integration check for the DISTRIBUTED (external-shared) rate
 * limiter — the Vercel/serverless path.
 *
 * Boots the REAL API as a child process with MENTOR_RATE_LIMIT_STRATEGY=
 * external-shared pointed at a LOCAL fake Upstash REST endpoint (mock provider +
 * in-memory user store — no paid AI, no external DB, no production secrets). It
 * proves on a running server that:
 *   - the mentor endpoint enforces the per-user limit via the shared store,
 *   - the API actually calls the shared backend (EVAL observed by the fake),
 *   - the request FAILS CLOSED (HTTP 503) when the shared backend is down.
 *
 * Run: pnpm --filter @devora/api exec tsx test/scripts/running-server-upstash-check.mts
 */
import { spawn } from 'node:child_process';
import { createServer, type Server } from 'node:http';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const API_PORT = 4073;
const UPSTASH_PORT = 4099;
const BASE = `http://127.0.0.1:${API_PORT}/api`;
const JWT_SECRET = 'running-server-upstash-secret-value-123456';
const RATE_MAX = 3;
const WINDOW_MS = 60_000;

const apiRoot = resolve(dirname(fileURLToPath(import.meta.url)), '../..');

// ---- Fake Upstash REST server (atomic fixed-window EVAL emulation) ----------
const windowStore = new Map<string, { count: number; resetAt: number }>();
let evalCalls = 0;
let failMode = false;

function startFakeUpstash(): Promise<Server> {
  const server = createServer((req, res) => {
    let body = '';
    req.on('data', (c) => (body += c));
    req.on('end', () => {
      if (failMode) {
        res.writeHead(500).end(JSON.stringify({ error: 'backend down' }));
        return;
      }
      try {
        const cmd = JSON.parse(body || '[]') as string[];
        evalCalls += 1;
        const key = cmd[3]!;
        const windowMs = Number(cmd[4]);
        const now = Date.now();
        let entry = windowStore.get(key);
        if (!entry || now >= entry.resetAt) {
          entry = { count: 0, resetAt: now + windowMs };
          windowStore.set(key, entry);
        }
        entry.count += 1;
        res.writeHead(200, { 'Content-Type': 'application/json' }).end(
          JSON.stringify({ result: [entry.count, entry.resetAt - now] }),
        );
      } catch {
        res.writeHead(400).end(JSON.stringify({ error: 'bad request' }));
      }
    });
  });
  return new Promise((ok) => server.listen(UPSTASH_PORT, '127.0.0.1', () => ok(server)));
}

const env = {
  ...process.env,
  NODE_ENV: 'development',
  PORT: String(API_PORT),
  JWT_SECRET,
  AI_PROVIDER: 'mock',
  DB_DRIVER: 'memory',
  MENTOR_RATE_LIMIT_MAX: String(RATE_MAX),
  MENTOR_RATE_LIMIT_WINDOW_MS: String(WINDOW_MS),
  MENTOR_RATE_LIMIT_STRATEGY: 'external-shared',
  UPSTASH_REDIS_REST_URL: `http://127.0.0.1:${UPSTASH_PORT}`,
  UPSTASH_REDIS_REST_TOKEN: 'test-token',
};

const results: { step: string; pass: boolean; note?: string }[] = [];
function record(step: string, expected: number, status: number, note?: string) {
  const pass = status === expected;
  results.push({ step, pass, note });
  console.log(`[${pass ? 'PASS' : 'FAIL'}] ${step} -> HTTP ${status} (expected ${expected})${note ? ` | ${note}` : ''}`);
}

const mentorBody = () => ({ message: 'ভেরিয়েবল কী?', context: { language: 'bn', mode: 'teacher' } });

async function post(path: string, body: unknown, token?: string) {
  const res = await fetch(`${BASE}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
    body: JSON.stringify(body),
  });
  let json: any = null;
  try {
    json = await res.json();
  } catch {
    /* empty */
  }
  return { status: res.status, json, headers: res.headers };
}

async function waitForHealth(timeoutMs = 20000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      if ((await fetch(`${BASE}/health`)).ok) return true;
    } catch {
      /* not up */
    }
    await new Promise((r) => setTimeout(r, 300));
  }
  return false;
}

async function main() {
  const fake = await startFakeUpstash();
  const child = spawn('pnpm', ['exec', 'tsx', 'src/main.ts'], { cwd: apiRoot, env, stdio: ['ignore', 'pipe', 'pipe'] });
  child.stdout.on('data', (d) => process.stdout.write(`  [api] ${d}`));
  child.stderr.on('data', (d) => process.stderr.write(`  [api:err] ${d}`));

  let exitCode = 0;
  try {
    if (!(await waitForHealth())) throw new Error('API did not become healthy in time');

    const reg = await post('/auth/register', {
      name: 'Upstash Tester',
      email: `up_${Date.now()}@example.com`,
      password: 'supersecret1',
      confirmPassword: 'supersecret1',
    });
    record('register test user', 201, reg.status);
    const token: string | undefined = reg.json?.tokens?.accessToken;
    if (!token) throw new Error('register did not return an access token');

    const callsBefore = evalCalls;
    for (let i = 1; i <= RATE_MAX; i += 1) {
      const r = await post('/mentor/respond', mentorBody(), token);
      record(`within-limit request #${i}`, 201, r.status);
    }
    record('shared backend was actually called (EVAL)', RATE_MAX, evalCalls - callsBefore);

    const limited = await post('/mentor/respond', mentorBody(), token);
    record('over-limit request via shared store', 429, limited.status, `Retry-After=${limited.headers.get('retry-after')}`);

    // Fail-closed: take the shared backend down; a protected request must 503.
    failMode = true;
    const unavailable = await post('/mentor/respond', mentorBody(), token);
    record('fail-closed when shared backend is down', 503, unavailable.status);
    failMode = false;

    const failed = results.filter((r) => !r.pass);
    console.log(`\nSUMMARY: ${results.length - failed.length}/${results.length} checks passed.`);
    if (failed.length > 0) {
      console.log('FAILED:', failed.map((f) => f.step).join(', '));
      exitCode = 1;
    }
  } catch (err) {
    console.error('INTEGRATION CHECK ERROR:', err);
    exitCode = 1;
  } finally {
    child.kill('SIGTERM');
    fake.close();
  }
  process.exit(exitCode);
}

void main();
