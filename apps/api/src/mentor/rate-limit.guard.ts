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
import type { RateLimitStore } from '../common/rate-limit.store';

// Re-export the shared store so existing importers of this module keep working.
export {
  RateLimitStore,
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
