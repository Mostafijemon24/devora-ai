import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  AuthError,
  AuthSessionSchema,
  type AuthSession,
  type AuthTokens,
  type ForgotPasswordInput,
  type LoginInput,
  type RegisterInput,
  type User,
} from '@devora/shared';
import { uuidv4 } from '@/lib/uuid';
import type { AuthService } from './types';

/**
 * ⚠️ DEV SCAFFOLDING ONLY (Section 43).
 * A local, offline mock of the auth backend. Credentials are stored on-device
 * so the full auth flow is usable before the real API exists. This is NOT secure
 * and is replaced wholesale by the server-backed HttpAuthService in a later phase.
 */

const USERS_KEY = 'devora.mock.users';
const SESSION_KEY = 'devora.mock.session';
const SESSION_TTL_MS = 1000 * 60 * 60 * 24 * 7; // 7 days

/**
 * ⚠️ DEV SCAFFOLDING ONLY.
 * Local-only admin grant so the internal Admin content tools (Section 36) are
 * reachable before the real backend assigns roles. The server will be the sole
 * authority on roles in production; this heuristic is dropped with the mock.
 */
const DEV_ADMIN_EMAILS = ['admin@devora.ai'];

function roleForEmail(email: string): User['role'] {
  return DEV_ADMIN_EMAILS.includes(email.toLowerCase()) ? 'admin' : 'learner';
}

interface StoredUser {
  user: User;
  password: string;
}

async function readUsers(): Promise<Record<string, StoredUser>> {
  const raw = await AsyncStorage.getItem(USERS_KEY);
  return raw ? (JSON.parse(raw) as Record<string, StoredUser>) : {};
}

async function writeUsers(users: Record<string, StoredUser>): Promise<void> {
  await AsyncStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function issueTokens(): AuthTokens {
  return {
    accessToken: `mock.access.${uuidv4()}`,
    refreshToken: `mock.refresh.${uuidv4()}`,
    expiresAt: Date.now() + SESSION_TTL_MS,
  };
}

async function persistSession(session: AuthSession): Promise<AuthSession> {
  await AsyncStorage.setItem(SESSION_KEY, JSON.stringify(session));
  return session;
}

export class MockAuthService implements AuthService {
  async login(input: LoginInput): Promise<AuthSession> {
    const users = await readUsers();
    const record = users[input.email];
    if (!record || record.password !== input.password) {
      throw new AuthError('invalid_credentials');
    }
    // Keep the dev-admin grant in sync for accounts created before the heuristic.
    const role = roleForEmail(record.user.email);
    if (role !== record.user.role) {
      record.user = { ...record.user, role };
      users[input.email] = record;
      await writeUsers(users);
    }
    return persistSession({ user: record.user, tokens: issueTokens() });
  }

  async register(input: RegisterInput): Promise<AuthSession> {
    const users = await readUsers();
    if (users[input.email]) {
      throw new AuthError('email_taken');
    }
    const user: User = {
      id: uuidv4(),
      email: input.email,
      role: roleForEmail(input.email),
      createdAt: new Date().toISOString(),
      verifiedAt: null,
    };
    users[input.email] = { user, password: input.password };
    await writeUsers(users);
    return persistSession({ user, tokens: issueTokens() });
  }

  async logout(): Promise<void> {
    await AsyncStorage.removeItem(SESSION_KEY);
  }

  async restoreSession(): Promise<AuthSession | null> {
    const raw = await AsyncStorage.getItem(SESSION_KEY);
    if (!raw) return null;

    const parsed = AuthSessionSchema.safeParse(JSON.parse(raw));
    if (!parsed.success) {
      await AsyncStorage.removeItem(SESSION_KEY);
      return null;
    }
    if (parsed.data.tokens.expiresAt < Date.now()) {
      await AsyncStorage.removeItem(SESSION_KEY);
      return null;
    }
    return parsed.data;
  }

  async requestPasswordReset(input: ForgotPasswordInput): Promise<void> {
    const users = await readUsers();
    if (!users[input.email]) {
      throw new AuthError('user_not_found');
    }
    // Mock: a real backend would email a reset link here.
  }
}
