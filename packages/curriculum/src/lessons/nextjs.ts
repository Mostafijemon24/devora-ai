import type { Exercise, Lesson, Quiz } from '@devora/shared';

const MODULE = 'nextjs';

/**
 * Level 26 — Next.js (skill: nextjs).
 *
 * Prerequisites: Levels 12-15 (React, Routing), 20-22 (Backend, Full-Stack).
 * Covers the Next.js App Router: what Next.js is, file-based routing, Server vs
 * Client Components, server-side data fetching, Route Handlers, rendering
 * strategies (SSR/SSG/ISR), SEO/metadata, and Server Actions.
 *
 * IMPORTANT accuracy note: Next.js is a React framework for the WEB. This
 * project's own app is built with Expo + React Native + Expo Router for MOBILE,
 * which is a DIFFERENT framework with different APIs. These two are NOT
 * interchangeable — e.g. Next.js "use client"/Server Components and Expo Router
 * are distinct systems. Examples here are Next.js (App Router) APIs, clearly
 * labelled, and are taught as web-framework knowledge, not as the Devora mobile
 * app's architecture.
 *
 * Natural Bangla; technical terms (App Router, Server Component, Client
 * Component, route handler, SSR/SSG/ISR, metadata, Server Action) stay in
 * English.
 */
