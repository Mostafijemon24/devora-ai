import { describe, expect, it } from 'vitest';
import { hashPassword, verifyPassword } from '../src/auth/crypto';

describe('password crypto (scrypt)', () => {
  it('hashes and verifies a correct password', () => {
    const hash = hashPassword('correct-horse-battery');
    expect(hash).toMatch(/^scrypt\$/);
    expect(hash).not.toContain('correct-horse-battery');
    expect(verifyPassword('correct-horse-battery', hash)).toBe(true);
  });

  it('rejects a wrong password', () => {
    const hash = hashPassword('secret12');
    expect(verifyPassword('wrong', hash)).toBe(false);
  });

  it('produces a different salt each time', () => {
    expect(hashPassword('same')).not.toBe(hashPassword('same'));
  });

  it('rejects malformed stored hashes', () => {
    expect(verifyPassword('x', 'not-a-valid-hash')).toBe(false);
  });
});
