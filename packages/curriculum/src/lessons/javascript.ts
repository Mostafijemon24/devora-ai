import type { Exercise, Lesson, Quiz } from '@devora/shared';

const MODULE = 'javascript';

export const javascriptLessons: Lesson[] = [
  {
    id: 'javascript.variables',
    moduleId: MODULE,
    slug: 'variables-and-types',
    title: { bn: 'Variable ও Data Type', en: 'Variables & Data Types' },
    order: 0,
    difficulty: 'easy',
    estimatedMinutes: 18,
    content: {
      definition: {
        bn: 'Variable হলো data রাখার নামকরা বাক্স। let (পরিবর্তনযোগ্য) ও const (অপরিবর্তনীয়) দিয়ে তৈরি হয়। মূল type: string, number, boolean, null, undefined, object।',
        en: 'A variable is a named box for data. Use let (changeable) and const (fixed). Core types: string, number, boolean, null, undefined, object.',
      },
      motivation: {
        bn: 'প্রতিটি প্রোগ্রাম data নিয়ে কাজ করে; সেই data কোথায়, কীভাবে রাখবেন — এটাই শুরু।',
        en: 'Every program works with data; where and how you store it is the very first step.',
      },
      analogy: {
        bn: 'লেবেল করা বাক্সের মতো: const = সিল করা বাক্স (বদলানো যায় না), let = সাধারণ বাক্স (পরে বদলানো যায়)।',
        en: 'Like labeled boxes: const = a sealed box (can’t swap it), let = a normal box (can change later).',
      },
      syntax: ['const name = "Rahim";   // string', 'let age = 25;            // number', 'const isActive = true;   // boolean'].join('\n'),
      commonMistakes: [
        {
          bn: 'সব কিছুতে let ব্যবহার — ডিফল্ট const রাখুন, দরকার হলে let। এতে bug কমে।',
          en: 'Using let for everything — default to const, use let only when needed. It reduces bugs.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'javascript.variables.quiz',
  },
  {
    id: 'javascript.operators',
    moduleId: MODULE,
    slug: 'operators-and-conditionals',
    title: { bn: 'Operator ও Conditional', en: 'Operators & Conditionals' },
    order: 1,
    difficulty: 'easy',
    estimatedMinutes: 18,
    content: {
      definition: {
        bn: 'Operator দিয়ে হিসাব/তুলনা করা হয় (+, -, ===, >, &&, ||)। if/else ও ternary দিয়ে শর্তভেদে ভিন্ন কাজ করা হয়।',
        en: 'Operators compute/compare (+, -, ===, >, &&, ||). if/else and ternary run different code based on conditions.',
      },
      motivation: {
        bn: 'প্রোগ্রামের "সিদ্ধান্ত নেওয়ার" ক্ষমতা conditional থেকেই আসে।',
        en: 'A program’s ability to "make decisions" comes from conditionals.',
      },
      analogy: {
        bn: 'রাস্তার সিগনালের মতো: শর্ত (লাল/সবুজ) অনুযায়ী ভিন্ন সিদ্ধান্ত।',
        en: 'Like traffic signals: different decisions based on the condition (red/green).',
      },
      syntax: ['if (age >= 18) {', '  console.log("প্রাপ্তবয়স্ক");', '} else {', '  console.log("অপ্রাপ্তবয়স্ক");', '}', '', 'const label = age >= 18 ? "adult" : "minor";'].join('\n'),
      commonMistakes: [
        {
          bn: '== ব্যবহার করা — এটি type রূপান্তর করে অদ্ভুত ফল দেয়। সবসময় === ব্যবহার করুন।',
          en: 'Using == — it coerces types and gives surprising results. Always use ===.',
        },
      ],
    },
    exerciseIds: ['javascript.operators.ex1'],
    quizId: 'javascript.operators.quiz',
  },
  {
    id: 'javascript.loops',
    moduleId: MODULE,
    slug: 'loops',
    title: { bn: 'Loop', en: 'Loops' },
    order: 2,
    difficulty: 'easy',
    estimatedMinutes: 16,
    content: {
      definition: {
        bn: 'Loop দিয়ে একই কাজ বারবার করা হয়। for, while, এবং for...of (array-এর ওপর) সবচেয়ে প্রচলিত।',
        en: 'Loops repeat the same work. for, while, and for...of (over arrays) are the most common.',
      },
      motivation: {
        bn: '১০০০টি আইটেম হাতে লেখা অসম্ভব; loop সেই পুনরাবৃত্তি স্বয়ংক্রিয় করে।',
        en: 'Writing out 1000 items by hand is impossible; loops automate that repetition.',
      },
      analogy: {
        bn: 'ব্যায়ামের "১০ বার পুনরাবৃত্তি" করার মতো — একই কাজ, নির্দিষ্ট সংখ্যকবার।',
        en: 'Like doing "10 reps" of an exercise — the same action, a set number of times.',
      },
      syntax: ['for (let i = 0; i < 3; i++) {', '  console.log(i); // 0, 1, 2', '}', '', 'for (const item of ["a", "b"]) {', '  console.log(item);', '}'].join('\n'),
      commonMistakes: [
        {
          bn: 'লুপের শর্ত কখনো false না হওয়া — অসীম লুপ (infinite loop) পেজ জমিয়ে দেয়।',
          en: 'A condition that never becomes false — an infinite loop freezes the page.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'javascript.loops.quiz',
  },
  {
    id: 'javascript.functions',
    moduleId: MODULE,
    slug: 'functions-and-scope',
    title: { bn: 'Function ও Scope', en: 'Functions & Scope' },
    order: 3,
    difficulty: 'medium',
    estimatedMinutes: 22,
    content: {
      definition: {
        bn: 'Function হলো পুনঃব্যবহারযোগ্য কোডের ব্লক যা input (parameter) নেয় ও output (return) দেয়। Scope ঠিক করে কোন variable কোথায় দেখা যাবে।',
        en: 'A function is a reusable block of code that takes input (parameters) and gives output (return). Scope decides where a variable is visible.',
      },
      motivation: {
        bn: 'Function ছাড়া কোড পুনরাবৃত্ত ও অগোছালো হয়। এটি বড় প্রোগ্রাম সংগঠনের মূল ভিত্তি।',
        en: 'Without functions, code becomes repetitive and messy. They are the key to organizing larger programs.',
      },
      analogy: {
        bn: 'রান্নার রেসিপির মতো: উপকরণ (parameter) দিন, রেসিপি চালান, খাবার (return) পান — যতবার খুশি।',
        en: 'Like a recipe: give ingredients (parameters), run the recipe, get a dish (return) — as often as you like.',
      },
      syntax: ['function add(a, b) {', '  return a + b;', '}', '', '// arrow function', 'const multiply = (a, b) => a * b;'].join('\n'),
      commonMistakes: [
        {
          bn: 'return ভুলে যাওয়া — তখন function undefined ফেরত দেয়।',
          en: 'Forgetting return — the function then returns undefined.',
        },
      ],
    },
    exerciseIds: ['javascript.functions.ex1'],
    quizId: 'javascript.functions.quiz',
  },
  {
    id: 'javascript.arrays-basics',
    moduleId: MODULE,
    slug: 'arrays-basics',
    title: { bn: 'Array বেসিক', en: 'Array Basics' },
    order: 4,
    difficulty: 'easy',
    estimatedMinutes: 16,
    content: {
      definition: {
        bn: 'Array হলো একটি ক্রমানুসারে রাখা মানের তালিকা। index 0 থেকে শুরু; .length দৈর্ঘ্য; push/pop দিয়ে যোগ/বাদ।',
        en: 'An array is an ordered list of values. Indexing starts at 0; .length gives the size; push/pop add/remove.',
      },
      motivation: {
        bn: 'তালিকাভিত্তিক data (user, product, message) প্রায় সর্বত্র array হিসেবে আসে।',
        en: 'List-like data (users, products, messages) almost always comes as arrays.',
      },
      analogy: {
        bn: 'ট্রেনের বগির মতো: প্রতিটির একটি নম্বর (index) আছে, শুরু হয় ০ থেকে।',
        en: 'Like train cars: each has a number (index), starting from 0.',
      },
      syntax: ['const fruits = ["আম", "জাম", "কাঁঠাল"];', 'fruits[0];        // "আম"', 'fruits.length;    // 3', 'fruits.push("লিচু");'].join('\n'),
      commonMistakes: [
        {
          bn: 'প্রথম আইটেম index 1-এ ভাবা — আসলে index 0।',
          en: 'Assuming the first item is at index 1 — it is at index 0.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'javascript.arrays-basics.quiz',
  },
  {
    id: 'javascript.array-map',
    moduleId: MODULE,
    slug: 'array-map',
    title: { bn: 'JavaScript Array.map()', en: 'JavaScript Array.map()' },
    order: 5,
    difficulty: 'medium',
    estimatedMinutes: 20,
    content: {
      definition: {
        bn: 'map() ব্যবহার করে একটি array-এর প্রতিটি item-এর উপর কাজ করে নতুন একটি array তৈরি করা যায়। মূল array পরিবর্তন হয় না।',
        en: 'map() creates a new array by running a function on every item of an existing array. The original array is not changed.',
      },
      motivation: {
        bn: 'ডেটা নিয়ে কাজ করার সময় প্রায়ই একটা list-কে আরেকটা list-এ রূপান্তর করতে হয় (যেমন API থেকে আসা data-কে UI-এর উপযোগী করা)। map() সেটাই পরিষ্কারভাবে করে।',
        en: 'When working with data you often need to transform one list into another (e.g. shaping API data for the UI). map() does exactly that, cleanly.',
      },
      analogy: {
        bn: 'ধরুন আপনার কাছে ৩ জন student-এর নাম আছে। প্রত্যেক নামের সামনে "Student:" যোগ করতে হবে। map() দিয়ে একবারেই পুরো list-এ সেটা করা যায়।',
        en: 'Imagine you have 3 student names and must prefix each with "Student:". map() applies that to the whole list in one go.',
      },
      syntax: 'const newArray = oldArray.map((item, index) => /* return transformed item */);',
      basicExample: ['const numbers = [1, 2, 3];', 'const doubled = numbers.map((n) => n * 2);', '// doubled -> [2, 4, 6]'].join('\n'),
      practicalExample: [
        'const students = ["Rahim", "Karim", "Hasan"];',
        '',
        'const result = students.map((student) => `Student: ${student}`);',
        '',
        '// result -> ["Student: Rahim", "Student: Karim", "Student: Hasan"]',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'map()-এর ভেতরে return না করা — তখন নতুন array-তে undefined আসে।',
          en: 'Forgetting to return inside map() — the new array fills with undefined.',
        },
        {
          bn: 'শুধু side-effect (যেমন console.log) করার জন্য map() ব্যবহার করা — সেক্ষেত্রে forEach() ভালো।',
          en: 'Using map() only for side-effects (like console.log) — use forEach() for that instead.',
        },
      ],
    },
    exerciseIds: ['javascript.array-map.ex1'],
    quizId: 'javascript.array-map.quiz',
  },
  {
    id: 'javascript.filter-reduce',
    moduleId: MODULE,
    slug: 'filter-and-reduce',
    title: { bn: 'filter() ও reduce()', en: 'filter() & reduce()' },
    order: 6,
    difficulty: 'hard',
    estimatedMinutes: 24,
    content: {
      definition: {
        bn: 'filter() শর্ত-পাস করা আইটেম নিয়ে নতুন (ছোট) array বানায়। reduce() পুরো array-কে একটিমাত্র মানে (যেমন যোগফল) পরিণত করে।',
        en: 'filter() builds a new (smaller) array of items that pass a test. reduce() boils a whole array down to a single value (e.g. a sum).',
      },
      motivation: {
        bn: 'map/filter/reduce একসাথে data-র প্রায় সব রূপান্তর সামলায়। reduce প্রথমে কঠিন লাগে, তাই ধাপে ধাপে ভাবুন।',
        en: 'map/filter/reduce together handle almost all data transformations. reduce feels hard at first, so think step by step.',
      },
      analogy: {
        bn: 'filter = চালুনি (যা শর্ত মানে তা থাকে)। reduce = জুসার (অনেক ফল → এক গ্লাস রস)।',
        en: 'filter = a sieve (keeps what passes). reduce = a juicer (many fruits → one glass of juice).',
      },
      basicExample: [
        'const nums = [1, 2, 3, 4];',
        'const even = nums.filter((n) => n % 2 === 0); // [2, 4]',
        'const total = nums.reduce((sum, n) => sum + n, 0); // 10',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'reduce-এ initial value (0) না দেওয়া — খালি array-তে error হয়।',
          en: 'Not passing an initial value (0) to reduce — it errors on an empty array.',
        },
        {
          bn: 'filter-এ boolean return না করা — শর্তটি অবশ্যই true/false দিতে হবে।',
          en: 'Not returning a boolean in filter — the test must return true/false.',
        },
      ],
    },
    exerciseIds: ['javascript.filter-reduce.ex1'],
    quizId: 'javascript.filter-reduce.quiz',
  },
  {
    id: 'javascript.objects',
    moduleId: MODULE,
    slug: 'objects-and-destructuring',
    title: { bn: 'Object ও Destructuring', en: 'Objects & Destructuring' },
    order: 7,
    difficulty: 'medium',
    estimatedMinutes: 22,
    content: {
      definition: {
        bn: 'Object হলো key–value জোড়ার সংগ্রহ। Destructuring দিয়ে object/array থেকে সরাসরি মান বের করে variable-এ রাখা যায়।',
        en: 'An object is a collection of key–value pairs. Destructuring pulls values straight out of objects/arrays into variables.',
      },
      motivation: {
        bn: 'API data প্রায়ই object; destructuring ও spread আধুনিক JS/React কোডে সর্বত্র ব্যবহৃত হয়।',
        en: 'API data is often objects; destructuring and spread appear everywhere in modern JS/React code.',
      },
      analogy: {
        bn: 'Object = নামসহ ড্রয়ার (name, age)। Destructuring = একসাথে কয়েকটি ড্রয়ার খুলে জিনিস বের করা।',
        en: 'An object = labeled drawers (name, age). Destructuring = opening several drawers at once to take items.',
      },
      syntax: [
        'const user = { name: "Rahim", age: 25 };',
        'const { name, age } = user;   // destructuring',
        'const updated = { ...user, age: 26 }; // spread + change',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'nested object-এ না থাকা key destructure করা — undefined পেলে optional chaining (?.) ব্যবহার করুন।',
          en: 'Destructuring a missing nested key — use optional chaining (?.) when it may be undefined.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'javascript.objects.quiz',
  },
  {
    id: 'javascript.modern',
    moduleId: MODULE,
    slug: 'modern-javascript',
    title: { bn: 'Modern JavaScript', en: 'Modern JavaScript' },
    order: 8,
    difficulty: 'medium',
    estimatedMinutes: 20,
    content: {
      definition: {
        bn: 'আধুনিক JS: template literals (`${}`), spread/rest (...), optional chaining (?.), nullish coalescing (??), ও ES modules (import/export)।',
        en: 'Modern JS: template literals (`${}`), spread/rest (...), optional chaining (?.), nullish coalescing (??), and ES modules (import/export).',
      },
      motivation: {
        bn: 'এই feature-গুলো কোড ছোট, নিরাপদ ও পাঠযোগ্য করে — React/Next.js-এ প্রতিদিন লাগবে।',
        en: 'These features make code shorter, safer and more readable — you’ll use them daily in React/Next.js.',
      },
      analogy: {
        bn: 'আধুনিক যন্ত্রপাতির মতো: একই কাজ, কিন্তু কম পরিশ্রমে ও কম ভুলে।',
        en: 'Like modern power tools: same job, with less effort and fewer mistakes.',
      },
      basicExample: [
        'const name = "Rahim";',
        'const msg = `স্বাগতম, ${name}!`;        // template literal',
        'const port = config.port ?? 3000;       // nullish coalescing',
        'const city = user?.address?.city;       // optional chaining',
        '',
        '// module',
        'export function add(a, b) { return a + b; }',
        'import { add } from "./math.js";',
      ].join('\n'),
      commonMistakes: [
        {
          bn: '?? আর || গুলিয়ে ফেলা — 0 বা "" valid হলে || ভুল করে, ?? সঠিক।',
          en: 'Confusing ?? with || — when 0 or "" are valid, || is wrong but ?? is right.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'javascript.modern.quiz',
  },
];

export const javascriptExercises: Exercise[] = [
  {
    id: 'javascript.operators.ex1',
    lessonId: 'javascript.operators',
    type: 'fix_the_bug',
    prompt: {
      bn: 'এই তুলনায় সূক্ষ্ম bug আছে। সঠিক সমতা-অপারেটর ব্যবহার করে ঠিক করুন।',
      en: 'This comparison has a subtle bug. Fix it using the correct equality operator.',
    },
    starterCode: ['if (count == "5") {', '  console.log("পাঁচ");', '}'].join('\n'),
    solution: ['if (count === 5) {', '  console.log("পাঁচ");', '}'].join('\n'),
    hints: [
      { bn: '== type রূপান্তর করে; কড়া তুলনার operator কোনটি?', en: '== coerces types; which operator is strict?' },
      { bn: '=== ব্যবহার করুন এবং সংখ্যা 5 (string নয়) তুলনা করুন।', en: 'Use === and compare the number 5 (not a string).' },
    ],
    difficulty: 'easy',
  },
  {
    id: 'javascript.functions.ex1',
    lessonId: 'javascript.functions',
    type: 'coding',
    prompt: {
      bn: 'একটি arrow function লিখুন "greet" যা একটি name নিয়ে "Hello, <name>!" ফেরত দেয়।',
      en: 'Write an arrow function "greet" that takes a name and returns "Hello, <name>!".',
    },
    starterCode: 'const greet = // TODO',
    solution: 'const greet = (name) => `Hello, ${name}!`;',
    hints: [
      { bn: 'arrow syntax: const f = (param) => ...', en: 'arrow syntax: const f = (param) => ...' },
      { bn: 'template literal ব্যবহার করুন: `Hello, ${name}!`', en: 'Use a template literal: `Hello, ${name}!`' },
    ],
    difficulty: 'medium',
  },
  {
    id: 'javascript.array-map.ex1',
    lessonId: 'javascript.array-map',
    type: 'coding',
    prompt: {
      bn: 'prices array-এর প্রতিটি দামে 10% VAT যোগ করে নতুন array বানান map() দিয়ে।',
      en: 'Use map() to add 10% VAT to every price in the prices array and return a new array.',
    },
    starterCode: ['const prices = [100, 200, 300];', '', '// TODO: return prices with 10% VAT added'].join('\n'),
    solution: ['const prices = [100, 200, 300];', '', 'const withVat = prices.map((p) => p * 1.1);'].join('\n'),
    hints: [
      { bn: 'map() প্রতিটি item-এর জন্য একটা function চালায় — সেখানে কী return করবেন ভাবুন।', en: 'map() runs a function per item — think about what you should return.' },
      { bn: '10% যোগ করা মানে দামকে 1.1 দিয়ে গুণ করা।', en: 'Adding 10% means multiplying the price by 1.1.' },
      { bn: 'prices.map((p) => p * 1.1) — এটাই পুরো উত্তর।', en: 'prices.map((p) => p * 1.1) — that is the full answer.' },
    ],
    difficulty: 'easy',
  },
  {
    id: 'javascript.filter-reduce.ex1',
    lessonId: 'javascript.filter-reduce',
    type: 'coding',
    prompt: {
      bn: 'scores array থেকে শুধু ৫০+ নম্বর filter করুন, তারপর reduce দিয়ে সেগুলোর যোগফল বের করুন।',
      en: 'Filter only scores of 50+ from the array, then use reduce to sum them.',
    },
    starterCode: ['const scores = [30, 80, 45, 90];', '', '// TODO: sum of scores >= 50'].join('\n'),
    solution: [
      'const scores = [30, 80, 45, 90];',
      '',
      'const total = scores',
      '  .filter((s) => s >= 50)',
      '  .reduce((sum, s) => sum + s, 0); // 170',
    ].join('\n'),
    hints: [
      { bn: 'প্রথমে .filter((s) => s >= 50) দিয়ে বড় নম্বরগুলো রাখুন।', en: 'First keep the high scores with .filter((s) => s >= 50).' },
      { bn: 'তারপর .reduce((sum, s) => sum + s, 0) দিয়ে যোগ করুন।', en: 'Then add them with .reduce((sum, s) => sum + s, 0).' },
    ],
    difficulty: 'hard',
  },
];

export const javascriptQuizzes: Quiz[] = [
  {
    id: 'javascript.variables.quiz',
    lessonId: 'javascript.variables',
    questions: [
      {
        id: 'javascript.variables.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'যে মান আর বদলাবে না তার জন্য কোনটি সবচেয়ে উপযুক্ত?', en: 'Which is best for a value that will not change?' },
        options: [
          { bn: 'var', en: 'var' },
          { bn: 'let', en: 'let' },
          { bn: 'const', en: 'const' },
          { bn: 'static', en: 'static' },
        ],
        answer: 2,
        explanation: { bn: 'const অপরিবর্তনীয় binding-এর জন্য; ডিফল্ট পছন্দ।', en: 'const is for fixed bindings; the default choice.' },
        difficulty: 'easy',
      },
    ],
  },
  {
    id: 'javascript.operators.quiz',
    lessonId: 'javascript.operators',
    questions: [
      {
        id: 'javascript.operators.quiz.q1',
        type: 'predict_output',
        prompt: { bn: 'console.log(5 === "5") এর output কী?', en: 'What is the output of console.log(5 === "5")?' },
        options: [
          { bn: 'true', en: 'true' },
          { bn: 'false', en: 'false' },
          { bn: '5', en: '5' },
          { bn: 'error', en: 'error' },
        ],
        answer: 1,
        explanation: { bn: '=== type-ও মেলায়; number ও string আলাদা, তাই false।', en: '=== checks type too; number vs string differ, so false.' },
        difficulty: 'easy',
      },
    ],
  },
  {
    id: 'javascript.loops.quiz',
    lessonId: 'javascript.loops',
    questions: [
      {
        id: 'javascript.loops.quiz.q1',
        type: 'predict_output',
        prompt: { bn: 'for (let i = 0; i < 3; i++) কতবার চলে?', en: 'How many times does for (let i = 0; i < 3; i++) run?' },
        options: [
          { bn: '২ বার', en: '2 times' },
          { bn: '৩ বার', en: '3 times' },
          { bn: '৪ বার', en: '4 times' },
          { bn: 'অসীম', en: 'Infinite' },
        ],
        answer: 1,
        explanation: { bn: 'i = 0,1,2 — মোট ৩ বার।', en: 'i = 0,1,2 — three iterations.' },
        difficulty: 'easy',
      },
    ],
  },
  {
    id: 'javascript.functions.quiz',
    lessonId: 'javascript.functions',
    questions: [
      {
        id: 'javascript.functions.quiz.q1',
        type: 'predict_output',
        prompt: { bn: 'function f(){ } — f() কী ফেরত দেয়?', en: 'function f(){ } — what does f() return?' },
        options: [
          { bn: 'null', en: 'null' },
          { bn: '0', en: '0' },
          { bn: 'undefined', en: 'undefined' },
          { bn: 'error', en: 'error' },
        ],
        answer: 2,
        explanation: { bn: 'return না থাকলে function undefined ফেরত দেয়।', en: 'With no return, a function returns undefined.' },
        difficulty: 'medium',
      },
    ],
  },
  {
    id: 'javascript.arrays-basics.quiz',
    lessonId: 'javascript.arrays-basics',
    questions: [
      {
        id: 'javascript.arrays-basics.quiz.q1',
        type: 'predict_output',
        prompt: { bn: 'const a = [10, 20, 30]; a[1] এর মান কী?', en: 'const a = [10, 20, 30]; what is a[1]?' },
        options: [
          { bn: '10', en: '10' },
          { bn: '20', en: '20' },
          { bn: '30', en: '30' },
          { bn: 'undefined', en: 'undefined' },
        ],
        answer: 1,
        explanation: { bn: 'index 0 থেকে শুরু, তাই a[1] = 20।', en: 'Indexing starts at 0, so a[1] = 20.' },
        difficulty: 'easy',
      },
    ],
  },
  {
    id: 'javascript.array-map.quiz',
    lessonId: 'javascript.array-map',
    questions: [
      {
        id: 'javascript.array-map.quiz.q1',
        type: 'predict_output',
        prompt: { bn: 'নিচের কোডের output কী হবে?', en: 'What is the output of the following code?' },
        code: 'console.log([1, 2, 3].map((n) => n + 1));',
        options: [
          { bn: '[1, 2, 3]', en: '[1, 2, 3]' },
          { bn: '[2, 3, 4]', en: '[2, 3, 4]' },
          { bn: '[1, 2, 3, 4]', en: '[1, 2, 3, 4]' },
          { bn: 'undefined', en: 'undefined' },
        ],
        answer: 1,
        explanation: { bn: 'map() প্রতিটি item-এ 1 যোগ করে নতুন array [2, 3, 4] বানায়।', en: 'map() adds 1 to each item, producing a new array [2, 3, 4].' },
        difficulty: 'easy',
      },
      {
        id: 'javascript.array-map.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'map() মূল array পরিবর্তন করে দেয়।', en: 'map() mutates the original array.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: false,
        explanation: { bn: 'map() মূল array অপরিবর্তিত রেখে একটি নতুন array ফেরত দেয়।', en: 'map() leaves the original array untouched and returns a new array.' },
        difficulty: 'easy',
      },
    ],
  },
  {
    id: 'javascript.filter-reduce.quiz',
    lessonId: 'javascript.filter-reduce',
    questions: [
      {
        id: 'javascript.filter-reduce.quiz.q1',
        type: 'predict_output',
        prompt: { bn: '[1,2,3,4].filter((n) => n % 2 === 0) এর ফল কী?', en: 'What does [1,2,3,4].filter((n) => n % 2 === 0) return?' },
        options: [
          { bn: '[1, 3]', en: '[1, 3]' },
          { bn: '[2, 4]', en: '[2, 4]' },
          { bn: '[1, 2, 3, 4]', en: '[1, 2, 3, 4]' },
          { bn: '10', en: '10' },
        ],
        answer: 1,
        explanation: { bn: 'শুধু জোড় সংখ্যা শর্ত পাস করে: [2, 4]।', en: 'Only even numbers pass the test: [2, 4].' },
        difficulty: 'hard',
      },
    ],
  },
  {
    id: 'javascript.objects.quiz',
    lessonId: 'javascript.objects',
    questions: [
      {
        id: 'javascript.objects.quiz.q1',
        type: 'predict_output',
        prompt: { bn: 'const {name} = {name:"Rahim", age:25}; name এর মান?', en: 'const {name} = {name:"Rahim", age:25}; value of name?' },
        options: [
          { bn: 'Rahim', en: 'Rahim' },
          { bn: '25', en: '25' },
          { bn: 'undefined', en: 'undefined' },
          { bn: 'error', en: 'error' },
        ],
        answer: 0,
        explanation: { bn: 'Destructuring name key-এর মান "Rahim" বের করে।', en: 'Destructuring extracts the name key’s value "Rahim".' },
        difficulty: 'medium',
      },
    ],
  },
  {
    id: 'javascript.modern.quiz',
    lessonId: 'javascript.modern',
    questions: [
      {
        id: 'javascript.modern.quiz.q1',
        type: 'predict_output',
        prompt: { bn: 'const x = 0; console.log(x ?? 5) এর output?', en: 'const x = 0; what does console.log(x ?? 5) print?' },
        options: [
          { bn: '0', en: '0' },
          { bn: '5', en: '5' },
          { bn: 'null', en: 'null' },
          { bn: 'undefined', en: 'undefined' },
        ],
        answer: 0,
        explanation: { bn: '?? শুধু null/undefined-এ ডান পাশ নেয়; 0 valid, তাই 0।', en: '?? only falls back on null/undefined; 0 is valid, so 0.' },
        difficulty: 'medium',
      },
    ],
  },
];
