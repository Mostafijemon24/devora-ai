import {
  type RateLimitDecision,
  type RateLimitOptions,
  type RateLimiter,
  RateLimitBackendError,
} from './rate-limit.store';

/**
 * Distributed fixed-window rate limiter backed by Upstash Redis over its HTTP
 * REST API. This is the correct limiter for Vercel's serverless runtime, where
 * every request may hit a different instance and in-process counters would
 * multiply the effective limit by the instance count.
 *
 * Dependency-free on purpose: it talks to the Upstash REST endpoint with the
 * global `fetch`, so it runs on any serverless Node runtime and is trivially
 * unit-testable by injecting a fake fetch (no SDK, no network in tests).
 *
 * Atomicity: the increment and the window TTL are set in a single server-side
 * Lua script (EVAL), so concurrent requests across instances cannot race the
 * window. Semantics are a classic FIXED WINDOW of `windowMs` allowing `max`
 * requests per key.
 *
 * Failure policy: any transport/HTTP/parse error throws RateLimitBackendError.
 * Callers (guards) MUST fail closed for protected/paid routes rather than
 * silently allowing the request.
 */

export type FetchLike = (
  input: string,
  init?: {
    method?: string;
    headers?: Record<string, string>;
    body?: string;
  },
) => Promise<{ ok: boolean; status: number; text(): Promise<string> }>;

export interface UpstashRateLimitOptions extends RateLimitOptions {
  /** Upstash REST base URL, e.g. https://xxx.upstash.io */
  url: string;
  /** Upstash REST token (server-side secret). */
  token: string;
  /** Key namespace so multiple limiters can share one Redis safely. */
  prefix: string;
  /** Injectable fetch for tests; defaults to the global fetch. */
  fetchImpl?: FetchLike;
}

// Atomic fixed window: INCR the counter, set the TTL only on first hit, return
// [count, pttl]. KEYS[1]=key, ARGV[1]=windowMs.
const FIXED_WINDOW_LUA = [
  "local c = redis.call('INCR', KEYS[1])",
  "if c == 1 then redis.call('PEXPIRE', KEYS[1], ARGV[1]) end",
  "local t = redis.call('PTTL', KEYS[1])",
  'return {c, t}',
].join('\n');

export class UpstashRateLimitStore implements RateLimiter {
  private readonly fetchImpl: FetchLike;

  constructor(private readonly options: UpstashRateLimitOptions) {
    const resolved = options.fetchImpl ?? (globalThis.fetch as unknown as FetchLike | undefined);
    if (!resolved) {
      throw new Error('UpstashRateLimitStore requires a fetch implementation');
    }
    this.fetchImpl = resolved;
  }

  async check(key: string, _now: number): Promise<RateLimitDecision> {
    const { url, token, prefix, windowMs, max } = this.options;
    const redisKey = `${prefix}:${key}`;
    const command = ['EVAL', FIXED_WINDOW_LUA, '1', redisKey, String(windowMs)];

    let count: number;
    let pttlMs: number;
    try {
      const res = await this.fetchImpl(url, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(command),
      });
      if (!res.ok) {
        throw new RateLimitBackendError(`Upstash responded with HTTP ${res.status}`);
      }
      const raw = (await res.text()) || '{}';
      const parsed = JSON.parse(raw) as { result?: [number, number]; error?: string };
      if (parsed.error) {
        throw new RateLimitBackendError(`Upstash error: ${parsed.error}`);
      }
      if (!Array.isArray(parsed.result) || parsed.result.length < 2) {
        throw new RateLimitBackendError('Upstash returned an unexpected payload');
      }
      count = Number(parsed.result[0]);
      pttlMs = Number(parsed.result[1]);
    } catch (error) {
      if (error instanceof RateLimitBackendError) {
        throw error;
      }
      throw new RateLimitBackendError('Upstash rate-limit request failed', error);
    }

    const allowed = count <= max;
    // PTTL returns -1 (no expiry) or -2 (missing); fall back to the full window.
    const retryAfterMs = allowed ? 0 : pttlMs > 0 ? pttlMs : windowMs;
    return {
      allowed,
      remaining: Math.max(0, max - count),
      retryAfterMs,
    };
  }
}
