import { describe, expect, it } from 'vitest';
import { TokenService } from '../src/auth/token.service';

const tokens = new TokenService('a-sufficiently-long-test-secret', 3600);

describe('TokenService', () => {
  it('signs and verifies a payload', () => {
    const { token, exp } = tokens.sign({ sub: 'u1', email: 'a@b.co', role: 'learner' });
    expect(exp).toBeGreaterThan(Date.now());
    const payload = tokens.verify(token);
    expect(payload?.sub).toBe('u1');
    expect(payload?.role).toBe('learner');
  });

  it('rejects a tampered token', () => {
    const { token } = tokens.sign({ sub: 'u1', email: 'a@b.co', role: 'learner' });
    const tampered = `${token}x`;
    expect(tokens.verify(tampered)).toBeNull();
  });

  it('rejects an expired token', () => {
    const { token } = tokens.sign({ sub: 'u1', email: 'a@b.co', role: 'learner' }, 0);
    expect(tokens.verify(token, 10_000_000_000_000)).toBeNull();
  });

  it('rejects a token signed with a different secret', () => {
    const other = new TokenService('a-completely-different-secret-value');
    const { token } = other.sign({ sub: 'u1', email: 'a@b.co', role: 'learner' });
    expect(tokens.verify(token)).toBeNull();
  });
});
