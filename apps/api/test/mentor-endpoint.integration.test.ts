import type { ExecutionContext } from '@nestjs/common';
import {
  MentorResponseSchema,
  type MentorMode,
  type MentorRequest,
  type MentorResponse,
} from '@devora/shared';
import { beforeEach, describe, expect, it } from 'vitest';
import { BearerAuthGuard, type AuthenticatedRequest } from '../src/auth/bearer-auth.guard';
import { TokenService } from '../src/auth/token.service';
import type { AiProvider } from '../src/mentor/ai-provider';
import { MentorController } from '../src/mentor/mentor.controller';
import { MentorProxyService } from '../src/mentor/mentor-proxy.service';
import { MockAiProvider } from '../src/mentor/mock-ai-provider';
import { MentorRateLimitGuard, RateLimitStore } from '../src/mentor/rate-limit.guard';

const SECRET = 'integration-secret-16-chars-min';

/** A provider that counts how many times the (paid) AI call is made. */
class CountingProvider implements AiProvider {
  readonly name = 'counting';
  calls = 0;
  private readonly inner = new MockAiProvider();
  async generate(request: MentorRequest): Promise<MentorResponse> {
    this.calls += 1;
    return this.inner.generate(request);
  }
}

function requestFor(mode: MentorMode): MentorRequest {
  return {
    message: 'explain closures',
    context: {
      language: 'en',
      mode,
      currentCode: mode === 'code_reviewer' ? 'const x = 1' : undefined,
      recentMistakes: [],
      weakAreas: [],
      strongAreas: [],
      recentMessages: [],
    },
  };
}

describe('mentor endpoint pipeline (auth + rate limit + controller)', () => {
  const tokens = new TokenService(SECRET);
  let provider: CountingProvider;
  let controller: MentorController;
  let auth: BearerAuthGuard;
  let limiter: MentorRateLimitGuard;
  let clock: number;

  beforeEach(() => {
    provider = new CountingProvider();
    controller = new MentorController(new MentorProxyService(provider));
    auth = new BearerAuthGuard(tokens);
    clock = 0;
    limiter = new MentorRateLimitGuard(new RateLimitStore({ windowMs: 1000, max: 2 }), () => clock);
  });

  /** Emulate Nest's contract: run guards in order; only reach the handler if all pass. */
  async function invoke(authorization: string | undefined, mode: MentorMode = 'teacher') {
    const req: AuthenticatedRequest = { headers: authorization ? { authorization } : {} };
    const headers: Record<string, string> = {};
    const ctx = {
      switchToHttp: () => ({
        getRequest: <T>() => req as T,
        getResponse: <T>() => ({ setHeader: (k: string, v: string) => (headers[k] = v) }) as T,
      }),
    } as unknown as ExecutionContext;

    auth.canActivate(ctx); // throws 401 if unauthenticated
    await limiter.canActivate(ctx); // throws 429 if over the limit
    return controller.respond(requestFor(mode));
  }

  function validToken(sub = 'user-1') {
    return `Bearer ${tokens.sign({ sub, email: 'u@d.co', role: 'learner' }).token}`;
  }

  it('unauthenticated request -> 401 and the provider is never called', async () => {
    await expect(invoke(undefined)).rejects.toMatchObject({});
    expect(provider.calls).toBe(0);
  });

  it('invalid token -> 401 and the provider is never called', async () => {
    await expect(invoke('Bearer garbage.token.value')).rejects.toBeTruthy();
    expect(provider.calls).toBe(0);
  });

  it('valid token -> reaches the provider and returns a schema-valid response', async () => {
    const res = await invoke(validToken());
    expect(MentorResponseSchema.safeParse(res).success).toBe(true);
    expect(provider.calls).toBe(1);
  });

  it('rate-limited request -> 429 and the provider is NOT called again', async () => {
    const auth1 = validToken('user-rl');
    await invoke(auth1); // 1
    clock = 10;
    await invoke(auth1); // 2 (max=2)
    clock = 20;
    await expect(invoke(auth1)).rejects.toBeTruthy(); // 3 -> 429
    expect(provider.calls).toBe(2); // the blocked call never hit the provider
  });

  it('rate limits are separated per authenticated user', async () => {
    const a = validToken('user-A');
    const b = validToken('user-B');
    await invoke(a);
    await invoke(a); // user-A now at max (2)
    clock = 5;
    await expect(invoke(a)).rejects.toBeTruthy(); // A blocked
    expect(await invoke(b)).toBeTruthy(); // B unaffected
  });

  it('all seven mentor modes work through the authenticated path', async () => {
    const modes: MentorMode[] = [
      'teacher',
      'socratic',
      'code_reviewer',
      'debugger',
      'project_mentor',
      'interviewer',
      'career_mentor',
    ];
    // max=2 per window; advance the clock to open a fresh window per mode.
    for (let i = 0; i < modes.length; i++) {
      clock = i * 1000;
      const res = await invoke(validToken(`mode-user-${i}`), modes[i]!);
      expect(MentorResponseSchema.safeParse(res).success).toBe(true);
    }
  });
});
