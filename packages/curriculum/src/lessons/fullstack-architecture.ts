import type { Exercise, Lesson, Quiz } from '@devora/shared';

const MODULE = 'fullstack-architecture';

/**
 * Level 22 — Full-Stack Architecture (skill: backend).
 *
 * Prerequisites: Levels 20 (Backend), 21 (Database). Ties the whole stack
 * together: the client → API → auth → logic → DB flow, shared contracts between
 * client and server, end-to-end data flow for one feature, the API as a trust
 * boundary, where state lives across the stack, monorepo code sharing, and
 * end-to-end loading/error handling.
 *
 * Accuracy notes: examples match this project's real architecture — a pnpm +
 * Turborepo monorepo (apps/* + packages/*), a shared package (@devora/shared)
 * holding Zod schemas used by both the Expo mobile app and the NestJS API,
 * TanStack Query for server state on the client, and secrets kept server-side.
 *
 * Natural Bangla; technical terms (full-stack, client, server, API, contract,
 * schema, monorepo, boundary, state) stay in English.
 */
export const fullstackArchitectureLessons: Lesson[] = [
  {
    id: 'fa.overview',
    moduleId: MODULE,
    slug: 'the-full-stack-picture',
    title: { bn: 'Full-Stack-এর সম্পূর্ণ ছবি', en: 'The Full-Stack Picture' },
    order: 0,
    difficulty: 'medium',
    estimatedMinutes: 20,
    content: {
      definition: {
        bn: 'full-stack architecture হলো তিনটি প্রধান স্তরের সমন্বয়: client (UI — mobile/web), server/API (business logic, auth), এবং database (স্থায়ী ডেটা)। একটি অনুরোধ এই পথে চলে: client → API → auth যাচাই → business logic → database → আবার response হয়ে client-এ। প্রতিটি স্তরের স্পষ্ট, আলাদা দায়িত্ব থাকে।',
        en: 'Full-stack architecture is the coordination of three main layers: the client (UI — mobile/web), the server/API (business logic, auth), and the database (durable data). A request travels this path: client → API → auth check → business logic → database → and back as a response to the client. Each layer has a clear, distinct responsibility.',
      },
      motivation: {
        bn: 'প্রতিটি অংশ আলাদা করে জানলেও পুরো ছবি না বুঝলে ভুল জায়গায় logic/নিরাপত্তা বসানো হয় (যেমন client-এ secret)। স্তরগুলোর দায়িত্ব ও সীমানা স্পষ্ট বুঝলে প্রতিটি সিদ্ধান্ত—কোথায় validate, কোথায় state, কোথায় secret—সঠিক হয়।',
        en: 'Even knowing each part in isolation, without the whole picture you place logic/security in the wrong layer (e.g. a secret on the client). Understanding the layers’ responsibilities and boundaries makes every decision — where to validate, where to keep state, where secrets go — correct.',
      },
      analogy: {
        bn: 'full-stack হলো একটি রেস্তোরাঁ: ডাইনিং হল (client) যেখানে অতিথিরা বসে, রান্নাঘর (server) যেখানে আসল কাজ ও নিয়ম, আর ভাণ্ডার/হিমঘর (database) যেখানে উপকরণ স্থায়ীভাবে রাখা। একটি অর্ডার তিন জায়গা ঘুরে অতিথির টেবিলে ফেরে।',
        en: 'Full-stack is like a restaurant: the dining hall (client) where guests sit, the kitchen (server) where the real work and rules happen, and the pantry/cold store (database) where ingredients are kept durably. An order travels through all three and returns to the guest’s table.',
      },
      syntax: [
        'CLIENT (Expo/React)  --request-->  API (NestJS)  --query-->  DATABASE',
        '   UI, client state                auth, logic                স্থায়ী সত্য',
        '   <--------------------- response -----------------------',
        '',
        '// প্রতিটি স্তরের আলাদা দায়িত্ব; secret শুধু server+DB স্তরে',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'ভুল স্তরে দায়িত্ব বসানো — যেমন client-এ secret/বিশ্বাসযোগ্য নিয়ম, বা UI-র রঙ ডেটাবেজে। প্রতিটি কাজ তার সঠিক স্তরে রাখুন।',
          en: 'Placing responsibility in the wrong layer — e.g. secrets/trusted rules on the client, or UI colours in the database. Keep each concern in its correct layer.',
        },
        {
          bn: 'স্তরগুলোকে শক্তভাবে coupled করে ফেলা, যাতে এক পরিবর্তন সব জায়গা ভাঙে। স্পষ্ট সীমানা (API) রেখে স্তরগুলো আলগা রাখুন।',
          en: 'Tightly coupling the layers so one change breaks everything. Keep them loosely coupled with a clear boundary (the API).',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'fa.overview.quiz',
  },
  {
    id: 'fa.contracts',
    moduleId: MODULE,
    slug: 'shared-contracts-between-client-and-server',
    title: { bn: 'Client ও Server-এর মধ্যে Shared Contract', en: 'Shared Contracts Between Client and Server' },
    order: 1,
    difficulty: 'hard',
    estimatedMinutes: 26,
    content: {
      definition: {
        bn: 'contract হলো client ও server-এর মধ্যে ডেটার আকার নিয়ে সম্মত চুক্তি — কোন field, কোন type, কী নিয়ম। একটি ভাগ-করা schema (যেমন Zod) একই সংজ্ঞাকে দুই পাশে ব্যবহার করতে দেয়: server request validate করে, client type পায় ও ফর্ম যাচাই করে — এক জায়গায় পরিবর্তন করলে দুই পাশ সঙ্গতিপূর্ণ থাকে।',
        en: 'A contract is an agreement between client and server about the shape of data — which fields, which types, which rules. A shared schema (such as Zod) lets the same definition be used on both sides: the server validates requests, the client gets types and validates forms — change it in one place and both sides stay consistent.',
      },
      motivation: {
        bn: 'client ও server-এ আলাদা করে type/validation লিখলে তারা নিঃশব্দে বিচ্যুত (drift) হয়ে যায় — server একটি field আশা করে, client আরেকটি পাঠায়, runtime-এ বাগ। একটি shared contract এই drift দূর করে এবং API-কে নির্ভরযোগ্য করে। (এই প্রজেক্ট @devora/shared-এ Zod schema দুই পাশে ভাগ করে।)',
        en: 'Writing types/validation separately on client and server lets them silently drift — the server expects one field, the client sends another, a runtime bug. A shared contract removes this drift and makes the API reliable. (This project shares Zod schemas across both sides in @devora/shared.)',
      },
      analogy: {
        bn: 'shared contract হলো দুই দেশের একটি অভিন্ন আইনি চুক্তির মূল কপি: উভয় পক্ষ একই নথি অনুসরণ করে। প্রত্যেকে আলাদা করে নিজের ভাষায় নিজের মতো চুক্তি লিখলে অনিবার্য ভুল-বোঝাবুঝি হয়।',
        en: 'A shared contract is like a single master copy of a legal agreement between two countries: both sides follow the same document. If each writes its own version in its own words, misunderstanding is inevitable.',
      },
      syntax: [
        '// packages/shared: একটি schema, দুই পাশে ব্যবহৃত',
        'export const CreateUser = z.object({',
        '  email: z.string().email(),',
        '  password: z.string().min(8),',
        '});',
        'export type CreateUser = z.infer<typeof CreateUser>;',
      ].join('\n'),
      basicExample: [
        '// SERVER: একই schema দিয়ে request validate',
        'const parsed = CreateUser.safeParse(req.body);',
        '',
        '// CLIENT: একই schema দিয়ে ফর্ম validate + type',
        'const result = CreateUser.safeParse(form); // একই নিয়ম, এক উৎস',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'client ও server-এ একই ডেটার জন্য আলাদা, নকল type/validation লেখা। এরা drift করে; একটি shared schema থেকে উভয় পাশ চালান।',
          en: 'Writing separate, duplicated types/validation for the same data on client and server. They drift; drive both sides from one shared schema.',
        },
        {
          bn: 'contract থাকলেও server-এ validate না করা, ধরে নিয়ে "client তো contract মানবে"। contract নথি; server-এ সবসময় enforce (validate) করতে হবে।',
          en: 'Having a contract but not validating on the server, assuming "the client will honour the contract". A contract is a document; the server must always enforce (validate) it.',
        },
      ],
    },
    exerciseIds: ['fa.contracts.ex1'],
    quizId: 'fa.contracts.quiz',
  },
  {
    id: 'fa.dataflow',
    moduleId: MODULE,
    slug: 'end-to-end-data-flow',
    title: { bn: 'End-to-End Data Flow', en: 'End-to-End Data Flow' },
    order: 2,
    difficulty: 'hard',
    estimatedMinutes: 26,
    content: {
      definition: {
        bn: 'একটি feature-এর end-to-end flow মানে ডেটার সম্পূর্ণ যাত্রা অনুসরণ করা: user UI-তে action নেয় → client validate করে request পাঠায় → API auth/authz ও validation করে → service business logic চালায় → database পড়ে/লেখে → response তৈরি হয়ে client-এ ফেরে → UI আপডেট হয় (loading/error/success সহ)।',
        en: 'A feature’s end-to-end flow means following data’s full journey: the user takes an action in the UI → the client validates and sends a request → the API does auth/authz and validation → the service runs business logic → the database is read/written → a response is built and returns to the client → the UI updates (with loading/error/success).',
      },
      motivation: {
        bn: 'একটি feature কল্পনা করলে দেখা যায় সব স্তর একসাথে কাজ করছে — এবং প্রতিটি ধাপে কী যাচাই/সামলানো দরকার। এই "পুরো পথ" চিন্তা করলে ফাঁক ধরা পড়ে: কোথায় validation বাদ, কোথায় error উপেক্ষিত, কোথায় auth অনুপস্থিত।',
        en: 'Tracing one feature shows all layers working together — and what each step must validate/handle. Thinking about the "whole path" reveals gaps: where validation is missing, where an error is ignored, where auth is absent.',
      },
      analogy: {
        bn: 'end-to-end flow হলো একটি চিঠির ডাক-যাত্রা: লেখা (UI action) → খামে ভরা ও ঠিকানা যাচাই (client) → ডাকঘরে বাছাই ও নিরাপত্তা (API) → গন্তব্যে বিতরণ (DB) → প্রাপ্তি-স্বীকার ফিরে আসা (response)। প্রতিটি ধাপ সঠিক হলে তবেই চিঠি পৌঁছায়।',
        en: 'End-to-end flow is like a letter’s postal journey: writing (UI action) → enveloping and address check (client) → sorting and security at the post office (API) → delivery to destination (DB) → the acknowledgement coming back (response). Only if each step is correct does the letter arrive.',
      },
      syntax: [
        '1. UI: user "Create" চাপল',
        '2. client: validate → POST /orders  (Bearer token)',
        '3. API: token যাচাই (authn) → অনুমতি (authz) → body validate',
        '4. service: business logic → prisma.order.create(...)',
        '5. DB: row লেখা, constraint যাচাই',
        '6. response 201 → client cache invalidate → UI আপডেট',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'শুধু "happy path" ভাবা, মাঝের কোনো ধাপের ব্যর্থতা (auth fail, validation fail, DB error) উপেক্ষা করা। প্রতিটি ধাপের ব্যর্থতা client পর্যন্ত সঠিকভাবে পৌঁছাতে হবে।',
          en: 'Thinking only of the "happy path" and ignoring failure at a middle step (auth fail, validation fail, DB error). Each step’s failure must surface correctly all the way to the client.',
        },
        {
          bn: 'একই যাচাই (validation/auth) একাধিক স্তরে ভুলভাবে ভাগ করা বা কোনো স্তরে একেবারে বাদ দেওয়া। প্রতিটি স্তরের দায়িত্ব স্পষ্ট রাখুন।',
          en: 'Splitting the same check (validation/auth) across layers incorrectly, or dropping it in some layer entirely. Keep each layer’s responsibility clear.',
        },
      ],
    },
    exerciseIds: ['fa.dataflow.ex1'],
    quizId: 'fa.dataflow.quiz',
  },
  {
    id: 'fa.boundaries',
    moduleId: MODULE,
    slug: 'the-api-as-a-trust-boundary',
    title: { bn: 'API — একটি Trust Boundary', en: 'The API as a Trust Boundary' },
    order: 3,
    difficulty: 'hard',
    estimatedMinutes: 24,
    content: {
      definition: {
        bn: 'API হলো অবিশ্বস্ত বাইরের জগৎ (client) ও বিশ্বস্ত অভ্যন্তর (server logic, database) এর মধ্যে সীমানা। এই সীমানায় সব কিছু যাচাই ও নিয়ন্ত্রণ করা হয়: input validation, authentication, authorization, rate limiting। সীমানার ভেতরে ঢোকা ডেটা তবেই বিশ্বস্ত ধরা হয় যখন তা এই গেট পেরিয়ে এসেছে।',
        en: 'The API is the boundary between the untrusted outside world (the client) and the trusted inside (server logic, the database). At this boundary everything is checked and controlled: input validation, authentication, authorization, rate limiting. Data entering the inside is treated as trusted only once it has passed this gate.',
      },
      motivation: {
        bn: 'এই boundary না থাকলে বা দুর্বল হলে অবিশ্বস্ত client ডেটা সরাসরি business logic/database-এ পৌঁছে বিপর্যয় ঘটায় (injection, unauthorized access, corrupt data)। boundary-কে একটি দৃঢ়, একক নিয়ন্ত্রণ-বিন্দু ভাবলে নিরাপত্তা কেন্দ্রীভূত ও নির্ভরযোগ্য হয়।',
        en: 'Without this boundary, or with a weak one, untrusted client data reaches business logic/the database directly and causes disaster (injection, unauthorized access, corrupt data). Treating the boundary as a firm, single control point makes security centralised and reliable.',
      },
      analogy: {
        bn: 'API boundary হলো একটি দেশের সীমান্ত-তল্লাশি: ভেতরে ঢোকার আগে প্রত্যেকের পরিচয় (auth), কাগজপত্র (validation) ও অনুমতি (authz) যাচাই হয়। সীমান্ত পেরোনো মানেই "ভেতরে বিশ্বস্ত" — কিন্তু সীমান্তেই সব কঠোরতা।',
        en: 'The API boundary is like a country’s border control: before entering, everyone’s identity (auth), papers (validation) and permission (authz) are checked. Passing the border means "trusted inside" — but all the strictness is at the border.',
      },
      syntax: [
        '// API boundary-তে প্রতিটি গেট (ক্রম গুরুত্বপূর্ণ):',
        '1. authentication  (তুমি কে?)',
        '2. authorization   (অনুমতি আছে?)',
        '3. validation      (input বৈধ?)',
        '--- এর পরেই ভেতরে (service/DB) বিশ্বস্ত হিসেবে প্রবেশ ---',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'client থেকে আসা ডেটাকে boundary-তে যাচাই ছাড়াই "বিশ্বস্ত" ধরে ভেতরে ঢুকতে দেওয়া। boundary-তেই auth+authz+validation প্রয়োগ করুন।',
          en: 'Letting data from the client into the inside as "trusted" without checking it at the boundary. Enforce auth+authz+validation right at the boundary.',
        },
        {
          bn: 'নিরাপত্তা-যুক্তি ভেতরের নানা স্তরে ছড়িয়ে দেওয়া, ফলে কোথাও বাদ পড়ে। boundary-তে কেন্দ্রীভূত করলে একক, পরীক্ষাযোগ্য নিয়ন্ত্রণ-বিন্দু পাওয়া যায়।',
          en: 'Scattering security logic across many inner layers so somewhere misses it. Centralising at the boundary gives a single, testable control point.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'fa.boundaries.quiz',
  },
  {
    id: 'fa.state',
    moduleId: MODULE,
    slug: 'where-state-lives-across-the-stack',
    title: { bn: 'Stack জুড়ে State কোথায় থাকে', en: 'Where State Lives Across the Stack' },
    order: 4,
    difficulty: 'hard',
    estimatedMinutes: 24,
    content: {
      definition: {
        bn: 'পুরো stack-এ state-এর আলাদা ধরন আলাদা জায়গায় থাকে: database হলো server state-এর আসল, স্থায়ী উৎস (source of truth); client সেই server state-এর একটি cache রাখে (যেমন TanStack Query দিয়ে); আর নিছক UI state (modal খোলা, ফর্মের খসড়া) শুধু client-এ থাকে। কোন state কোথায় "মালিকানাধীন" তা ঠিক করাই মূল সিদ্ধান্ত।',
        en: 'Across the stack, different kinds of state live in different places: the database is the real, durable source of truth for server state; the client keeps a cache of that server state (e.g. with TanStack Query); and purely UI state (an open modal, a form draft) lives only on the client. Deciding where each piece of state is "owned" is the key decision.',
      },
      motivation: {
        bn: 'state-এর মালিকানা ভুল হলে ডেটা অসঙ্গত হয়: client-এ server state নকল করে রাখলে তা stale হয়; বা UI state সার্ভারে পাঠালে অযথা জটিলতা। প্রতিটি state-এর একটিই source of truth রাখলে সিস্টেম অনুমানযোগ্য ও বাগমুক্ত থাকে।',
        en: 'Getting state ownership wrong makes data inconsistent: duplicating server state on the client makes it stale; pushing UI state to the server adds needless complexity. Keeping a single source of truth for each piece of state keeps the system predictable and bug-free.',
      },
      analogy: {
        bn: 'এটি একটি অফিসের মতো: আসল নথি কেন্দ্রীয় ফাইল-রুমে (database); কর্মীর ডেস্কে থাকে সাম্প্রতিক একটি কপি (client cache); আর ডেস্কে কোন ড্রয়ার খোলা—সেটি নিছক তার নিজের ব্যাপার (UI state)। আসল সত্য সবসময় ফাইল-রুমে।',
        en: 'It is like an office: the real documents are in the central file room (database); a recent copy sits on an employee’s desk (client cache); and which desk drawer is open is purely their own matter (UI state). The real truth is always in the file room.',
      },
      syntax: [
        '// server state → DB আসল উৎস; client শুধু cache রাখে',
        'const { data } = useQuery({ queryKey: ["orders"], queryFn: fetchOrders });',
        '',
        '// UI state → শুধু client, server-এর দরকার নেই',
        'const [isModalOpen, setModalOpen] = useState(false);',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'server state-কে client-এ হাতে নকল করে আলাদা store-এ রাখা, ফলে তা stale ও source of truth-এর সাথে বেমানান হয়। server state cache করুন (TanStack Query), নকল নয়।',
          en: 'Hand-duplicating server state into a separate client store, making it stale and out of sync with the source of truth. Cache server state (TanStack Query), do not duplicate it.',
        },
        {
          bn: 'নিছক UI state (modal, draft) অকারণে server/DB-তে পাঠানো। যা শুধু UI-র, তা client-এই থাকুক।',
          en: 'Sending purely UI state (modal, draft) to the server/DB needlessly. What is UI-only should stay on the client.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'fa.state.quiz',
  },
  {
    id: 'fa.monorepo',
    moduleId: MODULE,
    slug: 'monorepo-and-code-sharing',
    title: { bn: 'Monorepo ও Code Sharing', en: 'Monorepo and Code Sharing' },
    order: 5,
    difficulty: 'hard',
    estimatedMinutes: 22,
    content: {
      definition: {
        bn: 'monorepo হলো একটি single repository যেখানে একাধিক সম্পর্কিত প্যাকেজ/অ্যাপ (যেমন mobile app, API, shared code) একসাথে থাকে। এটি কোড ভাগ করা সহজ করে — যেমন একটি shared package-এ type, schema ও utility রেখে client ও server উভয়ে ব্যবহার করতে পারে, একক সংস্করণ ও একক নিয়মে।',
        en: 'A monorepo is a single repository where multiple related packages/apps (e.g. the mobile app, the API, shared code) live together. It makes code sharing easy — for example a shared package holding types, schemas and utilities that both client and server use, with a single version and single set of rules.',
      },
      motivation: {
        bn: 'আলাদা repo-তে shared code রাখলে সংস্করণ মেলানো, একসাথে পরিবর্তন করা ও সঙ্গতি রক্ষা কঠিন। monorepo-তে একটি shared package বদলালে সব consumer তৎক্ষণাৎ পায়, এবং একটি verify gate সব package একসাথে পরীক্ষা করে। (এই প্রজেক্ট pnpm workspaces + Turborepo ব্যবহার করে: apps/* ও packages/*।)',
        en: 'Keeping shared code in separate repos makes version alignment, coordinated changes and consistency hard. In a monorepo, changing one shared package is picked up by all consumers at once, and a single verify gate checks all packages together. (This project uses pnpm workspaces + Turborepo: apps/* and packages/*.)',
      },
      analogy: {
        bn: 'monorepo হলো একটি shopping mall: আলাদা দোকান (app/package) এক ছাদের নিচে, একই নিরাপত্তা, পার্কিং ও নিয়ম ভাগ করে। প্রতিটি দোকানের জন্য আলাদা ভবন বানানোর চেয়ে এতে সমন্বয় অনেক সহজ।',
        en: 'A monorepo is like a shopping mall: separate shops (apps/packages) under one roof, sharing the same security, parking and rules. Coordination is far easier than erecting a separate building for each shop.',
      },
      syntax: [
        '// monorepo কাঠামো (pnpm workspaces + Turborepo)',
        'apps/',
        '  mobile/   (Expo app)      → @devora/shared ব্যবহার করে',
        '  api/      (NestJS)        → @devora/shared ব্যবহার করে',
        'packages/',
        '  shared/   (Zod schema, types — এক উৎস, দুই পাশে)',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'shared code কপি-পেস্ট করে প্রতিটি app-এ আলাদা রাখা। এরা drift করে; একটি shared package-এ রেখে import করুন।',
          en: 'Copy-pasting shared code separately into each app. These drift; keep it in one shared package and import it.',
        },
        {
          bn: 'package-গুলোর মধ্যে বৃত্তাকার নির্ভরতা (circular dependency) তৈরি করা। নির্ভরতা একমুখী রাখুন (app → shared, shared → app নয়)।',
          en: 'Creating circular dependencies between packages. Keep dependencies one-directional (app → shared, not shared → app).',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'fa.monorepo.quiz',
  },
  {
    id: 'fa.errors',
    moduleId: MODULE,
    slug: 'end-to-end-error-and-loading-handling',
    title: { bn: 'End-to-End Error ও Loading Handling', en: 'End-to-End Error and Loading Handling' },
    order: 6,
    difficulty: 'expert',
    estimatedMinutes: 26,
    content: {
      definition: {
        bn: 'ভালো full-stack অ্যাপে error ও loading অবস্থা পুরো পথ জুড়ে সঙ্গতিপূর্ণভাবে সামলানো হয়: server সঠিক status + নিরাপদ error-ফরম্যাট ফেরায়, client সেই HTTP status বুঝে loading/error/empty/success দেখায়, এবং অপ্রত্যাশিত error নিরাপদে আটকানো হয় (error boundary) — কখনো সংবেদনশীল বিবরণ ফাঁস না করে।',
        en: 'In a good full-stack app, error and loading states are handled consistently all the way: the server returns correct status + a safe error format, the client reads that HTTP status and shows loading/error/empty/success, and unexpected errors are caught safely (an error boundary) — never leaking sensitive details.',
      },
      motivation: {
        bn: 'error এক স্তরে ঠিক সামলালেও অন্য স্তরে ফেলে দিলে user-এর কাছে অভিজ্ঞতা ভাঙা হয় (সাদা পর্দা, আটকে-থাকা spinner) বা অসুরক্ষিত (stack trace দেখা)। পুরো পথ একসাথে ভাবলে তবেই নির্ভরযোগ্য, পেশাদার অভিজ্ঞতা দেওয়া যায় — এটি Level 18 ও 20-এর নীতির সংশ্লেষ।',
        en: 'Handling errors well in one layer but dropping them in another gives the user a broken experience (a blank screen, a stuck spinner) or an insecure one (a visible stack trace). Only by considering the whole path can you deliver a reliable, professional experience — a synthesis of the principles from Levels 18 and 20.',
      },
      analogy: {
        bn: 'এটি একটি রিলে দৌড়ের ব্যাটনের মতো: error-বার্তাকে এক স্তর থেকে পরের স্তরে সঠিকভাবে হস্তান্তর করতে হয়। কোনো দৌড়বিদ ব্যাটন ফেলে দিলে (error গিলে ফেললে) পুরো দল ব্যর্থ — user কিছুই বুঝতে পারে না।',
        en: 'It is like the baton in a relay race: the error message must be handed off correctly from one layer to the next. If any runner drops the baton (swallows the error) the whole team fails — the user is left clueless.',
      },
      syntax: [
        '// SERVER: সঠিক status + নিরাপদ বার্তা (raw stack নয়)',
        'throw new BadRequestException("Invalid input"); // 400',
        '',
        '// CLIENT: status বুঝে অবস্থা দেখানো',
        'if (isLoading) return <Spinner/>;',
        'if (isError)   return <ErrorView onRetry={refetch}/>;',
        '// + অপ্রত্যাশিত crash-এর জন্য একটি <ErrorBoundary>',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'error এক স্তরে গিলে ফেলা (catch করে কিছুই না করা), ফলে পরের স্তর/ user কখনো জানে না কিছু ভুল হয়েছে। error হয় সঠিকভাবে সামলান, নয় উপরে propagate করুন।',
          en: 'Swallowing an error in one layer (catching and doing nothing), so the next layer/user never learns something went wrong. Either handle it properly or propagate it upward.',
        },
        {
          bn: 'শুধু success ভাবা, loading ও error path পরীক্ষা না করা। পুরো পথে চারটি অবস্থা (loading/error/empty/success) ইচ্ছাকৃতভাবে সামলান।',
          en: 'Thinking only of success and not exercising the loading and error paths. Deliberately handle all four states (loading/error/empty/success) end to end.',
        },
      ],
    },
    exerciseIds: ['fa.errors.ex1'],
    quizId: 'fa.errors.quiz',
  },
];

export const fullstackArchitectureExercises: Exercise[] = [
  {
    id: 'fa.contracts.ex1',
    lessonId: 'fa.contracts',
    type: 'fix_the_bug',
    prompt: {
      bn: 'এখানে client ও server একই "create order" ডেটার জন্য আলাদা, নকল type লিখেছে — এরা ইতিমধ্যে drift করেছে (server-এ quantity number, client-এ string)। একটি shared Zod schema বানিয়ে দুই পাশে ব্যবহার করে ঠিক করুন।',
      en: 'Here the client and server each wrote separate, duplicated types for the same "create order" data — they have already drifted (quantity is number on the server, string on the client). Fix it by creating one shared Zod schema used on both sides.',
    },
    starterCode: [
      '// server/orders.ts',
      'type CreateOrder = { productId: string; quantity: number };',
      '',
      '// client/orderForm.ts',
      'type CreateOrder = { productId: string; quantity: string };',
    ].join('\n'),
    solution: [
      '// packages/shared/orders.ts — এক উৎস, দুই পাশে',
      'export const CreateOrder = z.object({',
      '  productId: z.string(),',
      '  quantity: z.number().int().positive(),',
      '});',
      'export type CreateOrder = z.infer<typeof CreateOrder>;',
      '',
      '// server ও client উভয়ে: import { CreateOrder } from "@devora/shared";',
    ].join('\n'),
    hints: [
      { bn: 'একই ডেটার জন্য দুটি আলাদা type drift-এর কারণ; একটি উৎস রাখুন।', en: 'Two separate types for the same data cause drift; keep a single source.' },
      { bn: 'shared package-এ একটি Zod schema বানিয়ে z.infer দিয়ে type নিন, দুই পাশে import করুন।', en: 'Create one Zod schema in the shared package, derive the type with z.infer, and import it on both sides.' },
    ],
    difficulty: 'hard',
  },
  {
    id: 'fa.dataflow.ex1',
    lessonId: 'fa.dataflow',
    type: 'fix_the_bug',
    prompt: {
      bn: 'এই create-order flow-এ API handler auth ও validation উভয়ই বাদ দিয়ে সরাসরি DB-তে লিখছে — একটি গুরুতর ফাঁক। ধাপগুলো সঠিক ক্রমে (authn → authz/scoping → validation → DB) যোগ করে ঠিক করুন।',
      en: 'In this create-order flow the API handler skips both auth and validation and writes straight to the DB — a serious gap. Fix it by adding the steps in the correct order (authn → authz/scoping → validation → DB).',
    },
    starterCode: [
      'async function createOrder(req) {',
      '  return prisma.order.create({ data: req.body });',
      '}',
    ].join('\n'),
    solution: [
      'async function createOrder(req) {',
      '  const user = verifyToken(req);              // 1. authn',
      '  if (!user) throw new Unauthorized();',
      '  const parsed = CreateOrder.safeParse(req.body); // 2. validation (shared schema)',
      '  if (!parsed.success) throw new BadRequestException(parsed.error);',
      '  return prisma.order.create({                // 3. DB, scoped to the user',
      '    data: { ...parsed.data, userId: user.id },',
      '  });',
      '}',
    ].join('\n'),
    hints: [
      { bn: 'DB-তে লেখার আগে token যাচাই (authn) ও body validate করুন।', en: 'Before writing to the DB, verify the token (authn) and validate the body.' },
      { bn: 'নতুন order-কে current user-এ scoped করুন (userId: user.id), req.body সরাসরি নয়।', en: 'Scope the new order to the current user (userId: user.id), not raw req.body.' },
    ],
    difficulty: 'hard',
  },
  {
    id: 'fa.errors.ex1',
    lessonId: 'fa.errors',
    type: 'fix_the_bug',
    prompt: {
      bn: 'এই client component শুধু success case render করছে — fetch-এর loading ও error সম্পূর্ণ উপেক্ষিত, তাই loading-এ ফাঁকা ও error-এ crash করে। চারটি অবস্থা সঠিকভাবে সামলে end-to-end handling ঠিক করুন।',
      en: 'This client component renders only the success case — the fetch’s loading and error are entirely ignored, so it blanks while loading and crashes on error. Fix the end-to-end handling by handling the states properly.',
    },
    starterCode: [
      'function Orders() {',
      '  const { data } = useQuery({ queryKey: ["orders"], queryFn: fetchOrders });',
      '  return <List items={data} />;',
      '}',
    ].join('\n'),
    solution: [
      'function Orders() {',
      '  const { data, isLoading, isError, refetch } = useQuery({',
      '    queryKey: ["orders"], queryFn: fetchOrders,',
      '  });',
      '  if (isLoading) return <Spinner />;',
      '  if (isError) return <ErrorView onRetry={refetch} />;',
      '  if (data.length === 0) return <Empty />;',
      '  return <List items={data} />;',
      '}',
    ].join('\n'),
    hints: [
      { bn: 'useQuery থেকে isLoading ও isError নিয়ে data ব্যবহারের আগে সামলান।', en: 'Take isLoading and isError from useQuery and handle them before using data.' },
      { bn: 'loading/error/empty/success — চারটি অবস্থাই আলাদাভাবে render করুন।', en: 'Render all four states — loading/error/empty/success — distinctly.' },
    ],
    difficulty: 'expert',
  },
];

export const fullstackArchitectureQuizzes: Quiz[] = [
  {
    id: 'fa.overview.quiz',
    lessonId: 'fa.overview',
    questions: [
      {
        id: 'fa.overview.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'একটি সাধারণ full-stack request-এর সঠিক পথ কোনটি?', en: 'What is the correct path of a typical full-stack request?' },
        options: [
          { bn: 'database → client → API', en: 'database → client → API' },
          { bn: 'client → API (auth + logic) → database, তারপর response ফিরে আসে', en: 'client → API (auth + logic) → database, then the response comes back' },
          { bn: 'client → database সরাসরি, API ছাড়া', en: 'client → database directly, without the API' },
          { bn: 'শুধু client-এর মধ্যেই সব', en: 'Everything within the client only' },
        ],
        answer: 1,
        explanation: {
          bn: 'client API-কে অনুরোধ করে; API auth/logic চালিয়ে database-এ যায় এবং response ফেরায়।',
          en: 'The client requests the API; the API does auth/logic, goes to the database, and returns the response.',
        },
        difficulty: 'medium',
      },
      {
        id: 'fa.overview.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'secret ও বিশ্বাসযোগ্য business logic client স্তরে রাখা উচিত।', en: 'Secrets and trusted business logic should live in the client layer.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: false,
        explanation: {
          bn: 'client অবিশ্বস্ত; secret ও গুরুত্বপূর্ণ logic server স্তরে রাখতে হয়।',
          en: 'The client is untrusted; secrets and important logic belong in the server layer.',
        },
        difficulty: 'medium',
      },
    ],
  },
  {
    id: 'fa.contracts.quiz',
    lessonId: 'fa.contracts',
    questions: [
      {
        id: 'fa.contracts.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'client ও server একই ডেটার জন্য একটি shared schema ব্যবহার করলে মূল সুবিধা কী?', en: 'What is the main benefit of client and server using one shared schema for the same data?' },
        options: [
          { bn: 'অ্যাপ দেখতে সুন্দর হয়', en: 'The app looks prettier' },
          { bn: 'দুই পাশের type/validation সঙ্গতিপূর্ণ থাকে, drift হয় না', en: 'Both sides’ types/validation stay consistent and do not drift' },
          { bn: 'ডেটাবেজ দ্রুত হয়', en: 'The database gets faster' },
          { bn: 'কোনো সুবিধা নেই', en: 'There is no benefit' },
        ],
        answer: 1,
        explanation: {
          bn: 'এক উৎস থেকে চালালে এক জায়গায় পরিবর্তন দুই পাশে প্রযোজ্য হয় — drift দূর হয়।',
          en: 'Driving from one source means a change in one place applies to both — drift is eliminated.',
        },
        difficulty: 'hard',
      },
      {
        id: 'fa.contracts.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'একটি shared contract থাকলেও server-কে request validate করতেই হবে।', en: 'Even with a shared contract, the server must still validate requests.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: true,
        explanation: {
          bn: 'contract নথি মাত্র; client বাইপাস করা যায়, তাই server-এ enforce (validate) করা আবশ্যক।',
          en: 'A contract is just a document; the client can be bypassed, so the server must enforce (validate) it.',
        },
        difficulty: 'hard',
      },
    ],
  },
  {
    id: 'fa.dataflow.quiz',
    lessonId: 'fa.dataflow',
    questions: [
      {
        id: 'fa.dataflow.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'একটি write request-এ API-তে ধাপগুলোর সঠিক ক্রম কী?', en: 'What is the correct order of steps at the API for a write request?' },
        options: [
          { bn: 'database write → তারপর auth → তারপর validation', en: 'database write → then auth → then validation' },
          { bn: 'authentication → authorization → validation → database', en: 'authentication → authorization → validation → database' },
          { bn: 'validation → database → auth', en: 'validation → database → auth' },
          { bn: 'ক্রম গুরুত্বপূর্ণ নয়', en: 'The order does not matter' },
        ],
        answer: 1,
        explanation: {
          bn: 'আগে পরিচয় ও অনুমতি, তারপর input validate, তবেই database-এ লেখা নিরাপদ।',
          en: 'Identity and permission first, then validate input, only then is writing to the database safe.',
        },
        difficulty: 'hard',
      },
      {
        id: 'fa.dataflow.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'end-to-end feature ডিজাইনে মাঝের ধাপের ব্যর্থতা (auth/validation/DB error) client পর্যন্ত সঠিকভাবে পৌঁছানো উচিত।', en: 'In end-to-end feature design, a middle step’s failure (auth/validation/DB error) should surface correctly to the client.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: true,
        explanation: {
          bn: 'শুধু happy path নয়; প্রতিটি ব্যর্থতা সঠিক status/বার্তা হয়ে client-এ পৌঁছাতে হবে।',
          en: 'Not just the happy path; each failure must reach the client as a correct status/message.',
        },
        difficulty: 'hard',
      },
    ],
  },
  {
    id: 'fa.boundaries.quiz',
    lessonId: 'fa.boundaries',
    questions: [
      {
        id: 'fa.boundaries.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'API-কে একটি "trust boundary" বলার অর্থ কী?', en: 'What does calling the API a "trust boundary" mean?' },
        options: [
          { bn: 'API কখনো কিছু যাচাই করে না', en: 'The API never checks anything' },
          { bn: 'এটি অবিশ্বস্ত client ও বিশ্বস্ত অভ্যন্তরের সীমানা; এখানেই auth/authz/validation হয়', en: 'It is the border between the untrusted client and the trusted inside; auth/authz/validation happen here' },
          { bn: 'client সবসময় বিশ্বস্ত', en: 'The client is always trusted' },
          { bn: 'database সীমানা নিয়ন্ত্রণ করে', en: 'The database controls the boundary' },
        ],
        answer: 1,
        explanation: {
          bn: 'boundary-তেই সব যাচাই কেন্দ্রীভূত; এর ভেতরে ঢোকা ডেটা তবেই বিশ্বস্ত ধরা হয়।',
          en: 'All checks are centralised at the boundary; data entering inside is trusted only after passing it.',
        },
        difficulty: 'hard',
      },
      {
        id: 'fa.boundaries.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'client থেকে আসা ডেটা boundary পেরোনোর আগেই "বিশ্বস্ত" ধরে নেওয়া নিরাপদ।', en: 'It is safe to treat data from the client as "trusted" before it passes the boundary.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: false,
        explanation: {
          bn: 'boundary-তে auth+authz+validation না পেরোনো পর্যন্ত কোনো client ডেটা বিশ্বস্ত নয়।',
          en: 'No client data is trusted until it has passed auth+authz+validation at the boundary.',
        },
        difficulty: 'hard',
      },
    ],
  },
  {
    id: 'fa.state.quiz',
    lessonId: 'fa.state',
    questions: [
      {
        id: 'fa.state.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'server state-এর আসল source of truth কোথায়, এবং client কী রাখে?', en: 'Where is the real source of truth for server state, and what does the client keep?' },
        options: [
          { bn: 'client আসল উৎস; server শুধু backup', en: 'The client is the real source; the server is just a backup' },
          { bn: 'database আসল উৎস; client সেই state-এর একটি cache রাখে', en: 'The database is the real source; the client keeps a cache of that state' },
          { bn: 'কোনো source of truth নেই', en: 'There is no source of truth' },
          { bn: 'CSS ফাইল আসল উৎস', en: 'A CSS file is the real source' },
        ],
        answer: 1,
        explanation: {
          bn: 'server state-এর আসল, স্থায়ী উৎস database; client সেটি cache করে (যেমন TanStack Query)।',
          en: 'The real, durable source of server state is the database; the client caches it (e.g. TanStack Query).',
        },
        difficulty: 'hard',
      },
      {
        id: 'fa.state.quiz.q2',
        type: 'multiple_choice',
        prompt: { bn: 'নিচের কোনটি নিছক UI state, যা শুধু client-এ থাকা উচিত?', en: 'Which of the following is purely UI state that should live only on the client?' },
        options: [
          { bn: 'ব্যবহারকারীর order তালিকা', en: 'The user’s list of orders' },
          { bn: 'একটি modal খোলা আছে কি না', en: 'Whether a modal is open' },
          { bn: 'অ্যাকাউন্টের ব্যালেন্স', en: 'The account balance' },
          { bn: 'সংরক্ষিত ব্যবহারকারীর প্রোফাইল', en: 'The stored user profile' },
        ],
        answer: 1,
        explanation: {
          bn: 'modal খোলা/বন্ধ নিছক UI state; order/balance/profile হলো server state (DB-তে উৎস)।',
          en: 'A modal being open/closed is pure UI state; orders/balance/profile are server state (sourced in the DB).',
        },
        difficulty: 'hard',
      },
    ],
  },
  {
    id: 'fa.monorepo.quiz',
    lessonId: 'fa.monorepo',
    questions: [
      {
        id: 'fa.monorepo.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'monorepo-তে একটি shared package রাখার মূল সুবিধা কী?', en: 'What is the main benefit of keeping a shared package in a monorepo?' },
        options: [
          { bn: 'প্রতিটি app-এ কোড কপি-পেস্ট করা সহজ হয়', en: 'It makes copy-pasting code into each app easier' },
          { bn: 'type/schema/utility এক জায়গায় থাকে ও সব consumer সঙ্গে সঙ্গে পায়', en: 'Types/schemas/utilities live in one place and all consumers pick up changes at once' },
          { bn: 'ডেটাবেজ দ্রুত হয়', en: 'The database gets faster' },
          { bn: 'কোনো সুবিধা নেই', en: 'There is no benefit' },
        ],
        answer: 1,
        explanation: {
          bn: 'shared package একক উৎস দেয়; এক পরিবর্তন সব consumer পায়, drift হয় না।',
          en: 'A shared package gives one source; one change reaches all consumers, with no drift.',
        },
        difficulty: 'hard',
      },
      {
        id: 'fa.monorepo.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'package-গুলোর মধ্যে circular dependency এড়ানো উচিত; নির্ভরতা একমুখী রাখা ভালো।', en: 'Circular dependencies between packages should be avoided; keeping dependencies one-directional is better.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: true,
        explanation: {
          bn: 'circular dependency build/বোঝাপড়া জটিল করে; নির্ভরতা একমুখী (app → shared) রাখুন।',
          en: 'Circular dependencies complicate builds/reasoning; keep dependencies one-directional (app → shared).',
        },
        difficulty: 'hard',
      },
    ],
  },
  {
    id: 'fa.errors.quiz',
    lessonId: 'fa.errors',
    questions: [
      {
        id: 'fa.errors.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'end-to-end error handling-এ একটি স্তরে error "গিলে ফেলা" (catch করে কিছু না করা) কেন সমস্যা?', en: 'In end-to-end error handling, why is "swallowing" an error in one layer (catching and doing nothing) a problem?' },
        options: [
          { bn: 'এতে অ্যাপ দ্রুত হয়', en: 'It makes the app faster' },
          { bn: 'পরের স্তর/ user কখনো জানে না কিছু ভুল হয়েছে — ভাঙা/আটকে-থাকা অভিজ্ঞতা', en: 'The next layer/user never learns something went wrong — a broken/stuck experience' },
          { bn: 'এটি নিরাপত্তা বাড়ায়', en: 'It improves security' },
          { bn: 'কোনো সমস্যা নেই', en: 'It is not a problem' },
        ],
        answer: 1,
        explanation: {
          bn: 'error হয় সঠিকভাবে সামলাতে হবে, নয় উপরে propagate করতে হবে; নীরবে গিলে ফেলা নয়।',
          en: 'An error must be either handled properly or propagated upward; never silently swallowed.',
        },
        difficulty: 'expert',
      },
      {
        id: 'fa.errors.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'অপ্রত্যাশিত crash নিরাপদে আটকাতে client-এ একটি error boundary রাখা একটি ভালো অভ্যাস।', en: 'Having an error boundary on the client to safely catch unexpected crashes is good practice.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: true,
        explanation: {
          bn: 'error boundary অপ্রত্যাশিত crash ধরে পুরো অ্যাপ সাদা হয়ে যাওয়া ঠেকায় ও একটি fallback দেখায়।',
          en: 'An error boundary catches unexpected crashes, preventing a whole-app blank screen and showing a fallback.',
        },
        difficulty: 'expert',
      },
    ],
  },
];
