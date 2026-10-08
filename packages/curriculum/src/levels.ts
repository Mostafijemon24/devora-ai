import type { Difficulty, LocalizedText, Skill } from '@devora/shared';

/** High-level skill tracks that group the 32 curriculum levels. */
export const SKILLS: Skill[] = [
  { id: 'foundations', slug: 'foundations', name: { bn: 'ফাউন্ডেশন', en: 'Foundations' } },
  { id: 'frontend', slug: 'frontend', name: { bn: 'ফ্রন্টএন্ড', en: 'Frontend' } },
  { id: 'javascript', slug: 'javascript', name: { bn: 'জাভাস্ক্রিপ্ট', en: 'JavaScript' } },
  { id: 'tooling', slug: 'tooling', name: { bn: 'টুলিং', en: 'Tooling' } },
  { id: 'react', slug: 'react', name: { bn: 'রিয়্যাক্ট', en: 'React' } },
  { id: 'backend', slug: 'backend', name: { bn: 'ব্যাকএন্ড', en: 'Backend' } },
  { id: 'database', slug: 'database', name: { bn: 'ডেটাবেজ', en: 'Database' } },
  { id: 'quality', slug: 'quality', name: { bn: 'কোয়ালিটি', en: 'Quality' } },
  { id: 'nextjs', slug: 'nextjs', name: { bn: 'নেক্সট.জেএস', en: 'Next.js' } },
  { id: 'mobile', slug: 'mobile', name: { bn: 'মোবাইল', en: 'Mobile' } },
];

export interface LevelMeta {
  level: number;
  slug: string;
  skillId: string;
  title: LocalizedText;
  summary: LocalizedText;
  difficulty: Difficulty;
  estimatedMinutes: number;
}

/**
 * The full 0..31 curriculum roadmap (Section 6).
 * This is the canonical, data-driven source — it is seeded into the DB
 * and consumed by the Learn screen; it is never hardcoded in components.
 */
