import { isBackendEnabled } from '@/config';
import { HttpAuthService } from './http-auth-service';
import { MockAuthService } from './mock-auth-service';
import type { AuthService } from './types';

export type { AuthService } from './types';

/**
 * Single injection point for the auth backend. Uses the real NestJS-backed
 * HttpAuthService when a backend URL is configured, otherwise the offline
 * MockAuthService — nothing else in the app changes on swap.
 */
export const authService: AuthService = isBackendEnabled()
  ? new HttpAuthService()
  : new MockAuthService();
