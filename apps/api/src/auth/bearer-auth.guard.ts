import {
  type CanActivate,
  type ExecutionContext,
  Inject,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { TokenService, type TokenPayload } from './token.service';

/** A request augmented with the verified token claims (never client-supplied). */
export interface AuthenticatedRequest {
  headers: Record<string, string | string[] | undefined>;
  user?: TokenPayload;
}

/**
 * Extracts a bearer token from an Authorization header value.
 * Returns null for a missing header or any non-"Bearer <token>" shape.
 */
export function extractBearerToken(header: string | string[] | undefined): string | null {
  const value = Array.isArray(header) ? header[0] : header;
  if (!value) return null;
  const match = /^Bearer\s+(.+)$/i.exec(value.trim());
  const token = match?.[1]?.trim();
  return token ? token : null;
}

/**
 * Reuses the existing HMAC-SHA256 TokenService to authenticate a request.
 * Missing / malformed / invalid-signature / expired tokens all yield 401.
 * On success, the verified claims are attached to req.user so downstream
 * guards/handlers derive identity from the token — never from the client body.
 *
 * @Injectable with an explicit @Inject(TokenService) token so Nest wires it as
 * a controller-scoped guard (guards are resolved from the module's injectables,
 * not plain providers). It stays trivially unit-testable because the constructor
 * still accepts the dependency directly.
 */
@Injectable()
export class BearerAuthGuard implements CanActivate {
  constructor(@Inject(TokenService) private readonly tokens: TokenService) {}

  canActivate(context: ExecutionContext): boolean {
    const req = context.switchToHttp().getRequest<AuthenticatedRequest>();
    const token = extractBearerToken(req.headers?.authorization);
    if (!token) {
      throw new UnauthorizedException('missing_token');
    }
    const payload = this.tokens.verify(token);
    if (!payload) {
      // Covers malformed, bad-signature and expired tokens (verify returns null).
      throw new UnauthorizedException('invalid_token');
    }
    req.user = payload;
    return true;
  }
}
