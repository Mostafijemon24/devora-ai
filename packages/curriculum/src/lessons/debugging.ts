import type { Exercise, Lesson, Quiz } from '@devora/shared';

const MODULE = 'debugging';

/**
 * Level 9 — Debugging.
 *
 * Prerequisites: Levels 5–8 (JS, DOM, Async, REST). The outcome is a mindset:
 * find the ROOT CAUSE systematically instead of immediately asking AI for the
 * answer. Same verified pattern; natural Bangla, English technical terms
 * (DevTools, breakpoint, stack trace, CORS, Network panel).
 */
export const debuggingLessons: Lesson[] = [
  {
    id: 'debug.devtools',
    moduleId: MODULE,
    slug: 'browser-devtools-tour',
    title: { bn: 'Browser DevTools পরিচিতি', en: 'Browser DevTools Tour' },
    order: 0,
    difficulty: 'easy',
    estimatedMinutes: 16,
    content: {
      definition: {
        bn: 'DevTools হলো browser-এর ভেতরে থাকা একগুচ্ছ টুল (F12 বা Right-click → Inspect) যা দিয়ে আপনি পেজের ভেতরটা দেখতে ও পরীক্ষা করতে পারেন। মূল panel: Console (log ও error), Elements (DOM ও CSS), Sources (কোড ও breakpoint), Network (request/response), Application (storage)।',
        en: 'DevTools is a set of tools built into the browser (F12 or Right-click → Inspect) that lets you look inside and inspect a page. The key panels: Console (logs and errors), Elements (DOM and CSS), Sources (code and breakpoints), Network (requests/responses), Application (storage).',
      },
      motivation: {
        bn: 'একজন developer-এর সবচেয়ে শক্তিশালী হাতিয়ার DevTools। কোনো কিছু কাজ না করলে অনুমান না করে এখানে দেখলেই আসল সমস্যা ধরা পড়ে — এটাই "root cause" খোঁজার প্রথম ধাপ।',
        en: 'DevTools is a developer’s most powerful tool. When something does not work, instead of guessing you look here and the real problem shows itself — this is the first step of finding the "root cause".',
      },
      analogy: {
        bn: 'DevTools হলো ডাক্তারের X-ray মেশিন: বাইরে থেকে শুধু উপসর্গ (symptom) দেখা যায়, কিন্তু ভেতরে আসলে কী হচ্ছে তা DevTools দিয়ে দেখা যায়।',
        en: 'DevTools is like a doctor’s X-ray machine: from the outside you only see symptoms, but DevTools lets you see what is actually happening inside.',
      },
      syntax: [
        'F12 / Ctrl+Shift+I / Cmd+Opt+I   -> DevTools খোলা / open DevTools',
        'Console   -> log, error, দ্রুত JS চালানো / run quick JS',
        'Elements  -> live DOM + CSS',
        'Sources   -> JS ফাইল + breakpoint',
        'Network   -> সব request/response',
        'Application -> localStorage, cookies, cache',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'সমস্যা হলেই কোড এলোমেলোভাবে বদলানো ("random try"), অথচ DevTools না খুলে দেখা। আগে দেখুন, পরে বদলান।',
          en: 'Randomly changing code when something breaks ("random try") without even opening DevTools. Observe first, change later.',
        },
        {
          bn: 'শুধু Console দেখা, বাকি panel উপেক্ষা করা — অনেক সমস্যা (যেমন failed request) শুধু Network panel-এ ধরা পড়ে।',
          en: 'Only looking at the Console and ignoring other panels — many problems (like a failed request) only show up in the Network panel.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'debug.devtools.quiz',
  },
  {
    id: 'debug.console',
    moduleId: MODULE,
    slug: 'console-and-logging',
    title: { bn: 'Console ও Logging', en: 'Console & Logging' },
    order: 1,
    difficulty: 'easy',
    estimatedMinutes: 16,
    content: {
      definition: {
        bn: 'Console panel-এ আপনার কোডের console.log, warning ও error দেখা যায় এবং সেখানে সরাসরি JavaScript চালানো যায়। console.log ছাড়াও console.table, console.error, console.warn ও console.dir বিভিন্ন কাজে লাগে।',
        en: 'The Console panel shows your code’s console.log, warnings and errors, and lets you run JavaScript directly. Beyond console.log there are console.table, console.error, console.warn and console.dir for different needs.',
      },
      motivation: {
        bn: 'Logging হলো সবচেয়ে সহজ ও দ্রুত debugging কৌশল: কোডের কোন অংশ চলছে আর কোন value আসছে তা চোখে দেখা যায়। সঠিক জায়গায় log বসানো শেখাই অর্ধেক debugging।',
        en: 'Logging is the simplest, fastest debugging technique: you can literally see which part of the code runs and what values flow through. Learning where to place logs is half of debugging.',
      },
      analogy: {
        bn: 'অন্ধকার ঘরে পথ খোঁজার জন্য জায়গায় জায়গায় মোমবাতি জ্বালানোর মতো — প্রতিটি console.log এক একটি আলো, যা দেখায় কোড কতদূর পৌঁছেছে।',
        en: 'Like lighting candles here and there to find your way in a dark room — each console.log is a light showing how far the code has reached.',
      },
      syntax: [
        'console.log("value:", value);',
        'console.table(arrayOfObjects);  // সুন্দর টেবিল / nice table',
        'console.warn("সাবধান / careful");',
        'console.error("কিছু ভেঙেছে / something broke");',
        'console.log({ user, token });   // নাম সহ / labelled',
      ].join('\n'),
      basicExample: [
        'function total(items) {',
        '  console.log("items এলো:", items); // ঢোকার সময় / on entry',
        '  const sum = items.reduce((a, b) => a + b, 0);',
        '  console.log("sum:", sum);         // বেরোনোর সময় / on exit',
        '  return sum;',
        '}',
      ].join('\n'),
      practicalExample: [
        '// object কে label সহ log করলে পড়া সহজ:',
        'const user = { id: 1, name: "Rahim" };',
        'console.log({ user });   // { user: { id: 1, name: "Rahim" } }',
        '',
        '// array of objects টেবিল আকারে:',
        'console.table([{ id: 1 }, { id: 2 }]);',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'production-এ console.log রেখে দেওয়া — এতে সংবেদনশীল data ফাঁস হতে পারে ও console ভরে যায়। deploy-এর আগে সরান।',
          en: 'Leaving console.log in production — it can leak sensitive data and clutters the console. Remove them before deploying.',
        },
        {
          bn: 'label ছাড়া console.log(value) বারবার করা — কোনটা কী বোঝা যায় না। console.log({ value }) দিয়ে নাম সহ দেখান।',
          en: 'Repeated console.log(value) without labels — you cannot tell which is which. Use console.log({ value }) to show names.',
        },
      ],
    },
    exerciseIds: ['debug.console.ex1'],
    quizId: 'debug.console.quiz',
  },
  {
    id: 'debug.breakpoints',
    moduleId: MODULE,
    slug: 'breakpoints-and-the-call-stack',
    title: { bn: 'Breakpoints ও Call Stack', en: 'Breakpoints & the Call Stack' },
    order: 2,
    difficulty: 'medium',
    estimatedMinutes: 20,
    content: {
      definition: {
        bn: 'Breakpoint হলো কোডের নির্দিষ্ট লাইনে একটি "থামার চিহ্ন" (Sources panel-এ লাইন নম্বরে ক্লিক করে বসানো যায়)। কোড সেখানে থামলে আপনি প্রতিটি variable-এর মান দেখতে পারেন, একধাপ একধাপ (step) চালাতে পারেন, আর Call Stack-এ দেখা যায় কোন function কোথা থেকে ডাকা হয়েছে।',
        en: 'A breakpoint is a "stop marker" on a specific line of code (set it by clicking a line number in the Sources panel). When code pauses there you can inspect every variable’s value, step through line by line, and the Call Stack shows which function was called from where.',
      },
      motivation: {
        bn: 'console.log বারবার যোগ করার চেয়ে breakpoint অনেক শক্তিশালী — এটি সময়ের একটি মুহূর্তে কোডকে "জমিয়ে" দিয়ে সব state একসাথে দেখায়। জটিল bug-এ এটাই দ্রুততম পথ।',
        en: 'Breakpoints are far more powerful than sprinkling console.log — they "freeze" code at a moment in time so you can inspect all the state at once. For complex bugs this is the fastest path.',
      },
      analogy: {
        bn: 'সিনেমা pause করে frame-by-frame দেখার মতো: breakpoint দিয়ে কোডকে থামিয়ে প্রতিটি ধাপ ধীরে ধীরে দেখা যায়, দৌড়ে চলে যাওয়ার বদলে।',
        en: 'Like pausing a movie and watching it frame by frame: a breakpoint stops the code so you can watch each step slowly instead of it racing past.',
      },
      syntax: [
        '// Sources panel-এ লাইন নম্বরে ক্লিক = breakpoint',
        '// অথবা কোডে সরাসরি:',
        'debugger; // এখানে এলে DevTools থামবে / pauses here',
        '',
        '// থামার পর: Step over / Step into / Resume',
        '// Scope panel: সব local ও global variable',
        '// Call Stack: কে কাকে ডেকেছে',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'debugger; লাইন কোডে রেখে commit করে ফেলা — এটি সবার browser-এ কোড থামিয়ে দেবে। ব্যবহার শেষে সরান।',
          en: 'Committing a debugger; line left in the code — it will pause code in everyone’s browser. Remove it when done.',
        },
        {
          bn: 'Call Stack উপেক্ষা করা — একটি function কোথা থেকে ভুল argument নিয়ে ডাকা হলো তা Call Stack-ই দেখায়।',
          en: 'Ignoring the Call Stack — it is exactly what shows where a function was called from with the wrong arguments.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'debug.breakpoints.quiz',
  },
  {
    id: 'debug.errors',
    moduleId: MODULE,
    slug: 'reading-errors-and-stack-traces',
    title: { bn: 'Error ও Stack Trace পড়া', en: 'Reading Errors & Stack Traces' },
    order: 3,
    difficulty: 'medium',
    estimatedMinutes: 20,
    content: {
      definition: {
        bn: 'Error মূলত তিন ধরনের: runtime error (কোড চলার সময় crash, যেমন "undefined is not a function"), logic error (crash হয় না কিন্তু ফল ভুল), আর network error (request ব্যর্থ)। Stack trace হলো error-এর সাথে আসা তালিকা যা দেখায় error কোন ফাইলের কোন লাইনে, কোন function chain ধরে ঘটেছে।',
        en: 'Errors are mainly of three kinds: runtime errors (a crash while running, like "undefined is not a function"), logic errors (no crash but wrong result), and network errors (a failed request). A stack trace is the list attached to an error showing which file and line, through which chain of functions, the error occurred.',
      },
      motivation: {
        bn: 'নতুনরা error দেখে ভয় পেয়ে সাথে সাথে AI-কে জিজ্ঞেস করে। কিন্তু error message ও stack trace-ই সাধারণত সরাসরি বলে দেয় সমস্যা কোথায়। এগুলো পড়তে শেখাই স্বনির্ভর developer হওয়ার মূল।',
        en: 'Beginners panic at an error and immediately ask AI. But the error message and stack trace usually tell you exactly where the problem is. Learning to read them is the core of becoming a self-reliant developer.',
      },
      analogy: {
        bn: 'Stack trace হলো অপরাধের ঘটনাস্থলের পায়ের ছাপ: সবচেয়ে উপরের লাইন হলো যেখানে crash হলো, আর নিচের দিকে গেলে বোঝা যায় কোন পথ ধরে সেখানে পৌঁছানো হলো।',
        en: 'A stack trace is like footprints at a crime scene: the top line is where the crash happened, and reading downward shows the path taken to get there.',
      },
      syntax: [
        'TypeError: Cannot read properties of undefined (reading "name")',
        '    at getUserName (app.js:14:17)   <- এখানে crash / crash here',
        '    at render (app.js:28:9)          <- এটি তাকে ডেকেছে / called it',
        '    at main (app.js:40:3)',
        '// পড়ুন উপর থেকে নিচে / read top to bottom',
      ].join('\n'),
      basicExample: [
        '// এই কোড একটি runtime error দেয়:',
        'const user = undefined;',
        'console.log(user.name);',
        '// TypeError: Cannot read properties of undefined (reading "name")',
        '// অর্থ: user undefined, তাই .name পড়া যাচ্ছে না।',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'পুরো error message না পড়ে শুধু "red দেখেই" ঘাবড়ে যাওয়া। message-এর শব্দগুলোই (যেমন "undefined", "name") সমস্যা বলে দেয়।',
          en: 'Panicking at the "red" without reading the full error message. The words in the message (like "undefined", "name") literally tell you the problem.',
        },
        {
          bn: 'Stack trace-এর নিজের কোডের লাইন (app.js:14) উপেক্ষা করে library-র ভেতরের লাইনে আটকে থাকা। আগে নিজের ফাইলের লাইন দেখুন।',
          en: 'Ignoring the lines from your own code (app.js:14) in the stack trace and getting stuck on library internals. Look at your own file’s line first.',
        },
      ],
    },
    exerciseIds: ['debug.errors.ex1'],
    quizId: 'debug.errors.quiz',
  },
  {
    id: 'debug.network',
    moduleId: MODULE,
    slug: 'network-and-api-debugging',
    title: { bn: 'Network ও API Debugging', en: 'Network & API Debugging' },
    order: 4,
    difficulty: 'medium',
    estimatedMinutes: 20,
    content: {
      definition: {
        bn: 'Network panel প্রতিটি request দেখায়: method, URL, status code, পাঠানো headers/body ও ফেরত আসা response। API কাজ না করলে এখানে দেখা যায় request আদৌ গেল কিনা, কোন status এলো, আর CORS-এর মতো সমস্যা ধরা যায়।',
        en: 'The Network panel shows every request: method, URL, status code, the headers/body you sent and the response that came back. When an API misbehaves, this shows whether the request even went out, what status came back, and reveals issues like CORS.',
      },
      motivation: {
        bn: 'API bug-এর ৯০% এখানেই ধরা পড়ে। "data আসছে না" বলার আগে Network panel-এ দেখুন request গেছে কিনা, status কী, response body-তে কী আছে — তাহলে সমস্যা frontend না backend তা পরিষ্কার হয়।',
        en: 'Ninety percent of API bugs show up here. Before saying "data isn’t coming", check the Network panel: did the request go out, what status, what is in the response body — then it becomes clear whether the problem is frontend or backend.',
      },
      analogy: {
        bn: 'Network panel হলো কুরিয়ার tracking page: আপনি দেখতে পান চিঠি (request) পাঠানো হয়েছে কিনা, পৌঁছেছে কিনা (status), আর ভেতরে কী ফেরত এলো (response)।',
        en: 'The Network panel is like a courier tracking page: you can see whether the letter (request) was sent, whether it arrived (status), and what came back inside (response).',
      },
      syntax: [
        '// Network panel-এ একটি request-এ ক্লিক করে দেখুন:',
        'Headers  -> method, URL, status, request/response headers',
        'Payload  -> পাঠানো body / what you sent',
        'Response -> server যা ফেরত দিল / the server’s reply',
        'Status: 200 ঠিক · 401 auth · 404 নেই · 500 server',
        'CORS error -> Console-এ "blocked by CORS policy"',
      ].join('\n'),
      commonMistakes: [
        {
          bn: '"data আসছে না" অথচ Network panel না দেখা। প্রথমেই দেখুন request-এর status কী — 404 হলে URL ভুল, 401 হলে auth সমস্যা।',
          en: 'Saying "data isn’t coming" without checking the Network panel. First look at the request’s status — 404 means a wrong URL, 401 means an auth problem.',
        },
        {
          bn: 'CORS error-কে frontend bug ভাবা। এটি browser-এর নিয়ম; Network/Console-এ দেখে নিশ্চিত হয়ে server-এ সমাধান করুন।',
          en: 'Treating a CORS error as a frontend bug. It is a browser rule; confirm it in Network/Console and fix it on the server.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'debug.network.quiz',
  },
  {
    id: 'debug.methodology',
    moduleId: MODULE,
    slug: 'systematic-debugging',
    title: { bn: 'পদ্ধতিগত Debugging', en: 'Systematic Debugging' },
    order: 5,
    difficulty: 'medium',
    estimatedMinutes: 18,
    content: {
      definition: {
        bn: 'পদ্ধতিগত debugging হলো অনুমান বন্ধ করে একটি ধাপে ধাপে প্রক্রিয়া: (১) সমস্যাটি নিশ্চিতভাবে পুনরায় ঘটানো (reproduce), (২) ঠিক কী ঘটছে বনাম কী ঘটা উচিত তা লেখা, (৩) এলাকা ছোট করা (isolate), (৪) একটি অনুমান (hypothesis) করা, (৫) একবারে একটি জিনিস বদলে পরীক্ষা করা, (৬) root cause পাওয়া ও ঠিক করা।',
        en: 'Systematic debugging is stopping the guessing and following a step-by-step process: (1) reliably reproduce the problem, (2) write down what actually happens vs what should happen, (3) isolate/narrow the area, (4) form a hypothesis, (5) change one thing at a time and test, (6) find the root cause and fix it.',
      },
      motivation: {
        bn: 'এই level-এর মূল শিক্ষা: উত্তর সাথে সাথে AI-কে জিজ্ঞেস না করে নিজে root cause খোঁজা। পদ্ধতি জানলে অচেনা bug-ও শান্তভাবে সমাধান করা যায় — এটাই junior আর strong developer-এর পার্থক্য।',
        en: 'The key lesson of this level: find the root cause yourself instead of immediately asking AI for the answer. With a method, even unfamiliar bugs can be solved calmly — this is the difference between a junior and a strong developer.',
      },
      analogy: {
        bn: 'গোয়েন্দার মতো কাজ করুন: প্রমাণ (DevTools) জোগাড় করুন, সন্দেহভাজনদের তালিকা ছোট করুন, একটি তত্ত্ব পরীক্ষা করুন — আন্দাজে অভিযোগ করবেন না।',
        en: 'Work like a detective: gather evidence (DevTools), narrow the list of suspects, test one theory — do not accuse at random.',
      },
      syntax: [
        '1. Reproduce  -> কখন/কীভাবে bug হয়?',
        '2. Observe    -> actual vs expected (DevTools)',
        '3. Isolate    -> কোন অংশে সমস্যা? (binary search)',
        '4. Hypothesize-> "মনে হয় X কারণে"',
        '5. Test one   -> একবারে একটি জিনিস বদলান',
        '6. Fix + verify-> root cause ঠিক করে আবার পরীক্ষা',
      ].join('\n'),
      practicalExample: [
        '// "Isolate" করার কৌশল (binary search):',
        '// বড় function-এর মাঝখানে একটি log বসান —',
        'console.log("checkpoint: এখানে পৌঁছেছে?");',
        '// পৌঁছালে সমস্যা নিচের অর্ধেকে, না পৌঁছালে উপরের অর্ধেকে।',
        '// এভাবে বারবার অর্ধেক করে দ্রুত জায়গা খুঁজুন।',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'একসাথে অনেক কিছু বদলে ফেলা — তখন কোন পরিবর্তনে ঠিক হলো বোঝা যায় না। সবসময় একবারে একটি জিনিস বদলান।',
          en: 'Changing many things at once — then you cannot tell which change fixed it. Always change one thing at a time.',
        },
        {
          bn: 'Bug বোঝার আগেই AI-কে "ঠিক করে দাও" বলা। আগে নিজে reproduce ও isolate করুন; তারপর দরকার হলে সুনির্দিষ্ট প্রশ্ন করুন।',
          en: 'Asking AI to "just fix it" before understanding the bug. First reproduce and isolate yourself; then, if needed, ask a precise question.',
        },
      ],
    },
    exerciseIds: ['debug.methodology.ex1'],
    quizId: 'debug.methodology.quiz',
  },
];

export const debuggingExercises: Exercise[] = [
  {
    id: 'debug.console.ex1',
    lessonId: 'debug.console',
    type: 'predict_output',
    prompt: {
      bn: 'এই কোড console-এ কী ছাপবে?\n\nconst nums = [1, 2, 3];\nconst doubled = nums.map(n => n * 2);\nconsole.log(doubled.length);',
      en: 'What does this print to the console?\n\nconst nums = [1, 2, 3];\nconst doubled = nums.map(n => n * 2);\nconsole.log(doubled.length);',
    },
    starterCode: 'const nums = [1, 2, 3];\nconst doubled = nums.map(n => n * 2);\nconsole.log(doubled.length);',
    solution: '3',
    hints: [
      { bn: 'map প্রতিটি element-এর জন্য একটি করে নতুন element দেয়।', en: 'map returns one new element per element.' },
      { bn: 'length বদলায় না, মানগুলো বদলায়।', en: 'The length does not change, only the values do.' },
    ],
    difficulty: 'easy',
  },
  {
    id: 'debug.errors.ex1',
    lessonId: 'debug.errors',
    type: 'fix_the_bug',
    prompt: {
      bn: 'এই কোড "TypeError: Cannot read properties of undefined" দিচ্ছে কারণ user না থাকলেও .name পড়া হচ্ছে। নিরাপদে পড়ুন।',
      en: 'This throws "TypeError: Cannot read properties of undefined" because it reads .name even when user is missing. Read it safely.',
    },
    starterCode: ['function getName(user) {', '  return user.name;', '}', '', 'console.log(getName(undefined));'].join('\n'),
    solution: ['function getName(user) {', '  return user?.name;', '}', '', 'console.log(getName(undefined));'].join('\n'),
    hints: [
      { bn: 'object না থাকলেও নিরাপদে property পড়ার একটি operator আছে।', en: 'There is an operator to safely read a property even if the object is missing.' },
      { bn: 'optional chaining ব্যবহার করুন: user?.name।', en: 'Use optional chaining: user?.name.' },
    ],
    difficulty: 'medium',
  },
  {
    id: 'debug.methodology.ex1',
    lessonId: 'debug.methodology',
    type: 'fix_the_bug',
    prompt: {
      bn: 'এই function সবসময় 0 ফেরত দেয়। bug খুঁজে ঠিক করুন (reduce-এর initial value লক্ষ্য করুন নয়, loop লক্ষ্য করুন)।',
      en: 'This function always returns 0. Find and fix the bug (look at the loop, not the reduce).',
    },
    starterCode: [
      'function sum(arr) {',
      '  let total = 0;',
      '  for (let i = 0; i < arr.length; i++) {',
      '    total = arr[i];',
      '  }',
      '  return total;',
      '}',
    ].join('\n'),
    solution: [
      'function sum(arr) {',
      '  let total = 0;',
      '  for (let i = 0; i < arr.length; i++) {',
      '    total += arr[i];',
      '  }',
      '  return total;',
      '}',
    ].join('\n'),
    hints: [
      { bn: 'প্রতিবার total-কে নতুন মান দিয়ে প্রতিস্থাপন করা হচ্ছে, যোগ নয়।', en: 'Each time total is replaced with the new value, not added to.' },
      { bn: '"=" এর বদলে "+=" ব্যবহার করুন।', en: 'Use "+=" instead of "=".' },
    ],
    difficulty: 'medium',
  },
];

export const debuggingQuizzes: Quiz[] = [
  {
    id: 'debug.devtools.quiz',
    lessonId: 'debug.devtools',
    questions: [
      {
        id: 'debug.devtools.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'একটি ব্যর্থ API request-এর status ও response দেখতে কোন panel সবচেয়ে উপযুক্ত?', en: 'Which panel is best for seeing a failed API request’s status and response?' },
        options: [
          { bn: 'Elements', en: 'Elements' },
          { bn: 'Network', en: 'Network' },
          { bn: 'Application', en: 'Application' },
          { bn: 'Sources', en: 'Sources' },
        ],
        answer: 1,
        explanation: {
          bn: 'Network panel প্রতিটি request-এর method, status ও response দেখায়।',
          en: 'The Network panel shows each request’s method, status and response.',
        },
        difficulty: 'easy',
      },
      {
        id: 'debug.devtools.quiz.q2',
        type: 'multiple_choice',
        prompt: { bn: 'localStorage ও cookies পরীক্ষা করতে কোন panel?', en: 'Which panel do you use to inspect localStorage and cookies?' },
        options: [
          { bn: 'Console', en: 'Console' },
          { bn: 'Elements', en: 'Elements' },
          { bn: 'Application', en: 'Application' },
          { bn: 'Network', en: 'Network' },
        ],
        answer: 2,
        explanation: {
          bn: 'Application panel storage (localStorage, cookies, cache) দেখায়।',
          en: 'The Application panel shows storage (localStorage, cookies, cache).',
        },
        difficulty: 'easy',
      },
    ],
  },
  {
    id: 'debug.console.quiz',
    lessonId: 'debug.console',
    questions: [
      {
        id: 'debug.console.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'array of objects সুন্দর টেবিল আকারে দেখতে কোনটি?', en: 'Which shows an array of objects as a nice table?' },
        options: [
          { bn: 'console.log', en: 'console.log' },
          { bn: 'console.table', en: 'console.table' },
          { bn: 'console.warn', en: 'console.warn' },
          { bn: 'console.trace', en: 'console.trace' },
        ],
        answer: 1,
        explanation: {
          bn: 'console.table tabular data পড়া সহজ করে।',
          en: 'console.table makes tabular data easy to read.',
        },
        difficulty: 'easy',
      },
      {
        id: 'debug.console.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'Production-এ deploy করার আগে অপ্রয়োজনীয় console.log সরানো ভালো অভ্যাস।', en: 'Removing unnecessary console.log before deploying to production is good practice.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: true,
        explanation: {
          bn: 'অপ্রয়োজনীয় log data ফাঁস করতে পারে ও console ভরিয়ে ফেলে।',
          en: 'Unnecessary logs can leak data and clutter the console.',
        },
        difficulty: 'easy',
      },
    ],
  },
  {
    id: 'debug.breakpoints.quiz',
    lessonId: 'debug.breakpoints',
    questions: [
      {
        id: 'debug.breakpoints.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'Call Stack মূলত কী দেখায়?', en: 'What does the Call Stack mainly show?' },
        options: [
          { bn: 'পেজের সব CSS', en: 'All the page’s CSS' },
          { bn: 'কোন function কোথা থেকে ডাকা হয়েছে তার ক্রম', en: 'The chain of which function was called from where' },
          { bn: 'সব network request', en: 'All network requests' },
          { bn: 'localStorage-এর মান', en: 'localStorage values' },
        ],
        answer: 1,
        explanation: {
          bn: 'Call Stack function call-এর ক্রম (কে কাকে ডেকেছে) দেখায়।',
          en: 'The Call Stack shows the order of function calls (who called whom).',
        },
        difficulty: 'medium',
      },
      {
        id: 'debug.breakpoints.quiz.q2',
        type: 'fill_in_the_blank',
        prompt: { bn: 'কোডের ভেতরে কোন statement লিখলে DevTools খোলা থাকলে সেখানে কোড থামে? (শুধু শব্দটি)', en: 'Which statement in code pauses execution there when DevTools is open? (word only)' },
        options: [],
        answer: 'debugger',
        explanation: {
          bn: 'debugger; statement একটি breakpoint-এর মতো কাজ করে।',
          en: 'The debugger; statement acts like a breakpoint.',
        },
        difficulty: 'medium',
      },
    ],
  },
  {
    id: 'debug.errors.quiz',
    lessonId: 'debug.errors',
    questions: [
      {
        id: 'debug.errors.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'একটি stack trace পড়ার সঠিক ক্রম কী?', en: 'What is the correct way to read a stack trace?' },
        options: [
          { bn: 'নিচ থেকে উপরে; সবশেষ লাইনই crash', en: 'Bottom to top; the last line is the crash' },
          { bn: 'উপর থেকে নিচে; সবচেয়ে উপরের লাইনই crash-এর জায়গা', en: 'Top to bottom; the top line is where the crash happened' },
          { bn: 'এলোমেলো, ক্রম গুরুত্বপূর্ণ নয়', en: 'Randomly, order does not matter' },
          { bn: 'শুধু library-র লাইন পড়ুন', en: 'Read only the library lines' },
        ],
        answer: 1,
        explanation: {
          bn: 'সবচেয়ে উপরের frame হলো crash-এর জায়গা; নিচে গেলে বোঝা যায় কোন পথে এসেছে।',
          en: 'The top frame is where the crash happened; reading down shows the path that led there.',
        },
        difficulty: 'medium',
      },
      {
        id: 'debug.errors.quiz.q2',
        type: 'multiple_choice',
        prompt: { bn: 'কোড crash করে না, কিন্তু ফলাফল ভুল — এটি কোন ধরনের error?', en: 'The code does not crash, but the result is wrong — what kind of error is this?' },
        options: [
          { bn: 'Runtime error', en: 'Runtime error' },
          { bn: 'Logic error', en: 'Logic error' },
          { bn: 'Network error', en: 'Network error' },
          { bn: 'Syntax error', en: 'Syntax error' },
        ],
        answer: 1,
        explanation: {
          bn: 'Logic error-এ কোড চলে কিন্তু ভুল ফল দেয়; stack trace থাকে না, তাই বোঝা কঠিন।',
          en: 'A logic error runs but produces the wrong result; there is no stack trace, so it is harder to spot.',
        },
        difficulty: 'medium',
      },
    ],
  },
  {
    id: 'debug.network.quiz',
    lessonId: 'debug.network',
    questions: [
      {
        id: 'debug.network.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'Network panel-এ একটি request 404 দেখাচ্ছে। সম্ভাব্য কারণ কী?', en: 'A request shows 404 in the Network panel. What is a likely cause?' },
        options: [
          { bn: 'server crash করেছে', en: 'The server crashed' },
          { bn: 'URL/endpoint ভুল বা resource নেই', en: 'A wrong URL/endpoint or the resource does not exist' },
          { bn: 'CSS ভুল', en: 'The CSS is wrong' },
          { bn: 'সফল response', en: 'A successful response' },
        ],
        answer: 1,
        explanation: {
          bn: '404 মানে resource পাওয়া যায়নি — সাধারণত ভুল URL/endpoint।',
          en: '404 means the resource was not found — usually a wrong URL/endpoint.',
        },
        difficulty: 'medium',
      },
    ],
  },
  {
    id: 'debug.methodology.quiz',
    lessonId: 'debug.methodology',
    questions: [
      {
        id: 'debug.methodology.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'পদ্ধতিগত debugging-এ সবচেয়ে ভালো অভ্যাস কোনটি?', en: 'What is the best practice in systematic debugging?' },
        options: [
          { bn: 'একসাথে অনেক কিছু বদলে দেখা', en: 'Change many things at once and see' },
          { bn: 'একবারে একটি জিনিস বদলে পরীক্ষা করা', en: 'Change one thing at a time and test' },
          { bn: 'সাথে সাথে পুরো কোড নতুন করে লেখা', en: 'Immediately rewrite all the code' },
          { bn: 'bug উপেক্ষা করা', en: 'Ignore the bug' },
        ],
        answer: 1,
        explanation: {
          bn: 'একবারে একটি জিনিস বদলালে কোন পরিবর্তনে কী হলো তা পরিষ্কার বোঝা যায়।',
          en: 'Changing one thing at a time makes it clear which change caused what.',
        },
        difficulty: 'medium',
      },
      {
        id: 'debug.methodology.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'Bug দেখা মাত্রই নিজে reproduce/isolate না করে AI-কে "ঠিক করে দাও" বলা সবচেয়ে ভালো প্রথম পদক্ষেপ।', en: 'Asking AI to "just fix it" before reproducing/isolating the bug yourself is the best first step.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: false,
        explanation: {
          bn: 'আগে নিজে reproduce ও isolate করা উচিত; root cause বোঝার পরই সুনির্দিষ্ট সাহায্য নিন।',
          en: 'You should reproduce and isolate first; only after understanding the root cause should you seek targeted help.',
        },
        difficulty: 'medium',
      },
    ],
  },
];
