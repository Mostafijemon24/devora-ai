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
});
