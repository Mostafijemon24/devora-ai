import { describe, expect, it } from 'vitest';
import { loadEnv } from '../src/config/env';

describe('loadEnv', () => {
  it('applies safe defaults and defaults to the mock AI provider', () => {
    const env = loadEnv({} as NodeJS.ProcessEnv);
    expect(env.PORT).toBe(4000);
    expect(env.AI_PROVIDER).toBe('mock');
    expect(env.NODE_ENV).toBe('development');
  });

  it('requires an API key when a real provider is selected', () => {
    expect(() => loadEnv({ AI_PROVIDER: 'openai' } as NodeJS.ProcessEnv)).toThrow(/AI_API_KEY/);
  });

  it('accepts a real provider when the key is present', () => {
    const env = loadEnv({ AI_PROVIDER: 'openai', AI_API_KEY: 'sk-test' } as NodeJS.ProcessEnv);
    expect(env.AI_PROVIDER).toBe('openai');
    expect(env.AI_API_KEY).toBe('sk-test');
  });

  it('coerces PORT from a string', () => {
    const env = loadEnv({ PORT: '8080' } as unknown as NodeJS.ProcessEnv);
    expect(env.PORT).toBe(8080);
  });
});
