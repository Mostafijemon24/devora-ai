import type { ExecutionContext } from '@nestjs/common';
import { describe, expect, it } from 'vitest';
import type { AuthenticatedRequest } from '../src/auth/bearer-auth.guard';
import { RateLimitBackendError, type RateLimiter } from '../src/common/rate-limit.store';
import { MentorRateLimitGuard, RateLimitStore } from '../src/mentor/rate-limit.guard';

/** ExecutionContext wrapping a request with a given verified user + a header sink. */
function contextFor(userSub: string | undefined): {
  ctx: ExecutionContext;
  headers: Record<string, string>;
} {
  const headers: Record<string, string> = {};
  const req: AuthenticatedRequest = {
    headers: {},
    user: userSub ? { sub: userSub, email: 'u@d.co', role: 'learner', exp: 0 } : undefined,
  };
  const res = { setHeader: (k: string, v: string) => (headers[k] = v) };
  const ctx = {
    switchToHttp: () => ({
      getRequest: <T>() => req as T,
      getResponse: <T>() => res as T,
    }),
  } as unknown as ExecutionContext;
  return { ctx, headers };
}

describe('RateLimitStore (deterministic clock)', () => {
  it('allows up to max within a window then blocks', () => {
    const store = new RateLimitStore({ windowMs: 1000, max: 3 });
    expect(store.check('u1', 0).allowed).toBe(true); // 1
    expect(store.check('u1', 100).allowed).toBe(true); // 2
    expect(store.check('u1', 200).allowed).toBe(true); // 3
    const blocked = store.check('u1', 300); // 4 -> blocked
    expect(blocked.allowed).toBe(false);
    expect(blocked.retryAfterMs).toBe(700); // resetAt(1000) - now(300)
  });

  it('starts a fresh window after it elapses', () => {
    const store = new RateLimitStore({ windowMs: 1000, max: 1 });
    expect(store.check('u1', 0).allowed).toBe(true);
    expect(store.check('u1', 500).allowed).toBe(false);
    expect(store.check('u1', 1000).allowed).toBe(true); // new window
  });

  it('keeps separate counters per key (per user)', () => {
    const store = new RateLimitStore({ windowMs: 1000, max: 1 });
    expect(store.check('userA', 0).allowed).toBe(true);
    expect(store.check('userA', 10).allowed).toBe(false);
    // Different user is unaffected by userA's usage.
    expect(store.check('userB', 10).allowed).toBe(true);
  });
});

describe('MentorRateLimitGuard', () => {
  it('allows requests under the limit', async () => {
    const guard = new MentorRateLimitGuard(new RateLimitStore({ windowMs: 1000, max: 2 }), () => 0);
    const { ctx } = contextFor('user-1');
    expect(await guard.canActivate(ctx)).toBe(true);
    expect(await guard.canActivate(ctx)).toBe(true);
  });

  it('throws 429 with a Retry-After header once the limit is exceeded', async () => {
    let now = 0;
    const guard = new MentorRateLimitGuard(
      new RateLimitStore({ windowMs: 1000, max: 1 }),
      () => now,
    );
    const { ctx, headers } = contextFor('user-1');
    expect(await guard.canActivate(ctx)).toBe(true);
    now = 400;
    try {
      await guard.canActivate(ctx);
      throw new Error('expected a 429 to be thrown');
    } catch (err) {
      const e = err as { getStatus?: () => number; getResponse?: () => unknown };
      expect(e.getStatus?.()).toBe(429);
      expect(e.getResponse?.()).toMatchObject({ message: 'rate_limited' });
    }
    expect(headers['Retry-After']).toBe('1'); // ceil((1000-400)/1000)
  });

  it('separates limits by authenticated user', async () => {
    const guard = new MentorRateLimitGuard(new RateLimitStore({ windowMs: 1000, max: 1 }), () => 0);
    expect(await guard.canActivate(contextFor('user-A').ctx)).toBe(true);
    // user-A is now exhausted, but user-B still gets through.
    await expect(guard.canActivate(contextFor('user-A').ctx)).rejects.toBeDefined();
    expect(await guard.canActivate(contextFor('user-B').ctx)).toBe(true);
  });

  it('fails closed (401) when there is no verified user', async () => {
    const guard = new MentorRateLimitGuard(new RateLimitStore({ windowMs: 1000, max: 5 }), () => 0);
    const { ctx } = contextFor(undefined);
    try {
      await guard.canActivate(ctx);
      throw new Error('expected an error');
    } catch (err) {
      expect((err as { getStatus?: () => number }).getStatus?.()).toBe(401);
    }
  });

  it('fails CLOSED with 503 when the shared limiter backend is unavailable', async () => {
    const brokenStore: RateLimiter = {
      check: () => {
        throw new RateLimitBackendError('backend down');
      },
    };
    const guard = new MentorRateLimitGuard(brokenStore, () => 0);
    const { ctx } = contextFor('user-1');
    try {
      await guard.canActivate(ctx);
      throw new Error('expected a 503 to be thrown');
    } catch (err) {
      expect((err as { getStatus?: () => number }).getStatus?.()).toBe(503);
    }
  });
});