export const LEVELS: LevelMeta[] = [
  {
    level: 0,
    slug: 'developer-foundations',
    skillId: 'foundations',
    title: { bn: 'ডেভেলপার ফাউন্ডেশন', en: 'Developer Foundations' },
    summary: {
      bn: 'ওয়েবসাইট কীভাবে কাজ করে, browser, server, HTTP, frontend vs backend — একদম শুরু থেকে।',
      en: 'How websites work: browser, server, HTTP, frontend vs backend — from scratch.',
    },
    difficulty: 'beginner',
    estimatedMinutes: 180,
  },
  {
    level: 1,
    slug: 'html',
    skillId: 'frontend',
    title: { bn: 'HTML', en: 'HTML' },
    summary: {
      bn: 'Semantic HTML, forms, accessibility ও SEO দিয়ে ওয়েব পেজের কাঠামো তৈরি।',
      en: 'Structure web pages with semantic HTML, forms, accessibility and SEO.',
    },
    difficulty: 'beginner',
    estimatedMinutes: 300,
  },
  {
    level: 2,
    slug: 'css',
    skillId: 'frontend',
    title: { bn: 'CSS', en: 'CSS' },
    summary: {
      bn: 'Box model, Flexbox, Grid, animation — পেজ সুন্দর করে সাজানো।',
      en: 'Box model, Flexbox, Grid, animations — style pages beautifully.',
    },
    difficulty: 'easy',
    estimatedMinutes: 420,
  },
  {
    level: 3,
    slug: 'responsive-design',
    skillId: 'frontend',
    title: { bn: 'রেসপনসিভ ডিজাইন', en: 'Responsive Design' },
    summary: {
      bn: 'Mobile-first, breakpoints, fluid layout — সব স্ক্রিনে নিখুঁত UI।',
      en: 'Mobile-first, breakpoints, fluid layouts — perfect UI on every screen.',
    },
    difficulty: 'easy',
    estimatedMinutes: 240,
  },
  {
    level: 4,
    slug: 'tailwind-css',
    skillId: 'frontend',
    title: { bn: 'Tailwind CSS', en: 'Tailwind CSS' },
    summary: {
      bn: 'Utility-first CSS দিয়ে দ্রুত, consistent ও reusable UI।',
      en: 'Build fast, consistent, reusable UI with utility-first CSS.',
    },
    difficulty: 'easy',
    estimatedMinutes: 240,
  },
  {
    level: 5,
    slug: 'javascript',
    skillId: 'javascript',
    title: { bn: 'জাভাস্ক্রিপ্ট', en: 'JavaScript' },
    summary: {
      bn: 'ভ্যারিয়েবল থেকে closure, array methods ও modern JS — সবচেয়ে গভীর অংশ।',
      en: 'From variables to closures, array methods and modern JS — the deepest section.',
    },
    difficulty: 'medium',
    estimatedMinutes: 900,
  },
  {
    level: 6,
    slug: 'dom',
    skillId: 'javascript',
    title: { bn: 'DOM', en: 'DOM' },
    summary: {
      bn: 'querySelector, events, delegation দিয়ে পেজ interactive করা।',
      en: 'Make pages interactive with querySelector, events and delegation.',
    },
    difficulty: 'medium',
    estimatedMinutes: 300,
  },
  {
    level: 7,
    slug: 'async-javascript',
    skillId: 'javascript',
    title: { bn: 'অ্যাসিনক্রোনাস জাভাস্ক্রিপ্ট', en: 'Asynchronous JavaScript' },
    summary: {
      bn: 'Callbacks, promises, async/await ও event loop গভীরভাবে।',
      en: 'Callbacks, promises, async/await and the event loop in depth.',
    },
    difficulty: 'hard',
    estimatedMinutes: 300,
  },
  {
    level: 8,
    slug: 'rest-api',
    skillId: 'javascript',
    title: { bn: 'REST API', en: 'REST API' },
    summary: {
      bn: 'HTTP methods, status codes, JSON ও CORS দিয়ে API ব্যবহার।',
      en: 'Use APIs with HTTP methods, status codes, JSON and CORS.',
    },
    difficulty: 'medium',
    estimatedMinutes: 240,
  },
  {
    level: 9,
    slug: 'debugging',
    skillId: 'tooling',
    title: { bn: 'ডিবাগিং', en: 'Debugging' },
    summary: {
      bn: 'DevTools, breakpoints ও error analysis — AI উত্তর না দিয়ে শেখাবে।',
      en: 'DevTools, breakpoints and error analysis — AI teaches instead of answering.',
    },
    difficulty: 'medium',
    estimatedMinutes: 180,
  },
  {
    level: 10,
    slug: 'git-github',
    skillId: 'tooling',
    title: { bn: 'Git ও GitHub', en: 'Git & GitHub' },
    summary: {
      bn: 'Commit, branch, merge, pull request ও conflict resolution।',
      en: 'Commits, branches, merges, pull requests and conflict resolution.',
    },
    difficulty: 'medium',
    estimatedMinutes: 240,
  },
  {
    level: 11,
    slug: 'typescript',
    skillId: 'tooling',
    title: { bn: 'TypeScript', en: 'TypeScript' },
    summary: {
      bn: 'Types, interfaces, generics ও type narrowing দিয়ে নিরাপদ কোড।',
      en: 'Safer code with types, interfaces, generics and type narrowing.',
    },
    difficulty: 'hard',
    estimatedMinutes: 300,
  },
  {
    level: 12,
    slug: 'react',
    skillId: 'react',
    title: { bn: 'React', en: 'React' },
    summary: {
      bn: 'JSX, components, props, state ও composition।',
      en: 'JSX, components, props, state and composition.',
    },
    difficulty: 'hard',
    estimatedMinutes: 420,
  },
  {
    level: 13,
    slug: 'react-hooks',
    skillId: 'react',
    title: { bn: 'React Hooks', en: 'React Hooks' },
    summary: {
      bn: 'useState, useEffect, useMemo — কেন, কখন ও কখন নয়।',
      en: 'useState, useEffect, useMemo — why, when and when not.',
    },
    difficulty: 'hard',
    estimatedMinutes: 360,
  },
  {
    level: 14,
    slug: 'react-architecture',
    skillId: 'react',
    title: { bn: 'React আর্কিটেকচার', en: 'React Architecture' },
    summary: {
      bn: 'Composition, state lifting, context ও feature-based structure।',
      en: 'Composition, state lifting, context and feature-based structure.',
    },
    difficulty: 'hard',
    estimatedMinutes: 300,
  },
  {
    level: 15,
    slug: 'routing',
    skillId: 'react',
    title: { bn: 'রাউটিং', en: 'Routing' },
    summary: {
      bn: 'Nested, dynamic ও protected routes, lazy loading।',
      en: 'Nested, dynamic and protected routes, lazy loading.',
    },
    difficulty: 'medium',
    estimatedMinutes: 180,
  },
  {
    level: 16,
    slug: 'forms',
    skillId: 'react',
    title: { bn: 'ফর্ম', en: 'Forms' },
    summary: {
      bn: 'Controlled forms, validation, React Hook Form ও Zod।',
      en: 'Controlled forms, validation, React Hook Form and Zod.',
    },
    difficulty: 'medium',
    estimatedMinutes: 240,
  },
  {
    level: 17,
    slug: 'state-management',
    skillId: 'react',
    title: { bn: 'স্টেট ম্যানেজমেন্ট', en: 'State Management' },
    summary: {
      bn: 'Context, Zustand ও Redux Toolkit — কখন কোনটি।',
      en: 'Context, Zustand and Redux Toolkit — when to use each.',
    },
    difficulty: 'hard',
    estimatedMinutes: 240,
  },
  {
    level: 18,
    slug: 'server-state',
    skillId: 'react',
    title: { bn: 'সার্ভার স্টেট / API', en: 'Server State / API' },
    summary: {
      bn: 'TanStack Query, caching, invalidation ও optimistic updates।',
      en: 'TanStack Query, caching, invalidation and optimistic updates.',
    },
    difficulty: 'hard',
    estimatedMinutes: 300,
  },
  {
    level: 19,
    slug: 'authentication',
    skillId: 'backend',
    title: { bn: 'অথেনটিকেশন', en: 'Authentication' },
    summary: {
      bn: 'Login, tokens, refresh, role-based access ও security।',
      en: 'Login, tokens, refresh, role-based access and security.',
    },
    difficulty: 'hard',
    estimatedMinutes: 300,
  },
  {
    level: 20,
    slug: 'backend',
    skillId: 'backend',
    title: { bn: 'ব্যাকএন্ড', en: 'Backend' },
    summary: {
      bn: 'Node.js, Express/NestJS, controllers, services ও middleware।',
      en: 'Node.js, Express/NestJS, controllers, services and middleware.',
    },
    difficulty: 'hard',
    estimatedMinutes: 480,
  },
  {
    level: 21,
    slug: 'database',
    skillId: 'database',
    title: { bn: 'ডেটাবেজ', en: 'Database' },
    summary: {
      bn: 'SQL, PostgreSQL, relationships, indexes ও transactions।',
      en: 'SQL, PostgreSQL, relationships, indexes and transactions.',
    },
    difficulty: 'hard',
    estimatedMinutes: 420,
  },
  {
    level: 22,
    slug: 'fullstack-architecture',
    skillId: 'backend',
    title: { bn: 'ফুল-স্ট্যাক আর্কিটেকচার', en: 'Full-Stack Architecture' },
    summary: {
      bn: 'Client → API → auth → logic → DB; design, security ও scalability।',
      en: 'Client → API → auth → logic → DB; design, security and scalability.',
    },
    difficulty: 'expert',
    estimatedMinutes: 300,
  },
  {
    level: 23,
    slug: 'testing',
    skillId: 'quality',
    title: { bn: 'টেস্টিং', en: 'Testing' },
    summary: {
      bn: 'Unit, component, integration ও E2E — Vitest, RTL, Playwright।',
      en: 'Unit, component, integration and E2E — Vitest, RTL, Playwright.',
    },
    difficulty: 'hard',
    estimatedMinutes: 300,
  },
  {
    level: 24,
    slug: 'performance',
    skillId: 'quality',
    title: { bn: 'পারফরম্যান্স', en: 'Performance' },
    summary: {
      bn: 'Core Web Vitals, lazy loading, code splitting ও rendering optimization।',
      en: 'Core Web Vitals, lazy loading, code splitting and rendering optimization.',
    },
    difficulty: 'hard',
    estimatedMinutes: 240,
  },
  {
    level: 25,
    slug: 'security',
    skillId: 'quality',
    title: { bn: 'সিকিউরিটি', en: 'Security' },
    summary: {
      bn: 'XSS, CSRF, CORS, CSP, secrets ও OWASP basics।',
      en: 'XSS, CSRF, CORS, CSP, secrets and OWASP basics.',
    },
    difficulty: 'expert',
    estimatedMinutes: 240,
  },
  {
    level: 26,
    slug: 'nextjs',
    skillId: 'nextjs',
    title: { bn: 'Next.js', en: 'Next.js' },
    summary: {
      bn: 'App Router, server components, data fetching, SEO ও server actions।',
      en: 'App Router, server components, data fetching, SEO and server actions.',
    },
    difficulty: 'expert',
    estimatedMinutes: 480,
  },
  {
    level: 27,
    slug: 'mobile-development',
    skillId: 'mobile',
    title: { bn: 'মোবাইল ডেভেলপমেন্ট', en: 'Mobile Development' },
    summary: {
      bn: 'React Native + Expo — View, Text, FlatList, StyleSheet ও flexbox।',
      en: 'React Native + Expo — View, Text, FlatList, StyleSheet and flexbox.',
    },
    difficulty: 'hard',
    estimatedMinutes: 420,
  },
  {
    level: 28,
    slug: 'mobile-navigation',
    skillId: 'mobile',
    title: { bn: 'মোবাইল নেভিগেশন', en: 'Mobile Navigation' },
    summary: {
      bn: 'Stack, tab, drawer, nested navigation ও deep linking।',
      en: 'Stack, tab, drawer, nested navigation and deep linking.',
    },
    difficulty: 'medium',
    estimatedMinutes: 180,
  },
  {
    level: 29,
    slug: 'native-features',
    skillId: 'mobile',
    title: { bn: 'নেটিভ ফিচার', en: 'Native Features' },
    summary: {
      bn: 'Camera, location, permissions, push notifications ও biometrics।',
      en: 'Camera, location, permissions, push notifications and biometrics.',
    },
    difficulty: 'hard',
    estimatedMinutes: 300,
  },
  {
    level: 30,
    slug: 'mobile-storage',
    skillId: 'mobile',
    title: { bn: 'মোবাইল স্টোরেজ', en: 'Mobile Storage' },
    summary: {
      bn: 'AsyncStorage, secure storage, offline storage ও caching।',
      en: 'AsyncStorage, secure storage, offline storage and caching.',
    },
    difficulty: 'medium',
    estimatedMinutes: 180,
  },
  {
    level: 31,
    slug: 'mobile-production',
    skillId: 'mobile',
    title: { bn: 'মোবাইল প্রোডাকশন', en: 'Mobile Production' },
    summary: {
      bn: 'APK/AAB, signing, Play Store ও App Store deployment।',
      en: 'APK/AAB, signing, Play Store and App Store deployment.',
    },
    difficulty: 'expert',
    estimatedMinutes: 300,
  },
];

export const TOTAL_LEVELS = LEVELS.length;
