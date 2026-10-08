import { AuthError, type RegisterInput } from '@devora/shared';
import { beforeEach, describe, expect, it } from 'vitest';
import { AuthService } from '../src/auth/auth.service';
import { TokenService } from '../src/auth/token.service';
import { InMemoryUsersRepository } from '../src/auth/users.repository';

let service: AuthService;
let tokens: TokenService;

beforeEach(() => {
  tokens = new TokenService('a-sufficiently-long-test-secret');
  service = new AuthService(new InMemoryUsersRepository(), tokens);
});

const input = (over: Partial<RegisterInput> = {}): RegisterInput => ({
  name: 'Test User',
  email: 'learner@devora.test',
  password: 'password123',
  confirmPassword: 'password123',
  ...over,
});

describe('AuthService', () => {
  it('registers a learner and returns a verifiable session', async () => {
    const session = await service.register(input());
    expect(session.user.email).toBe('learner@devora.test');
    expect(session.user.role).toBe('learner');
    expect(session.user.id).toMatch(/[0-9a-f-]{36}/);
    expect(tokens.verify(session.tokens.accessToken)?.sub).toBe(session.user.id);
  });

  it('lowercases the email and rejects duplicates', async () => {
    await service.register(input({ email: 'Dup@Devora.test' }));
    await expect(service.register(input({ email: 'dup@devora.test' }))).rejects.toBeInstanceOf(
      AuthError,
    );
  });

  it('logs in with correct credentials', async () => {
    await service.register(input({ email: 'login@devora.test' }));
    const session = await service.login({ email: 'login@devora.test', password: 'password123' });
    expect(session.user.email).toBe('login@devora.test');
  });

  it('rejects wrong password and unknown user with invalid_credentials', async () => {
    await service.register(input({ email: 'wp@devora.test' }));
    await expect(
      service.login({ email: 'wp@devora.test', password: 'nope' }),
    ).rejects.toMatchObject({ code: 'invalid_credentials' });
    await expect(
      service.login({ email: 'ghost@devora.test', password: 'whatever' }),
    ).rejects.toMatchObject({ code: 'invalid_credentials' });
  });
});
