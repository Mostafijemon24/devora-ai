import {
  type CanActivate,
  type ExecutionContext,
  HttpException,
  HttpStatus,
  Inject,
  Injectable,
  Optional,
} from '@nestjs/common';
import type { RateLimitStore } from '../common/rate-limit.store';

/** DI token for the auth rate-limit store (separate budget from the mentor one). */
export const AUTH_RATE_LIMIT_STORE = Symbol('AuthRateLimitStore');
/** DI token for an injectable clock (overridable in tests for determinism). */
export const AUTH_RATE_LIMIT_CLOCK = Symbol('AuthRateLimitClock');

/** Minimal request shape the guard reads (Express-compatible). */
export interface AuthRateLimitRequest {
  /**
   * Express-resolved client IP. Whether this honors X-Forwarded-For is decided
   * centrally by the Express `trust proxy` setting (configured from TRUST_PROXY
   * in main.ts) — the guard NEVER parses X-Forwarded-For itself, so a spoofed
   * header cannot influence the key unless a trusted proxy is explicitly set.
   */
  ip?: string;
  path?: string;
  originalUrl?: string;
  url?: string;
  socket?: { remoteAddress?: string };
}

/**
 * Derives a safe client identifier. Prefers Express's resolved `req.ip` (which
 * already reflects the configured trust-proxy policy) and falls back to the
 * raw socket address. Does NOT trust arbitrary X-Forwarded-For values.
 */
export function deriveClientIp(req: AuthRateLimitRequest): string {
  return req.ip ?? req.socket?.remoteAddress ?? 'unknown';
}

/** Separate login/register into independent buckets. */
function routeBucket(req: AuthRateLimitRequest): string {
  const path = req.path ?? req.originalUrl ?? req.url ?? 'auth';
  return path.split('?')[0] ?? 'auth';
}

/**
 * Abuse protection for the unauthenticated auth endpoints (login/register).
 * Rate-limits by client IP per route to slow credential stuffing and signup
 * spam. Reuses the shared in-process RateLimitStore.
 *
 * DEPLOYMENT: like the mentor limiter, this is per-process. It is meaningful on
 * a single instance only; multi-instance needs a shared store. It is defense
 * in depth, NOT a substitute for account lockout / CAPTCHA at scale.
 */
@Injectable()
export class AuthRateLimitGuard implements CanActivate {
  constructor(
    @Inject(AUTH_RATE_LIMIT_STORE) private readonly store: RateLimitStore,
    @Optional() @Inject(AUTH_RATE_LIMIT_CLOCK) private readonly now: () => number = () => Date.now(),
  ) {}

  canActivate(context: ExecutionContext): boolean {
    const http = context.switchToHttp();
    const req = http.getRequest<AuthRateLimitRequest>();
    const key = `${routeBucket(req)}:${deriveClientIp(req)}`;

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
