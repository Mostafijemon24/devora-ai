import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  AuthSessionSchema,
  MentorResponseSchema,
  type MentorRequest,
  type MentorResponse,
} from '@devora/shared';
import { API_BASE_URL } from '@/config';
import { SESSION_KEY } from '@/services/auth/http-auth-service';
import type { MentorService } from './types';

/** Supplies the current access token, or null when not authenticated. */
export type AccessTokenProvider = () => Promise<string | null>;

/**
 * Reads the access token from the persisted session (the same `devora.session`
 * record the auth service writes). Returns null when there is no session or it
 * has expired — identical expiry rule to HttpAuthService.restoreSession.
 */
export async function readAccessToken(): Promise<string | null> {
  const raw = await AsyncStorage.getItem(SESSION_KEY);
  if (!raw) return null;
  try {
    const parsed = AuthSessionSchema.safeParse(JSON.parse(raw));
    if (!parsed.success || parsed.data.tokens.expiresAt < Date.now()) return null;
    return parsed.data.tokens.accessToken;
  } catch {
    return null;
  }
}

/** Thrown when the mentor request cannot be authenticated/authorized. */
export class MentorAuthRequiredError extends Error {
  constructor(message = 'Mentor request requires authentication') {
    super(message);
    this.name = 'MentorAuthRequiredError';
  }
}

/** Thrown when the per-user rate limit is exceeded (HTTP 429). */
export class MentorRateLimitError extends Error {
  constructor(public readonly retryAfterSeconds?: number) {
    super('Mentor request rate-limited');
    this.name = 'MentorRateLimitError';
  }
}

/**
 * Real AI mentor client. Forwards the request to the server-side proxy, which
 * holds the AI provider secret key (Section 29 — keys NEVER ship in the client).
 * The protected endpoint requires a bearer token; this client attaches the
 * existing access token and surfaces 401/403/429 distinctly (never pretending a
 * failed request succeeded). The structured response is validated against the
 * shared schema before use.
 */
export class HttpMentorService implements MentorService {
  constructor(
    private readonly baseUrl: string = API_BASE_URL ?? '',
    private readonly getAccessToken: AccessTokenProvider = readAccessToken,
  ) {}

  async respond(request: MentorRequest): Promise<MentorResponse> {
    const token = await this.getAccessToken();
    if (!token) {
      // Fail safely rather than calling the protected endpoint unauthenticated.
      throw new MentorAuthRequiredError();
    }

    const res = await fetch(`${this.baseUrl}/api/mentor/respond`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(request),
    });

    if (res.status === 401 || res.status === 403) {
      throw new MentorAuthRequiredError(`Mentor request unauthorized: ${res.status}`);
    }
    if (res.status === 429) {
      const header = res.headers?.get?.('Retry-After');
      const retryAfterSeconds = header ? Number(header) : undefined;
      throw new MentorRateLimitError(
        Number.isFinite(retryAfterSeconds) ? retryAfterSeconds : undefined,
      );
    }
    if (!res.ok) {
      throw new Error(`Mentor request failed: ${res.status}`);
    }
    return MentorResponseSchema.parse(await res.json());
  }
}
