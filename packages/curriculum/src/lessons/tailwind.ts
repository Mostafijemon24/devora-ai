import type { Exercise, Lesson, Quiz } from '@devora/shared';

const MODULE = 'tailwind-css';

export const tailwindLessons: Lesson[] = [
  {
    id: 'tailwind.utility-first',
    moduleId: MODULE,
    slug: 'utility-first-intro',
    title: { bn: 'Utility-first ধারণা', en: 'Utility-first Thinking' },
    order: 0,
    difficulty: 'easy',
    estimatedMinutes: 16,
    content: {
      definition: {
        bn: 'Tailwind হলো utility-first CSS framework: আলাদা CSS ফাইল না লিখে সরাসরি HTML-এ ছোট ছোট class (যেমন p-4, text-lg, flex) দিয়ে style করা হয়।',
        en: 'Tailwind is a utility-first CSS framework: instead of writing separate CSS, you style directly in HTML with tiny classes (like p-4, text-lg, flex).',
      },
      motivation: {
        bn: 'নাম ভাবতে হয় না, context বদলাতে হয় না, এবং design ধারাবাহিক থাকে — দ্রুত ও consistent UI তৈরি হয়।',
        en: 'No naming to invent, no context switching, and consistent design — you ship UI fast and consistently.',
      },
      analogy: {
        bn: 'লেগো ব্লকের মতো: ছোট ছোট নির্দিষ্ট টুকরো জোড়া দিয়ে যেকোনো আকৃতি বানানো।',
        en: 'Like LEGO bricks: snap small, specific pieces together to build any shape.',
      },
      syntax: '<button class="px-4 py-2 rounded-lg bg-indigo-600 text-white">পাঠান</button>',
      commonMistakes: [
        {
          bn: '"এত class নোংরা লাগে" ভেবে এড়িয়ে যাওয়া — component বানালে পুনরাবৃত্তি কমে যায়।',
          en: 'Avoiding it because "so many classes look messy" — extracting components removes repetition.',
        },
      ],
    },
    exerciseIds: ['tailwind.utility-first.ex1'],
    quizId: 'tailwind.utility-first.quiz',
  },
  {
    id: 'tailwind.layout-spacing',
    moduleId: MODULE,
    slug: 'spacing-and-layout',
    title: { bn: 'Spacing ও Layout', en: 'Spacing & Layout' },
    order: 1,
    difficulty: 'easy',
    estimatedMinutes: 16,
    content: {
      definition: {
        bn: 'p-* padding, m-* margin, gap-* ফাঁক, w-*/h-* মাপ। সংখ্যাগুলো একটি নির্দিষ্ট spacing scale অনুসরণ করে (৪px একক)।',
        en: 'p-* padding, m-* margin, gap-* gaps, w-*/h-* sizes. The numbers follow a fixed spacing scale (4px unit).',
      },
      motivation: {
        bn: 'নির্দিষ্ট scale থাকায় spacing এলোমেলো হয় না; পুরো app-এ ছন্দ বজায় থাকে।',
        en: 'A fixed scale keeps spacing from becoming random; the whole app stays rhythmic.',
      },
      analogy: {
        bn: 'সুরের গ্রিডের মতো: নির্দিষ্ট ধাপেই নোট পড়ে, বেসুরো হয় না।',
        en: 'Like a musical grid: notes fall on fixed beats, never off-key.',
      },
      basicExample: '<div class="p-4 mt-6 flex gap-3">…</div>',
      commonMistakes: [
        {
          bn: 'নির্বিচারে arbitrary value ([13px]) ব্যবহার — scale মেনে চললে consistency ভালো থাকে।',
          en: 'Overusing arbitrary values ([13px]) — sticking to the scale keeps consistency.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'tailwind.layout-spacing.quiz',
  },
  {
    id: 'tailwind.flex-grid',
    moduleId: MODULE,
    slug: 'flex-and-grid-utilities',
    title: { bn: 'Flex ও Grid Utility', en: 'Flex & Grid Utilities' },
    order: 2,
    difficulty: 'medium',
    estimatedMinutes: 18,
    content: {
      definition: {
        bn: 'flex, justify-between, items-center, grid, grid-cols-3 — CSS-এর layout ধারণাগুলোই Tailwind class আকারে।',
        en: 'flex, justify-between, items-center, grid, grid-cols-3 — the same CSS layout concepts, now as Tailwind classes.',
      },
      motivation: {
        bn: 'CSS Flexbox/Grid শিখে থাকলে Tailwind-এ সেটিই কয়েকটি class-এ দ্রুত প্রয়োগ হয়।',
        en: 'If you know CSS Flexbox/Grid, Tailwind lets you apply the same quickly in a few classes.',
      },
      analogy: {
        bn: 'একই রান্না, শুধু রেডিমেড মশলার প্যাকেট — প্রতিবার আলাদা করে মাপতে হয় না।',
        en: 'Same cooking, just pre-measured spice packets — no measuring from scratch each time.',
      },
      basicExample: '<div class="grid grid-cols-1 md:grid-cols-3 gap-4">…</div>',
      commonMistakes: [
        {
          bn: 'grid ছাড়া grid-cols-3 দেওয়া — container-এ grid class-ও লাগবে।',
          en: 'Using grid-cols-3 without grid — the container also needs the grid class.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'tailwind.flex-grid.quiz',
  },
  {
    id: 'tailwind.states',
    moduleId: MODULE,
    slug: 'states-and-responsive',
    title: { bn: 'State ও Responsive Prefix', en: 'States & Responsive Prefixes' },
    order: 3,
    difficulty: 'medium',
    estimatedMinutes: 18,
    content: {
      definition: {
        bn: 'Prefix দিয়ে শর্তসাপেক্ষ style: hover:, focus:, এবং responsive md:, lg:। যেমন md:flex মানে শুধু মাঝারি+ পর্দায় flex।',
        en: 'Prefixes apply conditional styles: hover:, focus:, and responsive md:, lg:. e.g. md:flex means flex only on medium+ screens.',
      },
      motivation: {
        bn: 'আলাদা CSS বা media query না লিখে সরাসরি class-এ interaction ও responsiveness যোগ করা যায়।',
        en: 'Add interaction and responsiveness right in the class names, without separate CSS or media queries.',
      },
      analogy: {
        bn: 'শর্ত-সহ নির্দেশের মতো: "যদি হাত রাখো (hover) তবে রঙ বদলাও"।',
        en: 'Like conditional instructions: "if you hover, then change color".',
      },
      basicExample: '<button class="bg-indigo-600 hover:bg-indigo-700 focus:ring-2">Save</button>',
      commonMistakes: [
        {
          bn: 'Tailwind mobile-first — তাই md: ছোট নয়, মাঝারি+ পর্দায় প্রযোজ্য। উল্টো ভাবা সাধারণ ভুল।',
          en: 'Tailwind is mobile-first — md: applies to medium+ screens, not smaller. Reversing this is a common mistake.',
        },
      ],
    },
    exerciseIds: ['tailwind.states.ex1'],
    quizId: 'tailwind.states.quiz',
  },
  {
    id: 'tailwind.dark-theme',
    moduleId: MODULE,
    slug: 'dark-mode-and-theming',
    title: { bn: 'Dark Mode ও Theming', en: 'Dark Mode & Theming' },
    order: 4,
    difficulty: 'medium',
    estimatedMinutes: 18,
    content: {
      definition: {
        bn: 'dark: prefix দিয়ে dark mode style; tailwind.config-এ custom color/spacing যোগ করে নিজের design system বানানো যায়।',
        en: 'The dark: prefix sets dark-mode styles; in tailwind.config you add custom colors/spacing to build your own design system.',
      },
      motivation: {
        bn: 'Dark mode এখন প্রায় প্রত্যাশিত; custom theme brand-consistent UI নিশ্চিত করে।',
        en: 'Dark mode is now almost expected; a custom theme ensures brand-consistent UI.',
      },
      analogy: {
        bn: 'একই জামার দিন ও রাতের সংস্করণ — কাঠামো এক, রঙ ভিন্ন।',
        en: 'Day and night versions of the same outfit — same structure, different colors.',
      },
      basicExample: '<div class="bg-white text-slate-900 dark:bg-slate-900 dark:text-white">…</div>',
      commonMistakes: [
        {
          bn: 'শুধু background dark করা, text নয় — তখন লেখা পড়া যায় না। জোড়ায় ভাবুন।',
          en: 'Darkening only the background, not the text — then text becomes unreadable. Think in pairs.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'tailwind.dark-theme.quiz',
  },
];

export const tailwindExercises: Exercise[] = [
  {
    id: 'tailwind.utility-first.ex1',
    lessonId: 'tailwind.utility-first',
    type: 'coding',
    prompt: {
      bn: 'একটি button বানান: ভেতরে padding (x=16px, y=8px), গোল কোণা, indigo background ও সাদা লেখা — Tailwind class দিয়ে।',
      en: 'Build a button with padding (x=16px, y=8px), rounded corners, an indigo background and white text — using Tailwind classes.',
    },
    starterCode: '<button class="">Save</button>',
    solution: '<button class="px-4 py-2 rounded-lg bg-indigo-600 text-white">Save</button>',
    hints: [
      { bn: 'x-padding = px-*, y-padding = py-*। 16px = 4, 8px = 2।', en: 'x-padding = px-*, y-padding = py-*. 16px = 4, 8px = 2.' },
      { bn: 'গোল কোণা rounded-lg, রঙ bg-indigo-600 ও text-white।', en: 'Rounded = rounded-lg, colors bg-indigo-600 and text-white.' },
    ],
    difficulty: 'easy',
  },
  {
    id: 'tailwind.states.ex1',
    lessonId: 'tailwind.states',
    type: 'coding',
    prompt: {
      bn: 'grid-টি মোবাইলে ১ কলাম, মাঝারি+ পর্দায় ৩ কলাম করুন — responsive prefix দিয়ে।',
      en: 'Make the grid 1 column on mobile and 3 columns on medium+ screens — using a responsive prefix.',
    },
    starterCode: '<div class="grid gap-4">…</div>',
    solution: '<div class="grid grid-cols-1 md:grid-cols-3 gap-4">…</div>',
    hints: [
      { bn: 'ডিফল্ট (মোবাইল) grid-cols-1।', en: 'Default (mobile) is grid-cols-1.' },
      { bn: 'মাঝারি+ পর্দার জন্য md:grid-cols-3।', en: 'For medium+ screens use md:grid-cols-3.' },
    ],
    difficulty: 'medium',
  },
];

export const tailwindQuizzes: Quiz[] = [
  {
    id: 'tailwind.utility-first.quiz',
    lessonId: 'tailwind.utility-first',
    questions: [
      {
        id: 'tailwind.utility-first.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'Tailwind-কে কী বলা হয়?', en: 'What kind of CSS framework is Tailwind?' },
        options: [
          { bn: 'Component-first', en: 'Component-first' },
          { bn: 'Utility-first', en: 'Utility-first' },
          { bn: 'Class-less', en: 'Class-less' },
          { bn: 'Inline-only', en: 'Inline-only' },
        ],
        answer: 1,
        explanation: { bn: 'Tailwind একটি utility-first framework।', en: 'Tailwind is a utility-first framework.' },
        difficulty: 'easy',
      },
    ],
  },
  {
    id: 'tailwind.layout-spacing.quiz',
    lessonId: 'tailwind.layout-spacing',
    questions: [
      {
        id: 'tailwind.layout-spacing.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'p-4 মোটামুটি কত px padding দেয়?', en: 'Roughly how much padding does p-4 give?' },
        options: [
          { bn: '4px', en: '4px' },
          { bn: '16px', en: '16px' },
          { bn: '40px', en: '40px' },
          { bn: '400px', en: '400px' },
        ],
        answer: 1,
        explanation: { bn: 'Scale 4px একক, তাই p-4 = 4×4 = 16px।', en: 'The scale unit is 4px, so p-4 = 4×4 = 16px.' },
        difficulty: 'easy',
      },
    ],
  },
  {
    id: 'tailwind.flex-grid.quiz',
    lessonId: 'tailwind.flex-grid',
    questions: [
      {
        id: 'tailwind.flex-grid.quiz.q1',
        type: 'fill_in_the_blank',
        prompt: { bn: 'flex container-এ আইটেম দুই প্রান্তে ছড়াতে কোন class? (পুরো লিখুন)', en: 'Which class spreads flex items to both ends? (full class)' },
        options: [],
        answer: 'justify-between',
        explanation: { bn: 'justify-between main axis বরাবর আইটেম দুই প্রান্তে ছড়ায়।', en: 'justify-between pushes items to both ends along the main axis.' },
        difficulty: 'medium',
      },
    ],
  },
  {
    id: 'tailwind.states.quiz',
    lessonId: 'tailwind.states',
    questions: [
      {
        id: 'tailwind.states.quiz.q1',
        type: 'true_false',
        prompt: { bn: 'Tailwind-এ md: prefix শুধু ছোট (mobile) পর্দায় প্রযোজ্য।', en: 'In Tailwind, the md: prefix applies only to small (mobile) screens.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: false,
        explanation: { bn: 'Tailwind mobile-first; md: মাঝারি+ পর্দায় প্রযোজ্য।', en: 'Tailwind is mobile-first; md: applies to medium and larger screens.' },
        difficulty: 'medium',
      },
    ],
  },
  {
    id: 'tailwind.dark-theme.quiz',
    lessonId: 'tailwind.dark-theme',
    questions: [
      {
        id: 'tailwind.dark-theme.quiz.q1',
        type: 'fill_in_the_blank',
        prompt: { bn: 'Dark mode style দিতে কোন prefix ব্যবহার হয়? (কোলনসহ লিখুন)', en: 'Which prefix applies dark-mode styles? (include the colon)' },
        options: [],
        answer: 'dark:',
        explanation: { bn: 'dark: prefix dark mode-এ style প্রয়োগ করে।', en: 'The dark: prefix applies styles in dark mode.' },
        difficulty: 'medium',
      },
    ],
  },
];
