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
import { type RateLimiter, RateLimitBackendError } from '../common/rate-limit.store';

// Re-export the shared store so existing importers of this module keep working.
export {
  RateLimitStore,
  RateLimitBackendError,
  type RateLimiter,
  type RateLimitOptions,
  type RateLimitDecision,
} from '../common/rate-limit.store';

/** DI token for the (configured) rate-limit store. */
export const RATE_LIMIT_STORE = Symbol('RateLimitStore');
/** DI token for an injectable clock (overridable in tests for determinism). */
export const RATE_LIMIT_CLOCK = Symbol('RateLimitClock');

/**
 * Per-user rate limit for the mentor endpoint. MUST run AFTER BearerAuthGuard
 * so the limit is keyed by the verified user id (req.user.sub) and enforced
 * BEFORE the controller ever calls the paid AI provider. Exceeding the limit
 * yields HTTP 429 with a Retry-After header.
 */
@Injectable()
export class MentorRateLimitGuard implements CanActivate {
  constructor(
    @Inject(RATE_LIMIT_STORE) private readonly store: RateLimiter,
    @Optional() @Inject(RATE_LIMIT_CLOCK) private readonly now: () => number = () => Date.now(),
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const http = context.switchToHttp();
    const req = http.getRequest<AuthenticatedRequest>();
    // Identity comes from the verified token (set by BearerAuthGuard), never
    // from the client body. Fail closed if somehow unauthenticated.
    const key = req.user?.sub;
    if (!key) {
      throw new HttpException('unauthenticated', HttpStatus.UNAUTHORIZED);
    }

    let decision;
    try {
      decision = await this.store.check(key, this.now());
    } catch (error) {
      if (error instanceof RateLimitBackendError) {
        // Fail CLOSED: the shared limiter is required to protect the paid AI
        // path, so if it is unavailable we refuse rather than silently fall
        // back to a weaker per-instance limiter.
        throw new HttpException('service_unavailable', HttpStatus.SERVICE_UNAVAILABLE);
      }
      throw error;
    }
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
