# syntax=docker/dockerfile:1
#
# Devora AI — API (staging) image.
# Build context is the repo ROOT (pnpm workspace). Runs the NestJS API via tsx
# and applies Prisma migrations on start. Secrets are provided ONLY at runtime
# via environment variables — never baked into the image.
FROM node:20-alpine

# Prisma engines need openssl + glibc-compat on Alpine.
RUN apk add --no-cache openssl libc6-compat \
  && corepack enable \
  && corepack prepare pnpm@11.21.0 --activate

WORKDIR /app

# Copy the whole workspace (see .dockerignore for exclusions) and install only
# the API workspace + its dependencies (includes @devora/shared).
COPY . .
RUN pnpm install --frozen-lockfile --filter @devora/api...
RUN pnpm --filter @devora/api run prisma:generate

ENV NODE_ENV=production
WORKDIR /app/apps/api
EXPOSE 4000

# Apply pending migrations, then start. `loadEnv` fail-fast validation runs at
# boot, so a misconfigured environment refuses to start rather than degrading.
CMD ["sh", "-c", "pnpm exec prisma migrate deploy && pnpm start"]
