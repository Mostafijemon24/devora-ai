import type { Exercise, Lesson, Quiz } from '@devora/shared';

const MODULE = 'async-javascript';

/**
 * Level 7 — Asynchronous JavaScript.
 *
 * Builds on Level 5 (JS) and Level 6 (DOM), following the verified Level 0–6
 * pattern. Bangla prose is natural; established terms (Promise, async/await,
 * event loop, fetch) stay in English.
 */
export const asyncLessons: Lesson[] = [
  {
    id: 'async.why',
    moduleId: MODULE,
    slug: 'sync-vs-async',
    title: { bn: 'Synchronous vs Asynchronous', en: 'Synchronous vs Asynchronous' },
    order: 0,
    difficulty: 'medium',
    estimatedMinutes: 15,
    content: {
      definition: {
        bn: 'Synchronous কোড এক লাইনের পর আরেক লাইন, ধাপে ধাপে চলে — আগেরটি শেষ না হলে পরেরটি শুরু হয় না। Asynchronous কোড এমন কাজ (যেমন server থেকে data আনা) শুরু করে দিয়ে অপেক্ষা না করে এগিয়ে যায়, আর কাজটি শেষ হলে পরে ফলাফল সামলায়।',
        en: 'Synchronous code runs line by line, step by step — the next line waits for the previous one to finish. Asynchronous code starts a task (like fetching data from a server), moves on without waiting, and handles the result later when the task completes.',
      },
      motivation: {
        bn: 'JavaScript single-threaded — একসাথে একটাই কাজ করতে পারে। Network call বা timer-এর জন্য যদি সব থেমে থাকত, পুরো পেজ জমে যেত (freeze)। Async-ই UI-কে সচল রাখে যখন পেছনে ধীর কাজ চলছে।',
        en: 'JavaScript is single-threaded — it does one thing at a time. If everything stopped to wait for a network call or timer, the whole page would freeze. Async is what keeps the UI responsive while slow work happens in the background.',
      },
      analogy: {
        bn: 'রেস্টুরেন্টে waiter একটি টেবিলের order নিয়ে kitchen-এ দেয়, তারপর রান্না শেষ হওয়ার জন্য দাঁড়িয়ে না থেকে অন্য টেবিলের order নেয়। খাবার তৈরি হলে পরে এসে দিয়ে যায় — এটাই asynchronous।',
        en: 'In a restaurant the waiter takes a table’s order to the kitchen, then — instead of standing and waiting for it to cook — takes other tables’ orders, and delivers the food later when it is ready. That is asynchronous.',
      },
      syntax: [
        'console.log("1");',
        'setTimeout(() => console.log("2"), 0); // পরে চলে / runs later',
        'console.log("3");',
        '// Output: 1, 3, 2',
      ].join('\n'),
      basicExample: [
        '// Synchronous: ক্রম অনুযায়ী',
        'console.log("শুরু");',
        'console.log("শেষ");',
        '',
        '// Asynchronous: setTimeout পরে চলে',
        'console.log("A");',
        'setTimeout(() => console.log("B (পরে)"), 1000);',
        'console.log("C");',
        '// Output: A, C, তারপর ১ সেকেন্ড পরে B',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'ভাবা যে setTimeout(fn, 0) সাথে সাথে চলে। আসলে এটি এখনকার সব synchronous কোড শেষ হওয়ার পরেই চলে।',
          en: 'Thinking setTimeout(fn, 0) runs immediately. It actually runs only after all the current synchronous code has finished.',
        },
        {
          bn: 'async কাজের ফলাফল সাথে সাথে পরের লাইনে পাওয়া যাবে ধরে নেওয়া — ফল পরে আসে, তাই তা callback/promise দিয়ে সামলাতে হয়।',
          en: 'Assuming an async result is available on the very next line — the result arrives later, so it must be handled with a callback/promise.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'async.why.quiz',
  },
  {
    id: 'async.callbacks',
    moduleId: MODULE,
    slug: 'callbacks',
    title: { bn: 'Callbacks', en: 'Callbacks' },
    order: 1,
    difficulty: 'medium',
    estimatedMinutes: 18,
    content: {
      definition: {
        bn: 'Callback হলো এমন একটি function যা আপনি আরেকটি function-কে argument হিসেবে দেন, যাতে কাজ শেষ হলে সেটি "ডেকে" (call back) চালানো যায়। Async কাজের ফল সামলানোর সবচেয়ে পুরনো উপায় এটি।',
        en: 'A callback is a function you pass to another function as an argument, so it can be "called back" once the work is done. It is the oldest way to handle the result of async work.',
      },
      motivation: {
        bn: 'Promise/async-await শেখার আগে callback বোঝা জরুরি, কারণ ভেতরে সবই callback-এর উপর দাঁড়ানো। addEventListener, setTimeout, array.map — সবই callback নেয়।',
        en: 'Understanding callbacks matters before Promises/async-await, because underneath it is all built on callbacks. addEventListener, setTimeout, array.map — all take callbacks.',
      },
      analogy: {
        bn: 'দোকানে জিনিস নেই, তাই আপনি ফোন নম্বর রেখে বলেন "এলে কল করবেন"। দোকানদার পরে কল (callback) করে জানায়। আপনাকে দাঁড়িয়ে থাকতে হয় না।',
        en: 'The shop is out of stock, so you leave your phone number and say "call me when it arrives". The shopkeeper later calls you back. You do not have to stand and wait.',
      },
      syntax: [
        'function getData(callback) {',
        '  setTimeout(() => {',
        '    callback("data এসে গেছে");',
        '  }, 1000);',
        '}',
        '',
        'getData((result) => console.log(result));',
      ].join('\n'),
      practicalExample: [
        '// "Callback hell" — nested callback পড়া কঠিন হয়ে যায়:',
        'login(user, (token) => {',
        '  getProfile(token, (profile) => {',
        '    getPosts(profile.id, (posts) => {',
        '      console.log(posts); // ডান দিকে সরে যাচ্ছে / drifting right',
        '    });',
        '  });',
        '});',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'অনেক async ধাপ nested callback দিয়ে করা — এই "callback hell" পড়া ও error-handling কঠিন করে। এজন্যই Promise এসেছে।',
          en: 'Chaining many async steps with nested callbacks — this "callback hell" makes reading and error-handling hard. This is exactly why Promises were created.',
        },
        {
          bn: 'callback-এ error আলাদাভাবে না সামলানো — পুরনো Node style-এ প্রথম argument সাধারণত error (err, data)।',
          en: 'Not handling errors separately in callbacks — in classic Node style the first argument is usually the error (err, data).',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'async.callbacks.quiz',
  },
  {
    id: 'async.promises',
    moduleId: MODULE,
    slug: 'promises',
    title: { bn: 'Promises', en: 'Promises' },
    order: 2,
    difficulty: 'hard',
    estimatedMinutes: 22,
    content: {
      definition: {
        bn: 'Promise হলো একটি object যা ভবিষ্যতের একটি মানের "প্রতিশ্রুতি" দেয়। তার তিনটি অবস্থা: pending (অপেক্ষমাণ), fulfilled (সফল) ও rejected (ব্যর্থ)। .then() দিয়ে সফল ফল, .catch() দিয়ে error ধরা হয়।',
        en: 'A Promise is an object representing a "promise" of a future value. It has three states: pending, fulfilled (success) and rejected (failure). You read the success value with .then() and catch errors with .catch().',
      },
      motivation: {
        bn: 'Promise callback hell-কে সমতল (flat), পড়ার-যোগ্য chain-এ বদলে দেয় এবং error-handling একীভূত করে। আধুনিক JS-এর প্রায় সব async API Promise ফেরত দেয়।',
        en: 'Promises flatten callback hell into a readable chain and unify error-handling. Almost every modern JS async API returns a Promise.',
      },
      analogy: {
        bn: 'অনলাইনে order করলে সাথে সাথে একটি tracking slip (Promise) পান — জিনিস এখনো আসেনি (pending), পরে হয় পৌঁছায় (fulfilled) নয়তো বাতিল হয় (rejected)। Slip-টি ভবিষ্যতের ফলাফলের প্রতিনিধি।',
        en: 'When you order online you immediately get a tracking slip (the Promise) — the item has not arrived yet (pending), and later it is either delivered (fulfilled) or cancelled (rejected). The slip represents a future result.',
      },
      syntax: [
        'fetch("/api/user")',
        '  .then((res) => res.json())',
        '  .then((user) => console.log(user))',
        '  .catch((err) => console.error(err))',
        '  .finally(() => console.log("শেষ / done"));',
      ].join('\n'),
      basicExample: [
        'const promise = new Promise((resolve, reject) => {',
        '  const ok = true;',
        '  if (ok) resolve("সফল!");',
        '  else reject(new Error("ব্যর্থ"));',
        '});',
        '',
        'promise',
        '  .then((value) => console.log(value)) // "সফল!"',
        '  .catch((err) => console.error(err.message));',
      ].join('\n'),
      practicalExample: [
        '// একাধিক Promise একসাথে — সব শেষ হলে এগোয়:',
        'Promise.all([fetch("/a"), fetch("/b")])',
        '  .then((responses) => console.log("দুটোই এসেছে", responses.length))',
        '  .catch((err) => console.error("একটি ব্যর্থ", err));',
      ].join('\n'),
      commonMistakes: [
        {
          bn: '.then()-এ ভেতরের Promise return করতে ভুলে যাওয়া — তখন chain ভেঙে যায় এবং পরের .then ভুল মান পায়।',
          en: 'Forgetting to return an inner Promise inside .then() — the chain breaks and the next .then gets the wrong value.',
        },
        {
          bn: '.catch() না দেওয়া — তখন rejected Promise চুপচাপ ব্যর্থ হয় ("unhandled promise rejection")।',
          en: 'Omitting .catch() — a rejected Promise then fails silently ("unhandled promise rejection").',
        },
      ],
    },
    exerciseIds: ['async.promises.ex1'],
    quizId: 'async.promises.quiz',
  },
  {
    id: 'async.await',
    moduleId: MODULE,
    slug: 'async-await',
    title: { bn: 'async / await', en: 'async / await' },
    order: 3,
    difficulty: 'hard',
    estimatedMinutes: 22,
    content: {
      definition: {
        bn: 'async/await হলো Promise-এর উপর একটি সহজ syntax। কোনো function-এর আগে async দিলে সেটি Promise ফেরত দেয়; ভেতরে await দিলে Promise সমাধান (resolve) হওয়া পর্যন্ত অপেক্ষা করে ফল সরাসরি পাওয়া যায় — কোড দেখতে synchronous-এর মতো পরিষ্কার হয়।',
        en: 'async/await is cleaner syntax on top of Promises. Marking a function async makes it return a Promise; inside it, await waits until a Promise resolves and gives the value directly — so the code reads as cleanly as synchronous code.',
      },
      motivation: {
        bn: 'await দিয়ে লেখা async কোড .then() chain-এর চেয়ে সহজে পড়া যায়, আর সাধারণ try/catch দিয়েই error ধরা যায়। আজকের বেশিরভাগ codebase এই style-ই ব্যবহার করে।',
        en: 'Async code written with await reads more easily than .then() chains, and you can catch errors with ordinary try/catch. Most of today’s codebases use this style.',
      },
      analogy: {
        bn: 'await হলো "আমি দাঁড়িয়ে ফল নিয়ে তবেই এগোব" — কিন্তু জাদুটা হলো, এই অপেক্ষা পুরো অ্যাপকে জমিয়ে দেয় না, শুধু এই async function-টুকু থামে।',
        en: 'await is like saying "I will wait right here and only continue once I have the result" — but the magic is that this waiting does not freeze the whole app, only this async function pauses.',
      },
      syntax: [
        'async function loadUser() {',
        '  try {',
        '    const res = await fetch("/api/user");',
        '    const user = await res.json();',
        '    return user;',
        '  } catch (err) {',
        '    console.error("লোড ব্যর্থ", err);',
        '  }',
        '}',
      ].join('\n'),
      basicExample: [
        '// একই কাজ .then() বনাম await:',
        '// .then style:',
        'getUser().then((u) => console.log(u));',
        '',
        '// await style (একটি async function-এর ভেতরে):',
        'const u = await getUser();',
        'console.log(u);',
      ].join('\n'),
      practicalExample: [
        'async function submit(form) {',
        '  const res = await fetch("/api/save", {',
        '    method: "POST",',
        '    body: JSON.stringify(form),',
        '  });',
        '  if (!res.ok) throw new Error("Save failed");',
        '  return await res.json();',
        '}',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'async নয় এমন function-এর ভেতরে await ব্যবহার করা — await শুধু async function (বা top-level module)-এ চলে।',
          en: 'Using await inside a function that is not async — await only works inside an async function (or a top-level module).',
        },
        {
          bn: 'await দিতে ভুলে যাওয়া: const data = fetch(url) দিলে data হবে একটি Promise, আসল response নয়।',
          en: 'Forgetting await: const data = fetch(url) makes data a Promise, not the actual response.',
        },
        {
          bn: 'স্বাধীন (independent) কাজগুলো একটার পর একটা await করা, অথচ Promise.all দিয়ে parallel চালালে অনেক দ্রুত হতো।',
          en: 'awaiting independent tasks one after another, when running them in parallel with Promise.all would be much faster.',
        },
      ],
    },
    exerciseIds: ['async.await.ex1'],
    quizId: 'async.await.quiz',
  },
  {
    id: 'async.fetch',
    moduleId: MODULE,
    slug: 'fetching-data',
    title: { bn: 'fetch দিয়ে Data আনা', en: 'Fetching Data with fetch' },
    order: 4,
    difficulty: 'hard',
    estimatedMinutes: 22,
    content: {
      definition: {
        bn: 'fetch() হলো browser-এর বিল্ট-ইন function যা network request পাঠিয়ে একটি Promise ফেরত দেয়। প্রথমে await res = fetch(url), তারপর await res.json() দিয়ে body-কে JavaScript object-এ রূপান্তর করা হয়।',
        en: 'fetch() is the browser’s built-in function that sends a network request and returns a Promise. First await res = fetch(url), then await res.json() to turn the body into a JavaScript object.',
      },
      motivation: {
        bn: 'প্রায় প্রতিটি বাস্তব অ্যাপ server থেকে data আনে ও পাঠায়। fetch + async/await হলো সেই যোগাযোগের আধুনিক, নির্ভরযোগ্য উপায় — পরে TanStack Query এর উপরেই দাঁড়ায়।',
        en: 'Almost every real app reads and sends data to a server. fetch + async/await is the modern, reliable way to do that communication — and later TanStack Query builds right on top of it.',
      },
      analogy: {
        bn: 'fetch হলো ডাকঘরে চিঠি পাঠানো: খাম (request) পাঠান, পরে একটি response খাম ফেরত আসে। res.json() হলো খাম খুলে ভেতরের চিঠি (data) পড়া।',
        en: 'fetch is like mailing a letter: you send an envelope (the request) and a response envelope comes back. res.json() is opening that envelope to read the letter (the data) inside.',
      },
      syntax: [
        'async function getUsers() {',
        '  const res = await fetch("https://api.example.com/users");',
        '  if (!res.ok) throw new Error(`HTTP ${res.status}`);',
        '  const users = await res.json();',
        '  return users;',
        '}',
      ].join('\n'),
      basicExample: [
        'async function load() {',
        '  try {',
        '    const res = await fetch("/api/posts");',
        '    if (!res.ok) throw new Error("ঠিকমতো আসেনি");',
        '    const posts = await res.json();',
        '    console.log(posts.length, "টি post");',
        '  } catch (err) {',
        '    console.error("Fetch ব্যর্থ:", err.message);',
        '  }',
        '}',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'res.ok চেক না করা — fetch শুধু network সমস্যায় reject করে; 404/500-এও Promise fulfilled হয়, তাই status নিজে যাচাই করতে হয়।',
          en: 'Not checking res.ok — fetch only rejects on network failure; even 404/500 fulfill the Promise, so you must verify the status yourself.',
        },
        {
          bn: 'res.json() await করতে ভুলে যাওয়া — এটিও একটি Promise ফেরত দেয়।',
          en: 'Forgetting to await res.json() — it also returns a Promise.',
        },
        {
          bn: 'API key বা secret সরাসরি frontend fetch-এ বসানো — secret সবসময় backend-এ রাখুন।',
          en: 'Putting an API key/secret directly in a frontend fetch — always keep secrets on the backend.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'async.fetch.quiz',
  },
  {
    id: 'async.event-loop',
    moduleId: MODULE,
    slug: 'the-event-loop',
    title: { bn: 'Event Loop', en: 'The Event Loop' },
    order: 5,
    difficulty: 'hard',
    estimatedMinutes: 20,
    content: {
      definition: {
        bn: 'Event loop হলো সেই ব্যবস্থা যা single-threaded JavaScript-কে async মনে করায়। Synchronous কোড call stack-এ চলে; async callback গুলো শেষ হলে queue-তে অপেক্ষা করে, আর stack খালি হলে event loop সেগুলোকে এক এক করে stack-এ তোলে।',
        en: 'The event loop is the mechanism that makes single-threaded JavaScript feel async. Synchronous code runs on the call stack; finished async callbacks wait in a queue, and when the stack is empty the event loop moves them onto the stack one by one.',
      },
      motivation: {
        bn: 'Event loop বুঝলে "কেন এই আগে আর ওটা পরে ছাপল" ধরনের বিভ্রান্তি দূর হয় এবং microtask (Promise) বনাম macrotask (setTimeout)-এর ক্রম পরিষ্কার হয় — interview-এও খুব জিজ্ঞেস করা হয়।',
        en: 'Understanding the event loop clears up "why did this print before that" confusion and makes the ordering of microtasks (Promises) vs macrotasks (setTimeout) clear — and it is a very common interview topic.',
      },
      analogy: {
        bn: 'একজন রাঁধুনি (single thread) সামনের কাজ করে। যেসব খাবার oven-এ (async) বসানো, সেগুলো তৈরি হলে একটি "তৈরি তালিকায়" জমে। রাঁধুনি হাতের কাজ শেষ করে তবেই তালিকা থেকে একটা তুলে পরিবেশন করে — এটাই event loop।',
        en: 'A single cook (one thread) handles the task in hand. Dishes placed in the oven (async) line up in a "ready list" when done. The cook finishes the current task first, then takes one from the list to serve — that is the event loop.',
      },
      syntax: [
        'console.log("1");',
        'setTimeout(() => console.log("2"), 0);  // macrotask',
        'Promise.resolve().then(() => console.log("3")); // microtask',
        'console.log("4");',
        '// Output: 1, 4, 3, 2',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'ভাবা যে Promise (.then) আর setTimeout একই queue-তে। Microtask (Promise) সবসময় macrotask (setTimeout)-এর আগে চলে।',
          en: 'Thinking Promise (.then) and setTimeout share one queue. Microtasks (Promises) always run before macrotasks (setTimeout).',
        },
        {
          bn: 'call stack-এ ভারী synchronous কাজ (বড় loop) রাখা — তখন event loop আটকে যায় ও UI জমে যায়।',
          en: 'Running heavy synchronous work (a big loop) on the call stack — it blocks the event loop and freezes the UI.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'async.event-loop.quiz',
  },
];

export const asyncExercises: Exercise[] = [
  {
    id: 'async.promises.ex1',
    lessonId: 'async.promises',
    type: 'fix_the_bug',
    prompt: {
      bn: 'এই Promise chain-এ error ধরা পড়ছে না। error সামলাতে একটি হাতছাড়া অংশ যোগ করুন।',
      en: 'This Promise chain never catches errors. Add the missing part to handle errors.',
    },
    starterCode: ['fetch("/api/user")', '  .then((res) => res.json())', '  .then((user) => console.log(user));'].join('\n'),
    solution: [
      'fetch("/api/user")',
      '  .then((res) => res.json())',
      '  .then((user) => console.log(user))',
      '  .catch((err) => console.error(err));',
    ].join('\n'),
    hints: [
      { bn: 'rejected Promise ধরতে একটি নির্দিষ্ট method আছে।', en: 'There is a specific method to catch a rejected Promise.' },
      { bn: 'chain-এর শেষে .catch() যোগ করুন।', en: 'Add .catch() at the end of the chain.' },
    ],
    difficulty: 'medium',
  },
  {
    id: 'async.await.ex1',
    lessonId: 'async.await',
    type: 'fix_the_bug',
    prompt: {
      bn: 'এই কোডে user হয়ে যাচ্ছে একটি Promise, আসল data নয়। একটি keyword যোগ করে ঠিক করুন।',
      en: 'Here user ends up being a Promise, not the actual data. Fix it by adding one keyword.',
    },
    starterCode: ['async function load() {', '  const user = getUser();', '  console.log(user.name);', '}'].join('\n'),
    solution: ['async function load() {', '  const user = await getUser();', '  console.log(user.name);', '}'].join('\n'),
    hints: [
      { bn: 'Promise সমাধান হওয়া পর্যন্ত অপেক্ষা করার একটি keyword আছে।', en: 'There is a keyword to wait until a Promise resolves.' },
      { bn: 'getUser()-এর আগে await বসান।', en: 'Put await before getUser().' },
    ],
    difficulty: 'hard',
  },
];

export const asyncQuizzes: Quiz[] = [
  {
    id: 'async.why.quiz',
    lessonId: 'async.why',
    questions: [
      {
        id: 'async.why.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'console.log("1"); setTimeout(()=>console.log("2"),0); console.log("3"); — output কী?', en: 'console.log("1"); setTimeout(()=>console.log("2"),0); console.log("3"); — what is the output?' },
        options: [
          { bn: '1, 2, 3', en: '1, 2, 3' },
          { bn: '1, 3, 2', en: '1, 3, 2' },
          { bn: '2, 1, 3', en: '2, 1, 3' },
          { bn: '3, 2, 1', en: '3, 2, 1' },
        ],
        answer: 1,
        explanation: {
          bn: 'setTimeout-এর callback সব synchronous কোড শেষ হওয়ার পরে চলে, তাই 2 সবশেষে।',
          en: 'The setTimeout callback runs after all synchronous code finishes, so 2 comes last.',
        },
        difficulty: 'medium',
      },
      {
        id: 'async.why.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'JavaScript একসাথে একাধিক কাজ একই thread-এ চালাতে পারে।', en: 'JavaScript can run multiple tasks at once on the same thread.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: false,
        explanation: {
          bn: 'JavaScript single-threaded; async দিয়ে অপেক্ষা না করে এগোয়, কিন্তু একসাথে দুটি কাজ চালায় না।',
          en: 'JavaScript is single-threaded; async lets it move on without waiting, but it does not run two tasks simultaneously.',
        },
        difficulty: 'medium',
      },
    ],
  },
  {
    id: 'async.callbacks.quiz',
    lessonId: 'async.callbacks',
    questions: [
      {
        id: 'async.callbacks.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'Callback আসলে কী?', en: 'What is a callback?' },
        options: [
          { bn: 'একটি বিশেষ loop', en: 'A special loop' },
          { bn: 'একটি function যা অন্য function-কে argument হিসেবে দেওয়া হয়, পরে চালানোর জন্য', en: 'A function passed to another function as an argument, to be run later' },
          { bn: 'একটি HTML tag', en: 'An HTML tag' },
          { bn: 'একটি CSS property', en: 'A CSS property' },
        ],
        answer: 1,
        explanation: {
          bn: 'Callback হলো পরে "ডেকে" চালানোর জন্য দেওয়া function।',
          en: 'A callback is a function passed to be "called back" later.',
        },
        difficulty: 'medium',
      },
      {
        id: 'async.callbacks.quiz.q2',
        type: 'multiple_choice',
        prompt: { bn: 'গভীরভাবে nested callback-এর সমস্যাকে কী বলে?', en: 'What is the problem of deeply nested callbacks called?' },
        options: [
          { bn: 'Callback hell', en: 'Callback hell' },
          { bn: 'Type error', en: 'Type error' },
          { bn: 'Memory leak', en: 'Memory leak' },
          { bn: 'Syntax sugar', en: 'Syntax sugar' },
        ],
        answer: 0,
        explanation: {
          bn: '"Callback hell" পড়া ও error-handling কঠিন করে; Promise এর সমাধান দেয়।',
          en: '"Callback hell" makes reading and error-handling hard; Promises solve it.',
        },
        difficulty: 'medium',
      },
    ],
  },
  {
    id: 'async.promises.quiz',
    lessonId: 'async.promises',
    questions: [
      {
        id: 'async.promises.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'একটি Promise-এর তিনটি সম্ভাব্য অবস্থা কী?', en: 'What are a Promise’s three possible states?' },
        options: [
          { bn: 'start, middle, end', en: 'start, middle, end' },
          { bn: 'pending, fulfilled, rejected', en: 'pending, fulfilled, rejected' },
          { bn: 'open, closed, error', en: 'open, closed, error' },
          { bn: 'true, false, null', en: 'true, false, null' },
        ],
        answer: 1,
        explanation: {
          bn: 'Promise থাকে pending, তারপর fulfilled (সফল) বা rejected (ব্যর্থ) হয়।',
          en: 'A Promise is pending, then becomes fulfilled (success) or rejected (failure).',
        },
        difficulty: 'hard',
      },
      {
        id: 'async.promises.quiz.q2',
        type: 'fill_in_the_blank',
        prompt: { bn: 'Promise chain-এ error ধরতে কোন method ব্যবহার করবেন? (শুধু নাম)', en: 'Which method catches errors in a Promise chain? (name only)' },
        options: [],
        answer: 'catch',
        explanation: {
          bn: '.catch() rejected Promise সামলায়।',
          en: '.catch() handles a rejected Promise.',
        },
        difficulty: 'hard',
      },
    ],
  },
  {
    id: 'async.await.quiz',
    lessonId: 'async.await',
    questions: [
      {
        id: 'async.await.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'await কোথায় ব্যবহার করা যায়?', en: 'Where can await be used?' },
        options: [
          { bn: 'যেকোনো function-এ', en: 'In any function' },
          { bn: 'শুধু async function (বা top-level module)-এ', en: 'Only inside an async function (or a top-level module)' },
          { bn: 'শুধু loop-এ', en: 'Only inside a loop' },
          { bn: 'শুধু class-এ', en: 'Only inside a class' },
        ],
        answer: 1,
        explanation: {
          bn: 'await শুধু async function-এর ভেতরে (বা module top-level-এ) চলে।',
          en: 'await only works inside an async function (or at module top-level).',
        },
        difficulty: 'hard',
      },
      {
        id: 'async.await.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'async দিয়ে চিহ্নিত function সবসময় একটি Promise ফেরত দেয়।', en: 'A function marked async always returns a Promise.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: true,
        explanation: {
          bn: 'async function-এর return value স্বয়ংক্রিয়ভাবে একটি Promise-এ মোড়ানো হয়।',
          en: 'An async function’s return value is automatically wrapped in a Promise.',
        },
        difficulty: 'hard',
      },
    ],
  },
  {
    id: 'async.fetch.quiz',
    lessonId: 'async.fetch',
    questions: [
      {
        id: 'async.fetch.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'fetch() 404 status পেলে কী হয়?', en: 'What happens when fetch() receives a 404 status?' },
        options: [
          { bn: 'Promise reject হয়ে যায়', en: 'The Promise rejects' },
          { bn: 'Promise fulfilled হয়; res.ok হয় false', en: 'The Promise fulfills; res.ok is false' },
          { bn: 'এটি সাথে সাথে throw করে', en: 'It throws immediately' },
          { bn: 'এটি null ফেরত দেয়', en: 'It returns null' },
        ],
        answer: 1,
        explanation: {
          bn: 'fetch শুধু network সমস্যায় reject করে; HTTP error-এও Promise fulfilled, তাই res.ok যাচাই করতে হয়।',
          en: 'fetch only rejects on network failure; even on an HTTP error the Promise fulfills, so you must check res.ok.',
        },
        difficulty: 'hard',
      },
      {
        id: 'async.fetch.quiz.q2',
        type: 'multiple_choice',
        prompt: { bn: 'JSON response-কে JavaScript object-এ পরিণত করতে কোনটি?', en: 'Which turns a JSON response into a JavaScript object?' },
        options: [
          { bn: 'res.text()', en: 'res.text()' },
          { bn: 'res.json()', en: 'res.json()' },
          { bn: 'res.blob()', en: 'res.blob()' },
          { bn: 'res.parse()', en: 'res.parse()' },
        ],
        answer: 1,
        explanation: {
          bn: 'await res.json() body-কে parse করে object দেয়।',
          en: 'await res.json() parses the body into an object.',
        },
        difficulty: 'hard',
      },
    ],
  },
  {
    id: 'async.event-loop.quiz',
    lessonId: 'async.event-loop',
    questions: [
      {
        id: 'async.event-loop.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'Promise.then (microtask) আর setTimeout (macrotask) — কোনটি আগে চলে?', en: 'Promise.then (microtask) vs setTimeout (macrotask) — which runs first?' },
        options: [
          { bn: 'setTimeout সবসময় আগে', en: 'setTimeout always first' },
          { bn: 'Promise.then (microtask) আগে', en: 'Promise.then (microtask) first' },
          { bn: 'দুটো একসাথে', en: 'Both at the same time' },
          { bn: 'এলোমেলো ক্রমে', en: 'In random order' },
        ],
        answer: 1,
        explanation: {
          bn: 'Microtask queue (Promise) প্রতিটি macrotask-এর আগে পুরোপুরি খালি করা হয়।',
          en: 'The microtask queue (Promises) is fully drained before each macrotask.',
        },
        difficulty: 'hard',
      },
    ],
  },
];
