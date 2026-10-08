import type { Lesson, Quiz } from '@devora/shared';

const MODULE = 'developer-foundations';

export const foundationsLessons: Lesson[] = [
  {
    id: 'foundations.how-web-works',
    moduleId: MODULE,
    slug: 'how-the-web-works',
    title: { bn: 'ওয়েবসাইট কীভাবে কাজ করে', en: 'How Websites Work' },
    order: 0,
    difficulty: 'beginner',
    estimatedMinutes: 15,
    content: {
      definition: {
        bn: 'যখন আপনি browser-এ কোনো address লেখেন, তখন আপনার device (client) একটি দূরের computer (server)-এর কাছে ওই পেজ চেয়ে পাঠায়, server সেটি ফেরত পাঠায়, আর browser সেটি সুন্দর করে দেখায়।',
        en: 'When you type an address in a browser, your device (the client) asks a remote computer (the server) for the page, the server sends it back, and the browser renders it nicely.',
      },
      motivation: {
        bn: 'এই client–server ধারণাটা না বুঝলে পরে frontend, backend, API — কিছুই পরিষ্কার হবে না। এটাই পুরো full-stack development-এর ভিত্তি।',
        en: 'Without this client–server idea, frontend, backend and APIs never truly click. It is the foundation of all full-stack development.',
      },
      analogy: {
        bn: 'ভাবুন একটা রেস্টুরেন্ট: আপনি (client) waiter-কে order দেন, kitchen (server) খাবার বানিয়ে পাঠায়। HTTP হলো সেই order-নেওয়ার ভাষা।',
        en: 'Think of a restaurant: you (client) give an order to the waiter, the kitchen (server) prepares the food and sends it back. HTTP is the ordering language in between.',
      },
      syntax: 'https://example.com/page  ->  Request  ->  Server  ->  Response (HTML/CSS/JS)',
      commonMistakes: [
        {
          bn: 'ভাবা যে ওয়েবসাইট "আপনার ফোনেই" থাকে — আসলে এটি server থেকে প্রতিবার আসে।',
          en: 'Thinking a website "lives on your phone" — it is actually fetched from a server each time.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'foundations.how-web-works.quiz',
  },
  {
    id: 'foundations.frontend-backend',
    moduleId: MODULE,
    slug: 'frontend-vs-backend',
    title: { bn: 'Frontend vs Backend', en: 'Frontend vs Backend' },
    order: 1,
    difficulty: 'beginner',
    estimatedMinutes: 12,
    content: {
      definition: {
        bn: 'Frontend হলো যা ব্যবহারকারী দেখে ও স্পর্শ করে (button, text, layout) — browser-এ চলে। Backend হলো পর্দার আড়ালের অংশ (data, logic, security) — server-এ চলে।',
        en: 'The frontend is what a user sees and touches (buttons, text, layout) — it runs in the browser. The backend is the behind-the-scenes part (data, logic, security) — it runs on a server.',
      },
      motivation: {
        bn: 'Full-stack developer মানে দুই দিকই পারা। কোন সমস্যা কোথায় সমাধান করতে হবে বুঝতে এই বিভাজন জানা জরুরি।',
        en: 'Being full-stack means handling both sides. Knowing this split tells you where each problem should be solved.',
      },
      analogy: {
        bn: 'রেস্টুরেন্টের dining area = frontend (সাজানো, গ্রাহক যা দেখে)। Kitchen = backend (রান্না, মজুদ, হিসাব — গ্রাহক দেখে না)।',
        en: 'A restaurant’s dining area = frontend (what guests see). The kitchen = backend (cooking, inventory, accounting — hidden from guests).',
      },
      commonMistakes: [
        {
          bn: 'Password যাচাই বা দাম হিসাব frontend-এ করা — এগুলো backend-এ করা উচিত, নইলে নিরাপত্তা ঝুঁকি।',
          en: 'Validating passwords or computing prices on the frontend — these belong on the backend, otherwise it is a security risk.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'foundations.frontend-backend.quiz',
  },
  {
    id: 'foundations.http',
    moduleId: MODULE,
    slug: 'http-requests-responses',
    title: { bn: 'HTTP: Request ও Response', en: 'HTTP: Requests & Responses' },
    order: 2,
    difficulty: 'beginner',
    estimatedMinutes: 15,
    content: {
      definition: {
        bn: 'HTTP হলো সেই নিয়ম/ভাষা যার মাধ্যমে client ও server কথা বলে। Client একটি request পাঠায় (method + URL), server একটি response ফেরত দেয় (status code + data)।',
        en: 'HTTP is the set of rules (the language) clients and servers use to talk. The client sends a request (method + URL), the server returns a response (status code + data).',
      },
      motivation: {
        bn: 'প্রতিটি web ও API call-এর পেছনে HTTP। Status code বুঝলে "কেন কাজ করছে না" দ্রুত ধরা যায়।',
        en: 'Every web and API call runs on HTTP. Understanding status codes lets you quickly diagnose "why is this not working".',
      },
      analogy: {
        bn: 'চিঠি পাঠানোর মতো: method = আপনি কী চান (দেখতে/পাঠাতে), status code = ডাকঘরের উত্তর (পৌঁছেছে ২০০, ঠিকানা নেই ৪০৪)।',
        en: 'Like sending mail: the method is what you want (read/send), the status code is the post office’s reply (delivered 200, address not found 404).',
      },
      syntax: [
        'GET    /users        -> পড়া / read',
        'POST   /users        -> নতুন তৈরি / create',
        'PUT    /users/1      -> সম্পূর্ণ আপডেট / replace',
        'DELETE /users/1      -> মুছে ফেলা / delete',
        '',
        '200 OK · 201 Created · 400 Bad Request · 401 Unauthorized · 404 Not Found · 500 Server Error',
      ].join('\n'),
      commonMistakes: [
        {
          bn: '২০০ মানেই "সব ঠিক" ধরে নেওয়া — response body-তে এখনও error থাকতে পারে।',
          en: 'Assuming 200 means "all good" — the response body can still contain an error.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'foundations.http.quiz',
  },
  {
    id: 'foundations.api',
    moduleId: MODULE,
    slug: 'what-is-an-api',
    title: { bn: 'API কী?', en: 'What is an API?' },
    order: 3,
    difficulty: 'beginner',
    estimatedMinutes: 12,
    content: {
      definition: {
        bn: 'API (Application Programming Interface) হলো দুই software-এর কথা বলার একটি নির্ধারিত দরজা। আপনি নির্দিষ্ট নিয়মে অনুরোধ করেন, API নির্দিষ্ট format-এ (সাধারণত JSON) উত্তর দেয়।',
        en: 'An API (Application Programming Interface) is a defined doorway for two pieces of software to talk. You ask in a specific way, and the API replies in a specific format (usually JSON).',
      },
      motivation: {
        bn: 'Frontend নিজে database-এ ঢোকে না — সে API-কে জিজ্ঞেস করে। আধুনিক app-এর সব data এভাবেই আসে-যায়।',
        en: 'The frontend never touches the database directly — it asks the API. This is how data flows in every modern app.',
      },
      analogy: {
        bn: 'রেস্টুরেন্টের menu-র মতো: আপনি সরাসরি kitchen-এ যান না, menu (API) থেকে অর্ডার করেন — কী পাওয়া যাবে তা নির্ধারিত।',
        en: 'Like a restaurant menu: you don’t walk into the kitchen; you order from the menu (the API) which defines what’s available.',
      },
      basicExample: [
        '// একটি API response দেখতে এমন হয় (JSON):',
        '{',
        '  "id": 1,',
        '  "name": "Rahim",',
        '  "email": "rahim@example.com"',
        '}',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'API key বা secret frontend কোডে রাখা — যে কেউ দেখে ফেলবে। Secret সবসময় backend-এ।',
          en: 'Putting API keys/secrets in frontend code — anyone can read them. Secrets always stay on the backend.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'foundations.api.quiz',
  },
  {
    id: 'foundations.dev-tools',
    moduleId: MODULE,
    slug: 'developer-tools-and-terminal',
    title: { bn: 'Developer Tools ও Terminal', en: 'Developer Tools & Terminal' },
    order: 4,
    difficulty: 'beginner',
    estimatedMinutes: 15,
    content: {
      definition: {
        bn: 'VS Code হলো কোড লেখার editor; browser-এর DevTools দিয়ে পেজ পরীক্ষা ও debug করা যায়; Terminal দিয়ে text command-এ computer চালানো যায়।',
        en: 'VS Code is the editor you write code in; the browser’s DevTools let you inspect and debug a page; the Terminal lets you control your computer with text commands.',
      },
      motivation: {
        bn: 'এগুলো একজন developer-এর রোজকার হাতিয়ার। Terminal-ভয় কাটিয়ে উঠলে বাকি সব শেখা অনেক সহজ হয়।',
        en: 'These are a developer’s daily tools. Getting over "terminal fear" makes everything else much easier to learn.',
      },
      analogy: {
        bn: 'VS Code = রান্নাঘর, DevTools = চেখে দেখা/মাপা, Terminal = দ্রুত নির্দেশ দেওয়ার রিমোট।',
        en: 'VS Code = the kitchen, DevTools = tasting/measuring, Terminal = a remote for giving quick commands.',
      },
      syntax: [
        'pwd        -> এখন কোন folder-এ আছি',
        'ls         -> folder-এর ভেতর কী আছে',
        'cd name    -> folder-এ ঢোকা',
        'mkdir app  -> নতুন folder তৈরি',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'Terminal-এ path-এ space থাকলে quote না দেওয়া: cd My App ❌ → cd "My App" ✅',
          en: 'Forgetting quotes for paths with spaces: cd My App ❌ → cd "My App" ✅',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'foundations.dev-tools.quiz',
  },
];

export const foundationsQuizzes: Quiz[] = [
  {
    id: 'foundations.how-web-works.quiz',
    lessonId: 'foundations.how-web-works',
    questions: [
      {
        id: 'foundations.how-web-works.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'Browser যেটিতে পেজ চেয়ে পাঠায়, সেটিকে কী বলে?', en: 'What do we call the computer the browser requests a page from?' },
        options: [
          { bn: 'Client', en: 'Client' },
          { bn: 'Server', en: 'Server' },
          { bn: 'Router', en: 'Router' },
          { bn: 'Compiler', en: 'Compiler' },
        ],
        answer: 1,
        explanation: { bn: 'Server পেজ তৈরি/সংরক্ষণ করে এবং request পেলে ফেরত পাঠায়।', en: 'The server stores/produces the page and returns it on request.' },
        difficulty: 'beginner',
      },
    ],
  },
  {
    id: 'foundations.frontend-backend.quiz',
    lessonId: 'foundations.frontend-backend',
    questions: [
      {
        id: 'foundations.frontend-backend.quiz.q1',
        type: 'true_false',
        prompt: { bn: 'দাম হিসাব করা backend-এর কাজ হওয়া উচিত।', en: 'Calculating prices should be a backend responsibility.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: true,
        explanation: { bn: 'গুরুত্বপূর্ণ ও নিরাপত্তা-সংবেদনশীল হিসাব backend-এ হয়, frontend-এ নয়।', en: 'Critical, security-sensitive calculations belong on the backend, not the frontend.' },
        difficulty: 'beginner',
      },
    ],
  },
  {
    id: 'foundations.http.quiz',
    lessonId: 'foundations.http',
    questions: [
      {
        id: 'foundations.http.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'নতুন data তৈরি করতে সাধারণত কোন HTTP method ব্যবহার হয়?', en: 'Which HTTP method is typically used to create new data?' },
        options: [
          { bn: 'GET', en: 'GET' },
          { bn: 'POST', en: 'POST' },
          { bn: 'DELETE', en: 'DELETE' },
          { bn: 'HEAD', en: 'HEAD' },
        ],
        answer: 1,
        explanation: { bn: 'POST দিয়ে নতুন resource তৈরি করা হয়; GET শুধু পড়ার জন্য।', en: 'POST creates a new resource; GET is only for reading.' },
        difficulty: 'beginner',
      },
      {
        id: 'foundations.http.quiz.q2',
        type: 'multiple_choice',
        prompt: { bn: '404 status code কী বোঝায়?', en: 'What does a 404 status code mean?' },
        options: [
          { bn: 'সফল', en: 'Success' },
          { bn: 'সার্ভার এরর', en: 'Server error' },
          { bn: 'খুঁজে পাওয়া যায়নি', en: 'Not found' },
          { bn: 'অনুমতি নেই', en: 'Unauthorized' },
        ],
        answer: 2,
        explanation: { bn: '404 মানে অনুরোধ করা resource পাওয়া যায়নি।', en: '404 means the requested resource was not found.' },
        difficulty: 'beginner',
      },
    ],
  },
  {
    id: 'foundations.api.quiz',
    lessonId: 'foundations.api',
    questions: [
      {
        id: 'foundations.api.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'API সাধারণত কোন format-এ data ফেরত দেয়?', en: 'In which format do APIs usually return data?' },
        options: [
          { bn: 'JSON', en: 'JSON' },
          { bn: 'PDF', en: 'PDF' },
          { bn: 'MP3', en: 'MP3' },
          { bn: 'PNG', en: 'PNG' },
        ],
        answer: 0,
        explanation: { bn: 'JSON হলো আধুনিক API-র সবচেয়ে প্রচলিত data format।', en: 'JSON is the most common data format for modern APIs.' },
        difficulty: 'beginner',
      },
    ],
  },
  {
    id: 'foundations.dev-tools.quiz',
    lessonId: 'foundations.dev-tools',
    questions: [
      {
        id: 'foundations.dev-tools.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'বর্তমান folder-এর ভেতরে কী আছে দেখতে কোন command?', en: 'Which command lists what is inside the current folder?' },
        options: [
          { bn: 'cd', en: 'cd' },
          { bn: 'ls', en: 'ls' },
          { bn: 'pwd', en: 'pwd' },
          { bn: 'mkdir', en: 'mkdir' },
        ],
        answer: 1,
        explanation: { bn: 'ls (list) বর্তমান folder-এর ফাইল/ফোল্ডার দেখায়।', en: 'ls (list) shows files/folders in the current directory.' },
        difficulty: 'beginner',
      },
    ],
  },
];
