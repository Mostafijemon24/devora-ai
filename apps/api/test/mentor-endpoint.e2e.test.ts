import 'reflect-metadata';
import type { AddressInfo } from 'node:net';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import type { INestApplication } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from '../src/app.module';
import { loadEnv } from '../src/config/env';

/**
 * End-to-end regression test that boots the REAL Nest application (mock
 * provider + in-memory driver, no DB, no paid AI) and drives it over HTTP.
 *
 * Unlike the plain-class unit tests, this exercises Nest's actual dependency
 * injection — specifically that the controller-scoped guards (BearerAuthGuard,
 * MentorRateLimitGuard) are resolved WITH their dependencies. A prior wiring
 * defect instantiated the guards with no deps (TokenService undefined); this
 * test fails loudly if that regresses.
 */
describe('mentor endpoint (Nest e2e, mock provider + in-memory)', () => {
  let app: INestApplication;
  let base: string;
  const RATE_MAX = 3;
  const AUTH_MAX = 5;

  beforeAll(async () => {
    const env = loadEnv({
      NODE_ENV: 'development',
      JWT_SECRET: 'e2e-test-secret-value-abcdefghijklmnop',
      AI_PROVIDER: 'mock',
      DB_DRIVER: 'memory',
      MENTOR_RATE_LIMIT_MAX: String(RATE_MAX),
      MENTOR_RATE_LIMIT_WINDOW_MS: '60000',
      AUTH_RATE_LIMIT_MAX: String(AUTH_MAX),
      AUTH_RATE_LIMIT_WINDOW_MS: '60000',
    } as unknown as NodeJS.ProcessEnv);

    app = await NestFactory.create(AppModule.register(env), { logger: false });
    app.setGlobalPrefix('api');
    await app.listen(0);
    const { port } = app.getHttpServer().address() as AddressInfo;
    base = `http://127.0.0.1:${port}/api`;
  }, 30000);

  afterAll(async () => {
    await app?.close();
  });

  const mentorBody = () => ({ message: 'হ্যালো', context: { language: 'bn', mode: 'teacher' } });

  async function post(path: string, body: unknown, token?: string) {
    const res = await fetch(`${base}${path}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify(body),
    });
    const json = await res.json().catch(() => null);
    return { status: res.status, json, headers: res.headers };
  }

  async function registerUser(tag: string): Promise<string> {
    const res = await post('/auth/register', {
      name: 'E2E Tester',
      email: `e2e_${tag}_${Date.now()}@example.com`,
      password: 'supersecret1',
      confirmPassword: 'supersecret1',
    });
    expect(res.status).toBe(201);
    const token = res.json?.tokens?.accessToken as string | undefined;
    expect(token).toBeTruthy();
    return token!;
  }

  it('rejects an unauthenticated mentor request with 401', async () => {
    const res = await post('/mentor/respond', mentorBody());
    expect(res.status).toBe(401);
  });

  it('rejects a malformed/invalid token with 401', async () => {
    const res = await post('/mentor/respond', mentorBody(), 'not.a.token');
    expect(res.status).toBe(401);
  });

  it('serves a schema-shaped response for a valid token (guards wired with deps)', async () => {
    const token = await registerUser('ok');
    const res = await post('/mentor/respond', mentorBody(), token);
    expect(res.status).toBe(201);
    expect(typeof res.json?.type).toBe('string');
  });

  it('enforces the per-user rate limit with 429 + Retry-After, keyed per user', async () => {
    const token = await registerUser('limit');
    // Spend the allotted window.
    for (let i = 0; i < RATE_MAX; i += 1) {
      const r = await post('/mentor/respond', mentorBody(), token);
      expect(r.status).toBe(201);
    }
    // Next call is rejected before reaching the provider.
    const limited = await post('/mentor/respond', mentorBody(), token);
    expect(limited.status).toBe(429);
    expect(Number(limited.headers.get('retry-after'))).toBeGreaterThan(0);
    expect(limited.json?.retryAfterSeconds).toBeGreaterThan(0);

    // A different user is unaffected by the first user's counter.
    const other = await registerUser('other');
    const otherRes = await post('/mentor/respond', mentorBody(), other);
    expect(otherRes.status).toBe(201);
  });

  it('rate-limits repeated login attempts from the same IP with 429', async () => {
    const creds = { email: 'nobody@example.com', password: 'wrongpass1' };
    // Each attempt is allowed by the limiter but rejected by auth (401).
    for (let i = 0; i < AUTH_MAX; i += 1) {
      const r = await post('/auth/login', creds);
      expect(r.status).toBe(401);
    }
    // The next attempt is throttled before reaching the handler.
    const limited = await post('/auth/login', creds);
    expect(limited.status).toBe(429);
    expect(Number(limited.headers.get('retry-after'))).toBeGreaterThan(0);
  });
});
