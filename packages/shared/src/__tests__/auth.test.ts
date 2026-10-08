import { describe, it, expect } from 'vitest';
import {
  AuthError,
  LoginInputSchema,
  RegisterInputSchema,
  AuthSessionSchema,
} from '../index';

describe('auth schemas', () => {
  it('accepts a valid login and normalizes email', () => {
    const parsed = LoginInputSchema.safeParse({ email: '  Me@Example.COM ', password: 'secret12' });
    expect(parsed.success).toBe(true);
    if (parsed.success) expect(parsed.data.email).toBe('me@example.com');
  });

  it('rejects short passwords with a token message', () => {
    const parsed = LoginInputSchema.safeParse({ email: 'a@b.com', password: 'short' });
    expect(parsed.success).toBe(false);
    if (!parsed.success) expect(parsed.error.issues[0]?.message).toBe('min_8');
  });

  it('flags password mismatch on register', () => {
    const parsed = RegisterInputSchema.safeParse({
      name: 'Rahim',
      email: 'r@b.com',
      password: 'secret12',
      confirmPassword: 'secret99',
    });
    expect(parsed.success).toBe(false);
    if (!parsed.success) {
      expect(parsed.error.issues.some((i) => i.message === 'passwords_mismatch')).toBe(true);
    }
  });

  it('validates a full auth session shape', () => {
    const session = {
      user: {
        id: '11111111-1111-4111-8111-111111111111',
        email: 'r@b.com',
        role: 'learner',
        createdAt: new Date().toISOString(),
        verifiedAt: null,
      },
      tokens: { accessToken: 'a', refreshToken: 'b', expiresAt: Date.now() + 1000 },
    };
    expect(AuthSessionSchema.safeParse(session).success).toBe(true);
  });

  it('AuthError carries a code', () => {
    const err = new AuthError('invalid_credentials');
    expect(err.code).toBe('invalid_credentials');
    expect(err).toBeInstanceOf(Error);
  });
});
