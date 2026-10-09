/**
 * Running-server integration check (Deployment Gate — Step 3).
 *
 * Boots the REAL API as a child process with the MOCK provider + in-memory
 * driver (no paid AI, no external DB, no production secrets) and exercises the
 * authenticated, per-user rate-limited mentor endpoint over HTTP, recording the
 * exact status codes observed. This is evidence that the security controls work
 * on a running server, not just in unit tests.
 *
 * Run: pnpm --filter @devora/api exec tsx test/scripts/running-server-check.mts
 */
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';
import { TokenService } from '../../src/auth/token.service';

const PORT = 4071;
const BASE = `http://127.0.0.1:${PORT}/api`;
const JWT_SECRET = 'running-server-integration-secret-value-123';
const RATE_MAX = 3;

const apiRoot = resolve(dirname(fileURLToPath(import.meta.url)), '../..');

const env = {
  ...process.env,
  NODE_ENV: 'development',
  PORT: String(PORT),
  JWT_SECRET,
  AI_PROVIDER: 'mock',
  DB_DRIVER: 'memory',
  MENTOR_RATE_LIMIT_MAX: String(RATE_MAX),
  MENTOR_RATE_LIMIT_WINDOW_MS: '60000',
  MENTOR_RATE_LIMIT_STRATEGY: 'in-memory-single-instance',
};

const results: { step: string; expected: string; status: number; pass: boolean; note?: string }[] = [];
function record(step: string, expected: number | string, status: number, note?: string) {
  const pass = typeof expected === 'number' ? status === expected : true;
  results.push({ step, expected: String(expected), status, pass, note });
  const flag = pass ? 'PASS' : 'FAIL';
  console.log(`[${flag}] ${step} -> HTTP ${status} (expected ${expected})${note ? ` | ${note}` : ''}`);
}

const mentorBody = (message = 'ভেরিয়েবল কী?') => ({
  message,
  context: { language: 'bn', mode: 'teacher' },
});

async function post(path: string, body: unknown, token?: string) {
  const res = await fetch(`${BASE}${path}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: JSON.stringify(body),
  });
  let json: any = null;
  try {
    json = await res.json();
  } catch {
    /* some error responses may be empty */
  }
  return { status: res.status, json, headers: res.headers };
}

async function waitForHealth(timeoutMs = 20000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(`${BASE}/health`);
      if (res.ok) return true;
    } catch {
      /* not up yet */
    }
    await new Promise((r) => setTimeout(r, 300));
  }
  return false;
}

async function main() {
  const child = spawn('pnpm', ['exec', 'tsx', 'src/main.ts'], {
    cwd: apiRoot,
    env,
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  child.stdout.on('data', (d) => process.stdout.write(`  [api] ${d}`));
  child.stderr.on('data', (d) => process.stderr.write(`  [api:err] ${d}`));

  let exitCode = 0;
  try {
    const up = await waitForHealth();
    if (!up) throw new Error('API did not become healthy in time');

    // 1. Register a real test user and obtain a real token from the running API.
    const reg = await post('/auth/register', {
      name: 'Gate Tester',
      email: `gate_${Date.now()}@example.com`,
      password: 'supersecret1',
      confirmPassword: 'supersecret1',
    });
    record('register test user', 201, reg.status);
    const accessToken: string | undefined = reg.json?.tokens?.accessToken;
    if (!accessToken) throw new Error('register did not return an access token');

    // 2. Authenticated mentor request -> 201 (Nest default for POST) with a
    //    schema-shaped response body (client treats any 2xx as success).
    const ok = await post('/mentor/respond', mentorBody(), accessToken);
    record('valid token mentor request', 201, ok.status, `type=${ok.json?.type}`);

    // 3. Missing token -> 401, provider never reached.
    const noTok = await post('/mentor/respond', mentorBody());
    record('missing token', 401, noTok.status);

    // 4. Malformed/invalid token -> 401.
    const badTok = await post('/mentor/respond', mentorBody(), 'not.a.validtoken');
    record('invalid token', 401, badTok.status);

    // 5. Expired token (signed with the server's secret, exp in the past) -> 401.
    const tokens = new TokenService(JWT_SECRET);
    const eightDaysAgo = Date.now() - 8 * 24 * 60 * 60 * 1000; // ttl is 7d
    const { token: expiredToken } = tokens.sign(
      { sub: 'expired-user', email: 'e@x.com', role: 'learner' },
      eightDaysAgo,
    );
    const expired = await post('/mentor/respond', mentorBody(), expiredToken);
    record('expired token', 401, expired.status);

    // 6. Exceed the per-user threshold -> 429 with Retry-After. We already spent
    //    1 of RATE_MAX on step 2; spend the rest, then the next call is 429.
    for (let i = 1; i < RATE_MAX; i += 1) {
      const r = await post('/mentor/respond', mentorBody(), accessToken);
      record(`within-limit request #${i + 1}`, 201, r.status);
    }
    const limited = await post('/mentor/respond', mentorBody(), accessToken);
    const retryAfter = limited.headers.get('retry-after');
    record('over-limit request', 429, limited.status, `Retry-After=${retryAfter}; body.retryAfterSeconds=${limited.json?.retryAfterSeconds}`);

    // 7. A second, freshly-registered user is NOT affected by the first user's
    //    limit (per-user keying) -> 200.
    const reg2 = await post('/auth/register', {
      name: 'Second Tester',
      email: `gate2_${Date.now()}@example.com`,
      password: 'supersecret1',
      confirmPassword: 'supersecret1',
    });
    const token2: string | undefined = reg2.json?.tokens?.accessToken;
    const user2 = await post('/mentor/respond', mentorBody(), token2);
    record('second user unaffected by first user limit', 201, user2.status);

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
  }
  process.exit(exitCode);
}

void main();