export const nextjsLessons: Lesson[] = [
  {
    id: 'next.whatis',
    moduleId: MODULE,
    slug: 'what-is-nextjs',
    title: { bn: 'Next.js কী', en: 'What Is Next.js' },
    order: 0,
    difficulty: 'medium',
    estimatedMinutes: 20,
    content: {
      definition: {
        bn: 'Next.js হলো React-এর উপর তৈরি একটি full-stack web framework। এটি React-এ যা নেই তা যোগ করে: file-based routing, server-side rendering, server-এ data fetching, API endpoint (route handler), এবং build/optimization — সব এক জায়গায়। এটি ওয়েব-এর জন্য; mobile-এর জন্য নয়।',
        en: 'Next.js is a full-stack web framework built on top of React. It adds what plain React lacks: file-based routing, server-side rendering, data fetching on the server, API endpoints (route handlers), and build/optimization — all in one place. It is for the web, not for mobile.',
      },
      motivation: {
        bn: 'শুধু React (যেমন Vite) দিয়ে ওয়েব অ্যাপ বানালে routing, SSR, SEO, backend — সব আলাদা করে জোড়া লাগাতে হয়। Next.js এগুলো একীভূত, পরীক্ষিত সমাধান দেয়। তবে মনে রাখা জরুরি: এই Devora অ্যাপটি Expo + React Native (Expo Router) দিয়ে mobile-এর জন্য তৈরি — Next.js তার থেকে আলাদা framework, API বিনিময়যোগ্য নয়।',
        en: 'Building a web app with plain React (e.g. Vite) means stitching routing, SSR, SEO and backend together yourself. Next.js gives these as a unified, battle-tested solution. But note: this Devora app is built for mobile with Expo + React Native (Expo Router) — Next.js is a different framework, and the APIs are not interchangeable.',
      },
      analogy: {
        bn: 'React হলো ইঞ্জিন; Next.js হলো সেই ইঞ্জিনের চারপাশে বানানো সম্পূর্ণ গাড়ি (চাকা, স্টিয়ারিং, ড্যাশবোর্ড — routing, SSR, backend)। Expo-ও React ইঞ্জিনের চারপাশে আরেকটি গাড়ি, কিন্তু ভিন্ন রাস্তার (mobile) জন্য — দুই গাড়ির যন্ত্রাংশ এক নয়।',
        en: 'React is the engine; Next.js is a complete car built around that engine (wheels, steering, dashboard — routing, SSR, backend). Expo is also a car built around the React engine, but for a different road (mobile) — the two cars’ parts are not the same.',
      },
      syntax: [
        '// Next.js: React + routing + server + build একসাথে (web)',
        'app/',
        '  layout.tsx   // shared shell',
        '  page.tsx     // "/" route',
        '',
        '// Devora mobile app ≠ Next.js — এটি Expo Router ব্যবহার করে (ভিন্ন API)',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'ধরে নেওয়া Next.js আর Expo/React Native-এর API একই বা বিনিময়যোগ্য। conceptual মিল থাকলেও API আলাদা; প্রতিটি framework-এর নিজস্ব নিয়ম মানুন।',
          en: 'Assuming Next.js and Expo/React Native APIs are the same or interchangeable. Despite conceptual similarity the APIs differ; follow each framework’s own rules.',
        },
        {
          bn: 'Next.js-কে শুধু একটি frontend লাইব্রেরি ভাবা। এটি full-stack framework — এর server-side অংশও (route handler, server component) আছে।',
          en: 'Thinking of Next.js as only a frontend library. It is a full-stack framework — it also has server-side parts (route handlers, server components).',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'next.whatis.quiz',
  },
  {
    id: 'next.routing',
    moduleId: MODULE,
    slug: 'app-router-file-based-routing',
    title: { bn: 'App Router: File-based Routing', en: 'App Router: File-Based Routing' },
    order: 1,
    difficulty: 'hard',
    estimatedMinutes: 26,
    content: {
      definition: {
        bn: 'Next.js App Router-এ routing নির্ধারিত হয় app/ ডিরেক্টরির ফোল্ডার-কাঠামো দিয়ে: প্রতিটি ফোল্ডার একটি route segment, আর তার ভেতরের page.tsx সেই route-এর UI। layout.tsx একাধিক পৃষ্ঠার শেয়ারড shell দেয়, dynamic segment লেখা হয় [param] ফোল্ডার দিয়ে (যেমন app/blog/[slug]/page.tsx)।',
        en: 'In the Next.js App Router, routing is determined by the folder structure inside the app/ directory: each folder is a route segment, and the page.tsx inside it is that route’s UI. layout.tsx provides a shared shell across pages, and a dynamic segment is written with a [param] folder (e.g. app/blog/[slug]/page.tsx).',
      },
      motivation: {
        bn: 'file-based routing route আর কোডের অবস্থান সরাসরি মিলিয়ে দেয় — URL দেখে ফাইল, ফাইল দেখে URL বোঝা সহজ, আলাদা route-config ফাইল লাগে না। layout দিয়ে navbar/footer-এর মতো শেয়ারড UI পুনরাবৃত্তি ছাড়াই থাকে।',
        en: 'File-based routing maps routes directly to code location — it is easy to tell the file from the URL and vice versa, with no separate route-config file. Layouts keep shared UI like a navbar/footer without repetition.',
      },
      analogy: {
        bn: 'app/ ফোল্ডার হলো একটি ভবনের তলা-বিন্যাস: প্রতিটি ঘরের (ফোল্ডার) একটি ঠিকানা (route), আর page.tsx সেই ঘরের ভেতরের আসবাব (UI)। layout হলো প্রতিটি তলায় একই লবি/সিঁড়ি।',
        en: 'The app/ folder is like a building’s floor plan: each room (folder) has an address (route), and page.tsx is the furniture (UI) inside that room. A layout is the same lobby/stairs shared on every floor.',
      },
      syntax: [
        '// Next.js App Router — ফাইল-কাঠামোই route',
        'app/',
        '  layout.tsx            // root shell (সব পৃষ্ঠায়)',
        '  page.tsx              // "/"',
        '  blog/',
        '    page.tsx            // "/blog"',
        '    [slug]/page.tsx     // "/blog/:slug" (dynamic)',
      ].join('\n'),
      basicExample: [
        '// dynamic segment: params থেকে slug',
        'export default function Post({ params }: { params: { slug: string } }) {',
        '  return <article>Post: {params.slug}</article>;',
        '}',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'route-এর UI ফাইলকে page.tsx ছাড়া অন্য নামে রাখা। App Router-এ একটি route-এর পৃষ্ঠা অবশ্যই page.tsx (এবং শেয়ারড shell layout.tsx) হতে হবে।',
          en: 'Naming a route’s UI file something other than page.tsx. In the App Router a route’s page must be page.tsx (and a shared shell is layout.tsx).',
        },
        {
          bn: 'dynamic segment-এর জন্য [param] ফোল্ডার কনভেনশন ভুল করা। dynamic route অবশ্যই bracket ফোল্ডার, যেমন [slug], দিয়ে লিখতে হয়।',
          en: 'Getting the [param] folder convention wrong for dynamic segments. A dynamic route must use a bracket folder, e.g. [slug].',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'next.routing.quiz',
  },
  {
    id: 'next.rsc',
    moduleId: MODULE,
    slug: 'server-and-client-components',
    title: { bn: 'Server ও Client Component', en: 'Server and Client Components' },
    order: 2,
    difficulty: 'hard',
    estimatedMinutes: 26,
    content: {
      definition: {
        bn: 'App Router-এ component ডিফল্টে Server Component — এরা server-এ রান হয়, সরাসরি ডেটা আনতে পারে, এবং browser-এ JavaScript পাঠায় না। interactivity (useState, useEffect, onClick, browser API) দরকার হলে ফাইলের একদম উপরে "use client" লিখে সেটিকে Client Component বানাতে হয়। নিয়ম: যতটা সম্ভব Server Component, interactive পাতা/অংশ Client।',
        en: 'In the App Router, components are Server Components by default — they run on the server, can fetch data directly, and ship no JavaScript to the browser. When you need interactivity (useState, useEffect, onClick, browser APIs) you make it a Client Component by writing "use client" at the very top of the file. The rule: Server Components as much as possible, Client only for interactive parts.',
      },
      motivation: {
        bn: 'Server Component কম JS পাঠায় (দ্রুত load, ভালো performance) এবং secret/ডেটাবেজ নিরাপদে ব্যবহার করতে পারে, কারণ কোডটি browser-এ যায় না। সব কিছু Client বানালে এই সুবিধা হারায়; তাই কোনটি কোথায় চলবে তা বোঝা App Router-এর কেন্দ্রীয় দক্ষতা।',
        en: 'Server Components ship less JS (faster load, better performance) and can safely use secrets/the database, because the code never reaches the browser. Making everything a Client Component loses this; so knowing what runs where is the central skill of the App Router.',
      },
      analogy: {
        bn: 'Server Component হলো রান্নাঘরে তৈরি সাজানো প্লেট (শুধু ফলাফল টেবিলে আসে); Client Component হলো টেবিলে রাখা উপকরণ যা অতিথি নিজে মেশাতে/নাড়তে পারে (interactivity)। গোপন রেসিপি রান্নাঘরেই (server) থাকে।',
        en: 'A Server Component is a plated dish prepared in the kitchen (only the result comes to the table); a Client Component is ingredients on the table the guest can mix/stir themselves (interactivity). The secret recipe stays in the kitchen (server).',
      },
      syntax: [
        '// ডিফল্ট = Server Component (JS browser-এ যায় না, ডেটা সরাসরি)',
        'export default async function Page() {',
        '  const posts = await getPosts(); // server-side',
        '  return <PostList posts={posts} />;',
        '}',
        '',
        '// interactivity দরকার → ফাইলের উপরে "use client"',
        '"use client";',
        'export function LikeButton() { const [n, setN] = useState(0); /* ... */ }',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'একটি Server Component-এ useState/useEffect/onClick ব্যবহার করা, "use client" না দিয়ে — এটি error দেয়। interactive component-এর ফাইলের উপরে "use client" লিখুন।',
          en: 'Using useState/useEffect/onClick in a Server Component without "use client" — this errors. Put "use client" at the top of the interactive component’s file.',
        },
        {
          bn: 'অকারণে সব কিছু "use client" বানানো। এতে বেশি JS পাঠানো হয় ও server-এর সুবিধা হারায়; শুধু interactive অংশ Client রাখুন।',
          en: 'Needlessly making everything "use client". This ships more JS and loses server benefits; keep only interactive parts as Client.',
        },
      ],
    },
    exerciseIds: ['next.rsc.ex1'],
    quizId: 'next.rsc.quiz',
  },
  {
    id: 'next.datafetching',
    moduleId: MODULE,
    slug: 'data-fetching-in-server-components',
    title: { bn: 'Server Component-এ Data Fetching', en: 'Data Fetching in Server Components' },
    order: 3,
    difficulty: 'hard',
    estimatedMinutes: 24,
    content: {
      definition: {
        bn: 'App Router-এ একটি Server Component সরাসরি async হতে পারে এবং render-এর আগেই server-এ data await করতে পারে — client-side useEffect/loading-state ছাড়াই। ডেটাবেজ query বা secret-সহ API call এখানেই নিরাপদ, কারণ এই কোড browser-এ যায় না। ফলে কম JS, দ্রুত প্রথম render, ও সহজ ডেটা-প্রবাহ।',
        en: 'In the App Router a Server Component can be async directly and await data on the server before rendering — without client-side useEffect/loading state. Database queries or API calls with secrets are safe here, because this code never reaches the browser. The result is less JS, a faster first render, and simpler data flow.',
      },
      motivation: {
        bn: 'ক্লাসিক client-side fetch-এ প্রতিটি screen-এ useEffect + loading/error state লিখতে হয় এবং secret ব্যবহার করা যায় না। Server Component-এ সরাসরি await করলে এই boilerplate কমে এবং secret নিরাপদে ব্যবহার করা যায় — এটি Next.js-এর একটি বড় সুবিধা।',
        en: 'Classic client-side fetching needs useEffect + loading/error state on every screen and cannot use secrets. Awaiting directly in a Server Component cuts this boilerplate and lets you use secrets safely — a major Next.js advantage.',
      },
      analogy: {
        bn: 'Server Component data fetching হলো রেস্তোরাঁয় টেবিলে বসার আগেই খাবার প্রস্তুত থাকা: অতিথি বসেই তৈরি প্লেট পান (দ্রুত), রান্নার কাঁচামাল/রেসিপি (secret) কখনো টেবিলে আসে না।',
        en: 'Data fetching in a Server Component is like the food being ready before you sit at the table: the guest gets a finished plate immediately (fast), and the raw ingredients/recipe (secrets) never come to the table.',
      },
      syntax: [
        '// async Server Component — server-এ সরাসরি await',
        'export default async function Dashboard() {',
        '  const stats = await db.getStats(); // ডেটাবেজ/secret নিরাপদ এখানে',
        '  return <StatsView stats={stats} />;',
        '}',
        '// client-side useEffect/loading-state দরকার নেই',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'Server Component-এও ক্লাসিক client-side useEffect + useState দিয়ে fetch করা, যদিও সরাসরি await করা যেত। server-এ আনতে পারলে সেটিই সহজ ও দ্রুত।',
          en: 'Fetching with classic client-side useEffect + useState even in a Server Component, when you could just await directly. When it can be fetched on the server, that is simpler and faster.',
        },
        {
          bn: 'secret-সহ fetch একটি Client Component-এ করা, ফলে key browser-এ ফাঁস হয়। secret-সহ fetch Server Component-এ রাখুন।',
          en: 'Doing a secret-bearing fetch in a Client Component, leaking the key to the browser. Keep secret-bearing fetches in Server Components.',
        },
      ],
    },
    exerciseIds: ['next.datafetching.ex1'],
    quizId: 'next.datafetching.quiz',
  },
  {
    id: 'next.routehandlers',
    moduleId: MODULE,
    slug: 'route-handlers-api-endpoints',
    title: { bn: 'Route Handler: API Endpoint', en: 'Route Handlers: API Endpoints' },
    order: 4,
    difficulty: 'hard',
    estimatedMinutes: 24,
    content: {
      definition: {
        bn: 'Next.js-এ backend API endpoint বানানো হয় Route Handler দিয়ে: app ডিরেক্টরিতে একটি route.ts ফাইলে HTTP method-এর নামে function export করা হয় (GET, POST, ইত্যাদি), যা একটি Web Response ফেরায়। যেমন app/api/users/route.ts → /api/users endpoint। এগুলো server-এ চলে, তাই এখানে auth, validation ও secret নিরাপদে ব্যবহার করা যায়।',
        en: 'In Next.js you build backend API endpoints with Route Handlers: in a route.ts file inside the app directory you export functions named after HTTP methods (GET, POST, etc.) that return a Web Response. For example app/api/users/route.ts → the /api/users endpoint. They run on the server, so auth, validation and secrets can be used safely here.',
      },
      motivation: {
        bn: 'Route Handler একই Next.js প্রজেক্টেই backend endpoint দেয় — আলাদা server না বানিয়ে। mobile/অন্য client বা Client Component এই endpoint-এ request করতে পারে। server-এ চলায় এখানে Level 19-25-এর সব নিয়ম (validate, auth, secret) প্রযোজ্য।',
        en: 'Route Handlers give you backend endpoints within the same Next.js project — without building a separate server. A mobile/other client or a Client Component can request these endpoints. Running on the server, all the rules from Levels 19-25 (validate, auth, secrets) apply here.',
      },
      analogy: {
        bn: 'Route Handler হলো একই ভবনের ভেতরে একটি সার্ভিস-কাউন্টার: আলাদা অফিসে যেতে হয় না, এখানেই অনুরোধ জমা দিয়ে উত্তর পাওয়া যায়। কাউন্টারটি "ভেতরে" (server), তাই নিয়ম-কানুন এখানেই জোরদার হয়।',
        en: 'A Route Handler is like a service counter inside the same building: no need to go to a separate office, you submit a request here and get a response. The counter is "inside" (the server), so the rules are enforced right here.',
      },
      syntax: [
        '// app/api/users/route.ts  →  GET /api/users',
        'export async function GET() {',
        '  const users = await db.listUsers();',
        '  return Response.json(users);     // Web Response',
        '}',
        '',
        'export async function POST(req: Request) {',
        '  const body = await req.json();   // validate করুন!',
        '  // ...',
        '}',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'route handler থেকে একটি Response ফেরত না দিয়ে শুধু একটি plain object return করা। handler অবশ্যই একটি Response ফেরাবে (যেমন Response.json(...))।',
          en: 'Returning a plain object from a route handler instead of a Response. A handler must return a Response (e.g. Response.json(...)).',
        },
        {
          bn: 'route handler-কে "frontend কোড" ভেবে auth/validation বাদ দেওয়া। এটি server-এর একটি API endpoint; Level 19-25-এর নিয়ম এখানেও প্রযোজ্য।',
          en: 'Treating a route handler as "frontend code" and skipping auth/validation. It is a server API endpoint; the rules from Levels 19-25 apply here too.',
        },
      ],
    },
    exerciseIds: ['next.routehandlers.ex1'],
    quizId: 'next.routehandlers.quiz',
  },
  {
    id: 'next.rendering',
    moduleId: MODULE,
    slug: 'rendering-strategies',
    title: { bn: 'Rendering Strategy: SSR/SSG/ISR', en: 'Rendering Strategies: SSR/SSG/ISR' },
    order: 5,
    difficulty: 'hard',
    estimatedMinutes: 26,
    content: {
      definition: {
        bn: 'Next.js কখন ও কীভাবে পৃষ্ঠার HTML তৈরি করবে তার কয়েকটি কৌশল দেয়: static (SSG) — build-এর সময় একবার তৈরি, সবচেয়ে দ্রুত (যেমন marketing পাতা); dynamic (SSR) — প্রতিটি request-এ server-এ তৈরি, সবসময় টাটকা (যেমন user-নির্দিষ্ট ড্যাশবোর্ড); এবং ISR — static-এর মতো কিন্তু নির্দিষ্ট সময় পর পটভূমিতে পুনরায় তৈরি (revalidate)। কনটেন্ট কত ঘনঘন বদলায় তার উপর নির্ভর করে বাছাই।',
        en: 'Next.js offers several strategies for when and how a page’s HTML is built: static (SSG) — built once at build time, fastest (e.g. a marketing page); dynamic (SSR) — built on the server on each request, always fresh (e.g. a user-specific dashboard); and ISR — static-like but rebuilt in the background after a set time (revalidate). The choice depends on how often the content changes.',
      },
      motivation: {
        bn: 'সব পৃষ্ঠাকে প্রতিবার dynamically render করলে অযথা server-কাজ ও ধীরগতি; সব static করলে পরিবর্তনশীল/ব্যক্তিগত ডেটা পুরোনো দেখায়। সঠিক কৌশল বাছাই দ্রুততা ও টাটকাত্বের মধ্যে ভারসাম্য দেয় — এটি Next.js performance-এর মূল।',
        en: 'Rendering every page dynamically each time wastes server work and is slow; making everything static shows stale/personal data. Choosing the right strategy balances speed and freshness — the core of Next.js performance.',
      },
      analogy: {
        bn: 'SSG হলো আগে থেকে ছাপানো বই (একবার ছাপা, সবাই একই কপি পায় — দ্রুত); SSR হলো প্রতিবার হাতে লেখা ব্যক্তিগত চিঠি (টাটকা, কিন্তু ধীর); ISR হলো পত্রিকা যা নির্দিষ্ট সময় পর পর নতুন সংস্করণে ছাপা হয়।',
        en: 'SSG is like a pre-printed book (printed once, everyone gets the same copy — fast); SSR is a personal letter handwritten each time (fresh, but slow); ISR is a magazine reprinted in a new edition at set intervals.',
      },
      syntax: [
        '// static (SSG) — ডিফল্ট যদি কোনো dynamic ডেটা না থাকে',
        '// dynamic (SSR):',
        'export const dynamic = "force-dynamic"; // প্রতি request-এ',
        '',
        '// ISR: নির্দিষ্ট সেকেন্ড পর পটভূমিতে revalidate',
        'export const revalidate = 60; // প্রতি ৬০s পর নতুন করে তৈরি',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'ব্যক্তিগত/প্রায়ই-বদলানো ডেটার পৃষ্ঠাকে static রাখা, ফলে user পুরোনো বা অন্যের ডেটা দেখে। এমন পৃষ্ঠায় dynamic (SSR) বা উপযুক্ত revalidate ব্যবহার করুন।',
          en: 'Keeping a page with personal/frequently-changing data static, so the user sees stale or someone else’s data. Use dynamic (SSR) or suitable revalidate for such pages.',
        },
        {
          bn: 'কদাচিৎ-বদলানো পৃষ্ঠাও প্রতি request-এ dynamically render করা, অযথা server-কাজ বাড়িয়ে। স্থিতিশীল কনটেন্টে SSG/ISR বাছুন।',
          en: 'Rendering a rarely-changing page dynamically on every request, needlessly increasing server work. Choose SSG/ISR for stable content.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'next.rendering.quiz',
  },
  {
    id: 'next.seo',
    moduleId: MODULE,
    slug: 'seo-and-metadata',
    title: { bn: 'SEO ও Metadata', en: 'SEO and Metadata' },
    order: 6,
    difficulty: 'hard',
    estimatedMinutes: 22,
    content: {
      definition: {
        bn: 'SEO (Search Engine Optimization)-এর জন্য প্রতিটি পৃষ্ঠার সঠিক metadata (title, description, Open Graph) দরকার, যাতে search engine ও social share ঠিকভাবে বোঝাতে পারে পৃষ্ঠাটি কী। App Router-এ এটি দেওয়া হয় একটি metadata object export করে, অথবা dynamic পৃষ্ঠায় generateMetadata function দিয়ে। server-rendered HTML থাকায় crawler কনটেন্ট সরাসরি পড়তে পারে।',
        en: 'For SEO (Search Engine Optimization) each page needs correct metadata (title, description, Open Graph) so search engines and social shares can understand what the page is. In the App Router you provide this by exporting a metadata object, or for dynamic pages with a generateMetadata function. Because the HTML is server-rendered, crawlers can read the content directly.',
      },
      motivation: {
        bn: 'metadata না থাকলে search ফলাফল ও social preview দুর্বল/ভুল হয়, ফলে পৃষ্ঠা খুঁজে পাওয়া কঠিন। পুরোপুরি client-side রেন্ডার করা অ্যাপে crawler প্রায়ই খালি HTML দেখে; Next.js-এর server rendering + metadata API এটি ঠিক করে — এটি web-এ discoverability-র মূল।',
        en: 'Without metadata, search results and social previews are weak/wrong, making the page hard to find. In a fully client-rendered app crawlers often see empty HTML; Next.js’s server rendering + metadata API fixes this — the core of discoverability on the web.',
      },
      analogy: {
        bn: 'metadata হলো একটি বইয়ের প্রচ্ছদ ও পেছনের সারাংশ: লাইব্রেরিয়ান (search engine) ও পাঠক এগুলো দেখেই বইটি কী বোঝে ও তাকে সাজায়। প্রচ্ছদহীন বই খুঁজে পাওয়া কঠিন।',
        en: 'Metadata is like a book’s cover and back-cover summary: the librarian (search engine) and readers understand and shelve the book from these. A book with no cover is hard to find.',
      },
      syntax: [
        '// static metadata — পৃষ্ঠা ফাইল থেকে export',
        'export const metadata = {',
        '  title: "Devora — Learn Full-Stack",',
        '  description: "বাংলায় full-stack শেখার অ্যাপ।",',
        '};',
        '',
        '// dynamic পৃষ্ঠায়: export async function generateMetadata({ params }) { ... }',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'প্রতিটি পৃষ্ঠায় একই/অনুপস্থিত title-description রাখা। প্রতিটি পৃষ্ঠার নিজস্ব, বর্ণনামূলক metadata দিন।',
          en: 'Leaving the same/missing title-description on every page. Give each page its own, descriptive metadata.',
        },
        {
          bn: 'dynamic কনটেন্টের metadata স্থির রাখা। dynamic পৃষ্ঠায় generateMetadata দিয়ে কনটেন্ট-অনুযায়ী metadata তৈরি করুন।',
          en: 'Keeping metadata static for dynamic content. On dynamic pages use generateMetadata to produce content-specific metadata.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'next.seo.quiz',
  },
  {
    id: 'next.serveractions',
    moduleId: MODULE,
    slug: 'server-actions-and-mutations',
    title: { bn: 'Server Action ও Mutation', en: 'Server Actions and Mutations' },
    order: 7,
    difficulty: 'expert',
    estimatedMinutes: 26,
    content: {
      definition: {
        bn: 'Server Action হলো এমন function যা শুধু server-এ চলে কিন্তু client (যেমন একটি form) থেকে সরাসরি ডাকা যায় — আলাদা API endpoint হাতে না বানিয়ে। ফাইল/function-এর উপরে "use server" দিয়ে চিহ্নিত করা হয়। এগুলো সাধারণত mutation (create/update/delete)-এর জন্য, এবং এখানে auth, validation ও secret server-এ নিরাপদে ব্যবহার করা যায়।',
        en: 'A Server Action is a function that runs only on the server but can be called directly from the client (e.g. a form) — without hand-building a separate API endpoint. It is marked with "use server" at the top of the file/function. They are typically for mutations (create/update/delete), and auth, validation and secrets can be used safely on the server here.',
      },
      motivation: {
        bn: 'Server Action form submission ও mutation-কে সহজ করে: client-এ fetch/endpoint-wiring কমে, অথচ কোডটি server-এ চলায় secret ফাঁস হয় না। তবে "client থেকে ডাকা যায়" মানেই এটি একটি trust boundary — তাই input validation ও authorization এখানেও অপরিহার্য (Level 22-25)।',
        en: 'Server Actions simplify form submissions and mutations: less fetch/endpoint-wiring on the client, yet because the code runs on the server, no secret leaks. But "callable from the client" means it is a trust boundary — so input validation and authorization are essential here too (Levels 22-25).',
      },
      analogy: {
        bn: 'Server Action হলো রেস্তোরাঁর একটি সরাসরি কল-বেল: অতিথি চাপলেই রান্নাঘরে (server) কাজ শুরু হয়, আলাদা করে ফোন করে অর্ডার দিতে হয় না। তবু রান্নাঘর যাচাই করে অতিথির অনুমতি/অর্ডার বৈধ কি না।',
        en: 'A Server Action is like a direct call-bell in a restaurant: pressing it starts work in the kitchen (server), with no separate phone order. Yet the kitchen still verifies the guest’s permission and that the order is valid.',
      },
      syntax: [
        '// server-এ চলে, form থেকে সরাসরি ডাকা যায়',
        '"use server";',
        'export async function createPost(formData: FormData) {',
        '  const user = await requireUser();          // authz',
        '  const data = PostSchema.parse({            // validation',
        '    title: formData.get("title"),',
        '  });',
        '  await db.post.create({ data: { ...data, userId: user.id } });',
        '}',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'Server Action-কে "বিশ্বস্ত internal" ভেবে input validation বা authorization বাদ দেওয়া। এটি client থেকে ডাকা যায় — একটি trust boundary; validate ও authorize করুন।',
          en: 'Treating a Server Action as "trusted internal" and skipping input validation or authorization. It is callable from the client — a trust boundary; validate and authorize.',
        },
        {
          bn: 'Server Action-এর কোডকে Client-এ চালানোর চেষ্টা বা secret Client-এ আনা। server-only কোড server-এই রাখুন ("use server")।',
          en: 'Trying to run Server Action code on the client or bringing secrets to the client. Keep server-only code on the server ("use server").',
        },
      ],
    },
    exerciseIds: ['next.serveractions.ex1'],
    quizId: 'next.serveractions.quiz',
  },
];

export const nextjsExercises: Exercise[] = [
  {
    id: 'next.rsc.ex1',
    lessonId: 'next.rsc',
    type: 'fix_the_bug',
    prompt: {
      bn: 'এই Next.js component useState ও onClick ব্যবহার করছে, কিন্তু App Router-এ এটি ডিফল্টে Server Component — তাই এটি error দেবে। ফাইলের একদম উপরে "use client" যোগ করে Client Component বানিয়ে ঠিক করুন।',
      en: 'This Next.js component uses useState and onClick, but in the App Router it is a Server Component by default — so it will error. Fix it by adding "use client" at the very top of the file to make it a Client Component.',
    },
    starterCode: [
      'import { useState } from "react";',
      '',
      'export function Counter() {',
      '  const [n, setN] = useState(0);',
      '  return <button onClick={() => setN(n + 1)}>{n}</button>;',
      '}',
    ].join('\n'),
    solution: [
      '"use client";',
      'import { useState } from "react";',
      '',
      'export function Counter() {',
      '  const [n, setN] = useState(0);',
      '  return <button onClick={() => setN(n + 1)}>{n}</button>;',
      '}',
    ].join('\n'),
    hints: [
      { bn: 'useState/onClick-এর মতো interactivity শুধু Client Component-এ চলে।', en: 'Interactivity like useState/onClick only works in a Client Component.' },
      { bn: 'ফাইলের একদম প্রথম লাইনে "use client"; লিখুন।', en: 'Write "use client"; as the very first line of the file.' },
    ],
    difficulty: 'hard',
  },
  {
    id: 'next.datafetching.ex1',
    lessonId: 'next.datafetching',
    type: 'fix_the_bug',
    prompt: {
      bn: 'এই App Router পৃষ্ঠা ডেটা আনতে client-side useEffect + useState ব্যবহার করছে, যদিও এটি একটি Server Component হতে পারত যা সরাসরি await করে। পৃষ্ঠাটিকে async Server Component বানিয়ে ঠিক করুন (কম JS, দ্রুত render)।',
      en: 'This App Router page uses client-side useEffect + useState to fetch data, though it could be a Server Component that awaits directly. Fix it by making the page an async Server Component (less JS, faster render).',
    },
    starterCode: [
      '"use client";',
      'import { useEffect, useState } from "react";',
      '',
      'export default function Posts() {',
      '  const [posts, setPosts] = useState([]);',
      '  useEffect(() => { getPosts().then(setPosts); }, []);',
      '  return <PostList posts={posts} />;',
      '}',
    ].join('\n'),
    solution: [
      '// Server Component (ডিফল্ট): "use client" নেই, সরাসরি await',
      'export default async function Posts() {',
      '  const posts = await getPosts();',
      '  return <PostList posts={posts} />;',
      '}',
    ].join('\n'),
    hints: [
      { bn: 'Server Component সরাসরি async হয়ে data await করতে পারে; useEffect/useState দরকার নেই।', en: 'A Server Component can be async and await data directly; no useEffect/useState needed.' },
      { bn: '"use client" সরিয়ে function-কে async করুন এবং await getPosts() ব্যবহার করুন।', en: 'Remove "use client", make the function async, and use await getPosts().' },
    ],
    difficulty: 'hard',
  },
  {
    id: 'next.routehandlers.ex1',
    lessonId: 'next.routehandlers',
    type: 'fix_the_bug',
    prompt: {
      bn: 'এই Next.js route handler একটি plain object return করছে, কিন্তু একটি handler অবশ্যই একটি Response ফেরাবে। Response.json(...) দিয়ে সঠিক Response ফেরত দিয়ে ঠিক করুন।',
      en: 'This Next.js route handler returns a plain object, but a handler must return a Response. Fix it by returning a proper Response with Response.json(...).',
    },
    starterCode: [
      '// app/api/users/route.ts',
      'export async function GET() {',
      '  const users = await db.listUsers();',
      '  return users;',
      '}',
    ].join('\n'),
    solution: [
      '// app/api/users/route.ts',
      'export async function GET() {',
      '  const users = await db.listUsers();',
      '  return Response.json(users);',
      '}',
    ].join('\n'),
    hints: [
      { bn: 'route handler একটি Web Response ফেরাবে, plain object নয়।', en: 'A route handler returns a Web Response, not a plain object.' },
      { bn: 'Response.json(users) দিয়ে JSON response ফেরান।', en: 'Return a JSON response with Response.json(users).' },
    ],
    difficulty: 'hard',
  },
  {
    id: 'next.serveractions.ex1',
    lessonId: 'next.serveractions',
    type: 'fix_the_bug',
    prompt: {
      bn: 'এই Server Action client থেকে আসা input সরাসরি ডেটাবেজে লিখছে, কোনো validation বা authorization ছাড়াই — কিন্তু Server Action একটি trust boundary। user যাচাই ও input validate যোগ করে ঠিক করুন।',
      en: 'This Server Action writes client-provided input straight to the database with no validation or authorization — but a Server Action is a trust boundary. Fix it by adding user verification and input validation.',
    },
    starterCode: [
      '"use server";',
      'export async function createPost(formData) {',
      '  await db.post.create({ data: { title: formData.get("title") } });',
      '}',
    ].join('\n'),
    solution: [
      '"use server";',
      'export async function createPost(formData) {',
      '  const user = await requireUser();            // authz',
      '  const data = PostSchema.parse({              // validation',
      '    title: formData.get("title"),',
      '  });',
      '  await db.post.create({ data: { ...data, userId: user.id } });',
      '}',
    ].join('\n'),
    hints: [
      { bn: 'Server Action client থেকে ডাকা যায়; তাই এখানেও auth ও validation দরকার।', en: 'A Server Action is callable from the client; so it needs auth and validation here too.' },
      { bn: 'লেখার আগে user যাচাই করুন এবং input একটি schema দিয়ে validate করুন; post-কে user-এ scoped করুন।', en: 'Verify the user and validate input with a schema before writing; scope the post to the user.' },
    ],
    difficulty: 'expert',
  },
];

export const nextjsQuizzes: Quiz[] = [
  {
    id: 'next.whatis.quiz',
    lessonId: 'next.whatis',
    questions: [
      {
        id: 'next.whatis.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'Next.js মূলত কী?', en: 'What is Next.js essentially?' },
        options: [
          { bn: 'একটি ডেটাবেজ', en: 'A database' },
          { bn: 'React-এর উপর তৈরি একটি full-stack web framework (routing/SSR/backend সহ)', en: 'A full-stack web framework built on React (with routing/SSR/backend)' },
          { bn: 'একটি CSS লাইব্রেরি', en: 'A CSS library' },
          { bn: 'একটি mobile-only framework', en: 'A mobile-only framework' },
        ],
        answer: 1,
        explanation: {
          bn: 'Next.js React-এর সঙ্গে routing, SSR, data fetching ও backend একীভূত করে web-এর জন্য।',
          en: 'Next.js unifies routing, SSR, data fetching and backend with React, for the web.',
        },
        difficulty: 'medium',
      },
      {
        id: 'next.whatis.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'Next.js ও Expo/React Native-এর API একই এবং সরাসরি বিনিময়যোগ্য।', en: 'Next.js and Expo/React Native APIs are the same and directly interchangeable.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: false,
        explanation: {
          bn: 'conceptual মিল থাকলেও এরা ভিন্ন framework (web বনাম mobile); API বিনিময়যোগ্য নয়।',
          en: 'Despite conceptual similarity they are different frameworks (web vs mobile); the APIs are not interchangeable.',
        },
        difficulty: 'medium',
      },
    ],
  },
  {
    id: 'next.routing.quiz',
    lessonId: 'next.routing',
    questions: [
      {
        id: 'next.routing.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'App Router-এ একটি route-এর UI ফাইলের নাম কী হওয়া উচিত?', en: 'In the App Router, what must a route’s UI file be named?' },
        options: [
          { bn: 'index.html', en: 'index.html' },
          { bn: 'page.tsx', en: 'page.tsx' },
          { bn: 'route-এর যেকোনো নাম', en: 'any name for the route' },
          { bn: 'main.tsx', en: 'main.tsx' },
        ],
        answer: 1,
        explanation: {
          bn: 'App Router-এ একটি route segment-এর পৃষ্ঠা অবশ্যই page.tsx (শেয়ারড shell layout.tsx)।',
          en: 'In the App Router a route segment’s page must be page.tsx (the shared shell is layout.tsx).',
        },
        difficulty: 'hard',
      },
      {
        id: 'next.routing.quiz.q2',
        type: 'multiple_choice',
        prompt: { bn: 'App Router-এ dynamic route segment কীভাবে লেখা হয়?', en: 'How is a dynamic route segment written in the App Router?' },
        options: [
          { bn: 'একটি [param] ফোল্ডার দিয়ে, যেমন [slug]', en: 'With a [param] folder, e.g. [slug]' },
          { bn: 'একটি :param ফাইল দিয়ে', en: 'With a :param file' },
          { bn: 'একটি *.tsx ফাইল দিয়ে', en: 'With a *.tsx file' },
          { bn: 'dynamic route সম্ভব নয়', en: 'Dynamic routes are not possible' },
        ],
        answer: 0,
        explanation: {
          bn: 'bracket ফোল্ডার, যেমন app/blog/[slug]/page.tsx, dynamic segment তৈরি করে।',
          en: 'A bracket folder, e.g. app/blog/[slug]/page.tsx, creates a dynamic segment.',
        },
        difficulty: 'hard',
      },
    ],
  },
  {
    id: 'next.rsc.quiz',
    lessonId: 'next.rsc',
    questions: [
      {
        id: 'next.rsc.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'App Router-এ useState/onClick-এর মতো interactivity ব্যবহার করতে কী লাগে?', en: 'In the App Router, what is needed to use interactivity like useState/onClick?' },
        options: [
          { bn: 'কিছুই নয়, সব component-এ চলে', en: 'Nothing, it works in any component' },
          { bn: 'ফাইলের উপরে "use client" দিয়ে একটি Client Component বানানো', en: 'Making it a Client Component with "use client" at the top of the file' },
          { bn: 'একটি CSS import', en: 'A CSS import' },
          { bn: 'ফাইলের নাম page.tsx রাখা', en: 'Naming the file page.tsx' },
        ],
        answer: 1,
        explanation: {
          bn: 'component ডিফল্টে Server Component; interactivity-র জন্য "use client" দিয়ে Client বানাতে হয়।',
          en: 'Components are Server Components by default; for interactivity you make them Client with "use client".',
        },
        difficulty: 'hard',
      },
      {
        id: 'next.rsc.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'App Router-এ component ডিফল্টে Server Component, যা browser-এ JavaScript পাঠায় না।', en: 'In the App Router, components are Server Components by default, shipping no JavaScript to the browser.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: true,
        explanation: {
          bn: 'Server Component server-এ রান হয় ও কম JS পাঠায়; secret/DB নিরাপদে ব্যবহার করা যায়।',
          en: 'Server Components run on the server and ship less JS; secrets/DB can be used safely.',
        },
        difficulty: 'hard',
      },
    ],
  },
  {
    id: 'next.datafetching.quiz',
    lessonId: 'next.datafetching',
    questions: [
      {
        id: 'next.datafetching.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'App Router-এ একটি Server Component-এ data fetching-এর সহজ উপায় কী?', en: 'What is the simplest way to fetch data in a Server Component in the App Router?' },
        options: [
          { bn: 'সবসময় client-side useEffect + useState', en: 'Always client-side useEffect + useState' },
          { bn: 'component-কে async করে সরাসরি await করা', en: 'Making the component async and awaiting directly' },
          { bn: 'একটি CSS file-এ data রাখা', en: 'Putting data in a CSS file' },
          { bn: 'data fetch করা সম্ভব নয়', en: 'Data fetching is not possible' },
        ],
        answer: 1,
        explanation: {
          bn: 'Server Component সরাসরি async হয়ে await করতে পারে — কম boilerplate, secret নিরাপদ।',
          en: 'A Server Component can be async and await directly — less boilerplate, secrets safe.',
        },
        difficulty: 'hard',
      },
      {
        id: 'next.datafetching.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'secret ব্যবহার করা একটি fetch Server Component-এ রাখা নিরাপদ, কারণ সেই কোড browser-এ যায় না।', en: 'A fetch that uses a secret is safe in a Server Component, because that code never reaches the browser.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: true,
        explanation: {
          bn: 'Server Component-এর কোড server-এ থাকে; তাই secret-সহ fetch সেখানে নিরাপদ, Client-এ নয়।',
          en: 'A Server Component’s code stays on the server; so a secret-bearing fetch is safe there, not on the Client.',
        },
        difficulty: 'hard',
      },
    ],
  },
  {
    id: 'next.routehandlers.quiz',
    lessonId: 'next.routehandlers',
    questions: [
      {
        id: 'next.routehandlers.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'Next.js-এ /api/users endpoint বানাতে ফাইল ও export কেমন হয়?', en: 'To build an /api/users endpoint in Next.js, what file and export are used?' },
        options: [
          { bn: 'app/api/users/route.ts-এ HTTP method-নামের function (GET/POST...) যা Response ফেরায়', en: 'app/api/users/route.ts with HTTP-method-named functions (GET/POST...) returning a Response' },
          { bn: 'একটি .css ফাইল', en: 'A .css file' },
          { bn: 'page.tsx-এ default export', en: 'A default export in page.tsx' },
          { bn: 'endpoint বানানো সম্ভব নয়', en: 'Endpoints cannot be built' },
        ],
        answer: 0,
        explanation: {
          bn: 'route.ts-এ GET/POST ইত্যাদি export করলে তা server-side API endpoint হয়।',
          en: 'Exporting GET/POST etc. in route.ts makes a server-side API endpoint.',
        },
        difficulty: 'hard',
      },
      {
        id: 'next.routehandlers.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'route handler server-এ চলায় সেখানে auth, validation ও secret ব্যবহার করা নিরাপদ।', en: 'Because a route handler runs on the server, using auth, validation and secrets there is safe.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: true,
        explanation: {
          bn: 'route handler একটি server API endpoint; Level 19-25-এর সব নিয়ম এখানে প্রযোজ্য।',
          en: 'A route handler is a server API endpoint; all the rules from Levels 19-25 apply here.',
        },
        difficulty: 'hard',
      },
    ],
  },
  {
    id: 'next.rendering.quiz',
    lessonId: 'next.rendering',
    questions: [
      {
        id: 'next.rendering.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'প্রতিটি request-এ user-নির্দিষ্ট, সবসময়-টাটকা ড্যাশবোর্ডের জন্য কোন rendering কৌশল উপযুক্ত?', en: 'Which rendering strategy fits a user-specific, always-fresh dashboard on every request?' },
        options: [
          { bn: 'static (SSG)', en: 'static (SSG)' },
          { bn: 'dynamic (SSR)', en: 'dynamic (SSR)' },
          { bn: 'কোনো rendering নয়', en: 'no rendering' },
          { bn: 'শুধু CSS', en: 'only CSS' },
        ],
        answer: 1,
        explanation: {
          bn: 'dynamic (SSR) প্রতিটি request-এ server-এ তৈরি হয়, তাই ব্যক্তিগত/টাটকা ডেটার জন্য উপযুক্ত।',
          en: 'Dynamic (SSR) is built on the server on each request, so it suits personal/fresh data.',
        },
        difficulty: 'hard',
      },
      {
        id: 'next.rendering.quiz.q2',
        type: 'multiple_choice',
        prompt: { bn: 'ISR (Incremental Static Regeneration) কী করে?', en: 'What does ISR (Incremental Static Regeneration) do?' },
        options: [
          { bn: 'প্রতিটি request-এ নতুন করে render করে', en: 'Re-renders on every request' },
          { bn: 'static-এর মতো দ্রুত, কিন্তু নির্দিষ্ট সময় পর পটভূমিতে পুনরায় তৈরি (revalidate)', en: 'Fast like static, but rebuilt in the background after a set time (revalidate)' },
          { bn: 'কখনো পৃষ্ঠা তৈরি করে না', en: 'Never builds the page' },
          { bn: 'ডেটাবেজ মুছে ফেলে', en: 'Deletes the database' },
        ],
        answer: 1,
        explanation: {
          bn: 'ISR static-এর গতি রাখে, কিন্তু revalidate সময় পর নতুন সংস্করণ তৈরি করে — ভারসাম্য।',
          en: 'ISR keeps static speed but builds a new version after the revalidate time — a balance.',
        },
        difficulty: 'hard',
      },
    ],
  },
  {
    id: 'next.seo.quiz',
    lessonId: 'next.seo',
    questions: [
      {
        id: 'next.seo.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'App Router-এ একটি পৃষ্ঠার SEO metadata কীভাবে দেওয়া হয়?', en: 'How is a page’s SEO metadata provided in the App Router?' },
        options: [
          { bn: 'একটি metadata object export করে (বা dynamic-এ generateMetadata)', en: 'By exporting a metadata object (or generateMetadata for dynamic)' },
          { bn: 'একটি console.log দিয়ে', en: 'With a console.log' },
          { bn: 'একটি CSS class দিয়ে', en: 'With a CSS class' },
          { bn: 'metadata দেওয়া যায় না', en: 'Metadata cannot be provided' },
        ],
        answer: 0,
        explanation: {
          bn: 'পৃষ্ঠা থেকে metadata export (বা generateMetadata) করলে title/description ইত্যাদি সেট হয়।',
          en: 'Exporting metadata (or generateMetadata) from a page sets title/description etc.',
        },
        difficulty: 'hard',
      },
      {
        id: 'next.seo.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'server-rendered HTML থাকায় search engine crawler Next.js পৃষ্ঠার কনটেন্ট সরাসরি পড়তে পারে।', en: 'Because the HTML is server-rendered, a search engine crawler can read a Next.js page’s content directly.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: true,
        explanation: {
          bn: 'server rendering + metadata API crawler-কে কনটেন্ট দেখায় — web-এ discoverability-র মূল।',
          en: 'Server rendering + the metadata API expose content to crawlers — the core of discoverability on the web.',
        },
        difficulty: 'hard',
      },
    ],
  },
  {
    id: 'next.serveractions.quiz',
    lessonId: 'next.serveractions',
    questions: [
      {
        id: 'next.serveractions.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'Server Action কী?', en: 'What is a Server Action?' },
        options: [
          { bn: 'browser-এ চলা একটি animation', en: 'An animation that runs in the browser' },
          { bn: 'শুধু server-এ চলা একটি function যা client (যেমন form) থেকে সরাসরি ডাকা যায়', en: 'A function that runs only on the server but is callable directly from the client (e.g. a form)' },
          { bn: 'একটি CSS নিয়ম', en: 'A CSS rule' },
          { bn: 'একটি ডেটাবেজ টেবিল', en: 'A database table' },
        ],
        answer: 1,
        explanation: {
          bn: '"use server" দিয়ে চিহ্নিত Server Action mutation-কে সহজ করে, secret server-এ থাকে।',
          en: 'Marked with "use server", a Server Action simplifies mutations while secrets stay on the server.',
        },
        difficulty: 'expert',
      },
      {
        id: 'next.serveractions.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'Server Action client থেকে ডাকা যায়, তাই এতে input validation ও authorization প্রয়োজন।', en: 'A Server Action is callable from the client, so it needs input validation and authorization.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: true,
        explanation: {
          bn: 'এটি একটি trust boundary; অবিশ্বস্ত input হিসেবে validate ও authorize করতেই হবে।',
          en: 'It is a trust boundary; it must validate and authorize as if the input is untrusted.',
        },
        difficulty: 'expert',
      },
    ],
  },
];
