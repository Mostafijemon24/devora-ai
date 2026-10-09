import type { Exercise, Lesson, Quiz } from '@devora/shared';

const MODULE = 'typescript';

/**
 * Level 11 — TypeScript (skill: tooling).
 *
 * Prerequisites: Levels 5 (JavaScript) and 9–10 (Debugging, Git). TypeScript is
 * JavaScript with a type layer that catches mistakes BEFORE the code runs. The
 * arc moves from "why types" to annotations, objects/interfaces, functions,
 * union narrowing, generics, and practical utility types. Natural Bangla;
 * technical terms (type, interface, generic, union, narrowing, inference,
 * compile) stay in English.
 */
export const typescriptLessons: Lesson[] = [
  {
    id: 'ts.whatis',
    moduleId: MODULE,
    slug: 'what-is-typescript',
    title: { bn: 'TypeScript কী ও কেন', en: 'What TypeScript Is & Why' },
    order: 0,
    difficulty: 'easy',
    estimatedMinutes: 16,
    content: {
      definition: {
        bn: 'TypeScript হলো JavaScript-এর উপর একটি স্তর (superset) যা প্রতিটি value-র "type" (string, number, boolean ইত্যাদি) জানে। browser TypeScript সরাসরি চালায় না — একটি compiler (tsc) আগে TypeScript-কে সাধারণ JavaScript-এ রূপান্তর করে। মূল সুবিধা: type-এর ভুল কোড চলার আগেই (compile time) ধরা পড়ে, run time-এ crash হওয়ার আগেই।',
        en: 'TypeScript is a layer (a superset) on top of JavaScript that knows the "type" of every value (string, number, boolean, and so on). Browsers do not run TypeScript directly — a compiler (tsc) first turns TypeScript into plain JavaScript. The core benefit: type mistakes are caught before the code runs (at compile time), rather than crashing at run time.',
      },
      motivation: {
        bn: 'JavaScript-এ ভুল type-এর bug (যেমন number-এর জায়গায় string) প্রায়ই user-এর সামনে গিয়ে ধরা পড়ে। TypeScript সেই ভুলগুলো আপনি টাইপ করার সময়ই editor-এ লাল দাগ দিয়ে দেখায় — অর্থাৎ bug খুঁজতে কম সময়, কোডে বেশি আত্মবিশ্বাস। বড় প্রজেক্ট ও দলে এটি প্রায় অপরিহার্য।',
        en: 'In JavaScript, wrong-type bugs (like a string where a number was expected) often surface only in front of the user. TypeScript shows those mistakes as a red underline in your editor as you type — meaning less time hunting bugs and more confidence in the code. On large projects and teams it is nearly essential.',
      },
      analogy: {
        bn: 'TypeScript হলো রান্নার আগে উপকরণের লেবেল পড়ে নেওয়া: "চিনি" আর "লবণ"-এর কৌটা আলাদা করে চেনা থাকলে ভুল কৌটা ঢালার আগেই ধরা পড়ে। JavaScript-এ লেবেল নেই, তাই রান্নার পর (run time) ভুলটা টের পান।',
        en: 'TypeScript is like reading the labels on ingredients before cooking: if the "sugar" and "salt" jars are clearly labelled, you catch the wrong jar before pouring it. JavaScript has no labels, so you only taste the mistake after cooking (at run time).',
      },
      syntax: [
        '// একটি variable-এ type annotation:',
        'let age: number = 25;',
        'let name: string = "Rahim";',
        'let isActive: boolean = true;',
        '',
        '// ভুল type দিলে compile-time error:',
        'age = "thirty"; // Error: Type \'string\' is not assignable to type \'number\'',
        '',
        '// compile: tsc app.ts  ->  app.js তৈরি হয়',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'ভাবা যে TypeScript run time-এ type পরীক্ষা করে। এটি শুধু compile time-এ পরীক্ষা করে; তৈরি হওয়া JavaScript-এ কোনো type থাকে না।',
          en: 'Thinking TypeScript checks types at run time. It only checks at compile time; the generated JavaScript has no types at all.',
        },
        {
          bn: 'সব জায়গায় any ব্যবহার করে type system-কে কার্যত বন্ধ করে দেওয়া। any দিলে TypeScript-এর মূল সুবিধাই হারিয়ে যায়।',
          en: 'Using any everywhere, which effectively turns the type system off. With any you lose the whole point of TypeScript.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'ts.whatis.quiz',
  },
  {
    id: 'ts.primitives',
    moduleId: MODULE,
    slug: 'types-inference-and-any-vs-unknown',
    title: { bn: 'Type, Inference ও any vs unknown', en: 'Types, Inference & any vs unknown' },
    order: 1,
    difficulty: 'easy',
    estimatedMinutes: 20,
    content: {
      definition: {
        bn: 'মূল primitive type: string, number, boolean। array লেখা হয় number[] বা string[] আকারে। TypeScript প্রায়ই নিজে type বুঝে নেয় (inference) — const x = 5 লিখলে x স্বয়ংক্রিয়ভাবে number। any মানে "যেকোনো কিছু, পরীক্ষা বন্ধ" (বিপজ্জনক), আর unknown মানে "এখনো জানি না, ব্যবহারের আগে যাচাই করতে হবে" (নিরাপদ বিকল্প)।',
        en: 'The core primitive types: string, number, boolean. Arrays are written as number[] or string[]. TypeScript often figures out the type on its own (inference) — writing const x = 5 makes x automatically a number. any means "anything, checking off" (dangerous), while unknown means "not known yet, must be verified before use" (the safe alternative).',
      },
      motivation: {
        bn: 'ভালো TypeScript মানে কম annotation, বেশি inference — অপ্রয়োজনে সব জায়গায় type লেখার দরকার নেই। আর any-এর বদলে unknown ব্যবহার শিখলে বাইরের অনিশ্চিত data (যেমন API response) নিরাপদে সামলানো যায়।',
        en: 'Good TypeScript means fewer annotations and more inference — you do not need to write a type everywhere unnecessarily. And learning to use unknown instead of any lets you handle uncertain external data (like an API response) safely.',
      },
      analogy: {
        bn: 'any হলো সিল না-করা, লেবেল ছাড়া বাক্স — ভেতরে যা খুশি, ঝুঁকিপূর্ণ। unknown হলো সিল-করা বাক্স: খোলার (ব্যবহারের) আগে আপনাকে দেখে নিশ্চিত হতে হবে ভেতরে কী আছে।',
        en: 'any is an unsealed, unlabelled box — anything could be inside, risky. unknown is a sealed box: before opening (using) it you must check and confirm what is inside.',
      },
      syntax: [
        'const scores: number[] = [10, 20, 30];',
        'const names: string[] = ["Rahim", "Karim"];',
        '',
        '// inference: type লেখা লাগে না / no annotation needed',
        'const total = 42;        // number',
        'const greeting = "hi";   // string',
        '',
        'let data: unknown = fetchSomething();',
        '// data.length;  // Error — আগে যাচাই করুন',
        'if (typeof data === "string") data.length; // এখন নিরাপদ',
      ].join('\n'),
      basicExample: [
        'function sum(nums: number[]): number {',
        '  return nums.reduce((a, b) => a + b, 0);',
        '}',
        'sum([1, 2, 3]);      // ঠিক / ok -> 6',
        '// sum(["1", "2"]);  // compile-time error',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'inference থাকা সত্ত্বেও সব জায়গায় অপ্রয়োজনীয় annotation লেখা (const x: number = 5)। এতে কোড ভারী হয়; সহজ ক্ষেত্রে TypeScript-কে বুঝে নিতে দিন।',
          en: 'Writing redundant annotations everywhere despite inference (const x: number = 5). It clutters the code; let TypeScript infer in simple cases.',
        },
        {
          bn: 'অনিশ্চিত data-কে any দেওয়া। unknown ব্যবহার করে আগে যাচাই করলে run-time crash এড়ানো যায়।',
          en: 'Giving uncertain data the any type. Using unknown and verifying first avoids run-time crashes.',
        },
      ],
    },
    exerciseIds: ['ts.primitives.ex1'],
    quizId: 'ts.primitives.quiz',
  },
  {
    id: 'ts.objects',
    moduleId: MODULE,
    slug: 'object-types-and-type-aliases',
    title: { bn: 'Object Type ও Type Alias', en: 'Object Types & Type Aliases' },
    order: 2,
    difficulty: 'medium',
    estimatedMinutes: 20,
    content: {
      definition: {
        bn: 'একটি object-এর গঠন বর্ণনা করা যায় তার প্রতিটি property-র type দিয়ে: { name: string; age: number }। এই গঠনকে একটি নাম দিতে type alias ব্যবহার করা হয় (type User = {...})। property-র পরে ? দিলে সেটি optional, আর readonly দিলে তা তৈরির পর বদলানো যায় না।',
        en: 'The shape of an object is described by the type of each of its properties: { name: string; age: number }. To give that shape a name you use a type alias (type User = {...}). A ? after a property makes it optional, and readonly makes it unchangeable after creation.',
      },
      motivation: {
        bn: 'অ্যাপের বেশিরভাগ data object আকারে চলাফেরা করে (user, product, settings)। তাদের গঠন একবার type দিয়ে বর্ণনা করলে ভুল property বা বানান ভুল সঙ্গে সঙ্গে ধরা পড়ে, এবং editor-এ autocomplete পাওয়া যায়।',
        en: 'Most of an app’s data moves around as objects (user, product, settings). Describing their shape once with a type catches wrong or misspelled properties immediately, and you get autocomplete in the editor.',
      },
      analogy: {
        bn: 'type alias হলো একটি ফর্মের ছকের মতো: কোন ঘরে নাম, কোন ঘরে বয়স তা নির্ধারিত। optional property হলো "চাইলে পূরণ করুন" ঘর, আর readonly হলো কালি দিয়ে লেখা ঘর — পরে আর বদলানো যায় না।',
        en: 'A type alias is like a form template: which box holds the name, which holds the age is fixed. An optional property is a "fill if you like" box, and readonly is a box written in ink — it cannot be changed later.',
      },
      syntax: [
        'type User = {',
        '  readonly id: number;   // তৈরির পর বদলানো যাবে না',
        '  name: string;',
        '  email: string;',
        '  age?: number;          // optional',
        '};',
        '',
        'const u: User = { id: 1, name: "Rahim", email: "r@x.com" };',
        '// u.id = 2;  // Error: readonly property',
      ].join('\n'),
      basicExample: [
        'type Product = { title: string; price: number; inStock?: boolean };',
        '',
        'function label(p: Product): string {',
        '  return p.inStock === false ? `${p.title} (out)` : p.title;',
        '}',
        'label({ title: "Book", price: 300 });',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'optional property (age?) কে না যাচাই করেই ব্যবহার করা — এটি undefined হতে পারে। ব্যবহারের আগে পরীক্ষা করুন।',
          en: 'Using an optional property (age?) without checking — it can be undefined. Verify it before use.',
        },
        {
          bn: 'object-এ অতিরিক্ত বানান-ভুল property যোগ করা। type থাকলে TypeScript সঙ্গে সঙ্গে "unknown property" বলে ধরিয়ে দেয়।',
          en: 'Adding an extra misspelled property to an object. With a type, TypeScript immediately flags it as an "unknown property".',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'ts.objects.quiz',
  },
  {
    id: 'ts.interfaces',
    moduleId: MODULE,
    slug: 'interfaces-and-extending',
    title: { bn: 'Interface ও Extend করা', en: 'Interfaces & Extending' },
    order: 3,
    difficulty: 'medium',
    estimatedMinutes: 20,
    content: {
      definition: {
        bn: 'interface হলো object-এর গঠন বর্ণনা করার আরেকটি উপায়, type alias-এর খুব কাছাকাছি। একটি interface আরেকটিকে extends করে তার সব property উত্তরাধিকারসূত্রে নিতে পারে। সাধারণ নিয়ম: object-এর গঠন ও যা অন্যরা implement করবে তার জন্য interface; union, primitive বা জটিল সমন্বয়ের জন্য type।',
        en: 'An interface is another way to describe the shape of an object, very close to a type alias. One interface can extends another to inherit all its properties. A common rule of thumb: use interface for object shapes and things others will implement; use type for unions, primitives, or complex combinations.',
      },
      motivation: {
        bn: 'বাস্তব অ্যাপে অনেক গঠন একটির উপর আরেকটি দাঁড়ায় (যেমন AdminUser হলো User + বাড়তি কিছু)। extends দিয়ে কোড পুনরাবৃত্তি ছাড়াই গঠন বড় করা যায়, আর পরিবর্তন এক জায়গায় করলেই সব জায়গায় প্রতিফলিত হয়।',
        en: 'In real apps many shapes build on one another (e.g. AdminUser is a User plus extra things). extends lets you grow a shape without repetition, and a change made in one place reflects everywhere.',
      },
      analogy: {
        bn: 'interface extends হলো ফর্মের উপর নতুন অংশ যোগ করার মতো: মূল "User" ফর্মের সব ঘর রেখে "Admin" ফর্মে কয়েকটি বাড়তি ঘর (permissions) যোগ করা হলো — পুরোনো অংশ আবার লিখতে হলো না।',
        en: 'interface extends is like adding a new section to a form: keep all the boxes of the base "User" form and add a few extra boxes (permissions) for the "Admin" form — without rewriting the old section.',
      },
      syntax: [
        'interface User {',
        '  id: number;',
        '  name: string;',
        '}',
        '',
        'interface AdminUser extends User {',
        '  permissions: string[];',
        '}',
        '',
        'const a: AdminUser = { id: 1, name: "Rahim", permissions: ["all"] };',
      ].join('\n'),
      basicExample: [
        'interface HasTimestamps { createdAt: string; updatedAt: string }',
        'interface Post extends HasTimestamps {',
        '  title: string;',
        '  body: string;',
        '}',
        '// Post-এ এখন title, body, createdAt, updatedAt — চারটিই দরকার।',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'interface আর type কোনটা কখন তা নিয়ে অতিরিক্ত দুশ্চিন্তা। object গঠনের জন্য দুটিই চলে; একটি প্রকল্পে একটি রীতি বেছে ধারাবাহিক থাকুন।',
          en: 'Over-worrying about interface vs type. For object shapes either works; pick one convention per project and stay consistent.',
        },
        {
          bn: 'extends করার পর base-এর required property দিতে ভুলে যাওয়া। extended type-এ base-এর সব required field-ও বাধ্যতামূলক থাকে।',
          en: 'Forgetting to provide the base’s required properties after extends. The extended type still requires all of the base’s required fields.',
        },
      ],
    },
    exerciseIds: ['ts.interfaces.ex1'],
    quizId: 'ts.interfaces.quiz',
  },
  {
    id: 'ts.functions',
    moduleId: MODULE,
    slug: 'typing-functions',
    title: { bn: 'Function-এ Type দেওয়া', en: 'Typing Functions' },
    order: 4,
    difficulty: 'medium',
    estimatedMinutes: 20,
    content: {
      definition: {
        bn: 'function-এ প্রতিটি parameter-এর type এবং return type লেখা যায়: function greet(name: string): string। parameter optional (name?: string) বা default value সহ (name = "Guest") হতে পারে। কোনো কিছু return না করলে return type হয় void।',
        en: 'In a function you can type each parameter and the return value: function greet(name: string): string. Parameters can be optional (name?: string) or have a default value (name = "Guest"). When nothing is returned the return type is void.',
      },
      motivation: {
        bn: 'function হলো কোডের মূল ইট। parameter ও return-এ type থাকলে ভুল argument দিলে সঙ্গে সঙ্গে ধরা পড়ে, এবং function ব্যবহারকারী editor-এ সঠিক ইঙ্গিত (autocomplete) পায় — documentation পড়া ছাড়াই।',
        en: 'Functions are the core building blocks of code. Typed parameters and returns catch wrong arguments immediately, and callers get accurate hints (autocomplete) in the editor — without reading documentation.',
      },
      analogy: {
        bn: 'typed function হলো একটি মেশিন যার ইনপুট-আউটপুট সকেট নির্দিষ্ট আকারের: শুধু মানানসই প্লাগই ঢোকে (parameter type), আর বেরোয় নির্দিষ্ট ধরনের ফল (return type)। ভুল প্লাগ ঢোকানোই যায় না।',
        en: 'A typed function is like a machine whose input/output sockets have fixed shapes: only matching plugs fit (parameter types), and a specific kind of result comes out (return type). A wrong plug simply will not fit.',
      },
      syntax: [
        'function greet(name: string): string {',
        '  return `Hello, ${name}`;',
        '}',
        '',
        '// optional + default:',
        'function greet2(name: string = "Guest"): string {',
        '  return `Hi, ${name}`;',
        '}',
        '',
        '// কিছু return করে না:',
        'function log(msg: string): void { console.log(msg); }',
      ].join('\n'),
      basicExample: [
        'const double = (n: number): number => n * 2;',
        'double(5);        // 10',
        '// double("5");   // compile-time error',
        '',
        'function first(items: string[]): string | undefined {',
        '  return items[0]; // খালি array হলে undefined',
        '}',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'return type লিখতে অবহেলা করা। লিখলে function ভুল করে অন্য কিছু return করলে তা সঙ্গে সঙ্গে ধরা পড়ে।',
          en: 'Neglecting to write a return type. Writing it catches the function accidentally returning the wrong thing.',
        },
        {
          bn: 'optional parameter-কে সবসময় উপস্থিত ধরে নেওয়া। name?: string হলে ভেতরে সেটি undefined হতে পারে।',
          en: 'Assuming an optional parameter is always present. With name?: string it can be undefined inside.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'ts.functions.quiz',
  },
  {
    id: 'ts.unions',
    moduleId: MODULE,
    slug: 'union-types-and-narrowing',
    title: { bn: 'Union Type ও Narrowing', en: 'Union Types & Narrowing' },
    order: 5,
    difficulty: 'hard',
    estimatedMinutes: 22,
    content: {
      definition: {
        bn: 'union type মানে একটি value একাধিক type-এর যেকোনো একটি হতে পারে: string | number। literal union দিয়ে নির্দিষ্ট মানও বাঁধা যায়: type Status = "idle" | "loading" | "done"। union ব্যবহারের আগে "এখন এটি কোন type?" তা সংকুচিত করতে হয় — একে narrowing বলে, যা typeof, in, বা সরাসরি তুলনা দিয়ে করা হয়।',
        en: 'A union type means a value can be any one of several types: string | number. A literal union can also lock exact values: type Status = "idle" | "loading" | "done". Before using a union you must narrow "which type is it right now?" — this is called narrowing, done with typeof, in, or a direct comparison.',
      },
      motivation: {
        bn: 'বাস্তব data প্রায়ই "হয় এটা নয়তো ওটা" — যেমন একটি id হতে পারে number অথবা string, বা একটি request status নির্দিষ্ট কয়েকটি মানের একটি। union + narrowing দিয়ে এই বাস্তবতা নিরাপদে প্রকাশ করা যায়, এবং narrowing-এর পর TypeScript সঠিক সদস্য ধরে autocomplete দেয়।',
        en: 'Real data is often "either this or that" — an id might be a number or a string, or a request status is one of a few fixed values. Union plus narrowing expresses this reality safely, and after narrowing TypeScript gives autocomplete for the correct member.',
      },
      analogy: {
        bn: 'union হলো একটি খামে "হয় চেক নয়তো নগদ" থাকার মতো। narrowing হলো খাম খুলে দেখে নেওয়া আসলে কোনটা — চেক হলে ব্যাংকে, নগদ হলে পকেটে; না দেখে দুটোকে একভাবে ব্যবহার করা যায় না।',
        en: 'A union is like an envelope holding "either a cheque or cash". Narrowing is opening it to see which — a cheque goes to the bank, cash to the pocket; you cannot treat both the same without looking.',
      },
      syntax: [
        'type Id = string | number;',
        '',
        'function printId(id: Id): void {',
        '  if (typeof id === "string") {',
        '    console.log(id.toUpperCase()); // এখানে id = string',
        '  } else {',
        '    console.log(id.toFixed(0));    // এখানে id = number',
        '  }',
        '}',
        '',
        'type Status = "idle" | "loading" | "done";',
      ].join('\n'),
      basicExample: [
        'type Shape =',
        '  | { kind: "circle"; radius: number }',
        '  | { kind: "square"; side: number };',
        '',
        'function area(s: Shape): number {',
        '  if (s.kind === "circle") return Math.PI * s.radius ** 2;',
        '  return s.side * s.side; // এখানে s নিশ্চিত square',
        '}',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'narrowing ছাড়াই union-এর সদস্য-নির্দিষ্ট method ডাকা (যেমন string | number-এ সরাসরি .toUpperCase())। আগে typeof দিয়ে যাচাই করুন।',
          en: 'Calling a member-specific method on a union without narrowing (e.g. .toUpperCase() directly on string | number). Check with typeof first.',
        },
        {
          bn: 'literal union-এ ভুল বানান দেওয়া ("loding")। TypeScript তা সঙ্গে সঙ্গে ধরে — এটিই literal union-এর বড় সুবিধা।',
          en: 'Mistyping a literal union value ("loding"). TypeScript catches it instantly — that is the big benefit of a literal union.',
        },
      ],
    },
    exerciseIds: ['ts.unions.ex1'],
    quizId: 'ts.unions.quiz',
  },
  {
    id: 'ts.generics',
    moduleId: MODULE,
    slug: 'generics',
    title: { bn: 'Generics', en: 'Generics' },
    order: 6,
    difficulty: 'hard',
    estimatedMinutes: 24,
    content: {
      definition: {
        bn: 'generic হলো "type-এর parameter" — একটি function বা type এমনভাবে লেখা যা যেকোনো type-এর সাথে কাজ করে, কিন্তু সম্পর্কটি ধরে রাখে। function first<T>(items: T[]): T লিখলে, string[] দিলে ফল string, number[] দিলে ফল number। constraint (T extends ...) দিয়ে generic-কে নির্দিষ্ট গঠনে সীমাবদ্ধ করা যায়।',
        en: 'A generic is a "type parameter" — a function or type written to work with any type while preserving the relationship. Writing function first<T>(items: T[]): T means passing a string[] yields a string and a number[] yields a number. A constraint (T extends ...) can restrict a generic to a certain shape.',
      },
      motivation: {
        bn: 'generic ছাড়া হয় আপনি any ব্যবহার করবেন (type নিরাপত্তা হারিয়ে), নয়তো প্রতিটি type-এর জন্য আলাদা function লিখবেন (পুনরাবৃত্তি)। generic দিয়ে একবার লিখে সব type-এ নিরাপদে পুনর্ব্যবহার করা যায় — এটিই reusable, type-safe library-র ভিত্তি।',
        en: 'Without generics you either use any (losing type safety) or write a separate function for every type (repetition). Generics let you write once and reuse safely across all types — the foundation of reusable, type-safe libraries.',
      },
      analogy: {
        bn: 'generic হলো একটি স্বচ্ছ পাত্র: আপনি যা-ই রাখুন (চাল, ডাল, চিনি), পাত্র জানে ভেতরে ঠিক কী আছে এবং বের করলে একই জিনিসই দেয়। any হলো অস্বচ্ছ পাত্র — কী বেরোবে জানেন না।',
        en: 'A generic is like a transparent container: whatever you put in (rice, lentils, sugar), the container knows exactly what is inside and hands back the same thing. any is an opaque container — you do not know what will come out.',
      },
      syntax: [
        'function first<T>(items: T[]): T | undefined {',
        '  return items[0];',
        '}',
        'first<string>(["a", "b"]);  // T = string -> string | undefined',
        'first([1, 2, 3]);           // T inferred = number',
        '',
        '// constraint: শুধু length আছে এমন type:',
        'function len<T extends { length: number }>(x: T): number {',
        '  return x.length;',
        '}',
      ].join('\n'),
      basicExample: [
        '// একটি generic "box" type:',
        'type ApiResult<T> = { ok: boolean; data: T };',
        '',
        'const userRes: ApiResult<{ name: string }> = {',
        '  ok: true,',
        '  data: { name: "Rahim" },',
        '};',
        '// userRes.data.name এখন নিরাপদে string।',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'generic-এর বদলে any দিয়ে কাজ সারা। any ফল-type হারিয়ে ফেলে; generic সম্পর্কটা ধরে রাখে।',
          en: 'Reaching for any instead of a generic. any loses the result type; a generic preserves the relationship.',
        },
        {
          bn: 'constraint ছাড়া generic-এর ভেতরে property ধরে নেওয়া (যেমন x.length)। যদি কোনো গঠন দরকার হয়, T extends {...} দিয়ে constraint দিন।',
          en: 'Assuming a property inside a generic without a constraint (e.g. x.length). If a shape is needed, add a constraint with T extends {...}.',
        },
      ],
    },
    exerciseIds: ['ts.generics.ex1'],
    quizId: 'ts.generics.quiz',
  },
  {
    id: 'ts.utility',
    moduleId: MODULE,
    slug: 'utility-types-in-practice',
    title: { bn: 'ব্যবহারিক Utility Type', en: 'Utility Types in Practice' },
    order: 7,
    difficulty: 'hard',
    estimatedMinutes: 20,
    content: {
      definition: {
        bn: 'utility type হলো TypeScript-এর তৈরি করা কিছু built-in generic যা একটি type থেকে নতুন type বানায়: Partial<T> (সব property optional), Required<T> (সব required), Pick<T, keys> (কিছু property বেছে নেওয়া), Omit<T, keys> (কিছু বাদ দেওয়া), Record<K, V> (key→value map)। এগুলো একই গঠন বারবার না লিখে পুনর্ব্যবহারে সাহায্য করে।',
        en: 'Utility types are built-in generics that TypeScript provides to build new types from an existing one: Partial<T> (all properties optional), Required<T> (all required), Pick<T, keys> (choose some properties), Omit<T, keys> (drop some), Record<K, V> (a key→value map). They help reuse a shape without rewriting it.',
      },
      motivation: {
        bn: 'বাস্তবে একই User type-এর ভিন্ন রূপ দরকার হয়: create-এর সময় id নেই (Omit<User,"id">), update-এর সময় সব optional (Partial<User>)। utility type দিয়ে মূল type থেকে এই রূপগুলো তৈরি করলে একটি জায়গা বদলালেই সব ঠিক থাকে — DRY ও নিরাপদ।',
        en: 'In practice you need different shapes of the same User type: on create there is no id (Omit<User,"id">), on update everything is optional (Partial<User>). Building these from the base type with utility types means one change keeps everything in sync — DRY and safe.',
      },
      analogy: {
        bn: 'utility type হলো একটি মূল নকশা থেকে বিভিন্ন সংস্করণ বানানো: Pick হলো নকশার কিছু অংশ কেটে নেওয়া, Omit হলো কিছু অংশ ঢেকে দেওয়া, Partial হলো সব ঘরকে "ঐচ্ছিক" স্ট্যাম্প দেওয়া — প্রতিবার নতুন করে নকশা আঁকতে হয় না।',
        en: 'Utility types are like making variants from a master blueprint: Pick cuts out some parts, Omit covers some parts, Partial stamps every box "optional" — without redrawing the blueprint each time.',
      },
      syntax: [
        'interface User { id: number; name: string; email: string }',
        '',
        'type NewUser = Omit<User, "id">;       // { name; email }',
        'type UserPatch = Partial<User>;        // সব optional',
        'type PublicUser = Pick<User, "id" | "name">;',
        'type RoleMap = Record<string, boolean>; // { [k: string]: boolean }',
      ].join('\n'),
      practicalExample: [
        'interface User { id: number; name: string; email: string }',
        '',
        '// create: id server দেয়, তাই বাদ:',
        'function createUser(input: Omit<User, "id">): User {',
        '  return { id: Date.now(), ...input };',
        '}',
        '',
        '// update: যেকোনো অংশ বদলানো যায়:',
        'function updateUser(id: number, patch: Partial<User>) { /* ... */ }',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'একই গঠনের প্রতিটি রূপ হাতে আলাদা করে লেখা। মূল type থেকে Pick/Omit/Partial দিয়ে বানান — তাহলে base বদলালে সব স্বয়ংক্রিয়ভাবে আপডেট হয়।',
          en: 'Hand-writing every variant of the same shape separately. Derive them from the base with Pick/Omit/Partial — then changing the base updates all automatically.',
        },
        {
          bn: 'Partial<T> ব্যবহারের পর property-গুলোকে নিশ্চিত ধরে নেওয়া। Partial-এ সব optional, তাই ভেতরে undefined পরীক্ষা করতে হবে।',
          en: 'Assuming properties are present after using Partial<T>. With Partial everything is optional, so you must check for undefined inside.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'ts.utility.quiz',
  },
];

export const typescriptExercises: Exercise[] = [
  {
    id: 'ts.primitives.ex1',
    lessonId: 'ts.primitives',
    type: 'fix_the_bug',
    prompt: {
      bn: 'এই function number-এর array-র যোগফল দেয়, কিন্তু parameter-এ type নেই বলে ভুল argument পাঠানো যায়। সঠিক type annotation (number[] ও return number) যোগ করুন।',
      en: 'This function sums an array of numbers, but the parameter has no type so wrong arguments can be passed. Add the correct type annotations (number[] and return number).',
    },
    starterCode: ['function sum(nums) {', '  return nums.reduce((a, b) => a + b, 0);', '}'].join('\n'),
    solution: ['function sum(nums: number[]): number {', '  return nums.reduce((a, b) => a + b, 0);', '}'].join('\n'),
    hints: [
      { bn: 'parameter একটি number-এর array: number[]।', en: 'The parameter is an array of numbers: number[].' },
      { bn: 'return type লিখুন ) এর পরে: ): number।', en: 'Write the return type after the ): ): number.' },
    ],
    difficulty: 'easy',
  },
  {
    id: 'ts.interfaces.ex1',
    lessonId: 'ts.interfaces',
    type: 'fill_in_the_blank',
    prompt: {
      bn: 'একটি interface "Product" লিখুন যার থাকবে: title (string), price (number), এবং একটি optional property inStock (boolean)।',
      en: 'Write an interface "Product" with: title (string), price (number), and an optional property inStock (boolean).',
    },
    starterCode: '// এখানে interface Product লিখুন / write interface Product here',
    solution: ['interface Product {', '  title: string;', '  price: number;', '  inStock?: boolean;', '}'].join('\n'),
    hints: [
      { bn: 'interface Name { ... } গঠন ব্যবহার করুন।', en: 'Use the interface Name { ... } shape.' },
      { bn: 'optional property-র নামের পরে ? বসান: inStock?: boolean।', en: 'Put a ? after an optional property name: inStock?: boolean.' },
    ],
    difficulty: 'medium',
  },
  {
    id: 'ts.unions.ex1',
    lessonId: 'ts.unions',
    type: 'fix_the_bug',
    prompt: {
      bn: 'এই function union (string | number) থেকে সরাসরি .toUpperCase() ডাকছে, যা number-এ নেই — compile error। typeof দিয়ে narrow করে ঠিক করুন: string হলে uppercase, নাহলে সংখ্যাটিকে string বানিয়ে ফেরত দিন।',
      en: 'This function calls .toUpperCase() directly on a union (string | number), which numbers lack — a compile error. Fix it by narrowing with typeof: if it is a string, uppercase it, otherwise return the number as a string.',
    },
    starterCode: ['function format(value: string | number): string {', '  return value.toUpperCase();', '}'].join('\n'),
    solution: [
      'function format(value: string | number): string {',
      '  if (typeof value === "string") {',
      '    return value.toUpperCase();',
      '  }',
      '  return String(value);',
      '}',
    ].join('\n'),
    hints: [
      { bn: 'ব্যবহারের আগে typeof value === "string" দিয়ে যাচাই করুন।', en: 'Check typeof value === "string" before using it.' },
      { bn: 'number অংশে String(value) দিয়ে string বানান।', en: 'On the number side, convert with String(value).' },
    ],
    difficulty: 'hard',
  },
  {
    id: 'ts.generics.ex1',
    lessonId: 'ts.generics',
    type: 'fix_the_bug',
    prompt: {
      bn: 'এই function any ব্যবহার করায় ফল-type হারিয়ে যাচ্ছে (ফল সবসময় any)। generic <T> ব্যবহার করে এমনভাবে লিখুন যাতে T[] দিলে ফল T হয়।',
      en: 'This function uses any, so the result type is lost (the result is always any). Rewrite it with a generic <T> so that passing a T[] returns a T.',
    },
    starterCode: ['function firstItem(items: any[]): any {', '  return items[0];', '}'].join('\n'),
    solution: ['function firstItem<T>(items: T[]): T {', '  return items[0];', '}'].join('\n'),
    hints: [
      { bn: 'function নামের পরে <T> যোগ করুন।', en: 'Add <T> after the function name.' },
      { bn: 'any[] কে T[] আর return any কে return T দিয়ে বদলান।', en: 'Replace any[] with T[] and return any with return T.' },
    ],
    difficulty: 'hard',
  },
];

export const typescriptQuizzes: Quiz[] = [
  {
    id: 'ts.whatis.quiz',
    lessonId: 'ts.whatis',
    questions: [
      {
        id: 'ts.whatis.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'TypeScript কখন type-এর ভুল ধরে?', en: 'When does TypeScript catch type mistakes?' },
        options: [
          { bn: 'run time-এ, কোড চলার সময়', en: 'At run time, while the code runs' },
          { bn: 'compile time-এ, কোড চলার আগে', en: 'At compile time, before the code runs' },
          { bn: 'শুধু production-এ', en: 'Only in production' },
          { bn: 'কখনো নয়', en: 'Never' },
        ],
        answer: 1,
        explanation: {
          bn: 'TypeScript compile time-এ পরীক্ষা করে; তৈরি হওয়া JavaScript-এ type থাকে না।',
          en: 'TypeScript checks at compile time; the generated JavaScript has no types.',
        },
        difficulty: 'easy',
      },
      {
        id: 'ts.whatis.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'browser সরাসরি TypeScript চালাতে পারে, compile করার দরকার নেই।', en: 'The browser can run TypeScript directly, with no need to compile.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: false,
        explanation: {
          bn: 'browser শুধু JavaScript চালায়; tsc দিয়ে TypeScript-কে JavaScript-এ রূপান্তর করতে হয়।',
          en: 'Browsers only run JavaScript; TypeScript must be compiled to JavaScript with tsc.',
        },
        difficulty: 'easy',
      },
    ],
  },
  {
    id: 'ts.primitives.quiz',
    lessonId: 'ts.primitives',
    questions: [
      {
        id: 'ts.primitives.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'অনিশ্চিত বাইরের data-র জন্য any-এর চেয়ে কোনটি নিরাপদ?', en: 'For uncertain external data, which is safer than any?' },
        options: [
          { bn: 'unknown', en: 'unknown' },
          { bn: 'any', en: 'any' },
          { bn: 'number', en: 'number' },
          { bn: 'void', en: 'void' },
        ],
        answer: 0,
        explanation: {
          bn: 'unknown ব্যবহারের আগে যাচাই (narrow) করতে বাধ্য করে; any কোনো পরীক্ষা ছাড়াই সব অনুমোদন করে।',
          en: 'unknown forces verification (narrowing) before use; any allows anything with no checks.',
        },
        difficulty: 'medium',
      },
      {
        id: 'ts.primitives.quiz.q2',
        type: 'fill_in_the_blank',
        prompt: { bn: 'const total = 42; লিখলে TypeScript নিজে total-এর type কী ধরে নেয়? (এক শব্দ)', en: 'With const total = 42; what type does TypeScript infer for total? (one word)' },
        options: [],
        answer: 'number',
        explanation: {
          bn: '42 একটি সংখ্যা, তাই inference-এর মাধ্যমে total হয় number।',
          en: '42 is a number, so through inference total is number.',
        },
        difficulty: 'easy',
      },
    ],
  },
  {
    id: 'ts.objects.quiz',
    lessonId: 'ts.objects',
    questions: [
      {
        id: 'ts.objects.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'একটি property-কে optional করতে কী ব্যবহার করবেন?', en: 'What do you use to make a property optional?' },
        options: [
          { bn: 'নামের পরে ! চিহ্ন', en: 'A ! after the name' },
          { bn: 'নামের পরে ? চিহ্ন', en: 'A ? after the name' },
          { bn: 'readonly keyword', en: 'The readonly keyword' },
          { bn: 'any type', en: 'The any type' },
        ],
        answer: 1,
        explanation: {
          bn: 'property-র নামের পরে ? দিলে সেটি optional (হয়তো থাকবে, হয়তো না)।',
          en: 'A ? after a property name makes it optional (may or may not be present).',
        },
        difficulty: 'medium',
      },
      {
        id: 'ts.objects.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'readonly property তৈরির পর আর বদলানো যায় না।', en: 'A readonly property cannot be changed after it is created.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: true,
        explanation: {
          bn: 'readonly property-তে তৈরির পর assign করলে compile-time error হয়।',
          en: 'Assigning to a readonly property after creation is a compile-time error.',
        },
        difficulty: 'medium',
      },
    ],
  },
  {
    id: 'ts.interfaces.quiz',
    lessonId: 'ts.interfaces',
    questions: [
      {
        id: 'ts.interfaces.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'একটি interface অন্য একটি interface-এর সব property নিতে কোন keyword ব্যবহার করে?', en: 'Which keyword lets one interface take all properties of another?' },
        options: [
          { bn: 'implements', en: 'implements' },
          { bn: 'extends', en: 'extends' },
          { bn: 'include', en: 'include' },
          { bn: 'merge', en: 'merge' },
        ],
        answer: 1,
        explanation: {
          bn: 'interface B extends A লিখলে B পায় A-র সব property + নিজের বাড়তিগুলো।',
          en: 'interface B extends A gives B all of A’s properties plus its own extras.',
        },
        difficulty: 'medium',
      },
      {
        id: 'ts.interfaces.quiz.q2',
        type: 'multiple_choice',
        prompt: { bn: 'সাধারণ নিয়ম অনুযায়ী object-এর গঠন বর্ণনায় কোনটি উপযুক্ত?', en: 'By the common rule of thumb, which fits describing an object’s shape?' },
        options: [
          { bn: 'শুধু any', en: 'Only any' },
          { bn: 'interface বা type — দুটিই চলে', en: 'interface or type — both work' },
          { bn: 'শুধু enum', en: 'Only enum' },
          { bn: 'কোনোটিই নয়', en: 'Neither' },
        ],
        answer: 1,
        explanation: {
          bn: 'object গঠনের জন্য interface ও type alias দুটিই চলে; প্রকল্পে একটি রীতি বেছে ধারাবাহিক থাকুন।',
          en: 'Both interface and type alias work for object shapes; pick one convention per project.',
        },
        difficulty: 'medium',
      },
    ],
  },
  {
    id: 'ts.functions.quiz',
    lessonId: 'ts.functions',
    questions: [
      {
        id: 'ts.functions.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'যে function কিছু return করে না তার return type কী?', en: 'What is the return type of a function that returns nothing?' },
        options: [
          { bn: 'null', en: 'null' },
          { bn: 'void', en: 'void' },
          { bn: 'any', en: 'any' },
          { bn: 'never', en: 'never' },
        ],
        answer: 1,
        explanation: {
          bn: 'কিছু return না করলে return type void।',
          en: 'When nothing is returned, the return type is void.',
        },
        difficulty: 'medium',
      },
      {
        id: 'ts.functions.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'name?: string লেখা একটি parameter function-এর ভেতরে undefined হতে পারে।', en: 'A parameter written name?: string can be undefined inside the function.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: true,
        explanation: {
          bn: 'optional parameter না দেওয়া হলে তার মান undefined হয়, তাই ভেতরে যাচাই করা উচিত।',
          en: 'An optional parameter is undefined when not passed, so it should be checked inside.',
        },
        difficulty: 'medium',
      },
    ],
  },
  {
    id: 'ts.unions.quiz',
    lessonId: 'ts.unions',
    questions: [
      {
        id: 'ts.unions.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'string | number union-এর উপর .toUpperCase() নিরাপদে ডাকার আগে কী করতে হবে?', en: 'Before safely calling .toUpperCase() on a string | number union, what must you do?' },
        options: [
          { bn: 'কিছুই না, সরাসরি ডাকা যায়', en: 'Nothing, call it directly' },
          { bn: 'typeof দিয়ে narrow করে নিশ্চিত হতে হবে এটি string', en: 'Narrow with typeof to confirm it is a string' },
          { bn: 'any-তে রূপান্তর করতে হবে', en: 'Convert it to any' },
          { bn: 'number-এ রূপান্তর করতে হবে', en: 'Convert it to a number' },
        ],
        answer: 1,
        explanation: {
          bn: '.toUpperCase() শুধু string-এ আছে, তাই typeof দিয়ে narrow করে নিশ্চিত হতে হয়।',
          en: '.toUpperCase() exists only on string, so you narrow with typeof to be sure.',
        },
        difficulty: 'hard',
      },
      {
        id: 'ts.unions.quiz.q2',
        type: 'multiple_choice',
        prompt: { bn: 'type Status = "idle" | "loading" | "done" — এটি কোন ধরনের union?', en: 'type Status = "idle" | "loading" | "done" — what kind of union is this?' },
        options: [
          { bn: 'literal union (নির্দিষ্ট মানের মধ্যে সীমাবদ্ধ)', en: 'A literal union (restricted to exact values)' },
          { bn: 'generic union', en: 'A generic union' },
          { bn: 'number union', en: 'A number union' },
          { bn: 'কোনো union নয়', en: 'Not a union at all' },
        ],
        answer: 0,
        explanation: {
          bn: 'নির্দিষ্ট string মানের union-কে literal union বলে; ভুল বানান সঙ্গে সঙ্গে ধরা পড়ে।',
          en: 'A union of exact string values is a literal union; a mistyped value is caught instantly.',
        },
        difficulty: 'medium',
      },
    ],
  },
  {
    id: 'ts.generics.quiz',
    lessonId: 'ts.generics',
    questions: [
      {
        id: 'ts.generics.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'function first<T>(items: T[]): T — এতে string[] দিলে ফল কোন type?', en: 'function first<T>(items: T[]): T — passing a string[] yields what type?' },
        options: [
          { bn: 'any', en: 'any' },
          { bn: 'string', en: 'string' },
          { bn: 'number', en: 'number' },
          { bn: 'unknown', en: 'unknown' },
        ],
        answer: 1,
        explanation: {
          bn: 'generic সম্পর্ক ধরে রাখে: T = string হলে ফলও string।',
          en: 'A generic preserves the relationship: with T = string the result is string too.',
        },
        difficulty: 'hard',
      },
      {
        id: 'ts.generics.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'generic ব্যবহারের মূল সুবিধা হলো reusable কোডে type-নিরাপত্তা ধরে রাখা, any-র মতো তা হারানো নয়।', en: 'The main benefit of generics is keeping type safety in reusable code, not losing it like any does.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: true,
        explanation: {
          bn: 'generic একবার লেখা কোডকে সব type-এ নিরাপদে পুনর্ব্যবহারযোগ্য করে তোলে।',
          en: 'Generics make write-once code safely reusable across all types.',
        },
        difficulty: 'hard',
      },
    ],
  },
  {
    id: 'ts.utility.quiz',
    lessonId: 'ts.utility',
    questions: [
      {
        id: 'ts.utility.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'একটি type-এর সব property optional বানাতে কোন utility type?', en: 'Which utility type makes all properties of a type optional?' },
        options: [
          { bn: 'Required<T>', en: 'Required<T>' },
          { bn: 'Partial<T>', en: 'Partial<T>' },
          { bn: 'Pick<T, K>', en: 'Pick<T, K>' },
          { bn: 'Record<K, V>', en: 'Record<K, V>' },
        ],
        answer: 1,
        explanation: {
          bn: 'Partial<T> T-এর প্রতিটি property-কে optional করে দেয় — update/patch-এর জন্য আদর্শ।',
          en: 'Partial<T> makes every property of T optional — ideal for update/patch.',
        },
        difficulty: 'hard',
      },
      {
        id: 'ts.utility.quiz.q2',
        type: 'multiple_choice',
        prompt: { bn: 'User type থেকে id বাদ দিয়ে নতুন type বানাতে কোনটি?', en: 'Which builds a new type from User without its id?' },
        options: [
          { bn: 'Pick<User, "id">', en: 'Pick<User, "id">' },
          { bn: 'Omit<User, "id">', en: 'Omit<User, "id">' },
          { bn: 'Partial<User>', en: 'Partial<User>' },
          { bn: 'Record<User, "id">', en: 'Record<User, "id">' },
        ],
        answer: 1,
        explanation: {
          bn: 'Omit<User, "id"> id ছাড়া বাকি সব property রেখে নতুন type বানায় — create input-এর জন্য উপযুক্ত।',
          en: 'Omit<User, "id"> builds a new type with every property except id — suited to a create input.',
        },
        difficulty: 'hard',
      },
    ],
  },
];
