import type { Exercise, Lesson, Quiz } from '@devora/shared';

const MODULE = 'backend';

/**
 * Level 20 — Backend (skill: backend).
 *
 * Prerequisites: Levels 8 (REST), 19 (Authentication). Covers what a backend
 * does, the HTTP request/response cycle, structuring an API with
 * controllers/services/modules (separation of concerns), the middleware/guard
 * pipeline, request validation (never trust client input), consistent error
 * handling, configuration + safe secret management, and logging/observability.
 *
 * Accuracy notes: structural examples match this project's real API, which is
 * built with NestJS 10 (controllers, @Injectable services, modules) and
 * validates input with shared Zod schemas; configuration is read from
 * environment variables and provider secrets stay server-side only. Framework
 * APIs are labelled as NestJS where shown.
 *
 * Natural Bangla; technical terms (backend, server, controller, service,
 * module, middleware, guard, validation, DTO, environment variable, secret,
 * logging) stay in English.
 */
export const backendLessons: Lesson[] = [
  {
    id: 'be.whatis',
    moduleId: MODULE,
    slug: 'what-a-backend-does',
    title: { bn: 'Backend আসলে কী করে', en: 'What a Backend Does' },
    order: 0,
    difficulty: 'medium',
    estimatedMinutes: 18,
    content: {
      definition: {
        bn: 'backend হলো সার্ভারে চলা প্রোগ্রাম যা client (mobile/web app)-এর অনুরোধ গ্রহণ করে, ব্যবসায়িক যুক্তি (business logic) চালায়, ডেটাবেজের সঙ্গে কথা বলে, এবং নিরাপত্তা (authentication/authorization) জোরদার করে — তারপর একটি উত্তর ফেরত দেয়। সংবেদনশীল কাজ ও গোপন তথ্য (secret) backend-এ থাকে, client-এ নয়।',
        en: 'A backend is the program running on a server that receives requests from clients (mobile/web apps), runs business logic, talks to the database, and enforces security (authentication/authorization) — then returns a response. Sensitive work and secrets live on the backend, not on the client.',
      },
      motivation: {
        bn: 'client কোড user-এর ডিভাইসে চলে, তাই সেখানে কোনো গোপন তথ্য বা বিশ্বাসযোগ্য নিয়ম রাখা যায় না — যে কেউ তা দেখতে/বদলাতে পারে। backend একটি নিয়ন্ত্রিত, বিশ্বস্ত পরিবেশ: এখানেই নিরাপত্তা, সত্যিকারের ডেটা, এবং সব client-এর জন্য ভাগ-করা যুক্তি রাখা হয়।',
        en: 'Client code runs on the user’s device, so no secrets or trusted rules can live there — anyone can read/change them. The backend is a controlled, trusted environment: this is where security, the real data, and logic shared across all clients live.',
      },
      analogy: {
        bn: 'backend হলো রেস্তোরাঁর রান্নাঘর: অতিথিরা (client) মেনু দেখে অর্ডার দেয়, কিন্তু রেসিপি, কাঁচামালের ভাণ্ডার ও রান্না সব ভেতরে, নিয়ন্ত্রিত জায়গায় হয়। অতিথি শুধু তৈরি খাবার (response) পায়, রান্নাঘরে ঢোকে না।',
        en: 'A backend is the restaurant kitchen: guests (clients) order from the menu, but the recipes, the ingredient store and the cooking all happen inside, in a controlled space. The guest only gets the finished dish (the response), never entry to the kitchen.',
      },
      syntax: [
        'client  --(request)-->  BACKEND  --(query)-->  database',
        '         <--(response)--         <--(rows)---',
        '',
        '// backend-এর দায়িত্ব:',
        '// 1) request গ্রহণ ও যাচাই   2) auth/authz',
        '// 3) business logic           4) database',
        '// 5) নিরাপদ response তৈরি     (secret সবসময় server-side)',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'business logic বা নিরাপত্তা-নিয়ম client-এ রাখা। client বিশ্বাসযোগ্য নয়; গুরুত্বপূর্ণ সিদ্ধান্ত backend-এ নিতে হয়।',
          en: 'Putting business logic or security rules on the client. The client is not trustworthy; important decisions must be made on the backend.',
        },
        {
          bn: 'ধরে নেওয়া client সবসময় "সঠিক" request পাঠাবে। backend-কে যেকোনো, এমনকি ক্ষতিকর, input ধরে নিয়ে প্রস্তুত থাকতে হয়।',
          en: 'Assuming the client always sends "correct" requests. The backend must assume any, even malicious, input and be prepared.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'be.whatis.quiz',
  },
  {
    id: 'be.http',
    moduleId: MODULE,
    slug: 'request-response-and-status-codes',
    title: { bn: 'Request, Response ও Status Code', en: 'Request, Response and Status Codes' },
    order: 1,
    difficulty: 'medium',
    estimatedMinutes: 20,
    content: {
      definition: {
        bn: 'একটি HTTP request-এ থাকে method (GET/POST/PUT/PATCH/DELETE), path, headers, এবং প্রায়ই একটি body। backend এর উত্তর দেয় একটি response দিয়ে, যাতে থাকে status code (200 OK, 201 Created, 400 Bad Request, 401/403, 404, 500) ও body। method ও status code-এর সঠিক ব্যবহার API-কে অনুমানযোগ্য ও মানসম্মত করে।',
        en: 'An HTTP request has a method (GET/POST/PUT/PATCH/DELETE), a path, headers, and often a body. The backend replies with a response containing a status code (200 OK, 201 Created, 400 Bad Request, 401/403, 404, 500) and a body. Correct use of methods and status codes makes an API predictable and conventional.',
      },
      motivation: {
        bn: 'status code হলো client-এর সঙ্গে চুক্তি: 2xx সফল, 4xx client-এর ভুল, 5xx server-এর ভুল। সব কিছুতে 200 দিলে client বুঝবে না কখন retry করতে হবে, কখন user-কে error দেখাতে হবে। সঠিক code থাকলে TanStack Query-র মতো টুল নিজেই সঠিক আচরণ করে।',
        en: 'Status codes are the contract with the client: 2xx success, 4xx the client’s fault, 5xx the server’s fault. Returning 200 for everything leaves the client unable to tell when to retry or when to show the user an error. With correct codes, tools like TanStack Query behave correctly on their own.',
      },
      analogy: {
        bn: 'status code হলো ডাক বিভাগের স্ট্যাম্প: "বিতরণ সম্পন্ন" (200), "নতুন নিবন্ধিত" (201), "ঠিকানা ভুল" (400), "প্রাপক নেই" (404), "ডাকঘরে আগুন" (500)। প্রাপক শুধু খাম খুলেই বুঝে যায় কী ঘটেছে।',
        en: 'A status code is like a postal stamp: "delivered" (200), "newly registered" (201), "bad address" (400), "no such recipient" (404), "fire at the post office" (500). The recipient understands what happened just by reading the stamp.',
      },
      syntax: [
        'GET    /users       → 200 + list',
        'POST   /users       → 201 + created user',
        'GET    /users/999   → 404 (নেই)',
        'POST   /users {bad} → 400 (invalid input)',
        '... auth নেই        → 401;  অনুমতি নেই → 403',
        'অপ্রত্যাশিত crash    → 500',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'error-এও সবসময় 200 ফেরত দিয়ে body-তে { error: ... } রাখা। এতে client HTTP স্তরে সফল-ব্যর্থ আলাদা করতে পারে না; সঠিক 4xx/5xx দিন।',
          en: 'Always returning 200 even on errors with { error: ... } in the body. Then the client cannot distinguish success from failure at the HTTP level; return the proper 4xx/5xx.',
        },
        {
          bn: 'GET request দিয়ে data বদলানো (side effect)। GET নিরাপদ/idempotent হওয়া উচিত; বদলানোর জন্য POST/PUT/PATCH/DELETE ব্যবহার করুন।',
          en: 'Mutating data (side effects) with a GET request. GET should be safe/idempotent; use POST/PUT/PATCH/DELETE to change data.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'be.http.quiz',
  },
  {
    id: 'be.structure',
    moduleId: MODULE,
    slug: 'controllers-services-and-modules',
    title: { bn: 'Controller, Service ও Module', en: 'Controllers, Services and Modules' },
    order: 2,
    difficulty: 'hard',
    estimatedMinutes: 26,
    content: {
      definition: {
        bn: 'একটি সুগঠিত backend দায়িত্ব আলাদা করে: controller শুধু HTTP সামলায় (request পড়া, response ফেরানো), service-এ থাকে প্রকৃত business logic ও ডেটা-অ্যাক্সেস, আর module সম্পর্কিত controller+service-কে একত্রে গুছিয়ে dependency inject করে। (এই প্রজেক্টের API NestJS-এ এই কাঠামো ব্যবহার করে।)',
        en: 'A well-structured backend separates responsibilities: the controller only handles HTTP (reading the request, returning the response), the service holds the real business logic and data access, and the module groups related controllers + services together and wires up dependency injection. (This project’s API uses this structure in NestJS.)',
      },
      motivation: {
        bn: 'সব কিছু একটি controller-এ ঠেসে দিলে কোড পরীক্ষা করা কঠিন, পুনর্ব্যবহার অসম্ভব, আর এক পরিবর্তনে অনেক জায়গা ভাঙে। logic service-এ সরালে তা HTTP ছাড়াই unit-test করা যায় এবং একাধিক জায়গা থেকে ব্যবহার করা যায় — এটি backend-কে বড় হতে দেয়।',
        en: 'Cramming everything into one controller makes code hard to test, impossible to reuse, and one change breaks many places. Moving logic into a service lets it be unit-tested without HTTP and reused from several places — this lets the backend scale.',
      },
      analogy: {
        bn: 'controller হলো রেস্তোরাঁর ওয়েটার (অর্ডার নেয়, খাবার দেয়), service হলো শেফ (আসল রান্না), আর module হলো পুরো রান্নাঘরের ব্যবস্থাপনা যা ওয়েটার-শেফকে এক দলে বাঁধে। ওয়েটার রান্না করে না; শেফ টেবিলে যায় না।',
        en: 'The controller is the waiter (takes orders, delivers food), the service is the chef (the real cooking), and the module is the kitchen management that binds waiter and chef into one team. The waiter does not cook; the chef does not go to the table.',
      },
      syntax: [
        '// NestJS: controller শুধু HTTP সামলায়, service-কে ডাকে',
        '@Controller("users")',
        'export class UsersController {',
        '  constructor(private readonly users: UsersService) {}',
        '  @Get(":id")',
        '  getOne(@Param("id") id: string) {',
        '    return this.users.findById(id); // logic service-এ',
        '  }',
        '}',
      ].join('\n'),
      basicExample: [
        '// service-এ business logic ও ডেটা-অ্যাক্সেস (HTTP-মুক্ত, সহজে test যোগ্য)',
        '@Injectable()',
        'export class UsersService {',
        '  constructor(private readonly repo: UsersRepository) {}',
        '  async findById(id: string) {',
        '    const user = await this.repo.findById(id);',
        '    if (!user) throw new NotFoundException();',
        '    return user;',
        '  }',
        '}',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'controller-এর ভেতরেই ডেটাবেজ query ও business logic লিখে ফেলা। এতে test ও পুনর্ব্যবহার কঠিন হয়; logic service-এ রাখুন।',
          en: 'Writing database queries and business logic directly inside the controller. This makes testing and reuse hard; keep logic in the service.',
        },
        {
          bn: 'service-এ HTTP-নির্দিষ্ট জিনিস (req/res object, status code) টেনে আনা। service HTTP সম্পর্কে কিছু জানবে না — তাহলেই তা যেকোনো জায়গা থেকে ব্যবহারযোগ্য থাকে।',
          en: 'Pulling HTTP-specific things (req/res objects, status codes) into the service. The service should know nothing about HTTP — only then is it reusable from anywhere.',
        },
      ],
    },
    exerciseIds: ['be.structure.ex1'],
    quizId: 'be.structure.quiz',
  },
  {
    id: 'be.middleware',
    moduleId: MODULE,
    slug: 'the-request-pipeline-middleware-guards',
    title: { bn: 'Request Pipeline: Middleware ও Guard', en: 'The Request Pipeline: Middleware and Guards' },
    order: 3,
    difficulty: 'hard',
    estimatedMinutes: 24,
    content: {
      definition: {
        bn: 'একটি request controller-এ পৌঁছানোর আগে একটি pipeline-এর মধ্য দিয়ে যায়: middleware (logging, body parsing-এর মতো সাধারণ প্রাক-প্রক্রিয়া) এবং guard (এই request চালানোর অনুমতি আছে কি না, যেমন token যাচাই)। এরা request থামাতে বা সমৃদ্ধ করতে পারে — ফলে cross-cutting নিয়ম এক জায়গায় থাকে, প্রতিটি handler-এ পুনরাবৃত্তি নয়।',
        en: 'Before a request reaches the controller, it passes through a pipeline: middleware (generic pre-processing such as logging and body parsing) and guards (whether this request is allowed to run, e.g. verifying a token). They can stop or enrich the request — so cross-cutting rules live in one place instead of being repeated in every handler.',
      },
      motivation: {
        bn: 'authentication বা logging-এর মতো কাজ প্রায় প্রতিটি endpoint-এ দরকার। প্রতিটিতে একই কোড কপি করলে ভুল ও অসঙ্গতি আসে, আর একটি জায়গায় ভুলে গেলে নিরাপত্তা-ছিদ্র হয়। pipeline এই নিয়ম কেন্দ্রীভূত ও ধারাবাহিক করে।',
        en: 'Work like authentication or logging is needed on almost every endpoint. Copying the same code into each invites mistakes and inconsistency, and forgetting it in one place creates a security hole. The pipeline centralises these rules and keeps them consistent.',
      },
      analogy: {
        bn: 'pipeline হলো বিমানবন্দরের নিরাপত্তা-চেক: boarding gate (controller)-এ পৌঁছানোর আগে প্রত্যেককে একই scanner (middleware) ও পরিচয়-যাচাই (guard) দিয়ে যেতে হয়। অনুমতি না থাকলে এখানেই থামিয়ে দেওয়া হয়।',
        en: 'The pipeline is like airport security: before reaching the boarding gate (the controller), everyone passes the same scanner (middleware) and ID check (guard). If not allowed, they are stopped right there.',
      },
      syntax: [
        '// NestJS guard: controller-এ পৌঁছানোর আগে অনুমতি যাচাই',
        '@Injectable()',
        'export class AuthGuard implements CanActivate {',
        '  canActivate(ctx: ExecutionContext): boolean {',
        '    const req = ctx.switchToHttp().getRequest();',
        '    const user = verifyToken(req.headers.authorization);',
        '    if (!user) return false; // 403 — pipeline এখানেই থামে',
        '    req.user = user;          // পরের ধাপের জন্য সমৃদ্ধ করা',
        '    return true;',
        '  }',
        '}',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'প্রতিটি controller handler-এ আলাদা করে auth/logging কোড কপি করা। cross-cutting নিয়ম middleware/guard-এ কেন্দ্রীভূত করুন।',
          en: 'Copying auth/logging code separately into every controller handler. Centralise cross-cutting rules in middleware/guards.',
        },
        {
          bn: 'guard-কে শুধু UI-র মতো ভাবা। guard হলো সত্যিকারের server-side enforcement; এটি client-side route guard নয়।',
          en: 'Treating a guard like UI. A guard is real server-side enforcement; it is not a client-side route guard.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'be.middleware.quiz',
  },
  {
    id: 'be.validation',
    moduleId: MODULE,
    slug: 'validating-every-request',
    title: { bn: 'প্রতিটি Request যাচাই করা', en: 'Validating Every Request' },
    order: 4,
    difficulty: 'hard',
    estimatedMinutes: 26,
    content: {
      definition: {
        bn: 'backend কখনোই client-এর পাঠানো input বিশ্বাস করবে না — প্রতিটি request-এর body/params/query নির্দিষ্ট schema দিয়ে যাচাই করে (type, প্রয়োজনীয় field, সীমা, ফরম্যাট), আর অবৈধ হলে 400 ফেরত দেয়। একটি schema (যেমন Zod) দিয়ে একই সঙ্গে validation ও সঠিক TypeScript type পাওয়া যায়।',
        en: 'A backend must never trust input sent by the client — it validates every request’s body/params/query against a defined schema (types, required fields, ranges, formats) and returns 400 when invalid. A single schema (such as Zod) gives both validation and the correct TypeScript type at once.',
      },
      motivation: {
        bn: 'অযাচাই input বহু বাগ ও নিরাপত্তা-দুর্বলতার মূল: crash, ভুল ডেটা সংরক্ষণ, injection আক্রমণ। "client তো ফর্মে validate করেছে" যথেষ্ট নয় — client বাইপাস করা যায়; সীমানা (server) সবসময় আবার যাচাই করবে। এটি Level 19-এর "client বিশ্বাস করো না" নীতিরই ধারাবাহিকতা।',
        en: 'Unvalidated input is the root of many bugs and vulnerabilities: crashes, storing bad data, injection attacks. "The client already validated the form" is not enough — the client can be bypassed; the boundary (the server) must always re-validate. This continues Level 19’s "never trust the client" principle.',
      },
      analogy: {
        bn: 'request validation হলো সীমান্তে অভিবাসন-যাচাই: কাগজপত্র সঠিক ফরম্যাটে ও বৈধ না হলে ভেতরে ঢুকতে দেওয়া হয় না। "ভেতরে" (business logic) শুধু বিশ্বস্ত, যাচাইকৃত ডেটা-ই পৌঁছায়।',
        en: 'Request validation is like immigration control at the border: if the papers are not in the right format and valid, you are not let in. Only trusted, validated data reaches "inside" (the business logic).',
      },
      syntax: [
        '// shared Zod schema (এই প্রজেক্টে client ও server একই schema ভাগ করে)',
        'const CreateUser = z.object({',
        '  email: z.string().email(),',
        '  password: z.string().min(8),',
        '});',
        '',
        '// controller-এ: যাচাই না হলে এখানেই 400',
        'const parsed = CreateUser.safeParse(req.body);',
        'if (!parsed.success) throw new BadRequestException(parsed.error);',
        '// parsed.data এখন টাইপ-নিরাপদ ও বিশ্বস্ত',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'req.body সরাসরি ব্যবহার/সংরক্ষণ করা, কারণ "client তো যাচাই করেছে"। client বাইপাস করা যায়; server-এ সবসময় আবার যাচাই করুন।',
          en: 'Using/storing req.body directly because "the client already validated". The client can be bypassed; always re-validate on the server.',
        },
        {
          bn: 'শুধু presence দেখা (field আছে কি না) কিন্তু type/সীমা/ফরম্যাট না দেখা — যেমন email আসলে email কি না, বয়স negative কি না।',
          en: 'Checking only presence (does the field exist) but not type/range/format — e.g. whether an email is really an email, or an age is negative.',
        },
      ],
    },
    exerciseIds: ['be.validation.ex1'],
    quizId: 'be.validation.quiz',
  },
  {
    id: 'be.errors',
    moduleId: MODULE,
    slug: 'consistent-error-handling',
    title: { bn: 'ধারাবাহিক Error Handling', en: 'Consistent Error Handling' },
    order: 5,
    difficulty: 'hard',
    estimatedMinutes: 24,
    content: {
      definition: {
        bn: 'ভালো backend প্রতিটি error-কে একটি ধারাবাহিক আকারে ফেরত দেয়: সঠিক status code (400/401/403/404/409/500) ও একটি নিরাপদ, পাঠযোগ্য বার্তা — কখনো raw stack trace বা অভ্যন্তরীণ বিবরণ client-কে দেখায় না। প্রত্যাশিত error (validation, not found) আলাদাভাবে সামলানো হয়; অপ্রত্যাশিত error 500 হয় কিন্তু server-এ বিস্তারিত log থাকে।',
        en: 'A good backend returns every error in a consistent shape: the correct status code (400/401/403/404/409/500) and a safe, readable message — never exposing a raw stack trace or internal details to the client. Expected errors (validation, not found) are handled distinctly; unexpected errors become 500 but keep full detail in the server logs.',
      },
      motivation: {
        bn: 'অসঙ্গত বা ফাঁস-করা error client-এ পরিচালনা কঠিন করে এবং আক্রমণকারীকে অভ্যন্তরীণ তথ্য (ফাইল পথ, লাইব্রেরি সংস্করণ, SQL) জানিয়ে দেয়। একটি অভিন্ন error-ফরম্যাট client-এ সহজ handling দেয় এবং সংবেদনশীল বিবরণ গোপন রাখে।',
        en: 'Inconsistent or leaky errors make client handling hard and reveal internal details (file paths, library versions, SQL) to an attacker. One uniform error format gives the client easy handling and keeps sensitive details hidden.',
      },
      analogy: {
        bn: 'error handling হলো একজন পেশাদার receptionist: সমস্যা হলে তিনি ভদ্রভাবে "দুঃখিত, এই অনুরোধটি প্রক্রিয়া করা গেল না" বলেন — অফিসের ভেতরের গোপন নথি বা কর্মীর ব্যক্তিগত নোট পড়ে শোনান না। বিস্তারিত ভেতরের log-এ থাকে।',
        en: 'Error handling is like a professional receptionist: on a problem they politely say "sorry, this request could not be processed" — they do not read out the office’s confidential files or staff’s private notes. The detail stays in the internal logs.',
      },
      syntax: [
        '// প্রত্যাশিত error → নির্দিষ্ট status; অপ্রত্যাশিত → 500 + log',
        'try {',
        '  return await users.findById(id);',
        '} catch (err) {',
        '  if (err instanceof NotFoundException) throw err; // 404',
        '  logger.error(err);            // পূর্ণ বিবরণ শুধু server log-এ',
        '  throw new InternalServerError("Something went wrong"); // 500, নিরাপদ বার্তা',
        '}',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'client-কে raw error/stack trace ফেরত দেওয়া। এটি অভ্যন্তরীণ তথ্য ফাঁস করে; নিরাপদ বার্তা দিন, বিস্তারিত শুধু log-এ।',
          en: 'Returning the raw error/stack trace to the client. It leaks internal details; return a safe message and keep the detail only in logs.',
        },
        {
          bn: 'সব error-কে একইভাবে (সব 500, বা সব 200) সামলানো। validation/not-found/conflict-এর জন্য সঠিক আলাদা status দিন।',
          en: 'Handling all errors the same way (all 500, or all 200). Return the correct distinct status for validation/not-found/conflict.',
        },
      ],
    },
    exerciseIds: ['be.errors.ex1'],
    quizId: 'be.errors.quiz',
  },
  {
    id: 'be.config',
    moduleId: MODULE,
    slug: 'configuration-and-secrets',
    title: { bn: 'Configuration ও Secret', en: 'Configuration and Secrets' },
    order: 6,
    difficulty: 'hard',
    estimatedMinutes: 24,
    content: {
      definition: {
        bn: 'পরিবেশভেদে বদলানো মান (port, database URL) এবং গোপন তথ্য (AI_API_KEY, AUTH_SECRET) কোডে hardcode না করে environment variable থেকে পড়া হয়। secret কখনো source control বা client bundle-এ যাবে না — শুধু server-side পরিবেশে থাকে। অ্যাপ চালুর সময় প্রয়োজনীয় config আছে কি না যাচাই করে না থাকলে দ্রুত fail করা উচিত।',
        en: 'Values that change per environment (port, database URL) and secrets (AI_API_KEY, AUTH_SECRET) are read from environment variables rather than hardcoded. Secrets must never go into source control or the client bundle — they live only in the server-side environment. On startup the app should validate that required config exists and fail fast if it does not.',
      },
      motivation: {
        bn: 'secret hardcode বা commit করলে একবার ফাঁস হলে চিরকালের ঝুঁকি — git history-তেও থেকে যায়। env থেকে পড়লে একই কোড dev/staging/production-এ ভিন্ন মানে চলে, আর secret কোড থেকে আলাদা ও নিরাপদ থাকে। এটি এই প্রজেক্টের কঠোর নিয়ম: provider secret কেবল server-side।',
        en: 'Hardcoding or committing a secret means one leak is a permanent risk — it even stays in git history. Reading from env lets the same code run with different values in dev/staging/production, and keeps the secret separate from code and safe. This is a strict rule in this project: provider secrets are server-side only.',
      },
      analogy: {
        bn: 'config হলো বাড়ির চাবি: আপনি চাবিটি বাড়ির সামনের দেয়ালে লিখে রাখেন না (hardcode), বরং আলাদা, নিরাপদ জায়গায় রাখেন (env)। বাড়ি (কোড) একই থাকে, কিন্তু প্রতিটি বাড়ির চাবি (secret) আলাদা ও গোপন।',
        en: 'Config is like a house key: you do not write the key on the front wall of the house (hardcoding), you keep it in a separate, safe place (env). The house (code) stays the same, but each house’s key (secret) is separate and private.',
      },
      syntax: [
        '// env থেকে config পড়ুন; secret কোডে নয়',
        'const dbUrl = process.env.DATABASE_URL;',
        'const authSecret = process.env.AUTH_SECRET; // server-side only',
        '',
        '// fail fast: প্রয়োজনীয় secret না থাকলে চালু হতেই দেবেন না',
        'if (!authSecret) throw new Error("AUTH_SECRET is required");',
        '',
        '// .env গোপন → .gitignore-এ; শুধু .env.example commit করুন',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'API key/secret সরাসরি কোডে লিখে repo-তে commit করা, অথবা client-এ পাঠানো। secret শুধু server-side env-এ রাখুন; .env commit করবেন না।',
          en: 'Writing an API key/secret directly in code and committing it to the repo, or shipping it to the client. Keep secrets only in server-side env; never commit .env.',
        },
        {
          bn: 'প্রয়োজনীয় config না থাকলেও নীরবে চালিয়ে যাওয়া (বা placeholder দিয়ে)। চালুর সময় যাচাই করে স্পষ্ট error দিয়ে fail fast করুন।',
          en: 'Silently continuing (or using a placeholder) when required config is missing. Validate on startup and fail fast with a clear error.',
        },
      ],
    },
    exerciseIds: ['be.config.ex1'],
    quizId: 'be.config.quiz',
  },
  {
    id: 'be.logging',
    moduleId: MODULE,
    slug: 'logging-and-observability',
    title: { bn: 'Logging ও Observability', en: 'Logging and Observability' },
    order: 7,
    difficulty: 'hard',
    estimatedMinutes: 22,
    content: {
      definition: {
        bn: 'logging হলো backend-এ কী ঘটছে তার কাঠামোবদ্ধ রেকর্ড রাখা — request, error, এবং গুরুত্বপূর্ণ ঘটনা — উপযুক্ত স্তর (debug/info/warn/error) সহ। ভালো log সমস্যা নির্ণয় (observability) সম্ভব করে, কিন্তু কখনো সংবেদনশীল তথ্য (password, token, secret, পূর্ণ card নম্বর) log করে না।',
        en: 'Logging is keeping a structured record of what happens in the backend — requests, errors, and important events — at an appropriate level (debug/info/warn/error). Good logs make diagnosing problems possible (observability), but must never log sensitive data (passwords, tokens, secrets, full card numbers).',
      },
      motivation: {
        bn: 'production-এ আপনি code-এর ভেতর debugger বসাতে পারেন না; log-ই আপনার চোখ — কী ঘটেছিল তা পরে বোঝার একমাত্র উপায়। কিন্তু অসতর্ক log নিজেই ফাঁসের উৎস হতে পারে (token/password log হয়ে গেলে)। তাই কী log করবেন ততটাই গুরুত্বপূর্ণ কী log করবেন না।',
        en: 'In production you cannot attach a debugger inside the code; logs are your eyes — the only way to understand later what happened. But careless logging can itself become a leak (if tokens/passwords get logged). So what you log is as important as what you do not log.',
      },
      analogy: {
        bn: 'logging হলো বিমানের black box: স্বাভাবিক সময়ে কেউ তাকায় না, কিন্তু সমস্যা হলে এটিই বলে দেয় ঠিক কী, কখন ঘটেছে। তবে black box-এ যাত্রীদের ব্যক্তিগত গোপন তথ্য রাখা হয় না।',
        en: 'Logging is like an aircraft black box: nobody looks at it in normal times, but when something goes wrong it tells you exactly what happened and when. Yet the black box does not store passengers’ private secrets.',
      },
      syntax: [
        '// স্তরভিত্তিক, কাঠামোবদ্ধ log — কিন্তু secret কখনো নয়',
        'logger.info("user login", { userId: user.id });   // ok',
        'logger.error("db query failed", { query, err });  // ok (server-side)',
        '',
        '// কখনো নয়:',
        '// logger.info("login", { password, token });  ❌ secret ফাঁস',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'password, token বা secret log করা। log প্রায়ই সংরক্ষিত/ফরোয়ার্ড হয়; সেখানে সংবেদনশীল তথ্য থাকলে তা ফাঁসের বড় উৎস।',
          en: 'Logging passwords, tokens or secrets. Logs are often stored/forwarded; sensitive data there becomes a major leak source.',
        },
        {
          bn: 'কিছুই log না করা, ফলে production-এ সমস্যা হলে কী ঘটেছিল বোঝার কোনো উপায় থাকে না। অন্তত error ও গুরুত্বপূর্ণ ঘটনা log করুন।',
          en: 'Logging nothing, so when a problem hits production there is no way to tell what happened. Log at least errors and important events.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'be.logging.quiz',
  },
];

export const backendExercises: Exercise[] = [
  {
    id: 'be.structure.ex1',
    lessonId: 'be.structure',
    type: 'fix_the_bug',
    prompt: {
      bn: 'এই NestJS controller নিজেই ডেটাবেজ query ও business logic চালাচ্ছে — তাই test ও পুনর্ব্যবহার কঠিন। logic-টি UsersService-এ সরিয়ে controller থেকে শুধু service-কে ডেকে ঠিক করুন।',
      en: 'This NestJS controller runs the database query and business logic itself — making it hard to test and reuse. Fix it by moving the logic into UsersService and having the controller just call the service.',
    },
    starterCode: [
      '@Controller("users")',
      'export class UsersController {',
      '  constructor(private readonly repo: UsersRepository) {}',
      '  @Get(":id")',
      '  async getOne(@Param("id") id: string) {',
      '    const user = await this.repo.findById(id);',
      '    if (!user) throw new NotFoundException();',
      '    return user;',
      '  }',
      '}',
    ].join('\n'),
    solution: [
      '@Injectable()',
      'export class UsersService {',
      '  constructor(private readonly repo: UsersRepository) {}',
      '  async findById(id: string) {',
      '    const user = await this.repo.findById(id);',
      '    if (!user) throw new NotFoundException();',
      '    return user;',
      '  }',
      '}',
      '',
      '@Controller("users")',
      'export class UsersController {',
      '  constructor(private readonly users: UsersService) {}',
      '  @Get(":id")',
      '  getOne(@Param("id") id: string) {',
      '    return this.users.findById(id);',
      '  }',
      '}',
    ].join('\n'),
    hints: [
      { bn: 'business logic ও ডেটা-অ্যাক্সেস service-এ থাকা উচিত, controller-এ নয়।', en: 'Business logic and data access belong in the service, not the controller.' },
      { bn: 'controller শুধু service-কে ডাকবে এবং ফলাফল ফেরত দেবে।', en: 'The controller should only call the service and return the result.' },
    ],
    difficulty: 'hard',
  },
  {
    id: 'be.validation.ex1',
    lessonId: 'be.validation',
    type: 'fix_the_bug',
    prompt: {
      bn: 'এই handler client-এর req.body সরাসরি সংরক্ষণ করছে কোনো যাচাই ছাড়াই — অবৈধ/ক্ষতিকর ডেটা ঢুকে যেতে পারে। shared Zod schema দিয়ে যাচাই করে, অবৈধ হলে 400 দিয়ে ঠিক করুন।',
      en: 'This handler stores the client’s req.body directly without any validation — invalid/malicious data can get in. Fix it by validating with the shared Zod schema and returning 400 when invalid.',
    },
    starterCode: [
      'async function createUser(req) {',
      '  return await users.save(req.body);',
      '}',
    ].join('\n'),
    solution: [
      'const CreateUser = z.object({',
      '  email: z.string().email(),',
      '  password: z.string().min(8),',
      '});',
      '',
      'async function createUser(req) {',
      '  const parsed = CreateUser.safeParse(req.body);',
      '  if (!parsed.success) throw new BadRequestException(parsed.error);',
      '  return await users.save(parsed.data);',
      '}',
    ].join('\n'),
    hints: [
      { bn: 'সংরক্ষণের আগে req.body একটি schema দিয়ে যাচাই করুন; client-কে বিশ্বাস করবেন না।', en: 'Validate req.body against a schema before saving; never trust the client.' },
      { bn: 'safeParse ব্যর্থ হলে BadRequestException (400) ছুড়ুন; সফল হলে parsed.data ব্যবহার করুন।', en: 'If safeParse fails throw BadRequestException (400); on success use parsed.data.' },
    ],
    difficulty: 'hard',
  },
  {
    id: 'be.errors.ex1',
    lessonId: 'be.errors',
    type: 'fix_the_bug',
    prompt: {
      bn: 'এই handler ধরা-পড়া error-এর raw বার্তা ও stack client-কে ফেরত দিচ্ছে (অভ্যন্তরীণ তথ্য ফাঁস), এবং সবসময় 200 দিচ্ছে। server-এ log করে, নিরাপদ বার্তা ও সঠিক status দিয়ে ঠিক করুন।',
      en: 'This handler returns the caught error’s raw message and stack to the client (leaking internals), and always returns 200. Fix it by logging on the server and returning a safe message with the correct status.',
    },
    starterCode: [
      'async function getReport(req, res) {',
      '  try {',
      '    const data = await reports.build(req.params.id);',
      '    res.status(200).json(data);',
      '  } catch (err) {',
      '    res.status(200).json({ error: err.stack });',
      '  }',
      '}',
    ].join('\n'),
    solution: [
      'async function getReport(req, res) {',
      '  try {',
      '    const data = await reports.build(req.params.id);',
      '    res.status(200).json(data);',
      '  } catch (err) {',
      '    if (err instanceof NotFoundError) {',
      '      return res.status(404).json({ error: "Report not found" });',
      '    }',
      '    logger.error(err); // পূর্ণ বিবরণ শুধু server log-এ',
      '    res.status(500).json({ error: "Something went wrong" });',
      '  }',
      '}',
    ].join('\n'),
    hints: [
      { bn: 'raw err.stack কখনো client-কে দেবেন না; বিস্তারিত শুধু server log-এ রাখুন।', en: 'Never send raw err.stack to the client; keep the detail only in server logs.' },
      { bn: 'প্রত্যাশিত error (not found) → 404; অপ্রত্যাশিত → 500 + নিরাপদ বার্তা।', en: 'Expected error (not found) → 404; unexpected → 500 + a safe message.' },
    ],
    difficulty: 'hard',
  },
  {
    id: 'be.config.ex1',
    lessonId: 'be.config',
    type: 'fix_the_bug',
    prompt: {
      bn: 'এই কোডে AUTH_SECRET সরাসরি hardcode করা আছে — commit হলে চিরকালের ঝুঁকি। secret-টি environment variable থেকে পড়ে, না থাকলে fail fast করে ঠিক করুন।',
      en: 'This code hardcodes AUTH_SECRET directly — a permanent risk once committed. Fix it by reading the secret from an environment variable and failing fast if it is missing.',
    },
    starterCode: [
      'const AUTH_SECRET = "super-secret-123";',
      '',
      'function sign(body) {',
      '  return createHmac("sha256", AUTH_SECRET).update(body).digest("base64url");',
      '}',
    ].join('\n'),
    solution: [
      'const AUTH_SECRET = process.env.AUTH_SECRET;',
      'if (!AUTH_SECRET) throw new Error("AUTH_SECRET is required");',
      '',
      'function sign(body) {',
      '  return createHmac("sha256", AUTH_SECRET).update(body).digest("base64url");',
      '}',
    ].join('\n'),
    hints: [
      { bn: 'secret কোডে hardcode করবেন না; process.env থেকে পড়ুন (server-side only)।', en: 'Never hardcode a secret; read it from process.env (server-side only).' },
      { bn: 'secret না থাকলে স্পষ্ট error দিয়ে চালু হতেই দেবেন না (fail fast)।', en: 'If the secret is missing, refuse to start with a clear error (fail fast).' },
    ],
    difficulty: 'hard',
  },
];

export const backendQuizzes: Quiz[] = [
  {
    id: 'be.whatis.quiz',
    lessonId: 'be.whatis',
    questions: [
      {
        id: 'be.whatis.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'গোপন তথ্য (secret) ও বিশ্বাসযোগ্য নিরাপত্তা-নিয়ম কোথায় রাখা উচিত?', en: 'Where should secrets and trusted security rules live?' },
        options: [
          { bn: 'client (mobile/web) কোডে, দ্রুততার জন্য', en: 'In client (mobile/web) code, for speed' },
          { bn: 'backend-এ, যা একটি নিয়ন্ত্রিত বিশ্বস্ত পরিবেশ', en: 'On the backend, which is a controlled, trusted environment' },
          { bn: 'একটি public GitHub repo-তে', en: 'In a public GitHub repo' },
          { bn: 'CSS ফাইলে', en: 'In a CSS file' },
        ],
        answer: 1,
        explanation: {
          bn: 'client user-এর ডিভাইসে চলে ও বিশ্বাসযোগ্য নয়; secret ও গুরুত্বপূর্ণ সিদ্ধান্ত backend-এ রাখতে হয়।',
          en: 'The client runs on the user’s device and is untrusted; secrets and important decisions belong on the backend.',
        },
        difficulty: 'medium',
      },
      {
        id: 'be.whatis.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'backend ধরে নিতে পারে client সবসময় সঠিক ও নিরাপদ request পাঠাবে।', en: 'The backend can assume the client always sends correct and safe requests.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: false,
        explanation: {
          bn: 'backend-কে যেকোনো, এমনকি ক্ষতিকর, input ধরে নিয়ে প্রস্তুত থাকতে হয়।',
          en: 'The backend must assume any, even malicious, input and be prepared.',
        },
        difficulty: 'medium',
      },
    ],
  },
  {
    id: 'be.http.quiz',
    lessonId: 'be.http',
    questions: [
      {
        id: 'be.http.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'একটি নতুন resource সফলভাবে তৈরি হলে সাধারণত কোন status code দেওয়া হয়?', en: 'Which status code is typically returned when a new resource is successfully created?' },
        options: [
          { bn: '200 OK', en: '200 OK' },
          { bn: '201 Created', en: '201 Created' },
          { bn: '404 Not Found', en: '404 Not Found' },
          { bn: '500 Internal Server Error', en: '500 Internal Server Error' },
        ],
        answer: 1,
        explanation: {
          bn: '201 মানে অনুরোধ সফল এবং একটি নতুন resource তৈরি হয়েছে।',
          en: '201 means the request succeeded and a new resource was created.',
        },
        difficulty: 'medium',
      },
      {
        id: 'be.http.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'error হলেও সবসময় 200 ফেরত দিয়ে body-তে error রাখা ভালো অভ্যাস।', en: 'Always returning 200 even on error, with the error in the body, is good practice.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: false,
        explanation: {
          bn: 'সঠিক 4xx/5xx status দিলে client HTTP স্তরেই সফল-ব্যর্থ আলাদা করতে পারে।',
          en: 'Proper 4xx/5xx status lets the client distinguish success from failure at the HTTP level.',
        },
        difficulty: 'medium',
      },
    ],
  },
  {
    id: 'be.structure.quiz',
    lessonId: 'be.structure',
    questions: [
      {
        id: 'be.structure.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'controller আর service-এর মধ্যে দায়িত্ব কীভাবে ভাগ হওয়া উচিত?', en: 'How should responsibility be split between a controller and a service?' },
        options: [
          { bn: 'controller-এ সব কিছু; service অপ্রয়োজনীয়', en: 'Everything in the controller; the service is unnecessary' },
          { bn: 'controller শুধু HTTP সামলায়; business logic ও ডেটা-অ্যাক্সেস service-এ', en: 'The controller only handles HTTP; business logic and data access go in the service' },
          { bn: 'service HTTP সামলায়; controller ডেটাবেজ সামলায়', en: 'The service handles HTTP; the controller handles the database' },
          { bn: 'দুটিই একই ফাইলে সব করে', en: 'Both do everything in the same file' },
        ],
        answer: 1,
        explanation: {
          bn: 'controller-এ শুধু HTTP, service-এ logic — এতে test ও পুনর্ব্যবহার সহজ হয়।',
          en: 'HTTP only in the controller, logic in the service — this makes testing and reuse easy.',
        },
        difficulty: 'hard',
      },
      {
        id: 'be.structure.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'service-এর ভেতরে req/res object বা status code ব্যবহার করা উচিত নয়।', en: 'A service should not use req/res objects or status codes inside it.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: true,
        explanation: {
          bn: 'service HTTP সম্পর্কে অজ্ঞ থাকলে তবেই যেকোনো জায়গা থেকে পুনর্ব্যবহার ও সহজে test করা যায়।',
          en: 'Only if the service is HTTP-agnostic can it be reused anywhere and tested easily.',
        },
        difficulty: 'hard',
      },
    ],
  },
  {
    id: 'be.middleware.quiz',
    lessonId: 'be.middleware',
    questions: [
      {
        id: 'be.middleware.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'authentication-এর মতো cross-cutting নিয়ম কোথায় রাখা সবচেয়ে ভালো?', en: 'Where is it best to put cross-cutting rules like authentication?' },
        options: [
          { bn: 'প্রতিটি controller handler-এ কপি করে', en: 'Copied into every controller handler' },
          { bn: 'pipeline-এ (middleware/guard)-এ কেন্দ্রীভূতভাবে', en: 'Centralised in the pipeline (middleware/guards)' },
          { bn: 'frontend-এ', en: 'On the frontend' },
          { bn: 'ডেটাবেজে', en: 'In the database' },
        ],
        answer: 1,
        explanation: {
          bn: 'pipeline-এ রাখলে নিয়ম এক জায়গায়, ধারাবাহিক থাকে এবং ভুলে যাওয়ার ঝুঁকি কমে।',
          en: 'Putting them in the pipeline keeps rules in one place, consistent, and less likely to be forgotten.',
        },
        difficulty: 'hard',
      },
      {
        id: 'be.middleware.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'একটি server-side guard যা request controller-এ পৌঁছানোর আগে থামাতে পারে, তা আসল নিরাপত্তা enforcement।', en: 'A server-side guard that can stop a request before it reaches the controller is real security enforcement.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: true,
        explanation: {
          bn: 'server-side guard সত্যিকারের enforcement; এটি বাইপাসযোগ্য client-side route guard থেকে আলাদা।',
          en: 'A server-side guard is real enforcement; it differs from a bypassable client-side route guard.',
        },
        difficulty: 'hard',
      },
    ],
  },
  {
    id: 'be.validation.quiz',
    lessonId: 'be.validation',
    questions: [
      {
        id: 'be.validation.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'client ফর্মে ইতিমধ্যে validate করলেও backend-এ কেন আবার validate করতে হয়?', en: 'Even if the client form already validates, why must the backend validate again?' },
        options: [
          { bn: 'কারণ backend দ্রুততর', en: 'Because the backend is faster' },
          { bn: 'কারণ client বাইপাস করা যায়; সীমানায় (server) বিশ্বস্ত যাচাই দরকার', en: 'Because the client can be bypassed; the boundary (server) needs trusted validation' },
          { bn: 'validate করার দরকার নেই', en: 'There is no need to validate' },
          { bn: 'শুধু CSS ঠিক রাখতে', en: 'Only to keep the CSS correct' },
        ],
        answer: 1,
        explanation: {
          bn: 'client বিশ্বাসযোগ্য নয়; যে কেউ সরাসরি API-তে যেকোনো body পাঠাতে পারে, তাই server-এ আবার যাচাই আবশ্যক।',
          en: 'The client is untrusted; anyone can send any body straight to the API, so server-side re-validation is essential.',
        },
        difficulty: 'hard',
      },
      {
        id: 'be.validation.quiz.q2',
        type: 'multiple_choice',
        prompt: { bn: 'অবৈধ request body-র জন্য কোন status code সবচেয়ে উপযুক্ত?', en: 'Which status code is most appropriate for an invalid request body?' },
        options: [
          { bn: '200 OK', en: '200 OK' },
          { bn: '400 Bad Request', en: '400 Bad Request' },
          { bn: '500 Internal Server Error', en: '500 Internal Server Error' },
          { bn: '301 Moved Permanently', en: '301 Moved Permanently' },
        ],
        answer: 1,
        explanation: {
          bn: '400 বোঝায় client-এর পাঠানো input অবৈধ — এটি client-এর দায়, server-এর crash নয়।',
          en: '400 signals the client’s input is invalid — the client’s fault, not a server crash.',
        },
        difficulty: 'hard',
      },
    ],
  },
  {
    id: 'be.errors.quiz',
    lessonId: 'be.errors',
    questions: [
      {
        id: 'be.errors.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'একটি অপ্রত্যাশিত server error হলে client-কে কী ফেরত দেওয়া উচিত?', en: 'On an unexpected server error, what should be returned to the client?' },
        options: [
          { bn: 'সম্পূর্ণ stack trace ও অভ্যন্তরীণ বিবরণ', en: 'The full stack trace and internal details' },
          { bn: '500 + একটি নিরাপদ, জেনেরিক বার্তা; বিস্তারিত শুধু server log-এ', en: '500 + a safe, generic message; detail only in the server logs' },
          { bn: '200 + success', en: '200 + success' },
          { bn: 'ডেটাবেজ password', en: 'The database password' },
        ],
        answer: 1,
        explanation: {
          bn: 'raw বিবরণ ফাঁস করবেন না; client-কে নিরাপদ বার্তা দিন, পূর্ণ বিবরণ log-এ রাখুন।',
          en: 'Do not leak raw details; give the client a safe message and keep the full detail in logs.',
        },
        difficulty: 'hard',
      },
      {
        id: 'be.errors.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'raw error/stack trace client-কে ফেরত দিলে তা অভ্যন্তরীণ তথ্য ফাঁস করতে পারে।', en: 'Returning a raw error/stack trace to the client can leak internal details.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: true,
        explanation: {
          bn: 'stack trace ফাইল পথ, লাইব্রেরি সংস্করণ ইত্যাদি প্রকাশ করে — আক্রমণকারীর জন্য মূল্যবান তথ্য।',
          en: 'A stack trace reveals file paths, library versions and more — valuable information for an attacker.',
        },
        difficulty: 'hard',
      },
    ],
  },
  {
    id: 'be.config.quiz',
    lessonId: 'be.config',
    questions: [
      {
        id: 'be.config.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'একটি AI provider secret key কীভাবে সামলানো উচিত?', en: 'How should an AI provider secret key be handled?' },
        options: [
          { bn: 'client bundle-এ রাখা যাতে দ্রুত কল করা যায়', en: 'Put it in the client bundle for fast calls' },
          { bn: 'কোডে hardcode করে repo-তে commit করা', en: 'Hardcode it in the code and commit to the repo' },
          { bn: 'শুধু server-side environment variable-এ রাখা, কখনো client-এ বা repo-তে নয়', en: 'Keep it only in a server-side environment variable, never in the client or repo' },
          { bn: 'একটি public API হিসেবে প্রকাশ করা', en: 'Expose it as a public API' },
        ],
        answer: 2,
        explanation: {
          bn: 'provider secret একান্ত server-side; client/repo-তে গেলে তা ফাঁস হয় ও অপব্যবহার হয়।',
          en: 'A provider secret is strictly server-side; in the client/repo it leaks and gets abused.',
        },
        difficulty: 'hard',
      },
      {
        id: 'be.config.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'প্রয়োজনীয় config/secret না থাকলে অ্যাপের চালুর সময় স্পষ্ট error দিয়ে fail fast করা উচিত।', en: 'If required config/secret is missing, the app should fail fast with a clear error on startup.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: true,
        explanation: {
          bn: 'fail fast ভুল কনফিগারেশনে নীরবে চলা ঠেকায় এবং সমস্যা তাড়াতাড়ি ধরিয়ে দেয়।',
          en: 'Failing fast prevents silently running with bad config and surfaces the problem early.',
        },
        difficulty: 'hard',
      },
    ],
  },
  {
    id: 'be.logging.quiz',
    lessonId: 'be.logging',
    questions: [
      {
        id: 'be.logging.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'logging সম্পর্কে কোনটি সঠিক?', en: 'Which statement about logging is correct?' },
        options: [
          { bn: 'সব কিছু log করুন, password ও token সহ', en: 'Log everything, including passwords and tokens' },
          { bn: 'error ও গুরুত্বপূর্ণ ঘটনা log করুন, কিন্তু কখনো password/token/secret নয়', en: 'Log errors and important events, but never passwords/tokens/secrets' },
          { bn: 'কিছুই log করবেন না', en: 'Log nothing at all' },
          { bn: 'শুধু client-এ log করুন', en: 'Log only on the client' },
        ],
        answer: 1,
        explanation: {
          bn: 'observability-র জন্য log দরকার, কিন্তু সংবেদনশীল তথ্য log করলে তা নিজেই ফাঁসের উৎস হয়।',
          en: 'Logs are needed for observability, but logging sensitive data makes the logs themselves a leak source.',
        },
        difficulty: 'hard',
      },
      {
        id: 'be.logging.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'production-এ সমস্যা নির্ণয়ের জন্য log প্রায়ই প্রধান উৎস, কারণ সেখানে সরাসরি debugger বসানো যায় না।', en: 'In production, logs are often the main source for diagnosing problems, because you cannot attach a debugger directly.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: true,
        explanation: {
          bn: 'production-এ log-ই "চোখ"; পরে কী ঘটেছিল তা বোঝার মূল উপায়।',
          en: 'In production logs are your "eyes"; the main way to understand later what happened.',
        },
        difficulty: 'hard',
      },
    ],
  },
];
