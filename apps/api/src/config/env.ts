import { z } from 'zod';

/**
 * Server environment (validated at boot). Secrets live ONLY here, on the
 * server — never shipped to the client (Section 29). `AI_API_KEY` is the AI
 * provider secret; it is read here and used only by the server-side proxy.
 */
const EnvSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().int().positive().default(4000),
  /** HMAC secret for signing access tokens. */
  JWT_SECRET: z.string().min(16).default('dev-only-insecure-secret-change-me'),
  /** Which AI backend to use. 'mock' needs no key and runs fully offline. */
  AI_PROVIDER: z.enum(['mock', 'openai']).default('mock'),
  /** AI provider secret key — server-side only. Required when AI_PROVIDER !== 'mock'. */
  AI_API_KEY: z.string().optional(),
  AI_BASE_URL: z.string().url().optional(),
  AI_MODEL: z.string().default('gpt-4o-mini'),
  /**
   * Persistence driver. 'memory' is the in-process store (dev/test/offline);
   * 'postgres' uses Prisma + PostgreSQL and requires DATABASE_URL.
   */
  DB_DRIVER: z.enum(['memory', 'postgres']).default('memory'),
  DATABASE_URL: z.string().optional(),
  /**
   * Per-user rate limit for the authenticated AI mentor endpoint (abuse/cost
   * control). Conservative defaults: 20 requests per 60s window, per user.
   * NOTE: the limiter is in-process (per replica) — see rate-limit.guard.ts.
   */
  MENTOR_RATE_LIMIT_MAX: z.coerce.number().int().positive().default(20),
  MENTOR_RATE_LIMIT_WINDOW_MS: z.coerce.number().int().positive().default(60_000),
});

export type Env = z.infer<typeof EnvSchema>;

export function loadEnv(source: NodeJS.ProcessEnv = process.env): Env {
  const env = EnvSchema.parse(source);

  if (env.AI_PROVIDER !== 'mock' && !env.AI_API_KEY) {
    throw new Error(`AI_API_KEY is required when AI_PROVIDER="${env.AI_PROVIDER}"`);
  }

  // A configured Postgres driver must have a connection string — never fall back.
  if (env.DB_DRIVER === 'postgres' && !env.DATABASE_URL) {
    throw new Error('DATABASE_URL is required when DB_DRIVER="postgres"');
  }

  // Production must use a real database; refuse to silently run in-memory.
  if (env.NODE_ENV === 'production' && env.DB_DRIVER !== 'postgres') {
    throw new Error('Production requires DB_DRIVER="postgres" (refusing in-memory persistence)');
  }

  return env;
}
