import { HttpException, type ExecutionContext } from '@nestjs/common';
import { beforeEach, describe, expect, it } from 'vitest';
import { RateLimitBackendError, RateLimitStore, type RateLimiter } from '../src/common/rate-limit.store';
import {
  AuthRateLimitGuard,
  type AuthRateLimitRequest,
  deriveClientIp,
} from '../src/auth/auth-rate-limit.guard';

function contextFor(req: AuthRateLimitRequest) {
  const headers: Record<string, string> = {};
  const res = { setHeader: (k: string, v: string) => (headers[k] = v) };
  const ctx = {
    switchToHttp: () => ({ getRequest: () => req, getResponse: () => res }),
  } as unknown as ExecutionContext;
  return { ctx, headers };
}

describe('deriveClientIp', () => {
  it('prefers the Express-resolved ip', () => {
    expect(deriveClientIp({ ip: '1.2.3.4', socket: { remoteAddress: '9.9.9.9' } })).toBe('1.2.3.4');
  });

  it('falls back to the raw socket address', () => {
    expect(deriveClientIp({ socket: { remoteAddress: '9.9.9.9' } })).toBe('9.9.9.9');
  });

  it('never reads X-Forwarded-For directly (spoofed header is ignored)', () => {
    const req = {
      socket: { remoteAddress: '9.9.9.9' },
      // A spoofed header must not influence the derived IP.
      headers: { 'x-forwarded-for': '1.1.1.1' },
    } as AuthRateLimitRequest;
    expect(deriveClientIp(req)).toBe('9.9.9.9');
  });

  it('uses the explicitly configured trusted header when provided', () => {
    const req = {
      socket: { remoteAddress: '9.9.9.9' },
      headers: { 'x-vercel-forwarded-for': '203.0.113.7, 10.0.0.1' },
    } as AuthRateLimitRequest;
    expect(deriveClientIp(req, 'x-vercel-forwarded-for')).toBe('203.0.113.7');
  });

  it('ignores a spoofed arbitrary header even when a DIFFERENT trusted header is configured', () => {
    const req = {
      socket: { remoteAddress: '9.9.9.9' },
      // Attacker sets x-forwarded-for, but only x-vercel-forwarded-for is trusted.
      headers: { 'x-forwarded-for': '1.1.1.1' },
    } as AuthRateLimitRequest;
    expect(deriveClientIp(req, 'x-vercel-forwarded-for')).toBe('9.9.9.9');
  });
});

describe('AuthRateLimitGuard', () => {
  let store: RateLimitStore;
  let clock: number;
  const now = () => clock;

  beforeEach(() => {
    store = new RateLimitStore({ windowMs: 1000, max: 3 });
    clock = 0;
  });

  it('allows requests under the per-IP limit', async () => {
    const guard = new AuthRateLimitGuard(store, now);
    const { ctx } = contextFor({ ip: '1.1.1.1', path: '/api/auth/login' });
    expect(await guard.canActivate(ctx)).toBe(true);
    expect(await guard.canActivate(ctx)).toBe(true);
    expect(await guard.canActivate(ctx)).toBe(true);
  });

  it('rejects over-limit requests with 429 + Retry-After', async () => {
    const guard = new AuthRateLimitGuard(store, now);
    const { ctx, headers } = contextFor({ ip: '1.1.1.1', path: '/api/auth/login' });
    await guard.canActivate(ctx);
    await guard.canActivate(ctx);
    await guard.canActivate(ctx);
    try {
      await guard.canActivate(ctx);
      throw new Error('expected 429');
    } catch (err) {
      expect(err).toBeInstanceOf(HttpException);
      expect((err as HttpException).getStatus()).toBe(429);
      const body = (err as HttpException).getResponse() as { message: string; retryAfterSeconds: number };
      expect(body.message).toBe('rate_limited');
      expect(body.retryAfterSeconds).toBeGreaterThan(0);
      expect(headers['Retry-After']).toBeDefined();
    }
  });

  it('keeps separate budgets per IP', async () => {
    const guard = new AuthRateLimitGuard(store, now);
    const a = contextFor({ ip: '1.1.1.1', path: '/api/auth/login' });
    const b = contextFor({ ip: '2.2.2.2', path: '/api/auth/login' });
    for (let i = 0; i < 3; i += 1) await guard.canActivate(a.ctx);
    // Different IP is unaffected by the first IP's exhausted budget.
    expect(await guard.canActivate(b.ctx)).toBe(true);
  });

  it('keeps separate budgets per route (login vs register)', async () => {
    const guard = new AuthRateLimitGuard(store, now);
    const login = contextFor({ ip: '1.1.1.1', path: '/api/auth/login' });
    const register = contextFor({ ip: '1.1.1.1', path: '/api/auth/register' });
    for (let i = 0; i < 3; i += 1) await guard.canActivate(login.ctx);
    expect(await guard.canActivate(register.ctx)).toBe(true);
  });

  it('resets after the window elapses', async () => {
    const guard = new AuthRateLimitGuard(store, now);
    const { ctx } = contextFor({ ip: '1.1.1.1', path: '/api/auth/login' });
    for (let i = 0; i < 3; i += 1) await guard.canActivate(ctx);
    clock += 1001; // next window
    expect(await guard.canActivate(ctx)).toBe(true);
  });

  it('fails CLOSED with 503 when the shared limiter backend is unavailable', async () => {
    const brokenStore: RateLimiter = {
      check: () => {
        throw new RateLimitBackendError('backend down');
      },
    };
    const guard = new AuthRateLimitGuard(brokenStore, now);
    const { ctx } = contextFor({ ip: '1.1.1.1', path: '/api/auth/login' });
    try {
      await guard.canActivate(ctx);
      throw new Error('expected 503');
    } catch (err) {
      expect(err).toBeInstanceOf(HttpException);
      expect((err as HttpException).getStatus()).toBe(503);
    }
  });
});
