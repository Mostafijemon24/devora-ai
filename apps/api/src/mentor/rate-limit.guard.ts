import {
  type CanActivate,
  type ExecutionContext,
  HttpException,
  HttpStatus,
  Inject,
  Injectable,
  Optional,
} from '@nestjs/common';
import type { AuthenticatedRequest } from '../auth/bearer-auth.guard';

/** DI token for the (configured) rate-limit store. */
export const RATE_LIMIT_STORE = Symbol('RateLimitStore');
/** DI token for an injectable clock (overridable in tests for determinism). */
export const RATE_LIMIT_CLOCK = Symbol('RateLimitClock');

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

/**
 * In-memory fixed-window counter, keyed (by authenticated user id).
 *
 * DEPLOYMENT: this is per-process state. It is a correct limiter for local
 * development and single-instance deployments ONLY. Behind multiple replicas
 * the effective limit multiplies by the replica count; a shared store (e.g.
 * Redis) is required for a reliable distributed limit. See the guard docs.
 *
 * Plain, injectable-free class so it is deterministic and unit-testable with
 * a controlled clock (no real timers).
 */
export class RateLimitStore {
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

/**
 * Per-user rate limit for the mentor endpoint. MUST run AFTER BearerAuthGuard
 * so the limit is keyed by the verified user id (req.user.sub) and enforced
 * BEFORE the controller ever calls the paid AI provider. Exceeding the limit
 * yields HTTP 429 with a Retry-After header.
 */
@Injectable()
export class MentorRateLimitGuard implements CanActivate {
  constructor(
    @Inject(RATE_LIMIT_STORE) private readonly store: RateLimitStore,
    @Optional() @Inject(RATE_LIMIT_CLOCK) private readonly now: () => number = () => Date.now(),
  ) {}

  canActivate(context: ExecutionContext): boolean {
    const http = context.switchToHttp();
    const req = http.getRequest<AuthenticatedRequest>();
    // Identity comes from the verified token (set by BearerAuthGuard), never
    // from the client body. Fail closed if somehow unauthenticated.
    const key = req.user?.sub;
    if (!key) {
      throw new HttpException('unauthenticated', HttpStatus.UNAUTHORIZED);
    }

    const decision = this.store.check(key, this.now());
    if (!decision.allowed) {
      const retryAfterSeconds = Math.ceil(decision.retryAfterMs / 1000);
      const res = http.getResponse<{ setHeader?: (k: string, v: string) => void }>();
      res?.setHeader?.('Retry-After', String(retryAfterSeconds));
      throw new HttpException(
        { message: 'rate_limited', retryAfterSeconds },
        HttpStatus.TOO_MANY_REQUESTS,
      );
    }
    return true;
  }
}
