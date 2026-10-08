import type { Exercise, Lesson, Quiz } from '@devora/shared';

const MODULE = 'rest-api';

/**
 * Level 8 — REST API.
 *
 * Deepens the HTTP ideas from Level 0 and the fetch skills from Level 7 into
 * proper REST consumption. Same verified pattern; natural Bangla with English
 * technical terms (REST, endpoint, status code, header, CORS).
 */
export const restLessons: Lesson[] = [
  {
    id: 'rest.what',
    moduleId: MODULE,
    slug: 'what-is-a-rest-api',
    title: { bn: 'REST API কী?', en: 'What is a REST API?' },
    order: 0,
    difficulty: 'easy',
    estimatedMinutes: 15,
    content: {
      definition: {
        bn: 'REST হলো API ডিজাইনের একটি জনপ্রিয় রীতি, যেখানে সবকিছুকে "resource" ধরা হয় (যেমন users, posts) এবং প্রতিটি resource-এর একটি URL (endpoint) থাকে। এই resource-এর উপর আপনি HTTP method দিয়ে কাজ করেন।',
        en: 'REST is a popular convention for designing APIs where everything is treated as a "resource" (e.g. users, posts), and each resource has a URL (an endpoint). You act on these resources using HTTP methods.',
      },
      motivation: {
        bn: 'প্রায় প্রতিটি অ্যাপ server-এর সাথে REST API দিয়ে কথা বলে। নিয়মটি অনুমানযোগ্য (predictable) বলে একবার শিখলে প্রায় সব API-ই পরিচিত মনে হয়।',
        en: 'Almost every app talks to its server through a REST API. Because the convention is predictable, once you learn it almost every API feels familiar.',
      },
      analogy: {
        bn: 'REST endpoint হলো লাইব্রেরির তাকের ঠিকানার মতো: /books মানে সব বই, /books/42 মানে ৪২ নম্বর বই। ঠিকানা দেখলেই বোঝা যায় কী চাওয়া হচ্ছে।',
        en: 'A REST endpoint is like a library shelf address: /books means all books, /books/42 means book number 42. The address alone tells you what is being requested.',
      },
      syntax: [
        'GET    /api/posts        -> সব post / all posts',
        'GET    /api/posts/42     -> একটি নির্দিষ্ট post / one post',
        'POST   /api/posts        -> নতুন post তৈরি / create',
        'PUT    /api/posts/42     -> post আপডেট / update',
        'DELETE /api/posts/42     -> post মুছুন / delete',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'URL-এ কাজ (verb) রাখা: /getPost বা /createPost ভুল রীতি। REST-এ URL হয় resource (noun), আর কাজটি বোঝায় HTTP method।',
          en: 'Putting verbs in the URL: /getPost or /createPost is bad REST. In REST the URL is the resource (a noun), and the HTTP method expresses the action.',
        },
        {
          bn: 'একটি item আর সম্পূর্ণ collection-এর endpoint গুলিয়ে ফেলা: /posts (সব) বনাম /posts/42 (একটি)।',
          en: 'Confusing a single item with the whole collection: /posts (all) vs /posts/42 (one).',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'rest.what.quiz',
  },
  {
    id: 'rest.methods',
    moduleId: MODULE,
    slug: 'http-methods',
    title: { bn: 'HTTP Methods', en: 'HTTP Methods' },
    order: 1,
    difficulty: 'medium',
    estimatedMinutes: 18,
    content: {
      definition: {
        bn: 'HTTP method বলে দেয় resource-এর উপর কী করতে চান: GET (পড়া), POST (তৈরি), PUT (সম্পূর্ণ প্রতিস্থাপন), PATCH (আংশিক আপডেট), DELETE (মোছা)। GET ও DELETE-এর body থাকে না; POST/PUT/PATCH-এ data body-তে যায়।',
        en: 'An HTTP method says what you want to do with a resource: GET (read), POST (create), PUT (full replace), PATCH (partial update), DELETE (remove). GET and DELETE carry no body; POST/PUT/PATCH send data in the body.',
      },
      motivation: {
        bn: 'সঠিক method ব্যবহার করলে API পরিষ্কার, নিরাপদ ও cache-যোগ্য হয়। ভুল method (যেমন GET দিয়ে data বদলানো) গুরুতর bug ও নিরাপত্তা সমস্যা তৈরি করে।',
        en: 'Using the right method makes an API clear, safe and cacheable. The wrong method (like changing data with GET) causes serious bugs and security issues.',
      },
      analogy: {
        bn: 'একই ফাইলের উপর ভিন্ন কাজ: পড়া (GET), নতুন লেখা (POST), পুরোটা বদলে ফেলা (PUT), এক লাইন ঠিক করা (PATCH), ফেলে দেওয়া (DELETE)।',
        en: 'Different actions on the same file: read it (GET), write a new one (POST), replace it entirely (PUT), fix one line (PATCH), throw it away (DELETE).',
      },
      syntax: [
        'fetch("/api/posts")                      // GET (default)',
        'fetch("/api/posts", { method: "POST", body })',
        'fetch("/api/posts/42", { method: "PUT", body })',
        'fetch("/api/posts/42", { method: "PATCH", body })',
        'fetch("/api/posts/42", { method: "DELETE" })',
      ].join('\n'),
      basicExample: [
        '// একটি নতুন post তৈরি (POST):',
        'await fetch("/api/posts", {',
        '  method: "POST",',
        '  headers: { "Content-Type": "application/json" },',
        '  body: JSON.stringify({ title: "নতুন post" }),',
        '});',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'data বদলানোর কাজে GET ব্যবহার করা। GET হওয়া উচিত "safe" (কিছু বদলায় না) ও idempotent।',
          en: 'Using GET to change data. GET should be "safe" (changes nothing) and idempotent.',
        },
        {
          bn: 'PUT আর PATCH গুলিয়ে ফেলা: PUT পুরো resource প্রতিস্থাপন করে, PATCH শুধু পাঠানো field গুলো বদলায়।',
          en: 'Confusing PUT and PATCH: PUT replaces the whole resource, PATCH changes only the fields you send.',
        },
      ],
    },
    exerciseIds: ['rest.methods.ex1'],
    quizId: 'rest.methods.quiz',
  },
  {
    id: 'rest.status',
    moduleId: MODULE,
    slug: 'status-codes',
    title: { bn: 'Status Codes', en: 'Status Codes' },
    order: 2,
    difficulty: 'medium',
    estimatedMinutes: 18,
    content: {
      definition: {
        bn: 'Status code হলো server-এর ৩-অঙ্কের উত্তর যা বলে request-এর কী হলো। শ্রেণি: 2xx সফল, 3xx redirect, 4xx client-এর ভুল (যেমন 404 নেই, 401 অনুমতি নেই), 5xx server-এর সমস্যা।',
        en: 'A status code is the server’s 3-digit reply telling you what happened to the request. Classes: 2xx success, 3xx redirect, 4xx client error (e.g. 404 not found, 401 unauthorized), 5xx server error.',
      },
      motivation: {
        bn: 'Status code দেখে দ্রুত বোঝা যায় সমস্যা client-এ না server-এ। সঠিক code ফেরত দেওয়া ও পড়া ভালো API ও ভালো error-handling-এর মূল।',
        en: 'Status codes quickly tell you whether a problem is on the client or the server. Returning and reading the right codes is central to good APIs and good error-handling.',
      },
      analogy: {
        bn: 'ডাকঘরের উত্তরের মতো: "পৌঁছে গেছে" (200), "এই ঠিকানা নেই" (404), "আপনার পরিচয় লাগবে" (401), "আমাদের অফিসে আগুন লেগেছে" (500)।',
        en: 'Like a post office reply: "delivered" (200), "no such address" (404), "we need your ID" (401), "our office is on fire" (500).',
      },
      syntax: [
        '200 OK            · সফল GET / successful GET',
        '201 Created       · POST সফল / resource created',
        '204 No Content    · সফল, body নেই / success, no body',
        '400 Bad Request   · ভুল input / invalid input',
        '401 Unauthorized  · login দরকার / needs auth',
        '403 Forbidden     · অনুমতি নেই / not allowed',
        '404 Not Found     · নেই / missing',
        '500 Server Error  · server সমস্যা / server broke',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'সব কিছুতে 200 ফেরত দিয়ে body-তে "error: true" রাখা। সঠিক status code ব্যবহার করুন যাতে client সঠিকভাবে বুঝতে পারে।',
          en: 'Returning 200 for everything and putting "error: true" in the body. Use the correct status code so clients can react properly.',
        },
        {
          bn: '401 (কে তুমি?) আর 403 (তুমি কে জানি, কিন্তু অনুমতি নেই) গুলিয়ে ফেলা।',
          en: 'Confusing 401 (who are you?) with 403 (I know who you are, but you’re not allowed).',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'rest.status.quiz',
  },
  {
    id: 'rest.anatomy',
    moduleId: MODULE,
    slug: 'headers-body-and-params',
    title: { bn: 'Headers, Body ও Params', en: 'Headers, Body & Params' },
    order: 3,
    difficulty: 'medium',
    estimatedMinutes: 20,
    content: {
      definition: {
        bn: 'একটি request-এর কয়েকটি অংশ: URL path (/posts/42), query params (?page=2&sort=new), headers (meta-তথ্য যেমন Content-Type, Authorization) এবং body (পাঠানো data, সাধারণত JSON)। Server একইভাবে headers + body সহ response দেয়।',
        en: 'A request has several parts: the URL path (/posts/42), query params (?page=2&sort=new), headers (meta info like Content-Type, Authorization) and the body (the data you send, usually JSON). The server replies the same way, with headers + a body.',
      },
      motivation: {
        bn: 'এই অংশগুলো জানলে যেকোনো API doc পড়া সহজ হয় এবং authentication, pagination ও filtering সঠিকভাবে করা যায়।',
        en: 'Knowing these parts makes any API doc easy to read and lets you handle authentication, pagination and filtering correctly.',
      },
      analogy: {
        bn: 'একটি খামের মতো: ঠিকানা = URL, খামের গায়ে লেখা নোট = headers, ভেতরের চিঠি = body, আর "?page=2" হলো ঠিকানার পরের অতিরিক্ত নির্দেশ।',
        en: 'Like an envelope: the address = URL, notes written on the envelope = headers, the letter inside = body, and "?page=2" is an extra instruction appended to the address.',
      },
      syntax: [
        'await fetch("/api/posts?page=2&sort=new", {',
        '  method: "POST",',
        '  headers: {',
        '    "Content-Type": "application/json",',
        '    "Authorization": "Bearer <token>",',
        '  },',
        '  body: JSON.stringify({ title: "Hi" }),',
        '});',
      ].join('\n'),
      practicalExample: [
        '// response headers পড়া:',
        'const res = await fetch("/api/posts");',
        'console.log(res.headers.get("Content-Type"));',
        'const posts = await res.json();',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'JSON body পাঠানোর সময় "Content-Type": "application/json" header না দেওয়া — তখন server body ঠিকমতো পড়তে পারে না।',
          en: 'Sending a JSON body without the "Content-Type": "application/json" header — the server then cannot parse the body correctly.',
        },
        {
          bn: 'body-তে object সরাসরি দেওয়া; JSON.stringify() দিয়ে string-এ রূপান্তর করতে হয়।',
          en: 'Passing a raw object as the body; you must convert it to a string with JSON.stringify().',
        },
        {
          bn: 'Authorization token-কে frontend কোডে hardcode করা — token runtime-এ নিরাপদে রাখুন, secret backend-এ।',
          en: 'Hardcoding an Authorization token in frontend code — keep tokens safely at runtime and secrets on the backend.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'rest.anatomy.quiz',
  },
  {
    id: 'rest.crud',
    moduleId: MODULE,
    slug: 'consuming-a-rest-api',
    title: { bn: 'REST API ব্যবহার (CRUD)', en: 'Consuming a REST API (CRUD)' },
    order: 4,
    difficulty: 'hard',
    estimatedMinutes: 24,
    content: {
      definition: {
        bn: 'CRUD মানে Create, Read, Update, Delete — একটি resource-এর চারটি মৌলিক কাজ, যা যথাক্রমে POST, GET, PUT/PATCH, DELETE দিয়ে করা হয়। fetch + async/await দিয়ে এগুলো reusable function-এ গুছিয়ে রাখা হয়।',
        en: 'CRUD means Create, Read, Update, Delete — the four basic operations on a resource, done with POST, GET, PUT/PATCH and DELETE respectively. With fetch + async/await you wrap these into reusable functions.',
      },
      motivation: {
        bn: 'প্রায় প্রতিটি data-চালিত feature CRUD-এর কোনো না কোনো রূপ। একবার একটি পরিষ্কার CRUD layer বানালে পুরো অ্যাপে তা পুনর্ব্যবহার করা যায়।',
        en: 'Almost every data-driven feature is some form of CRUD. Once you build a clean CRUD layer, you reuse it across the whole app.',
      },
      analogy: {
        bn: 'একটি নোটবুকের মতো: নতুন পাতা লেখা (Create), পড়া (Read), একটি পাতা সম্পাদনা (Update), একটি পাতা ছিঁড়ে ফেলা (Delete)।',
        en: 'Like a notebook: write a new page (Create), read it (Read), edit a page (Update), tear a page out (Delete).',
      },
      syntax: [
        'const api = "/api/posts";',
        'const list   = async () => (await fetch(api)).json();',
        'const get    = async (id) => (await fetch(`${api}/${id}`)).json();',
        'const create = async (data) => (await fetch(api, { method: "POST", headers, body: JSON.stringify(data) })).json();',
        'const remove = async (id) => fetch(`${api}/${id}`, { method: "DELETE" });',
      ].join('\n'),
      practicalExample: [
        'const headers = { "Content-Type": "application/json" };',
        '',
        'async function updatePost(id, changes) {',
        '  const res = await fetch(`/api/posts/${id}`, {',
        '    method: "PATCH",',
        '    headers,',
        '    body: JSON.stringify(changes),',
        '  });',
        '  if (!res.ok) throw new Error(`Update failed: ${res.status}`);',
        '  return res.json();',
        '}',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'প্রতিটি call-এ res.ok চেক না করা — তখন ব্যর্থ request চুপচাপ ভুল data দিয়ে এগিয়ে যায়।',
          en: 'Not checking res.ok on each call — a failed request then silently proceeds with wrong data.',
        },
        {
          bn: 'একই fetch কোড বারবার লেখা। একটি ছোট helper/layer বানালে maintainability অনেক বাড়ে।',
          en: 'Repeating the same fetch code everywhere. A small helper/layer greatly improves maintainability.',
        },
      ],
    },
    exerciseIds: ['rest.crud.ex1'],
    quizId: 'rest.crud.quiz',
  },
  {
    id: 'rest.cors',
    moduleId: MODULE,
    slug: 'cors-and-error-handling',
    title: { bn: 'CORS ও Error Handling', en: 'CORS & Error Handling' },
    order: 5,
    difficulty: 'hard',
    estimatedMinutes: 20,
    content: {
      definition: {
        bn: 'CORS (Cross-Origin Resource Sharing) হলো browser-এর একটি নিরাপত্তা নিয়ম: এক origin (domain) থেকে অন্য origin-এর API কল করতে হলে server-কে অনুমতির header পাঠাতে হয়। Error handling মানে network ব্যর্থতা ও খারাপ status code উভয়ই সামলানো।',
        en: 'CORS (Cross-Origin Resource Sharing) is a browser security rule: to call an API on a different origin (domain), the server must send permission headers. Error handling means dealing with both network failures and bad status codes.',
      },
      motivation: {
        bn: 'CORS error নতুনদের সবচেয়ে বিভ্রান্ত করে — কারণ এটি browser-এর নিয়ম, আপনার কোডের bug নয়। এটি বুঝলে অনেক সময় বাঁচে। আর শক্ত error handling ছাড়া অ্যাপ ব্যবহারকারীর কাছে ভাঙা মনে হয়।',
        en: 'CORS errors confuse beginners the most — because they are a browser rule, not a bug in your code. Understanding it saves a lot of time. And without solid error handling, an app feels broken to users.',
      },
      analogy: {
        bn: 'CORS হলো দারোয়ানের মতো: ভিন্ন বাড়ি (origin) থেকে আসা অতিথিকে ঢুকতে দেওয়ার আগে মালিকের (server) অনুমতি-চিঠি দেখতে চায়।',
        en: 'CORS is like a doorman: before letting in a guest from a different house (origin), it wants to see a permission note from the owner (the server).',
      },
      syntax: [
        'try {',
        '  const res = await fetch(url);',
        '  if (!res.ok) throw new Error(`HTTP ${res.status}`);',
        '  const data = await res.json();',
        '} catch (err) {',
        '  // network ব্যর্থতা বা throw-করা error এখানে ধরা পড়ে',
        '  console.error("Request ব্যর্থ:", err.message);',
        '}',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'CORS error-কে নিজের কোডের bug ভাবা। সমাধান server-এ (সঠিক Access-Control-Allow-Origin header), frontend-এ নয়।',
          en: 'Treating a CORS error as a bug in your own code. The fix is on the server (correct Access-Control-Allow-Origin header), not the frontend.',
        },
        {
          bn: 'শুধু network error ধরা, কিন্তু খারাপ status (4xx/5xx) উপেক্ষা করা। দুটোই সামলান: try/catch + res.ok।',
          en: 'Catching only network errors but ignoring bad statuses (4xx/5xx). Handle both: try/catch + res.ok.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'rest.cors.quiz',
  },
];

export const restExercises: Exercise[] = [
  {
    id: 'rest.methods.ex1',
    lessonId: 'rest.methods',
    type: 'fix_the_bug',
    prompt: {
      bn: 'এই call একটি নতুন post তৈরি করার কথা, কিন্তু ভুল HTTP method ব্যবহার করছে। ঠিক করুন।',
      en: 'This call should create a new post, but it uses the wrong HTTP method. Fix it.',
    },
    starterCode: [
      'await fetch("/api/posts", {',
      '  method: "GET",',
      '  headers: { "Content-Type": "application/json" },',
      '  body: JSON.stringify({ title: "Hi" }),',
      '});',
    ].join('\n'),
    solution: [
      'await fetch("/api/posts", {',
      '  method: "POST",',
      '  headers: { "Content-Type": "application/json" },',
      '  body: JSON.stringify({ title: "Hi" }),',
      '});',
    ].join('\n'),
    hints: [
      { bn: 'নতুন resource তৈরির জন্য একটি নির্দিষ্ট method আছে।', en: 'There is a specific method for creating a new resource.' },
      { bn: 'GET-এর বদলে POST ব্যবহার করুন।', en: 'Use POST instead of GET.' },
    ],
    difficulty: 'medium',
  },
  {
    id: 'rest.crud.ex1',
    lessonId: 'rest.crud',
    type: 'fix_the_bug',
    prompt: {
      bn: 'এই fetch-এ JSON body পাঠানো হচ্ছে কিন্তু একটি জরুরি header বাদ পড়েছে, তাই server body পড়তে পারছে না। header-টি যোগ করুন।',
      en: 'This fetch sends a JSON body but is missing a required header, so the server cannot read the body. Add the header.',
    },
    starterCode: [
      'await fetch("/api/posts", {',
      '  method: "POST",',
      '  body: JSON.stringify({ title: "Hi" }),',
      '});',
    ].join('\n'),
    solution: [
      'await fetch("/api/posts", {',
      '  method: "POST",',
      '  headers: { "Content-Type": "application/json" },',
      '  body: JSON.stringify({ title: "Hi" }),',
      '});',
    ].join('\n'),
    hints: [
      { bn: 'server-কে জানাতে হবে body কোন format-এ আছে।', en: 'The server needs to be told what format the body is in.' },
      { bn: '"Content-Type": "application/json" header যোগ করুন।', en: 'Add the "Content-Type": "application/json" header.' },
    ],
    difficulty: 'hard',
  },
];

export const restQuizzes: Quiz[] = [
  {
    id: 'rest.what.quiz',
    lessonId: 'rest.what',
    questions: [
      {
        id: 'rest.what.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'REST-এ একটি endpoint URL সাধারণত কী হওয়া উচিত?', en: 'In REST, what should an endpoint URL usually be?' },
        options: [
          { bn: 'একটি কাজ/verb যেমন /getPosts', en: 'An action/verb like /getPosts' },
          { bn: 'একটি resource/noun যেমন /posts', en: 'A resource/noun like /posts' },
          { bn: 'একটি function নাম', en: 'A function name' },
          { bn: 'একটি SQL query', en: 'An SQL query' },
        ],
        answer: 1,
        explanation: {
          bn: 'REST-এ URL হয় resource (noun); কাজটি বোঝায় HTTP method।',
          en: 'In REST the URL is a resource (noun); the action is expressed by the HTTP method.',
        },
        difficulty: 'easy',
      },
    ],
  },
  {
    id: 'rest.methods.quiz',
    lessonId: 'rest.methods',
    questions: [
      {
        id: 'rest.methods.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'একটি resource-এর শুধু কয়েকটি field আপডেট করতে কোন method সবচেয়ে উপযুক্ত?', en: 'Which method best updates only a few fields of a resource?' },
        options: [
          { bn: 'GET', en: 'GET' },
          { bn: 'PUT', en: 'PUT' },
          { bn: 'PATCH', en: 'PATCH' },
          { bn: 'DELETE', en: 'DELETE' },
        ],
        answer: 2,
        explanation: {
          bn: 'PATCH আংশিক আপডেট করে; PUT পুরো resource প্রতিস্থাপন করে।',
          en: 'PATCH does a partial update; PUT replaces the whole resource.',
        },
        difficulty: 'medium',
      },
      {
        id: 'rest.methods.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'Data বদলানোর জন্য GET ব্যবহার করা উচিত।', en: 'GET should be used to change data.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: false,
        explanation: {
          bn: 'GET "safe" হওয়া উচিত — কিছু বদলায় না। বদলাতে POST/PUT/PATCH/DELETE ব্যবহার করুন।',
          en: 'GET should be "safe" — it changes nothing. Use POST/PUT/PATCH/DELETE to change data.',
        },
        difficulty: 'medium',
      },
    ],
  },
  {
    id: 'rest.status.quiz',
    lessonId: 'rest.status',
    questions: [
      {
        id: 'rest.status.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'POST দিয়ে সফলভাবে নতুন resource তৈরি হলে কোন status code আদর্শ?', en: 'Which status code is ideal when a POST successfully creates a resource?' },
        options: [
          { bn: '200 OK', en: '200 OK' },
          { bn: '201 Created', en: '201 Created' },
          { bn: '404 Not Found', en: '404 Not Found' },
          { bn: '500 Server Error', en: '500 Server Error' },
        ],
        answer: 1,
        explanation: {
          bn: '201 Created বোঝায় একটি নতুন resource তৈরি হয়েছে।',
          en: '201 Created indicates a new resource was created.',
        },
        difficulty: 'medium',
      },
      {
        id: 'rest.status.quiz.q2',
        type: 'multiple_choice',
        prompt: { bn: '401 Unauthorized মূলত কী বোঝায়?', en: 'What does 401 Unauthorized primarily mean?' },
        options: [
          { bn: 'resource নেই', en: 'The resource is missing' },
          { bn: 'login/authentication দরকার', en: 'Authentication/login is required' },
          { bn: 'server crash করেছে', en: 'The server crashed' },
          { bn: 'সফল', en: 'Success' },
        ],
        answer: 1,
        explanation: {
          bn: '401 মানে আপনি এখনো প্রমাণিত (authenticated) নন; 403 মানে প্রমাণিত কিন্তু অনুমতি নেই।',
          en: '401 means you are not authenticated yet; 403 means authenticated but not allowed.',
        },
        difficulty: 'medium',
      },
    ],
  },
  {
    id: 'rest.anatomy.quiz',
    lessonId: 'rest.anatomy',
    questions: [
      {
        id: 'rest.anatomy.quiz.q1',
        type: 'fill_in_the_blank',
        prompt: { bn: 'JSON body পাঠানোর সময় কোন header-এ "application/json" দিতে হয়? (শুধু header নাম)', en: 'Which header must be "application/json" when sending a JSON body? (header name only)' },
        options: [],
        answer: 'Content-Type',
        explanation: {
          bn: 'Content-Type: application/json server-কে জানায় body-টি JSON।',
          en: 'Content-Type: application/json tells the server the body is JSON.',
        },
        difficulty: 'medium',
      },
      {
        id: 'rest.anatomy.quiz.q2',
        type: 'multiple_choice',
        prompt: { bn: '"?page=2&sort=new" — URL-এর এই অংশকে কী বলে?', en: '"?page=2&sort=new" — what is this part of the URL called?' },
        options: [
          { bn: 'Headers', en: 'Headers' },
          { bn: 'Body', en: 'Body' },
          { bn: 'Query parameters', en: 'Query parameters' },
          { bn: 'Status code', en: 'Status code' },
        ],
        answer: 2,
        explanation: {
          bn: '"?key=value" জোড়াগুলো হলো query parameters, সাধারণত filter/pagination-এ ব্যবহৃত।',
          en: 'The "?key=value" pairs are query parameters, commonly used for filtering/pagination.',
        },
        difficulty: 'medium',
      },
    ],
  },
  {
    id: 'rest.crud.quiz',
    lessonId: 'rest.crud',
    questions: [
      {
        id: 'rest.crud.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'CRUD-এর "Create, Read, Update, Delete" সাধারণত কোন method-গুলোর সাথে মেলে?', en: 'CRUD "Create, Read, Update, Delete" usually maps to which methods?' },
        options: [
          { bn: 'GET, POST, PUT, DELETE', en: 'GET, POST, PUT, DELETE' },
          { bn: 'POST, GET, PUT/PATCH, DELETE', en: 'POST, GET, PUT/PATCH, DELETE' },
          { bn: 'PUT, DELETE, GET, POST', en: 'PUT, DELETE, GET, POST' },
          { bn: 'GET, GET, GET, GET', en: 'GET, GET, GET, GET' },
        ],
        answer: 1,
        explanation: {
          bn: 'Create=POST, Read=GET, Update=PUT/PATCH, Delete=DELETE।',
          en: 'Create=POST, Read=GET, Update=PUT/PATCH, Delete=DELETE.',
        },
        difficulty: 'hard',
      },
    ],
  },
  {
    id: 'rest.cors.quiz',
    lessonId: 'rest.cors',
    questions: [
      {
        id: 'rest.cors.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'একটি CORS error সাধারণত কোথায় ঠিক করতে হয়?', en: 'Where is a CORS error usually fixed?' },
        options: [
          { bn: 'frontend JavaScript-এ', en: 'In the frontend JavaScript' },
          { bn: 'server-এর configuration/header-এ', en: 'In the server’s configuration/headers' },
          { bn: 'CSS-এ', en: 'In CSS' },
          { bn: 'HTML-এ', en: 'In HTML' },
        ],
        answer: 1,
        explanation: {
          bn: 'CORS browser-এর নিয়ম; সমাধান server-এর সঠিক Access-Control-Allow-Origin header।',
          en: 'CORS is a browser rule; the fix is the server’s correct Access-Control-Allow-Origin header.',
        },
        difficulty: 'hard',
      },
      {
        id: 'rest.cors.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'শক্তিশালী error handling-এ network error ও খারাপ status code — দুটোই সামলানো উচিত।', en: 'Robust error handling should deal with both network errors and bad status codes.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: true,
        explanation: {
          bn: 'try/catch network ব্যর্থতা ধরে, আর res.ok খারাপ status ধরে — দুটোই দরকার।',
          en: 'try/catch catches network failures, and res.ok catches bad statuses — you need both.',
        },
        difficulty: 'hard',
      },
    ],
  },
];
