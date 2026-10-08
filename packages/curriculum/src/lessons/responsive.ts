import type { Lesson, Quiz } from '@devora/shared';

const MODULE = 'responsive-design';

export const responsiveLessons: Lesson[] = [
  {
    id: 'responsive.mobile-first',
    moduleId: MODULE,
    slug: 'mobile-first-and-breakpoints',
    title: { bn: 'Mobile-first ও Breakpoint', en: 'Mobile-first & Breakpoints' },
    order: 0,
    difficulty: 'easy',
    estimatedMinutes: 18,
    content: {
      definition: {
        bn: 'Mobile-first মানে আগে ছোট পর্দার জন্য ডিজাইন, তারপর media query দিয়ে বড় পর্দায় উন্নত করা। Breakpoint হলো সেই প্রস্থ যেখানে layout বদলায়।',
        en: 'Mobile-first means designing for small screens first, then enhancing for larger screens with media queries. A breakpoint is the width where the layout changes.',
      },
      motivation: {
        bn: 'বেশিরভাগ ব্যবহারকারী মোবাইলে আসে। Mobile-first করলে core অভিজ্ঞতা হালকা ও দ্রুত থাকে।',
        en: 'Most users arrive on mobile. Mobile-first keeps the core experience lean and fast.',
      },
      analogy: {
        bn: 'ছোট বাক্সে জিনিস গোছানোর মতো: আগে অল্প জায়গায় জরুরিগুলো রাখুন, জায়গা বাড়লে ছড়িয়ে দিন।',
        en: 'Like packing a small box first: fit the essentials in little space, then spread out when you get more room.',
      },
      syntax: [
        '/* mobile first: default = ছোট পর্দা */',
        '.grid { display: grid; grid-template-columns: 1fr; }',
        '',
        '@media (min-width: 768px) {',
        '  .grid { grid-template-columns: repeat(3, 1fr); }',
        '}',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'max-width দিয়ে desktop-first শুরু করা — mobile-first-এ min-width বেশি পরিষ্কার।',
          en: 'Starting desktop-first with max-width — min-width is cleaner for mobile-first.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'responsive.mobile-first.quiz',
  },
  {
    id: 'responsive.fluid',
    moduleId: MODULE,
    slug: 'fluid-layouts',
    title: { bn: 'Fluid Layout', en: 'Fluid Layouts' },
    order: 1,
    difficulty: 'easy',
    estimatedMinutes: 15,
    content: {
      definition: {
        bn: 'Fluid layout fixed px-এর বদলে শতাংশ, fr, %, vw/vh, min()/max() ব্যবহার করে — ফলে যেকোনো পর্দায় মসৃণভাবে মানিয়ে যায়।',
        en: 'A fluid layout uses percentages, fr, %, vw/vh, min()/max() instead of fixed px — so it adapts smoothly to any screen.',
      },
      motivation: {
        bn: 'অসংখ্য device-size আছে; প্রতিটির জন্য আলাদা করা অসম্ভব। Fluid মান একসাথে অনেক মাপ সামলায়।',
        en: 'There are countless device sizes; you can’t target each. Fluid values handle many sizes at once.',
      },
      analogy: {
        bn: 'পানির মতো: যে পাত্রে রাখবেন সেই আকার নেয় — fixed বরফের টুকরো নয়।',
        en: 'Like water: it takes the shape of its container — not a fixed ice cube.',
      },
      basicExample: ['.container {', '  width: min(100%, 1100px);', '  margin-inline: auto;', '}'].join('\n'),
      commonMistakes: [
        {
          bn: 'সর্বত্র fixed px width — ছোট পর্দায় horizontal scroll তৈরি হয়।',
          en: 'Fixed px widths everywhere — causes horizontal scroll on small screens.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'responsive.fluid.quiz',
  },
  {
    id: 'responsive.images-typography',
    moduleId: MODULE,
    slug: 'responsive-images-and-typography',
    title: { bn: 'Responsive Image ও Typography', en: 'Responsive Images & Typography' },
    order: 2,
    difficulty: 'medium',
    estimatedMinutes: 16,
    content: {
      definition: {
        bn: 'ছবিকে max-width:100% দিয়ে container-এর বাইরে যেতে বাধা দেওয়া হয়; clamp() দিয়ে font পর্দা অনুযায়ী বড়-ছোট হয়।',
        en: 'Images are kept inside their container with max-width:100%; fonts scale with the screen using clamp().',
      },
      motivation: {
        bn: 'নিয়ন্ত্রণহীন ছবি layout ভাঙে; স্থির font ছোট পর্দায় বিশাল বা বড় পর্দায় ক্ষুদ্র দেখায়।',
        en: 'Uncontrolled images break layouts; static fonts look huge on phones or tiny on large screens.',
      },
      analogy: {
        bn: 'জামার মাপের মতো: elastic (clamp) একাধিক শরীরে মানায়, fixed মাপ একটিতেই।',
        en: 'Like clothing sizes: elastic (clamp) fits many bodies, a fixed size fits only one.',
      },
      basicExample: ['img { max-width: 100%; height: auto; }', 'h1 { font-size: clamp(1.75rem, 5vw, 3.5rem); }'].join('\n'),
      commonMistakes: [
        {
          bn: 'height:auto না দেওয়া — ছবি বিকৃত (stretched) দেখায়।',
          en: 'Forgetting height:auto — the image looks stretched/distorted.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'responsive.images-typography.quiz',
  },
  {
    id: 'responsive.nav',
    moduleId: MODULE,
    slug: 'responsive-navigation-patterns',
    title: { bn: 'Responsive Navigation', en: 'Responsive Navigation' },
    order: 3,
    difficulty: 'medium',
    estimatedMinutes: 16,
    content: {
      definition: {
        bn: 'বড় পর্দায় অনুভূমিক menu, ছোট পর্দায় "hamburger" আইকনে লুকানো menu — এটিই সাধারণ responsive navigation প্যাটার্ন।',
        en: 'A horizontal menu on large screens and a hidden "hamburger" menu on small screens — the common responsive navigation pattern.',
      },
      motivation: {
        bn: 'Navigation প্রতিটি পেজে থাকে; মোবাইলে জায়গা কম বলে এটি ভাঁজ করা জরুরি।',
        en: 'Navigation appears on every page; on mobile space is tight, so collapsing it is essential.',
      },
      analogy: {
        bn: 'ভাঁজ করা ছাতার মতো: দরকারে খোলে, না হলে ছোট হয়ে থাকে।',
        en: 'Like a folding umbrella: it opens when needed, stays compact otherwise.',
      },
      basicExample: [
        '.menu { display: none; }',
        '@media (min-width: 768px) {',
        '  .menu { display: flex; gap: 24px; }',
        '  .hamburger { display: none; }',
        '}',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'hamburger button-এ accessible label না দেওয়া — aria-label="Menu" যোগ করুন।',
          en: 'No accessible label on the hamburger button — add aria-label="Menu".',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'responsive.nav.quiz',
  },
];

export const responsiveQuizzes: Quiz[] = [
  {
    id: 'responsive.mobile-first.quiz',
    lessonId: 'responsive.mobile-first',
    questions: [
      {
        id: 'responsive.mobile-first.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'Mobile-first CSS-এ media query সাধারণত কোনটি ব্যবহার করে?', en: 'Mobile-first CSS typically uses which media query?' },
        options: [
          { bn: 'max-width', en: 'max-width' },
          { bn: 'min-width', en: 'min-width' },
          { bn: 'max-height', en: 'max-height' },
          { bn: 'orientation', en: 'orientation' },
        ],
        answer: 1,
        explanation: { bn: 'Mobile-first-এ min-width দিয়ে বড় পর্দার জন্য style যোগ করা হয়।', en: 'Mobile-first adds styles for larger screens using min-width.' },
        difficulty: 'easy',
      },
    ],
  },
  {
    id: 'responsive.fluid.quiz',
    lessonId: 'responsive.fluid',
    questions: [
      {
        id: 'responsive.fluid.quiz.q1',
        type: 'true_false',
        prompt: { bn: 'সর্বত্র fixed px width দিলে সেটি সবচেয়ে responsive হয়।', en: 'Using fixed px widths everywhere makes a layout most responsive.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: false,
        explanation: { bn: 'Fluid মান (%, fr, min/max) অনেক বেশি responsive।', en: 'Fluid values (%, fr, min/max) are far more responsive.' },
        difficulty: 'easy',
      },
    ],
  },
  {
    id: 'responsive.images-typography.quiz',
    lessonId: 'responsive.images-typography',
    questions: [
      {
        id: 'responsive.images-typography.quiz.q1',
        type: 'fill_in_the_blank',
        prompt: { bn: 'ছবিকে container-এর বাইরে যেতে না দিতে কোন property? (নাম লিখুন)', en: 'Which property keeps an image within its container? (name only)' },
        options: [],
        answer: 'max-width',
        explanation: { bn: 'max-width: 100% ছবিকে container-এর ভেতরে রাখে।', en: 'max-width: 100% keeps the image within its container.' },
        difficulty: 'medium',
      },
    ],
  },
  {
    id: 'responsive.nav.quiz',
    lessonId: 'responsive.nav',
    questions: [
      {
        id: 'responsive.nav.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'ছোট পর্দায় সাধারণত কোন প্যাটার্নে menu লুকানো হয়?', en: 'On small screens, menus are usually hidden behind which pattern?' },
        options: [
          { bn: 'Carousel', en: 'Carousel' },
          { bn: 'Hamburger', en: 'Hamburger' },
          { bn: 'Accordion table', en: 'Accordion table' },
          { bn: 'Tooltip', en: 'Tooltip' },
        ],
        answer: 1,
        explanation: { bn: '"Hamburger" আইকনে menu ভাঁজ করে রাখা হয়।', en: 'The menu is collapsed behind a "hamburger" icon.' },
        difficulty: 'medium',
      },
    ],
  },
];
