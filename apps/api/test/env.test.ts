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

  it('accepts a real provider when the key and spend ceiling are present', () => {
    const env = loadEnv({
      AI_PROVIDER: 'openai',
      AI_API_KEY: 'sk-test',
      AI_GLOBAL_REQUEST_CEILING: '1000',
    } as NodeJS.ProcessEnv);
    expect(env.AI_PROVIDER).toBe('openai');
    expect(env.AI_API_KEY).toBe('sk-test');
    expect(env.AI_GLOBAL_REQUEST_CEILING).toBe(1000);
  });

  it('requires a global spend ceiling for a live provider', () => {
    expect(() =>
      loadEnv({ AI_PROVIDER: 'openai', AI_API_KEY: 'sk-test' } as NodeJS.ProcessEnv),
    ).toThrow(/AI_GLOBAL_REQUEST_CEILING/);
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

  it('refuses the insecure default JWT secret in production', () => {
    expect(() =>
      loadEnv({
        NODE_ENV: 'production',
        DB_DRIVER: 'postgres',
        DATABASE_URL: 'postgresql://u:p@localhost:5432/devora',
        // JWT_SECRET omitted -> falls back to the dev default
      } as NodeJS.ProcessEnv),
    ).toThrow(/JWT_SECRET/);
  });

  it('defaults the mentor rate-limit strategy to in-memory-single-instance', () => {
    expect(loadEnv({} as NodeJS.ProcessEnv).MENTOR_RATE_LIMIT_STRATEGY).toBe(
      'in-memory-single-instance',
    );
  });

  it('refuses to start with the unimplemented external-shared limiter (no silent fallback)', () => {
    expect(() =>
      loadEnv({ MENTOR_RATE_LIMIT_STRATEGY: 'external-shared' } as NodeJS.ProcessEnv),
    ).toThrow(/external-shared.*not implemented/i);
  });

  it('coerces mentor rate-limit numeric settings from strings', () => {
    const env = loadEnv({
      MENTOR_RATE_LIMIT_MAX: '5',
      MENTOR_RATE_LIMIT_WINDOW_MS: '1000',
    } as unknown as NodeJS.ProcessEnv);
    expect(env.MENTOR_RATE_LIMIT_MAX).toBe(5);
    expect(env.MENTOR_RATE_LIMIT_WINDOW_MS).toBe(1000);
  });
});
