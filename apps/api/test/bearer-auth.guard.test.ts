import type { ExecutionContext } from '@nestjs/common';
import { describe, expect, it } from 'vitest';
import {
  BearerAuthGuard,
  extractBearerToken,
  type AuthenticatedRequest,
} from '../src/auth/bearer-auth.guard';
import { TokenService } from '../src/auth/token.service';

const SECRET = 'test-secret-at-least-16-chars-long';
const tokens = new TokenService(SECRET);
const guard = new BearerAuthGuard(tokens);

/** Build a minimal ExecutionContext wrapping a request with these headers. */
function contextFor(headers: Record<string, string | undefined>): {
  ctx: ExecutionContext;
  req: AuthenticatedRequest;
} {
  const req: AuthenticatedRequest = { headers };
  const ctx = {
    switchToHttp: () => ({
      getRequest: <T>() => req as T,
      getResponse: <T>() => ({}) as T,
    }),
  } as unknown as ExecutionContext;
  return { ctx, req };
}

describe('extractBearerToken', () => {
  it('parses a valid Bearer header (case-insensitive)', () => {
    expect(extractBearerToken('Bearer abc.def.ghi')).toBe('abc.def.ghi');
    expect(extractBearerToken('bearer   token123')).toBe('token123');
  });

  it('returns null for missing or malformed headers', () => {
    expect(extractBearerToken(undefined)).toBeNull();
    expect(extractBearerToken('')).toBeNull();
    expect(extractBearerToken('token-without-scheme')).toBeNull();
    expect(extractBearerToken('Basic abc')).toBeNull();
    expect(extractBearerToken('Bearer ')).toBeNull();
  });
});

describe('BearerAuthGuard', () => {
  it('rejects a request with no Authorization header (401)', () => {
    const { ctx } = contextFor({});
    expect(() => guard.canActivate(ctx)).toThrowError(/missing_token/);
  });

  it('rejects a malformed token (401)', () => {
    const { ctx } = contextFor({ authorization: 'Bearer not-a-real-token' });
    expect(() => guard.canActivate(ctx)).toThrowError(/invalid_token/);
  });

  it('rejects a token signed with the wrong secret (401)', () => {
    const forged = new TokenService('a-different-secret-16+').sign({
      sub: 'u1',
      email: 'a@b.co',
      role: 'learner',
    });
    const { ctx } = contextFor({ authorization: `Bearer ${forged.token}` });
    expect(() => guard.canActivate(ctx)).toThrowError(/invalid_token/);
  });

  it('rejects an expired token (401)', () => {
    // TTL of 1s; sign "2 seconds ago" so it is already expired.
    const shortLived = new TokenService(SECRET, 1);
    const { token } = shortLived.sign(
      { sub: 'u1', email: 'a@b.co', role: 'learner' },
      Date.now() - 2000,
    );
    const { ctx } = contextFor({ authorization: `Bearer ${token}` });
    expect(() => guard.canActivate(ctx)).toThrowError(/invalid_token/);
  });

  it('accepts a valid token and attaches verified claims to req.user', () => {
    const { token } = tokens.sign({ sub: 'user-42', email: 'me@devora.ai', role: 'learner' });
    const { ctx, req } = contextFor({ authorization: `Bearer ${token}` });
    expect(guard.canActivate(ctx)).toBe(true);
    expect(req.user?.sub).toBe('user-42');
    expect(req.user?.email).toBe('me@devora.ai');
    expect(req.user?.role).toBe('learner');
  });
});
