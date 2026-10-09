import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  AuthError,
  AuthSessionSchema,
  type AuthSession,
  type ForgotPasswordInput,
  type LoginInput,
  type RegisterInput,
} from '@devora/shared';
import { API_BASE_URL } from '@/config';
import type { AuthService } from './types';

/** Storage key for the persisted auth session (single source of truth). */
export const SESSION_KEY = 'devora.session';

/**
 * Real auth backend client (NestJS API). Implements the exact AuthService
 * contract so it drops in behind the same singleton — no UI changes. The
 * server holds all secrets; this client only sends credentials over HTTPS and
 * persists the returned session locally.
 */
export class HttpAuthService implements AuthService {
  constructor(private readonly baseUrl: string = API_BASE_URL ?? '') {}

  private async post(path: string, body: unknown): Promise<Response> {
    return fetch(`${this.baseUrl}${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
  }

  private async handleSession(res: Response): Promise<AuthSession> {
    if (res.status === 409) throw new AuthError('email_taken');
    if (res.status === 401) throw new AuthError('invalid_credentials');
    if (!res.ok) throw new AuthError('unknown', `HTTP ${res.status}`);
    const parsed = AuthSessionSchema.safeParse(await res.json());
    if (!parsed.success) throw new AuthError('unknown', 'Malformed session');
    await AsyncStorage.setItem(SESSION_KEY, JSON.stringify(parsed.data));
    return parsed.data;
  }

  async login(input: LoginInput): Promise<AuthSession> {
    return this.handleSession(await this.post('/api/auth/login', input));
  }

  async register(input: RegisterInput): Promise<AuthSession> {
    return this.handleSession(await this.post('/api/auth/register', input));
  }

  async logout(): Promise<void> {
    await AsyncStorage.removeItem(SESSION_KEY);
  }

  async restoreSession(): Promise<AuthSession | null> {
    const raw = await AsyncStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const parsed = AuthSessionSchema.safeParse(JSON.parse(raw));
    if (!parsed.success || parsed.data.tokens.expiresAt < Date.now()) {
      await AsyncStorage.removeItem(SESSION_KEY);
      return null;
    }
    return parsed.data;
  }

  async requestPasswordReset(input: ForgotPasswordInput): Promise<void> {
    await this.post('/api/auth/forgot-password', input);
  }
}
