import {
  AuthError,
  type AuthSession,
  type LoginInput,
  type RegisterInput,
} from '@devora/shared';
import { create } from 'zustand';
import { authService } from '@/services/auth';

export type AuthStatus = 'loading' | 'authenticated' | 'unauthenticated';

interface AuthState {
  status: AuthStatus;
  session: AuthSession | null;
  /** Restore any persisted session on app start. */
  initialize: () => Promise<void>;
  login: (input: LoginInput) => Promise<void>;
  register: (input: RegisterInput) => Promise<void>;
  logout: () => Promise<void>;
}

function normalizeError(error: unknown): AuthError {
  if (error instanceof AuthError) return error;
  return new AuthError('unknown', error instanceof Error ? error.message : undefined);
}

export const useAuthStore = create<AuthState>((set) => ({
  status: 'loading',
  session: null,

  initialize: async () => {
    try {
      const session = await authService.restoreSession();
      set({ session, status: session ? 'authenticated' : 'unauthenticated' });
    } catch {
      set({ session: null, status: 'unauthenticated' });
    }
  },

  login: async (input) => {
    try {
      const session = await authService.login(input);
      set({ session, status: 'authenticated' });
    } catch (error) {
      throw normalizeError(error);
    }
  },

  register: async (input) => {
    try {
      const session = await authService.register(input);
      set({ session, status: 'authenticated' });
    } catch (error) {
      throw normalizeError(error);
    }
  },

  logout: async () => {
    await authService.logout();
    set({ session: null, status: 'unauthenticated' });
  },
}));
