import { describe, expect, it, vi } from 'vitest';
import { RateLimitBackendError } from '../src/common/rate-limit.store';
import {
  type FetchLike,
  UpstashRateLimitStore,
} from '../src/common/upstash-rate-limit.store';

/** Builds a fake fetch that returns the given Upstash REST payloads in order. */
function fakeFetch(
  responses: Array<{ ok?: boolean; status?: number; body: unknown }>,
): { fetchImpl: FetchLike; calls: Array<{ url: string; body: string }> } {
  const calls: Array<{ url: string; body: string }> = [];
  let i = 0;
  const fetchImpl: FetchLike = async (url, init) => {
    calls.push({ url, body: init?.body ?? '' });
    const r = responses[Math.min(i, responses.length - 1)]!;
    i += 1;
    return {
      ok: r.ok ?? true,
      status: r.status ?? 200,
      text: async () => JSON.stringify(r.body),
    };
  };
  return { fetchImpl, calls };
}

const base = { url: 'https://db.upstash.io', token: 'tok', prefix: 'mentor', windowMs: 60_000, max: 3 };

/**
 * A tiny shared fake Redis that emulates the EVAL fixed-window script
 * (INCR + PEXPIRE + PTTL). Multiple UpstashRateLimitStore instances pointing at
 * ONE of these models multiple serverless instances sharing one Redis.
 */
function sharedFakeRedis(now = () => 0): FetchLike {
  const store = new Map<string, { count: number; resetAt: number }>();
  return async (_url, init) => {
    const cmd = JSON.parse(init?.body ?? '[]') as string[];
    const key = cmd[3]!;
    const windowMs = Number(cmd[4]);
    const t = now();
    let entry = store.get(key);
    if (!entry || t >= entry.resetAt) {
      entry = { count: 0, resetAt: t + windowMs };
      store.set(key, entry);
    }
    entry.count += 1;
    const pttl = entry.resetAt - t;
    return {
      ok: true,
      status: 200,
      text: async () => JSON.stringify({ result: [entry!.count, pttl] }),
    };
  };
}

describe('UpstashRateLimitStore', () => {
  it('allows requests under the limit and reports remaining', async () => {
    const { fetchImpl } = fakeFetch([
      { body: { result: [1, 60_000] } },
      { body: { result: [2, 59_000] } },
      { body: { result: [3, 58_000] } },
    ]);
    const store = new UpstashRateLimitStore({ ...base, fetchImpl });
    expect(await store.check('u1', 0)).toMatchObject({ allowed: true, remaining: 2 });
    expect(await store.check('u1', 0)).toMatchObject({ allowed: true, remaining: 1 });
    expect(await store.check('u1', 0)).toMatchObject({ allowed: true, remaining: 0 });
  });

  it('blocks once the count exceeds max and returns the TTL as retryAfterMs', async () => {
    const { fetchImpl } = fakeFetch([{ body: { result: [4, 57_000] } }]);
    const store = new UpstashRateLimitStore({ ...base, fetchImpl });
    expect(await store.check('u1', 0)).toEqual({ allowed: false, remaining: 0, retryAfterMs: 57_000 });
  });

  it('namespaces keys with the prefix and sends an atomic EVAL', async () => {
    const { fetchImpl, calls } = fakeFetch([{ body: { result: [1, 60_000] } }]);
    const store = new UpstashRateLimitStore({ ...base, fetchImpl });
    await store.check('user-42', 0);
    const sent = JSON.parse(calls[0]!.body) as string[];
    expect(sent[0]).toBe('EVAL');
    expect(sent).toContain('mentor:user-42');
    expect(sent).toContain('60000');
  });

  it('falls back to the full window when PTTL is missing (-1)', async () => {
    const { fetchImpl } = fakeFetch([{ body: { result: [5, -1] } }]);
    const store = new UpstashRateLimitStore({ ...base, fetchImpl });
    expect(await store.check('u1', 0)).toMatchObject({ allowed: false, retryAfterMs: 60_000 });
  });

  it('throws RateLimitBackendError on a non-OK HTTP response (caller must fail closed)', async () => {
    const { fetchImpl } = fakeFetch([{ ok: false, status: 500, body: {} }]);
    const store = new UpstashRateLimitStore({ ...base, fetchImpl });
    await expect(store.check('u1', 0)).rejects.toBeInstanceOf(RateLimitBackendError);
  });

  it('throws RateLimitBackendError when the transport throws', async () => {
    const fetchImpl: FetchLike = vi.fn(async () => {
      throw new Error('network down');
    });
    const store = new UpstashRateLimitStore({ ...base, fetchImpl });
    await expect(store.check('u1', 0)).rejects.toBeInstanceOf(RateLimitBackendError);
  });

  it('throws RateLimitBackendError on an Upstash error payload', async () => {
    const { fetchImpl } = fakeFetch([{ body: { error: 'WRONGTYPE' } }]);
    const store = new UpstashRateLimitStore({ ...base, fetchImpl });
    await expect(store.check('u1', 0)).rejects.toBeInstanceOf(RateLimitBackendError);
  });

  it('shares limit state across instances (two instances, one Redis)', async () => {
    // Two independent store objects = two serverless instances. They share one
    // backing Redis, so the SAME user key must be limited across both.
    const fetchImpl = sharedFakeRedis();
    const instanceA = new UpstashRateLimitStore({ ...base, fetchImpl });
    const instanceB = new UpstashRateLimitStore({ ...base, fetchImpl });

    expect((await instanceA.check('user-1', 0)).allowed).toBe(true); // count 1
    expect((await instanceB.check('user-1', 0)).allowed).toBe(true); // count 2 (other instance)
    expect((await instanceA.check('user-1', 0)).allowed).toBe(true); // count 3 (max)
    // 4th request on EITHER instance is blocked — the window is shared.
    expect((await instanceB.check('user-1', 0)).allowed).toBe(false);
    expect((await instanceA.check('user-1', 0)).allowed).toBe(false);
    // A different user still has its own budget.
    expect((await instanceB.check('user-2', 0)).allowed).toBe(true);
  });
});
