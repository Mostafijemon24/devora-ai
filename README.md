# Devora AI

**Bilingual (বাংলা ↔ English) AI-powered Full-Stack Developer Mentor** — a mobile learning
platform that takes a learner from absolute beginner to professional full-stack developer
through structured lessons, interactive practice, projects, and a context-aware AI mentor.

This is **not** a video/course app. It is an AI mentor + interactive coding academy +
personalized learning system.

## Monorepo layout

```text
devora-ai/
├── apps/
│   └── mobile/          # Expo (SDK 57) + Expo Router + TypeScript app
├── packages/
│   ├── shared/          # Zod schemas + TS types (AI contracts, curriculum, progress)
│   └── curriculum/      # Data-driven 32-level curriculum (bn + en content)
├── turbo.json           # Turborepo task pipeline
└── pnpm-workspace.yaml
```

## Tech stack

| Layer | Choice |
| --- | --- |
| Mobile | React Native + Expo (SDK 57), Expo Router, TypeScript (strict) |
| State | Zustand + TanStack Query |
| Styling | Token-based design system (`src/theme`) with Light/Dark/System |
| i18n | Custom bn/en dictionary + `LocalizedText` content |
| Shared logic | Zod schemas validated at runtime (`@devora/shared`) |
| Backend _(later phase)_ | NestJS + PostgreSQL + Drizzle |
| AI _(later phase)_ | Provider-agnostic server-side adapter (keys never on client) |

## Getting started

```bash
pnpm install          # install all workspaces
pnpm mobile           # start the Expo dev server
# then press: a (Android) · i (iOS) · w (web)
```

## Quality gates

```bash
pnpm typecheck        # tsc across all packages
pnpm test             # vitest (shared + curriculum)
pnpm lint             # eslint + expo lint
```

Build/bundle check (no device required):

```bash
cd apps/mobile && npx expo export --platform android
```

## Roadmap (phased build)

Phase 1 ✅ Architecture + monorepo + design system + curriculum engine skeleton
→ 2 Auth · 3 Onboarding · 4 Curriculum content · 5 Lessons · 6 Quiz · 7 Practice
· 8 Projects · 9 AI Mentor · 10 Progress/Mastery · 11 Offline · 12 Notifications
· 13 Admin · 14 Testing · 15 Hardening · 16 Release.

See the in-app `Phase N` badges for features scheduled in later phases.
