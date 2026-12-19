<p align="center">
  <img src=".github/assets/banner.jpg" alt="Devora AI — a bilingual Bangla and English AI mentor that takes learners from zero to full-stack" width="100%">
</p>

<h1 align="center">Devora AI</h1>

<p align="center">
  <b>A bilingual (বাংলা ↔ English) AI mentor that takes a learner from absolute beginner to professional full-stack developer.</b>
</p>

<p align="center">
  <a href="https://github.com/Mostafijemon24/devora-ai/actions/workflows/ci.yml"><img src="https://github.com/Mostafijemon24/devora-ai/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <img src="https://img.shields.io/badge/Expo-SDK%2057-000020?logo=expo" alt="Expo SDK 57">
  <img src="https://img.shields.io/badge/React%20Native-TypeScript-61DAFB?logo=react&logoColor=black" alt="React Native and TypeScript">
  <img src="https://img.shields.io/badge/API-NestJS%20%2B%20Prisma-E0234E?logo=nestjs" alt="NestJS and Prisma">
  <img src="https://img.shields.io/badge/monorepo-pnpm%20%2B%20Turborepo-F69220?logo=pnpm&logoColor=white" alt="pnpm and Turborepo">
  <img src="https://img.shields.io/badge/tests-262%20passing-brightgreen" alt="262 tests passing">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-proprietary-red" alt="Proprietary licence"></a>
</p>

<p align="center">
  <a href="#what-makes-it-different">Why Devora</a> ·
  <a href="#architecture">Architecture</a> ·
  <a href="#getting-started">Getting started</a> ·
  <a href="#quality-gates">Quality gates</a> ·
  <a href="#roadmap">Roadmap</a>
</p>

---

## What makes it different

Devora is **not** a video course app. It is an AI mentor, an interactive coding academy and a personalised learning system in one:

- **Bilingual by design** — every lesson, quiz and mentor reply works in Bangla and English, with `LocalizedText` content rather than machine-translated strings.
- **A 32-level, data-driven curriculum** — skills, modules, lessons, exercises, quizzes and projects defined as validated data in `@devora/curriculum`.
- **A context-aware AI mentor** — the mentor runs server-side behind a budgeted provider and rate limits; API keys never ship to the phone.
- **Real progress tracking** — streaks, skill mastery, spaced-review schedules, bookmarks, notes and achievements.
- **Light, dark and system themes** from a token-based design system.

## Architecture

```text
devora-ai/
├── apps/
│   ├── mobile/          # Expo (SDK 57) + Expo Router + TypeScript app
│   └── api/             # NestJS API: auth, AI mentor proxy, health · Prisma + PostgreSQL
├── packages/
│   ├── shared/          # Zod schemas + TS types shared by app and API (AI contracts, progress)
│   └── curriculum/      # Data-driven 32-level curriculum (bn + en content)
├── deploy/              # staging Docker Compose + smoke test, Vercel notes
├── Dockerfile           # API image (migrations applied on start, secrets only at runtime)
└── turbo.json           # Turborepo task pipeline
```

| Layer | Choice |
| --- | --- |
| Mobile | React Native + Expo SDK 57, Expo Router, TypeScript (strict) |
| State | Zustand + TanStack Query |
| Styling | Token-based design system (`src/theme`) with Light / Dark / System |
| i18n | Custom bn / en dictionary + `LocalizedText` content |
| API | NestJS, bearer-token auth with refresh tokens, rate-limited auth and mentor routes |
| Database | PostgreSQL via Prisma (users, curriculum, progress, mastery, AI conversations) |
| AI | Provider-agnostic adapter (OpenAI provider, mock provider for tests), per-user budget |
| Shared logic | Zod schemas validated at runtime (`@devora/shared`) |

## Getting started

Requirements: Node.js 20+, pnpm 11 (`corepack enable`), and for the API a PostgreSQL database.

```bash
git clone https://github.com/Mostafijemon24/devora-ai.git
cd devora-ai
pnpm install
pnpm mobile          # start the Expo dev server, then press a (Android) · i (iOS) · w (web)
```

Run the API locally:

```bash
pnpm --filter @devora/api run prisma:generate
# set DATABASE_URL (and an AI key, optional — the mock provider is used without one)
pnpm --filter @devora/api dev
```

A staging stack with Docker Compose and a smoke test lives in [`deploy/staging/`](deploy/staging/README.md).

## Quality gates

```bash
pnpm verify          # typecheck + lint + test across every workspace (what CI runs)
pnpm typecheck
pnpm test
pnpm lint
```

Current suite: **262 tests** — 57 curriculum, 92 API and 113 mobile. CI also exports an Android bundle as a smoke test:

```bash
pnpm --filter @devora/mobile exec expo export --platform android
```

## Roadmap

Phase 1 ✅ Architecture, monorepo, design system and curriculum engine
→ 2 Auth · 3 Onboarding · 4 Curriculum content · 5 Lessons · 6 Quiz · 7 Practice · 8 Projects
· 9 AI Mentor · 10 Progress and mastery · 11 Offline · 12 Notifications · 13 Admin · 14 Testing
· 15 Hardening · 16 Release.

The API already ships authentication and the AI mentor proxy, and the data model covers every phase.
In-app `Phase N` badges mark features that are scheduled for a later phase.

## License

Copyright © 2026 Md Mostafijur Rahman. All rights reserved. See [LICENSE](LICENSE).

---

<div align="center">

### Author

**Md Mostafijur Rahman (Mostafij Emon)**<br>
Lead Website Designer &amp; full-stack developer · Dhaka, Bangladesh

[![Portfolio](https://img.shields.io/badge/Portfolio-mostafijemon.com-0D152C?style=flat-square)](https://mostafijemon.com)
[![GitHub](https://img.shields.io/badge/GitHub-Mostafijemon24-181717?style=flat-square&logo=github)](https://github.com/Mostafijemon24)
[![Email](https://img.shields.io/badge/Email-hello%40mostafijemon.com-EA4335?style=flat-square&logo=gmail&logoColor=white)](mailto:hello@mostafijemon.com)

If this project is useful to you, please give it a ⭐. It helps other people find it.

</div>
