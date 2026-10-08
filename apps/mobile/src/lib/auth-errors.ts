import type { AuthErrorCode } from '@devora/shared';
import type { StringKey } from '@/i18n';

/** Maps backend auth error codes to localized UI strings. */
export function authErrorKey(code: AuthErrorCode): StringKey {
  switch (code) {
    case 'invalid_credentials':
      return 'error.invalidCredentials';
    case 'email_taken':
      return 'error.emailTaken';
    case 'user_not_found':
      return 'error.userNotFound';
    case 'weak_password':
      return 'error.password.min';
    default:
      return 'error.unknown';
  }
}

/** Maps Zod validation message tokens to localized UI strings. */
export function validationKey(token?: string): StringKey {
  switch (token) {
    case 'min_8':
    case 'max_72':
      return 'error.password.min';
    case 'min_2':
      return 'error.name.min';
    case 'passwords_mismatch':
      return 'error.password.mismatch';
    default:
      return 'error.email';
  }
}
