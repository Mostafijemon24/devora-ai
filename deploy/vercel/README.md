# Devora AI — Vercel + Neon + Upstash staging deployment

Primary deployment target for the Devora AI API. The Expo/React Native app is
built and released separately (Vercel hosts only the API).

> Status: the **code** is prepared and tested for this architecture. The actual
> deploy is **credential-gated** — it requires Vercel, Neon, and Upstash
> accounts plus the Git repo on a provider Vercel can import. Nothing here has
> been deployed yet; do not treat any gate as PASS until verified on the real
> deployed URL.

## Architecture

```
Expo app ──HTTPS──> Vercel Function (NestJS, apps/api/src/main.ts)
                         │
                         ├─ Neon PostgreSQL (pooled URL at runtime; direct URL for migrations)
                         └─ Upstash Redis (shared fixed-window rate limiting)
```

- NestJS deploys to Vercel with **zero config**: Vercel detects
  `apps/api/src/main.ts` and runs it as a single auto-scaling Function.
- No long-running process, local disk, or in-memory cross-request state is
  relied upon: rate-limit counters live in Upstash, data in Neon.

## 0. Required access (if missing, deployment is BLOCKED)

1. The Git repository on a host Vercel can import (GitHub/GitLab/Bitbucket).
   This repo currently has **no git remote** — push it first (history intact).
2. A **Vercel** account/team able to create a project.
3. A **Neon** (or approved managed Postgres) account for an isolated staging DB.
4. An **Upstash** account for a staging Redis database.

## 1. Push the repo (history preserved)

```bash
git remote add origin <your-repo-url>
git push -u origin main
```

## 2. Create the Vercel project (monorepo settings)

In the Vercel dashboard → New Project → import the repo, then set:

- **Root Directory:** `apps/api`
- **Include files outside of the Root Directory in the Build Step:** ENABLED
  (so the pnpm workspace root, lockfile, and `packages/shared` are available).
- **Framework Preset:** NestJS (auto-detected) — leave Build/Output empty.
- **Install Command:** default (`pnpm install`). The API's `postinstall` runs
  `prisma generate`, so the Prisma client is generated during install — no
  custom build command is needed.
- Node version: 20.x.

Entry point is `apps/api/src/main.ts` (already present; calls `app.listen`).
Routes are served under the global prefix `/api` (e.g. `/api/health`).

## 3. Provision managed PostgreSQL (Neon)

1. Create a dedicated **staging** project/database (never reuse production).
2. Copy BOTH connection strings:
   - Pooled (`-pooler` host, `?sslmode=require&pgbouncer=true`) → `DATABASE_URL`
   - Direct (non-pooler host, `?sslmode=require`) → `DIRECT_DATABASE_URL`
3. Backups: Neon provides automatic history/point-in-time restore on its paid
   tiers; verify the retention window for your plan and document the restore
   procedure (Neon console → Restore). For logical backups you can also run
   `pg_dump "$DIRECT_DATABASE_URL"` on a trusted machine.

## 4. Provision Upstash Redis

1. Create a dedicated **staging** Redis database.
2. Copy `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN`.

## 5. Configure environment variables (Vercel → Settings → Environment Variables)

Use `deploy/vercel/.env.staging.example` as the inventory. Set every non-commented
key. Keep `AI_PROVIDER=mock` for the first deploy. Do NOT commit `.env` files or
paste secrets into chat.

`loadEnv` fails the boot (the Function errors) if config is missing/unsafe:
production without `DB_DRIVER=postgres`, the default JWT secret, `external-shared`
without Upstash creds, or a live provider without a global spend ceiling.

## 6. Controlled migration (never on cold start)

The app does NOT migrate on boot. Run migrations deliberately from a trusted
machine (or a CI step) against the DIRECT URL:

```bash
cd apps/api
DIRECT_DATABASE_URL="<neon direct url>" DATABASE_URL="<neon direct url>" \
  pnpm prisma migrate deploy
# verify:
DIRECT_DATABASE_URL="<neon direct url>" DATABASE_URL="<neon direct url>" \
  pnpm prisma migrate status
```

## 7. First deploy (mock AI) + verification against the real URL

Deploy via Git push (or `vercel deploy`). Then verify the live URL — set BASE to
the deployment URL (NOT including `/api`):

```bash
BASE=https://<your-staging>.vercel.app

# Health
curl -fsS "$BASE/api/health" && echo OK

# Full gate smoke (health, 401 auth, authed 2xx, per-user 429, auth-abuse 429):
deploy/staging/smoke.sh "$BASE"
```

`deploy/staging/smoke.sh` is backend-agnostic (keys off `$BASE/api/...`), so it
validates the Vercel deployment as-is. Because the limiter is Upstash-backed,
the 429 gates exercise the REAL distributed limiter.

Also verify persistence survives a redeploy: register a user, redeploy, then log
in with the same credentials (data must persist in Neon, not instance memory).

## 8. Mobile staging build (no secrets in the bundle)

The app reads the backend URL from `extra.apiBaseUrl` (see `apps/mobile/app.config.js`),
injected from `DEVORA_API_BASE_URL` at build time. The base URL is the Vercel
domain WITHOUT `/api` (the client appends `/api/...`). Only a URL is injected —
never a key.

```bash
DEVORA_API_BASE_URL=https://<your-staging>.vercel.app \
  pnpm --filter @devora/mobile exec expo config --type public --json | grep apiBaseUrl
```

## 9. Before enabling live paid AI

Keep `AI_PROVIDER=mock` until ALL of these are verified on the deployed URL:
instance topology handled (Upstash shared limiter — done in code), distributed
user + IP rate limiting (429 gates), auth abuse protection, DB persistence, and
the global spend controls below.

Then set `AI_PROVIDER=openai`, `AI_API_KEY`, and the REQUIRED
`AI_GLOBAL_REQUEST_CEILING` (plus optional alert ratio/webhook). The app fails
closed at the ceiling and fires a one-shot budget alert. NOTE: the global
ceiling is an APPLICATION-side usage cap, counted per instance window in-process
— it is NOT a provider billing guarantee. Also set a hard spend limit in the AI
provider's own billing dashboard.

## Release gates

| Gate | How to verify | Status until deployed |
|---|---|---|
| Vercel build & deploy | Import succeeds, `/api/health` 200 | NOT RUN |
| Neon connection & migrations | `prisma migrate status` clean on direct URL | NOT RUN |
| Upstash distributed limiting | 429 gates in `smoke.sh` on the live URL | NOT RUN (code PASS) |
| Auth & user isolation | register/login persist; per-user limits separate | NOT RUN (code PASS) |
| Mock-mode mentor integration | authed mentor returns 2xx | NOT RUN (code PASS) |
| Global usage/spend controls | ceiling fail-closed + alert | PASS (code) / NOT RUN (live) |
| Mobile staging API integration | `expo config` resolves apiBaseUrl | PASS (resolves) |
| Live AI integration | only after the above, deliberately enabled | NOT RUN |
