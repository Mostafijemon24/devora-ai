import { MockAuthService } from './mock-auth-service';
import type { AuthService } from './types';

export type { AuthService } from './types';

/**
 * Single injection point for the auth backend.
 * Swap `MockAuthService` for `HttpAuthService` when the API lands — nothing
 * else in the app needs to change.
 */
export const authService: AuthService = new MockAuthService();
