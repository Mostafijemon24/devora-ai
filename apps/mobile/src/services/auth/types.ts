import type {
  AuthSession,
  ForgotPasswordInput,
  LoginInput,
  RegisterInput,
} from '@devora/shared';

/**
 * The contract every auth backend must satisfy.
 * Phase 2 ships a local MockAuthService; a later phase swaps in an
 * HttpAuthService (NestJS) that implements this exact interface — no UI changes.
 */
export interface AuthService {
  login(input: LoginInput): Promise<AuthSession>;
  register(input: RegisterInput): Promise<AuthSession>;
  logout(): Promise<void>;
  /** Returns a persisted session on app start, or null if none/expired. */
  restoreSession(): Promise<AuthSession | null>;
  requestPasswordReset(input: ForgotPasswordInput): Promise<void>;
}
