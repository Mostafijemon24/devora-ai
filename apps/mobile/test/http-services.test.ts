import { AuthError } from '@devora/shared';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { HttpAuthService } from '@/services/auth/http-auth-service';
import { HttpMentorService } from '@/services/mentor/http-mentor-service';
import AsyncStorage from './mocks/async-storage';

function mockFetch(status: number, body: unknown) {
  const res = {
    ok: status >= 200 && status < 300,
    status,
    json: async () => body,
  };
  vi.stubGlobal('fetch', vi.fn(async () => res));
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
  const mentor = new HttpMentorService('http://api.test');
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

  it('returns a schema-validated response', async () => {
    mockFetch(200, { type: 'plain', language: 'en', content: 'hello' });
    const res = await mentor.respond(request);
    expect(res.type).toBe('plain');
  });

  it('throws on a non-ok response', async () => {
    mockFetch(500, {});
    await expect(mentor.respond(request)).rejects.toBeTruthy();
  });

  it('rejects a malformed response that breaks the contract', async () => {
    mockFetch(200, { type: 'not_real' });
    await expect(mentor.respond(request)).rejects.toBeTruthy();
  });
});
