import { z } from 'zod';
import { UserSchema } from './user';

/** Shared, reusable validation — the same schemas back the UI forms and (later) the API. */

export const EmailSchema = z.string().trim().toLowerCase().email();

export const PasswordSchema = z
  .string()
  .min(8, { message: 'min_8' })
  .max(72, { message: 'max_72' });

export const LoginInputSchema = z.object({
  email: EmailSchema,
  password: PasswordSchema,
});
export type LoginInput = z.infer<typeof LoginInputSchema>;

export const RegisterInputSchema = z
  .object({
    name: z.string().trim().min(2, { message: 'min_2' }),
    email: EmailSchema,
    password: PasswordSchema,
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'passwords_mismatch',
    path: ['confirmPassword'],
  });
export type RegisterInput = z.infer<typeof RegisterInputSchema>;

export const ForgotPasswordInputSchema = z.object({
  email: EmailSchema,
});
export type ForgotPasswordInput = z.infer<typeof ForgotPasswordInputSchema>;

/**
 * Access + refresh token model (Section 19).
 * The mock implementation fills these with dev tokens; the real backend
 * will return signed JWTs with the same shape.
 */
export const AuthTokensSchema = z.object({
  accessToken: z.string(),
  refreshToken: z.string(),
  expiresAt: z.number(), // epoch ms
});
export type AuthTokens = z.infer<typeof AuthTokensSchema>;

export const AuthSessionSchema = z.object({
  user: UserSchema,
  tokens: AuthTokensSchema,
});
export type AuthSession = z.infer<typeof AuthSessionSchema>;

export type AuthErrorCode =
  | 'invalid_credentials'
  | 'email_taken'
  | 'user_not_found'
  | 'weak_password'
  | 'unknown';

export class AuthError extends Error {
  constructor(
    public code: AuthErrorCode,
    message?: string,
  ) {
    super(message ?? code);
    this.name = 'AuthError';
  }
}
