import { AuthError } from '@devora/shared';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { HttpAuthService } from '@/services/auth/http-auth-service';
import {
  HttpMentorService,
  MentorAuthRequiredError,
  MentorRateLimitError,
} from '@/services/mentor/http-mentor-service';
import AsyncStorage from './mocks/async-storage';

function mockFetch(status: number, body: unknown, headers: Record<string, string> = {}) {
  const res = {
    ok: status >= 200 && status < 300,
    status,
    json: async () => body,
    headers: { get: (k: string) => headers[k] ?? null },
  };
  const spy = vi.fn(async (_url: string, _init?: RequestInit) => res);
  vi.stubGlobal('fetch', spy);
  return spy;
}

const sessionBody = {
  user: {
    id: '11111111-1111-4111-8111-111111111111',
    email: 'a@b.co',
    role: 'learner',
    createdAt: '2026-01-01T00:00:00.000Z',
    verifiedAt: null,
  },
  tokens: {
    accessToken: 'a.b.c',
    refreshToken: 'd.e.f',
    expiresAt: Date.now() + 100000,
  },
};

afterEach(async () => {
  vi.unstubAllGlobals();
  await AsyncStorage.clear();
});

describe('HttpAuthService', () => {
  const auth = new HttpAuthService('http://api.test');

  it('registers and persists the returned session', async () => {
    mockFetch(201, sessionBody);
    const session = await auth.register({
      name: 'A',
      email: 'a@b.co',
      password: 'password123',
      confirmPassword: 'password123',
    });
    expect(session.user.email).toBe('a@b.co');
    const stored = await AsyncStorage.getItem('devora.session');
    expect(stored).toContain('a@b.co');
  });

  it('maps 409 to email_taken and 401 to invalid_credentials', async () => {
    mockFetch(409, {});
    await expect(
      auth.register({ name: 'A', email: 'a@b.co', password: 'password123', confirmPassword: 'password123' }),
    ).rejects.toMatchObject({ code: 'email_taken' });

    mockFetch(401, {});
    await expect(auth.login({ email: 'a@b.co', password: 'x' })).rejects.toBeInstanceOf(AuthError);
  });

  it('restoreSession returns null when nothing is stored', async () => {
    expect(await auth.restoreSession()).toBeNull();
  });
});

describe('HttpMentorService', () => {
  // The protected endpoint requires a bearer token; inject a token provider.
  const withToken = (token: string | null = 'access.token.123') =>
    new HttpMentorService('http://api.test', async () => token);
  const request = {
    message: 'hi',
    context: {
      language: 'en' as const,
      mode: 'teacher' as const,
      recentMistakes: [],
      weakAreas: [],
      strongAreas: [],
      recentMessages: [],
    },
  };

  it('attaches the Authorization: Bearer header and returns a schema-validated response', async () => {
    const spy = mockFetch(200, { type: 'plain', language: 'en', content: 'hello' });
    const res = await withToken('access.token.123').respond(request);
    expect(res.type).toBe('plain');
    const init = spy.mock.calls[0]![1]!;
    expect(init.headers).toMatchObject({
      Authorization: 'Bearer access.token.123',
    });
  });

  it('fails safely WITHOUT calling the endpoint when no token is available', async () => {
    const spy = mockFetch(200, { type: 'plain', language: 'en', content: 'x' });
    await expect(withToken(null).respond(request)).rejects.toBeInstanceOf(MentorAuthRequiredError);
    expect(spy).not.toHaveBeenCalled();
  });

  it('maps 401/403 to an auth error (never pretends success)', async () => {
    mockFetch(401, {});
    await expect(withToken().respond(request)).rejects.toBeInstanceOf(MentorAuthRequiredError);
    mockFetch(403, {});
    await expect(withToken().respond(request)).rejects.toBeInstanceOf(MentorAuthRequiredError);
  });

  it('maps 429 to a rate-limit error and surfaces Retry-After', async () => {
    mockFetch(429, {}, { 'Retry-After': '30' });
    await expect(withToken().respond(request)).rejects.toMatchObject({
      name: 'MentorRateLimitError',
      retryAfterSeconds: 30,
    });
    await expect(withToken().respond(request)).rejects.toBeInstanceOf(MentorRateLimitError);
  });

  it('throws on a non-ok response', async () => {
    mockFetch(500, {});
    await expect(withToken().respond(request)).rejects.toBeTruthy();
  });

  it('rejects a malformed response that breaks the contract', async () => {
    mockFetch(200, { type: 'not_real' });
    await expect(withToken().respond(request)).rejects.toBeTruthy();
  });
});
