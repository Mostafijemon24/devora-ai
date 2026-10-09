import {
  type CanActivate,
  type ExecutionContext,
  HttpException,
  HttpStatus,
  Inject,
  Injectable,
  Optional,
} from '@nestjs/common';
import { type RateLimiter, RateLimitBackendError } from '../common/rate-limit.store';

/** DI token for the auth rate-limit store (separate budget from the mentor one). */
export const AUTH_RATE_LIMIT_STORE = Symbol('AuthRateLimitStore');
/** DI token for an injectable clock (overridable in tests for determinism). */
export const AUTH_RATE_LIMIT_CLOCK = Symbol('AuthRateLimitClock');
/** DI token for the name of a trusted, provider-set client-IP header (optional). */
export const TRUSTED_CLIENT_IP_HEADER = Symbol('TrustedClientIpHeader');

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
  headers?: Record<string, string | string[] | undefined>;
}

/**
 * Derives a safe client identifier.
 *
 * If `trustedHeader` is provided (an explicitly configured, PROVIDER-controlled
 * header such as "x-vercel-forwarded-for"), its first value is used — this is
 * the correct source behind a platform proxy like Vercel. Otherwise it prefers
 * Express's resolved `req.ip` and falls back to the raw socket address.
 *
 * It NEVER reads an arbitrary client-supplied X-Forwarded-For: only the one
 * named trusted header is consulted, so an attacker cannot forge their IP.
 */
export function deriveClientIp(req: AuthRateLimitRequest, trustedHeader?: string): string {
  if (trustedHeader) {
    const raw = req.headers?.[trustedHeader];
    const value = Array.isArray(raw) ? raw[0] : raw;
    const first = value?.split(',')[0]?.trim();
    if (first) {
      return first;
    }
  }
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
    @Inject(AUTH_RATE_LIMIT_STORE) private readonly store: RateLimiter,
    @Optional() @Inject(AUTH_RATE_LIMIT_CLOCK) private readonly now: () => number = () => Date.now(),
    @Optional() @Inject(TRUSTED_CLIENT_IP_HEADER) private readonly trustedHeader?: string,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const http = context.switchToHttp();
    const req = http.getRequest<AuthRateLimitRequest>();
    const key = `${routeBucket(req)}:${deriveClientIp(req, this.trustedHeader)}`;

    let decision;
    try {
      decision = await this.store.check(key, this.now());
    } catch (error) {
      if (error instanceof RateLimitBackendError) {
        // Fail CLOSED when the shared limiter backend is down: refuse auth
        // attempts rather than silently dropping abuse protection.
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
