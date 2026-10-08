import { randomUUID } from 'node:crypto';
import { AuthError, type AuthSession, type LoginInput, type RegisterInput, type User } from '@devora/shared';
import { hashPassword, verifyPassword } from './crypto';
import type { TokenService } from './token.service';
import type { UsersRepository } from './users.repository';

/**
 * Real auth service (register/login) — the server-side counterpart to the
 * mobile MockAuthService. Plain class (no Nest decorators) for direct testing.
 */
export class AuthService {
  constructor(
    private readonly users: UsersRepository,
    private readonly tokens: TokenService,
  ) {}

  async register(input: RegisterInput): Promise<AuthSession> {
    const email = input.email.toLowerCase();
    const existing = await this.users.findByEmail(email);
    if (existing) throw new AuthError('email_taken');

    const user: User = {
      id: randomUUID(),
      email,
      role: 'learner',
      createdAt: new Date().toISOString(),
      verifiedAt: null,
    };
    await this.users.create({ user, passwordHash: hashPassword(input.password) });
    return this.session(user);
  }

  async login(input: LoginInput): Promise<AuthSession> {
    const record = await this.users.findByEmail(input.email.toLowerCase());
    if (!record || !verifyPassword(input.password, record.passwordHash)) {
      throw new AuthError('invalid_credentials');
    }
    return this.session(record.user);
  }

  private session(user: User): AuthSession {
    const access = this.tokens.sign({ sub: user.id, email: user.email, role: user.role });
    const refresh = this.tokens.sign({ sub: user.id, email: user.email, role: user.role });
    return {
      user,
      tokens: {
        accessToken: access.token,
        refreshToken: refresh.token,
        expiresAt: access.exp,
      },
    };
  }
}
