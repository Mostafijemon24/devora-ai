# Devora AI — Staging Deployment Runbook (Hostinger VPS — RETIRED as primary)

> **Note:** The primary staging/deploy target is now **Vercel + Neon PostgreSQL
> + Upstash Redis** — see [`deploy/vercel/README.md`](../vercel/README.md). These
> Hostinger VPS artifacts are kept for reference and the self-hosted fallback;
> they are NOT the recommended path. Do not modify any live Hostinger/Avonix
> resource.

Deploy an **isolated** staging environment (API + PostgreSQL) that runs the AI
provider in **mock mode**. It is designed to coexist with other services on a
shared VPS (e.g. Avonix): dedicated project/network/volume/container names, DB
not exposed to the host, API bound to `127.0.0.1` only, and no binding of
80/443 (the host's existing reverse proxy forwards the Devora subdomain).

> Do not enable a live/paid AI provider or deploy to production until the gates
> at the bottom are satisfied.

## 0. Architecture

```
Internet ──TLS──▶ host reverse proxy (existing)
                      └─ vhost: staging-api.<your-domain>
                             └─▶ 127.0.0.1:${DEVORA_STAGING_PORT}  (devora-staging-api)
                                      └─ internal net ─▶ devora-staging-db (PostgreSQL, not exposed)
Mobile app (staging build) ──HTTPS──▶ staging-api.<your-domain>/api/...
```

## 1. Required access (confirm before starting)

- [ ] SSH access to the host (or container-platform credentials).
- [ ] Docker + Docker Compose v2 installed on the host.
- [ ] A **subdomain** for staging (e.g. `staging-api.<domain>`) and DNS A/AAAA
      record pointing to the host — **separate from Avonix domains**.
- [ ] Ability to add a vhost to the host's existing reverse proxy + issue a TLS
      cert for the subdomain.

## 2. Configure

```bash
cp deploy/staging/.env.staging.example deploy/staging/.env
# Fill with UNIQUE values; generate secrets with: openssl rand -base64 48
#   - POSTGRES_* (separate DB/user/password from every other service)
#   - JWT_SECRET (strong; NOT the dev default)
#   - DEVORA_STAGING_PORT (a free localhost port)
```

## 3. Build & start (migrations run automatically on boot)

```bash
docker compose -p devora-staging \
  -f deploy/staging/docker-compose.staging.yml up -d --build

# The API entrypoint runs `prisma migrate deploy` then starts. Watch it:
docker compose -p devora-staging -f deploy/staging/docker-compose.staging.yml logs -f api
```

Env fail-safe: the API refuses to start if `DB_DRIVER` is not `postgres` in
production, if `DATABASE_URL` is missing, if `JWT_SECRET` is the dev default, or
if a live AI provider has no `AI_GLOBAL_REQUEST_CEILING`.

## 4. Health & smoke (against the running server)

```bash
PORT=$(grep DEVORA_STAGING_PORT deploy/staging/.env | cut -d= -f2)
curl -fsS http://127.0.0.1:$PORT/api/health            # -> 200

# Register -> capture token -> authenticated mentor request
curl -fsS -X POST http://127.0.0.1:$PORT/api/auth/register \
  -H 'content-type: application/json' \
  -d '{"name":"Staging Tester","email":"stg@example.com","password":"supersecret1","confirmPassword":"supersecret1"}'

# Expect: 401 without token, 201 with a valid token, 429 after exceeding the
# per-user mentor limit, and 429 after exceeding the per-IP login limit.
```

(Automated equivalent, local: `pnpm --filter @devora/api exec tsx test/scripts/running-server-check.mts` → 9/9.)

## 5. Host reverse-proxy vhost (terminate TLS; forward to the localhost port)

**nginx** (`/etc/nginx/sites-available/devora-staging.conf`):

```nginx
server {
    server_name staging-api.<your-domain>;
    location / {
        proxy_pass http://127.0.0.1:4801;      # match DEVORA_STAGING_PORT
        proxy_set_header Host $host;
        proxy_set_header X-Forwarded-For $remote_addr;   # single, trusted hop
        proxy_set_header X-Forwarded-Proto $scheme;
    }
    # TLS via certbot:  certbot --nginx -d staging-api.<your-domain>
    listen 443 ssl;
}
```

**Caddy** (add a block to the existing Caddyfile — do NOT start a second Caddy):

```caddy
staging-api.<your-domain> {
    reverse_proxy 127.0.0.1:4801      # match DEVORA_STAGING_PORT
}
```

> The proxy must set `X-Forwarded-For` itself and strip any client-supplied
> value; `TRUST_PROXY=true` then makes the auth rate limiter key on the real
> client IP.

## 6. Persistence, restart, isolation, backup/restore

```bash
# Data survives restart (named volume devora_staging_pgdata):
docker compose -p devora-staging -f deploy/staging/docker-compose.staging.yml restart
# re-login with the same user -> still works; a second user sees only its own data.

# Backup / restore:
docker exec devora-staging-db pg_dump -U "$POSTGRES_USER" "$POSTGRES_DB" > devora_staging_$(date +%F).sql
cat devora_staging_YYYY-MM-DD.sql | docker exec -i devora-staging-db psql -U "$POSTGRES_USER" -d "$POSTGRES_DB"

# Recover from a crash (compose restarts unhealthy containers automatically):
docker compose -p devora-staging -f deploy/staging/docker-compose.staging.yml up -d
```

## 7. Confirm API instance count (rate-limit correctness gate)

```bash
docker compose -p devora-staging -f deploy/staging/docker-compose.staging.yml ps
# Exactly ONE `devora-staging-api` replica + a single Node process inside it:
docker exec devora-staging-api sh -c "ps -eo pid,comm | grep -E 'node|tsx' | grep -v grep"
```

If more than one instance/worker can serve requests, the in-process mentor/auth
limiters and the AI budget are per-replica — implement a shared store (Redis)
before any public/paid traffic (`MENTOR_RATE_LIMIT_STRATEGY=external-shared`
currently fails fast by design).

## 8. Live AI smoke (ONLY after the above pass, and only if authorized)

Set in `.env`: `AI_PROVIDER=openai`, `AI_API_KEY=...` (server-side only),
`AI_GLOBAL_REQUEST_CEILING=<small>` for the smoke, then redeploy. Verify a few
authenticated requests succeed, the per-user 429 still triggers, the global
budget 503 (`ai_unavailable`) triggers at the ceiling, and a provider failure
returns 502 (`ai_provider_error`) without leaking internals.

## 9. Mobile staging build (no secrets in the bundle)

The app reads the backend URL from `extra.apiBaseUrl` (see `app.config.js`),
injected from `DEVORA_API_BASE_URL` at build time. (Bare `EXPO_PUBLIC_*` does
NOT inline in this project — there is no babel-preset-expo env plugin.)

```bash
# Confirm the config resolves the staging URL:
DEVORA_API_BASE_URL=https://staging-api.<your-domain> \
  pnpm --filter @devora/mobile exec expo config --type public --json | grep apiBaseUrl

# A real device build embeds that config (EAS/prebuild). Secret check on a JS export:
rg -a -o "sk-[A-Za-z0-9]{16,}" /tmp/stg 2>/dev/null || echo "no provider key values"
```

`extra.apiBaseUrl` is embedded via the app manifest at native build time, so an
`expo export` JS bundle will not contain the URL — verify the URL with
`expo config` (above) and confirm the real client flow on a device build.

## Gate status (update as you execute on the real host)

| Gate | Status |
|---|---|
| Deployment artifacts prepared (Dockerfile, compose, env, runbook) | PASS |
| Host access / credentials present in this environment | BLOCKED (no SSH/VPS/DNS here) |
| Staging API + PostgreSQL running | NOT RUN |
| Migrations applied on the running DB | NOT RUN |
| register/login/bearer-auth/mentor-authz/rate-limits verified on the server | NOT RUN |
| HTTPS via host proxy | NOT RUN |
| Instance count confirmed = 1 | NOT RUN |
| AI spend ceiling + alert wired (code) | PASS |
| Live AI smoke with cost controls | NOT RUN (mock only) |
| Mobile staging build + secret scan | NOT RUN |
