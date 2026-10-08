import { createHmac, timingSafeEqual } from 'node:crypto';

export interface TokenPayload {
  sub: string; // user id
  email: string;
  role: string;
  /** Unix epoch seconds. */
  exp: number;
}

function base64url(input: Buffer | string): string {
  return Buffer.from(input)
    .toString('base64')
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');
}

/**
 * Minimal HS256-style signed token (header.payload.signature) using node:crypto.
 * Plain class (no Nest decorators) so it is trivially unit-testable.
 */
export class TokenService {
  constructor(
    private readonly secret: string,
    private readonly ttlSeconds: number = 60 * 60 * 24 * 7,
  ) {}

  sign(payload: Omit<TokenPayload, 'exp'>, nowMs: number = Date.now()): { token: string; exp: number } {
    const exp = Math.floor(nowMs / 1000) + this.ttlSeconds;
    const header = base64url(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
    const body = base64url(JSON.stringify({ ...payload, exp }));
    const signature = this.signature(`${header}.${body}`);
    return { token: `${header}.${body}.${signature}`, exp: exp * 1000 };
  }

  verify(token: string, nowMs: number = Date.now()): TokenPayload | null {
    const parts = token.split('.');
    if (parts.length !== 3) return null;
    const [header, body, signature] = parts as [string, string, string];
    const expected = this.signature(`${header}.${body}`);
    const a = Buffer.from(signature);
    const b = Buffer.from(expected);
    if (a.length !== b.length || !timingSafeEqual(a, b)) return null;
    try {
      const payload = JSON.parse(Buffer.from(body, 'base64').toString()) as TokenPayload;
      if (payload.exp * 1000 < nowMs) return null;
      return payload;
    } catch {
      return null;
    }
  }

  private signature(data: string): string {
    return base64url(createHmac('sha256', this.secret).update(data).digest());
  }
}
