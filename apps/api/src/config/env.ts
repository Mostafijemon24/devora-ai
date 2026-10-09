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
  /**
   * Rate-limit storage model for the mentor endpoint. This makes the
   * deployment assumption an explicit, validated choice instead of an implicit
   * default:
   *  - 'in-memory-single-instance' (default): the in-process fixed-window
   *    counter. Correct ONLY when exactly one API instance serves traffic.
   *    Counters live in process memory and reset on restart/redeploy.
   *  - 'external-shared': a shared store (e.g. Redis) for multi-instance /
   *    horizontally scaled deployments. NOT IMPLEMENTED yet — selecting it
   *    fails fast (see loadEnv) so a live, paid AI deployment can never
   *    silently fall back to a weaker per-replica limiter.
   */
  MENTOR_RATE_LIMIT_STRATEGY: z
    .enum(['in-memory-single-instance', 'external-shared'])
    .default('in-memory-single-instance'),
  /**
   * Abuse protection for the unauthenticated auth endpoints (login/register),
   * keyed by client IP per route. Conservative default: 10 attempts / 60s / IP.
   */
  AUTH_RATE_LIMIT_MAX: z.coerce.number().int().positive().default(10),
  AUTH_RATE_LIMIT_WINDOW_MS: z.coerce.number().int().positive().default(60_000),
  /**
   * Whether a trusted reverse proxy sits in front of the API. ONLY enable this
   * when a proxy you control sets X-Forwarded-For; otherwise clients could
   * spoof their IP. When false (default) the API uses the raw socket address
   * and ignores X-Forwarded-For entirely.
   */
  TRUST_PROXY: z
    .enum(['true', 'false'])
    .default('false')
    .transform((v) => v === 'true'),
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

  // The shared-store (distributed) limiter is not implemented. Refuse to start
  // if it is selected, rather than silently degrading to the per-replica
  // in-memory counter. This keeps multi-instance production honest: you cannot
  // claim a distributed rate limit that the server cannot actually enforce.
  if (env.MENTOR_RATE_LIMIT_STRATEGY === 'external-shared') {
    throw new Error(
      'MENTOR_RATE_LIMIT_STRATEGY="external-shared" is not implemented. Wire a ' +
        'shared rate-limit store (e.g. Redis) before selecting it, or set ' +
        '"in-memory-single-instance" and run exactly one API instance.',
    );
  }

  return env;
}
