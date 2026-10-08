import { MentorResponseSchema, type MentorMode, type MentorRequest } from '@devora/shared';
import { describe, expect, it } from 'vitest';
import type { AiProvider } from '../src/mentor/ai-provider';
import { MentorProxyService } from '../src/mentor/mentor-proxy.service';
import { MockAiProvider } from '../src/mentor/mock-ai-provider';

function requestFor(mode: MentorMode): MentorRequest {
  return {
    message: 'help me understand closures',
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

describe('MentorProxyService with MockAiProvider', () => {
  const proxy = new MentorProxyService(new MockAiProvider());

  it('returns a schema-valid response (teacher)', async () => {
    const res = await proxy.respond(requestFor('teacher'));
    expect(MentorResponseSchema.safeParse(res).success).toBe(true);
    expect(res.language).toBe('en');
  });

  it('returns a schema-valid code review', async () => {
    const res = await proxy.respond(requestFor('code_reviewer'));
    expect(res.type).toBe('code_review');
    expect(MentorResponseSchema.safeParse(res).success).toBe(true);
  });

  it('rejects an invalid request (empty message)', async () => {
    await expect(proxy.respond({ message: '', context: {} })).rejects.toBeTruthy();
  });

  it('enforces the response contract even if a provider misbehaves', async () => {
    const badProvider: AiProvider = {
      name: 'bad',
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      generate: async () => ({ type: 'not_a_real_type' } as any),
    };
    const badProxy = new MentorProxyService(badProvider);
    await expect(badProxy.respond(requestFor('teacher'))).rejects.toBeTruthy();
  });

  it('never embeds anything resembling a provider key', async () => {
    const res = await proxy.respond(requestFor('teacher'));
    expect(JSON.stringify(res)).not.toMatch(/sk-|api[_-]?key|authorization|bearer/i);
  });
});
