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

  it('defaults to the in-memory driver', () => {
    expect(loadEnv({} as NodeJS.ProcessEnv).DB_DRIVER).toBe('memory');
  });

  it('requires DATABASE_URL when the postgres driver is selected', () => {
    expect(() => loadEnv({ DB_DRIVER: 'postgres' } as NodeJS.ProcessEnv)).toThrow(/DATABASE_URL/);
  });

  it('accepts the postgres driver when DATABASE_URL is present', () => {
    const env = loadEnv({
      DB_DRIVER: 'postgres',
      DATABASE_URL: 'postgresql://u:p@localhost:5432/devora',
    } as NodeJS.ProcessEnv);
    expect(env.DB_DRIVER).toBe('postgres');
  });

  it('refuses to run in-memory in production (no silent fallback)', () => {
    expect(() =>
      loadEnv({ NODE_ENV: 'production', JWT_SECRET: 'a-very-long-secret-value' } as NodeJS.ProcessEnv),
    ).toThrow(/DB_DRIVER="postgres"/);
  });

  it('allows production with a configured postgres database', () => {
    const env = loadEnv({
      NODE_ENV: 'production',
      JWT_SECRET: 'a-very-long-secret-value',
      DB_DRIVER: 'postgres',
      DATABASE_URL: 'postgresql://u:p@localhost:5432/devora',
    } as NodeJS.ProcessEnv);
    expect(env.NODE_ENV).toBe('production');
    expect(env.DB_DRIVER).toBe('postgres');
  });
});
