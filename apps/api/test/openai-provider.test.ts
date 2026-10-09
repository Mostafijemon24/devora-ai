import { MentorResponseSchema, type MentorRequest } from '@devora/shared';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { OpenAiProvider } from '../src/mentor/openai-provider';

const SECRET_KEY = 'sk-test-secret-key-should-never-leak';

function request(): MentorRequest {
  return {
    message: 'explain closures',
    context: {
      language: 'en',
      mode: 'teacher',
      recentMistakes: [],
      weakAreas: [],
      strongAreas: [],
      recentMessages: [],
    },
  };
}

/** Stub fetch to return a chat-completions envelope with the given content. */
function stubChatContent(content: string, ok = true, status = 200) {
  const res = {
    ok,
    status,
    json: async () => ({ choices: [{ message: { content } }] }),
  };
  vi.stubGlobal('fetch', vi.fn(async () => res));
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('OpenAiProvider', () => {
  const provider = new OpenAiProvider(SECRET_KEY, 'gpt-4o-mini');

  it('returns the parsed structured response for valid JSON', async () => {
    stubChatContent(
      JSON.stringify({ type: 'plain', language: 'en', content: 'Closures capture scope.' }),
    );
    const res = await provider.generate(request());
    expect(res.type).toBe('plain');
    expect(MentorResponseSchema.safeParse(res).success).toBe(true);
  });

  it('falls back to a safe plain response for UNPARSEABLE (non-JSON) output', async () => {
    // Regression: previously JSON.parse threw here instead of falling back.
    stubChatContent('I am sorry, here is some prose, not JSON at all.');
    const res = await provider.generate(request());
    expect(res.type).toBe('plain');
    expect(res.language).toBe('en');
    expect(MentorResponseSchema.safeParse(res).success).toBe(true);
  });

  it('falls back to a safe plain response for schema-invalid JSON', async () => {
    stubChatContent(JSON.stringify({ type: 'not_a_real_type', foo: 1 }));
    const res = await provider.generate(request());
    expect(res.type).toBe('plain');
    expect(MentorResponseSchema.safeParse(res).success).toBe(true);
  });

  it('throws on a non-ok provider response', async () => {
    stubChatContent('{}', false, 500);
    await expect(provider.generate(request())).rejects.toThrow(/AI provider error: 500/);
  });

  it('never embeds the provider key in its structured output', async () => {
    stubChatContent('definitely not json');
    const res = await provider.generate(request());
    expect(JSON.stringify(res)).not.toContain(SECRET_KEY);
    expect(JSON.stringify(res)).not.toMatch(/sk-|bearer|authorization/i);
  });
});
