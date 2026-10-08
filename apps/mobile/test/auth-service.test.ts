import { AuthError } from '@devora/shared';
import { beforeEach, describe, expect, it } from 'vitest';
import { authService } from '@/services/auth';
import AsyncStorage from './mocks/async-storage';

beforeEach(async () => {
  await AsyncStorage.clear();
});

let seq = 0;
function freshEmail(): string {
  seq += 1;
  return `learner${seq}@devora.test`;
}

const register = (email: string, password = 'password123') =>
  authService.register({ name: 'Test User', email, password, confirmPassword: password });

describe('MockAuthService', () => {
  it('registers a learner and persists a restorable session', async () => {
    const email = freshEmail();
    const session = await register(email);
    expect(session.user.email).toBe(email);
    expect(session.user.role).toBe('learner');
    expect(session.tokens.accessToken).toMatch(/^mock\.access\./);

    const restored = await authService.restoreSession();
    expect(restored?.user.email).toBe(email);
  });

  it('rejects duplicate registration', async () => {
    const email = freshEmail();
    await register(email);
    await expect(register(email)).rejects.toBeInstanceOf(AuthError);
  });

  it('logs in with correct credentials and rejects wrong passwords', async () => {
    const email = freshEmail();
    await register(email, 'correct-horse');
    const session = await authService.login({ email, password: 'correct-horse' });
    expect(session.user.email).toBe(email);
    await expect(authService.login({ email, password: 'nope' })).rejects.toBeInstanceOf(AuthError);
  });

  it('grants the dev-admin role to the admin email (dev scaffolding)', async () => {
    const session = await register('admin@devora.ai');
    expect(session.user.role).toBe('admin');
  });

  it('clears the session on logout', async () => {
    await register(freshEmail());
    await authService.logout();
    expect(await authService.restoreSession()).toBeNull();
  });
});
