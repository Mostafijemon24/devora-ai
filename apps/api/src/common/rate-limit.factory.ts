import type { Env } from '../config/env';
import { type RateLimiter, RateLimitStore } from './rate-limit.store';
import { UpstashRateLimitStore } from './upstash-rate-limit.store';

/**
 * Builds the configured rate limiter. The strategy is validated at boot
 * (see loadEnv): 'external-shared' guarantees Upstash credentials are present,
 * so the non-null assertions here can never fire at runtime.
 *
 *  - 'external-shared'           -> distributed Upstash store (serverless-safe)
 *  - 'in-memory-single-instance' -> in-process counter (dev / single instance)
 */
export function createRateLimiter(
  env: Env,
  opts: { windowMs: number; max: number; prefix: string },
): RateLimiter {
  if (env.MENTOR_RATE_LIMIT_STRATEGY === 'external-shared') {
    return new UpstashRateLimitStore({
      url: env.UPSTASH_REDIS_REST_URL!,
      token: env.UPSTASH_REDIS_REST_TOKEN!,
      windowMs: opts.windowMs,
      max: opts.max,
      prefix: opts.prefix,
    });
  }
  return new RateLimitStore({ windowMs: opts.windowMs, max: opts.max });
}
