/**
 * Shared, framework-agnostic rate-limit primitive used by the mentor endpoint
 * (per-user) and the auth endpoints (per-IP). Plain class with an injectable
 * clock so it is deterministic and unit-testable without real timers.
 *
 * DEPLOYMENT: this is per-process state. It is a correct limiter for local
 * development and single-instance deployments ONLY. Behind multiple replicas
 * the effective limit multiplies by the replica count; a shared store (e.g.
 * Redis) is required for a reliable distributed limit.
 */
export interface RateLimitOptions {
  /** Window length in milliseconds. */
  windowMs: number;
  /** Max allowed requests per key within the window. */
  max: number;
}

export interface RateLimitDecision {
  allowed: boolean;
  remaining: number;
  retryAfterMs: number;
}

/** A value that may be returned synchronously or as a promise. */
export type Awaitable<T> = T | Promise<T>;

/**
 * Framework-agnostic rate-limit contract shared by every backend (in-process
 * for single-instance/dev, Redis for distributed/serverless). `check` may be
 * sync (in-memory) or async (network-backed); guards always `await` it.
 */
export interface RateLimiter {
  check(key: string, now: number): Awaitable<RateLimitDecision>;
}

/**
 * Thrown by a network-backed limiter when its backend is unreachable. Guards
 * translate this into a fail-CLOSED response (HTTP 503) for protected/paid
 * routes — never a silent fall back to a weaker per-instance limiter.
 */
export class RateLimitBackendError extends Error {
  constructor(
    message: string,
    override readonly cause?: unknown,
  ) {
    super(message);
    this.name = 'RateLimitBackendError';
  }
}

export class RateLimitStore implements RateLimiter {
  private readonly hits = new Map<string, { count: number; resetAt: number }>();

  constructor(private readonly options: RateLimitOptions) {}

  /** Records a hit for `key` at time `now` and returns the decision. */
  check(key: string, now: number): RateLimitDecision {
    const { windowMs, max } = this.options;
    const entry = this.hits.get(key);

    if (!entry || now >= entry.resetAt) {
      // Start a fresh window.
      this.hits.set(key, { count: 1, resetAt: now + windowMs });
      return { allowed: true, remaining: max - 1, retryAfterMs: 0 };
    }

    if (entry.count >= max) {
      return { allowed: false, remaining: 0, retryAfterMs: entry.resetAt - now };
    }

    entry.count += 1;
    return { allowed: true, remaining: max - entry.count, retryAfterMs: 0 };
  }

  /** Test/maintenance helper — clears all counters. */
  reset(): void {
    this.hits.clear();
  }
}
