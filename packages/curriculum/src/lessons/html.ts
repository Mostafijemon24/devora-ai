import type { Exercise, Lesson, Quiz } from '@devora/shared';

const MODULE = 'html';

export const htmlLessons: Lesson[] = [
  {
    id: 'html.structure',
    moduleId: MODULE,
    slug: 'html-structure-and-semantics',
    title: { bn: 'HTML কাঠামো ও Semantic ট্যাগ', en: 'HTML Structure & Semantics' },
    order: 0,
    difficulty: 'beginner',
    estimatedMinutes: 18,
    content: {
      definition: {
        bn: 'HTML দিয়ে পেজের কাঠামো তৈরি হয়। Semantic ট্যাগ (header, nav, main, section, article, footer) শুধু সাজায় না — অর্থও বোঝায় যে কোন অংশ কী।',
        en: 'HTML builds a page’s structure. Semantic tags (header, nav, main, section, article, footer) don’t just arrange content — they convey meaning about each part.',
      },
      motivation: {
        bn: 'Semantic HTML accessibility ও SEO দুটোই ভালো করে এবং কোড পড়া সহজ হয়। <div> দিয়ে সব বানানোর চেয়ে এটি অনেক professional।',
        en: 'Semantic HTML improves both accessibility and SEO and makes code easier to read. It is far more professional than building everything with <div>.',
      },
      analogy: {
        bn: 'একটি বইয়ের মতো: header = মলাট, nav = সূচিপত্র, main = মূল অধ্যায়, footer = শেষ পাতা। শুধু সাদা পাতা (div) দিয়ে বই চেনা কঠিন।',
        en: 'Like a book: header = cover, nav = table of contents, main = chapters, footer = last page. A book made of blank pages (divs) is hard to navigate.',
      },
      syntax: [
        '<!DOCTYPE html>',
        '<html lang="bn">',
        '  <head>',
        '    <meta charset="UTF-8" />',
        '    <title>আমার পেজ</title>',
        '  </head>',
        '  <body>',
        '    <header>…</header>',
        '    <main>…</main>',
        '    <footer>…</footer>',
        '  </body>',
        '</html>',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'সব কিছুর জন্য <div> ব্যবহার করা ("div soup") — meaning হারিয়ে যায়।',
          en: 'Using <div> for everything ("div soup") — meaning is lost.',
        },
        {
          bn: 'একাধিক <main> ব্যবহার — একটি পেজে একটিই <main> থাকা উচিত।',
          en: 'Using multiple <main> tags — a page should have exactly one <main>.',
        },
      ],
    },
    exerciseIds: ['html.structure.ex1'],
    quizId: 'html.structure.quiz',
  },
  {
    id: 'html.text',
    moduleId: MODULE,
    slug: 'text-headings-paragraphs',
    title: { bn: 'Heading ও Paragraph', en: 'Headings & Paragraphs' },
    order: 1,
    difficulty: 'beginner',
    estimatedMinutes: 12,
    content: {
      definition: {
        bn: '<h1>–<h6> দিয়ে শিরোনামের স্তর বোঝানো হয় (h1 সবচেয়ে গুরুত্বপূর্ণ), আর <p> দিয়ে অনুচ্ছেদ লেখা হয়।',
        en: '<h1>–<h6> express heading levels (h1 is most important), and <p> marks a paragraph of text.',
      },
      motivation: {
        bn: 'সঠিক heading স্তর screen reader ও Google-কে পেজের গঠন বোঝায়। এটি শুধু বড়-ছোট ফন্ট নয়।',
        en: 'Correct heading levels tell screen readers and Google about the page’s outline. It’s not just about font size.',
      },
      analogy: {
        bn: 'সংবাদপত্রের মতো: h1 = প্রধান শিরোনাম, h2 = বিভাগের শিরোনাম, p = খবরের বিস্তারিত।',
        en: 'Like a newspaper: h1 = main headline, h2 = section headings, p = the article body.',
      },
      basicExample: ['<h1>Devora AI</h1>', '<h2>কেন শিখবেন</h2>', '<p>সহজ ভাষায় full-stack শিখুন।</p>'].join('\n'),
      commonMistakes: [
        {
          bn: 'ফন্ট বড় দেখানোর জন্য h1 ব্যবহার করা — আকারের জন্য CSS ব্যবহার করুন, structure-এর জন্য heading।',
          en: 'Using h1 just to make text big — use CSS for size, headings for structure.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'html.text.quiz',
  },
  {
    id: 'html.links-images',
    moduleId: MODULE,
    slug: 'links-and-images',
    title: { bn: 'Link ও Image', en: 'Links & Images' },
    order: 2,
    difficulty: 'beginner',
    estimatedMinutes: 14,
    content: {
      definition: {
        bn: '<a href="…"> দিয়ে অন্য পেজ/সাইটে যাওয়ার link তৈরি হয়; <img src="…" alt="…"> দিয়ে ছবি দেখানো হয়। alt হলো ছবির লিখিত বর্ণনা।',
        en: '<a href="…"> creates a link to another page/site; <img src="…" alt="…"> shows an image. alt is a text description of the image.',
      },
      motivation: {
        bn: 'Link ছাড়া web "web" নয়। আর alt টেক্সট দৃষ্টিপ্রতিবন্ধী ব্যবহারকারী ও SEO দুটোর জন্যই জরুরি।',
        en: 'Without links the web isn’t a "web". And alt text matters for both visually-impaired users and SEO.',
      },
      analogy: {
        bn: 'Link = দরজা (অন্য ঘরে নিয়ে যায়); alt text = ছবির ক্যাপশন যা না-দেখা মানুষও "পড়তে" পারে।',
        en: 'A link = a door (takes you to another room); alt text = a caption even someone who can’t see the image can "read".',
      },
      basicExample: [
        '<a href="https://devora.ai">আমাদের সাইট</a>',
        '<img src="/logo.png" alt="Devora AI লোগো" />',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'alt বাদ দেওয়া বা alt="image" লেখা — অর্থপূর্ণ বর্ণনা দিন।',
          en: 'Omitting alt or writing alt="image" — give a meaningful description.',
        },
      ],
    },
    exerciseIds: ['html.links-images.ex1'],
    quizId: 'html.links-images.quiz',
  },
  {
    id: 'html.lists-tables',
    moduleId: MODULE,
    slug: 'lists-and-tables',
    title: { bn: 'List ও Table', en: 'Lists & Tables' },
    order: 3,
    difficulty: 'beginner',
    estimatedMinutes: 14,
    content: {
      definition: {
        bn: '<ul> ক্রমহীন তালিকা (bullet), <ol> ক্রমযুক্ত তালিকা (number), <li> প্রতিটি আইটেম। <table> সারি-কলামে data দেখায়।',
        en: '<ul> is an unordered list (bullets), <ol> an ordered list (numbers), <li> each item. <table> displays data in rows and columns.',
      },
      motivation: {
        bn: 'তালিকা ও টেবিল data-কে পরিষ্কারভাবে সাজায়। সঠিক ট্যাগ ব্যবহারে screen reader "৩টি আইটেমের তালিকা" বলে দেয়।',
        en: 'Lists and tables organize data clearly. With the right tags, a screen reader can announce "list of 3 items".',
      },
      analogy: {
        bn: 'ul = বাজারের লিস্ট, ol = রেসিপির ধাপ (ক্রম গুরুত্বপূর্ণ), table = শ্রেণির ফলাফলের চার্ট।',
        en: 'ul = a shopping list, ol = recipe steps (order matters), table = a class results chart.',
      },
      basicExample: ['<ul>', '  <li>HTML</li>', '  <li>CSS</li>', '  <li>JavaScript</li>', '</ul>'].join('\n'),
      commonMistakes: [
        {
          bn: 'পেজ layout বানাতে <table> ব্যবহার করা — layout-এর জন্য CSS Flexbox/Grid ব্যবহার করুন।',
          en: 'Using <table> for page layout — use CSS Flexbox/Grid for layout instead.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'html.lists-tables.quiz',
  },
  {
    id: 'html.forms',
    moduleId: MODULE,
    slug: 'forms-and-inputs',
    title: { bn: 'Form ও Input', en: 'Forms & Inputs' },
    order: 4,
    difficulty: 'easy',
    estimatedMinutes: 20,
    content: {
      definition: {
        bn: '<form> দিয়ে ব্যবহারকারীর কাছ থেকে তথ্য নেওয়া হয়। <input>, <textarea>, <select> হলো বিভিন্ন ঘর; <label> প্রতিটি ঘরের নাম বোঝায়।',
        en: 'A <form> collects input from users. <input>, <textarea>, <select> are the fields; <label> names each field.',
      },
      motivation: {
        bn: 'Login, signup, search, checkout — সবই form। সঠিক input type ও label ছাড়া form ব্যবহার-অযোগ্য ও inaccessible হয়।',
        en: 'Login, signup, search, checkout — all are forms. Without correct input types and labels, forms become unusable and inaccessible.',
      },
      analogy: {
        bn: 'ব্যাংকের আবেদন ফরমের মতো: প্রতিটি ঘরের পাশে নাম লেখা (label) থাকলে পূরণ করা সহজ।',
        en: 'Like a bank application form: when each box has a name beside it (a label), it is easy to fill out.',
      },
      syntax: [
        '<form>',
        '  <label for="email">ইমেইল</label>',
        '  <input id="email" type="email" required />',
        '  <button type="submit">পাঠান</button>',
        '</form>',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'label ছাড়া input — ট্যাপ-এলাকা ছোট হয় ও screen reader কিছু বলতে পারে না।',
          en: 'Inputs without labels — tap targets shrink and screen readers can’t announce them.',
        },
        {
          bn: 'সব কিছুর জন্য type="text" — email/number/password type ব্যবহার করলে কীবোর্ড ও validation উন্নত হয়।',
          en: 'Using type="text" for everything — email/number/password types improve keyboard and validation.',
        },
      ],
    },
    exerciseIds: ['html.forms.ex1'],
    quizId: 'html.forms.quiz',
  },
  {
    id: 'html.a11y-seo',
    moduleId: MODULE,
    slug: 'accessibility-and-seo',
    title: { bn: 'Accessibility ও SEO বেসিক', en: 'Accessibility & SEO Basics' },
    order: 5,
    difficulty: 'easy',
    estimatedMinutes: 16,
    content: {
      definition: {
        bn: 'Accessibility (a11y) মানে সবার — দৃষ্টি/শ্রবণ প্রতিবন্ধী সহ — ব্যবহারযোগ্য পেজ। SEO মানে search engine যেন পেজ ঠিকভাবে বোঝে ও র‍্যাংক করে।',
        en: 'Accessibility (a11y) means pages usable by everyone — including people with visual/auditory impairments. SEO means search engines can understand and rank the page.',
      },
      motivation: {
        bn: 'দুটোরই ভিত্তি একই: semantic HTML, alt text, সঠিক heading, meaningful title। ভালো a11y প্রায়ই ভালো SEO দেয়।',
        en: 'Both share the same foundation: semantic HTML, alt text, correct headings, meaningful titles. Good a11y often yields good SEO.',
      },
      analogy: {
        bn: 'র‍্যাম্প বানানোর মতো: এটি হুইলচেয়ার ব্যবহারকারীকে সাহায্য করে, আবার সবার জন্যও সুবিধাজনক।',
        en: 'Like building a ramp: it helps wheelchair users and turns out convenient for everyone.',
      },
      basicExample: [
        '<title>Devora AI — Full-Stack শেখার অ্যাপ</title>',
        '<meta name="description" content="বাংলা ও English-এ AI মেন্টরসহ full-stack শিখুন।" />',
        '<img src="/hero.png" alt="শিক্ষার্থী কোড লিখছে" />',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'রঙ দিয়েই একমাত্র তথ্য বোঝানো (যেমন শুধু লাল = ভুল) — text/icon-ও যোগ করুন।',
          en: 'Conveying information with color alone (e.g. red = error only) — add text/icons too.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'html.a11y-seo.quiz',
  },
];

export const htmlExercises: Exercise[] = [
  {
    id: 'html.structure.ex1',
    lessonId: 'html.structure',
    type: 'fix_the_bug',
    prompt: {
      bn: 'নিচের পেজে semantic ট্যাগ নেই। <div id="main"> কে সঠিক semantic ট্যাগ দিয়ে বদলান।',
      en: 'This page lacks semantic tags. Replace <div id="main"> with the correct semantic tag.',
    },
    starterCode: ['<body>', '  <div id="main">', '    <h1>স্বাগতম</h1>', '  </div>', '</body>'].join('\n'),
    solution: ['<body>', '  <main>', '    <h1>স্বাগতম</h1>', '  </main>', '</body>'].join('\n'),
    hints: [
      { bn: 'পেজের মূল কনটেন্টের জন্য একটি বিশেষ semantic ট্যাগ আছে।', en: 'There is a dedicated semantic tag for a page’s main content.' },
      { bn: 'ট্যাগটির নাম <main>।', en: 'The tag is called <main>.' },
    ],
    difficulty: 'beginner',
  },
  {
    id: 'html.links-images.ex1',
    lessonId: 'html.links-images',
    type: 'fix_the_bug',
    prompt: {
      bn: 'এই <img>-এ accessibility সমস্যা আছে। ঠিক করুন।',
      en: 'This <img> has an accessibility problem. Fix it.',
    },
    starterCode: '<img src="/team.png" />',
    solution: '<img src="/team.png" alt="আমাদের টিমের ছবি" />',
    hints: [
      { bn: 'ছবির একটি লিখিত বর্ণনা দরকার।', en: 'The image needs a text description.' },
      { bn: 'alt অ্যাট্রিবিউট যোগ করুন।', en: 'Add an alt attribute.' },
    ],
    difficulty: 'beginner',
  },
  {
    id: 'html.forms.ex1',
    lessonId: 'html.forms',
    type: 'fix_the_bug',
    prompt: {
      bn: 'ইমেইল ইনপুটটির জন্য সঠিক type ও একটি label যোগ করুন।',
      en: 'Add the correct input type and a label for the email field.',
    },
    starterCode: '<input type="text" id="email" />',
    solution: ['<label for="email">ইমেইল</label>', '<input type="email" id="email" />'].join('\n'),
    hints: [
      { bn: 'ইমেইলের জন্য একটি বিশেষ input type আছে।', en: 'There is a dedicated input type for email.' },
      { bn: 'label-এর for অ্যাট্রিবিউট input-এর id-র সাথে মেলাতে হবে।', en: 'The label’s for must match the input’s id.' },
    ],
    difficulty: 'easy',
  },
];

export const htmlQuizzes: Quiz[] = [
  {
    id: 'html.structure.quiz',
    lessonId: 'html.structure',
    questions: [
      {
        id: 'html.structure.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'একটি পেজে কয়টি <main> থাকা উচিত?', en: 'How many <main> tags should a page have?' },
        options: [
          { bn: 'যত খুশি', en: 'As many as you like' },
          { bn: 'ঠিক একটি', en: 'Exactly one' },
          { bn: 'অন্তত দুটি', en: 'At least two' },
          { bn: 'একটিও না', en: 'None' },
        ],
        answer: 1,
        explanation: { bn: 'প্রতিটি পেজে একটিই <main> থাকা উচিত।', en: 'Each page should contain exactly one <main>.' },
        difficulty: 'beginner',
      },
    ],
  },
  {
    id: 'html.text.quiz',
    lessonId: 'html.text',
    questions: [
      {
        id: 'html.text.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'সবচেয়ে গুরুত্বপূর্ণ শিরোনামের ট্যাগ কোনটি?', en: 'Which tag is the most important heading?' },
        options: [
          { bn: '<h6>', en: '<h6>' },
          { bn: '<p>', en: '<p>' },
          { bn: '<h1>', en: '<h1>' },
          { bn: '<title>', en: '<title>' },
        ],
        answer: 2,
        explanation: { bn: '<h1> সর্বোচ্চ স্তরের শিরোনাম।', en: '<h1> is the top-level heading.' },
        difficulty: 'beginner',
      },
    ],
  },
  {
    id: 'html.links-images.quiz',
    lessonId: 'html.links-images',
    questions: [
      {
        id: 'html.links-images.quiz.q1',
        type: 'fill_in_the_blank',
        prompt: { bn: 'ছবির লিখিত বর্ণনা দিতে কোন অ্যাট্রিবিউট ব্যবহার হয়? (শুধু নাম লিখুন)', en: 'Which attribute gives an image a text description? (name only)' },
        options: [],
        answer: 'alt',
        explanation: { bn: 'alt অ্যাট্রিবিউট ছবির বিকল্প লেখা দেয়।', en: 'The alt attribute provides alternative text for an image.' },
        difficulty: 'beginner',
      },
    ],
  },
  {
    id: 'html.lists-tables.quiz',
    lessonId: 'html.lists-tables',
    questions: [
      {
        id: 'html.lists-tables.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'ক্রম গুরুত্বপূর্ণ এমন তালিকার জন্য কোন ট্যাগ?', en: 'Which tag is for a list where order matters?' },
        options: [
          { bn: '<ul>', en: '<ul>' },
          { bn: '<ol>', en: '<ol>' },
          { bn: '<dl>', en: '<dl>' },
          { bn: '<table>', en: '<table>' },
        ],
        answer: 1,
        explanation: { bn: '<ol> (ordered list) ক্রমযুক্ত তালিকার জন্য।', en: '<ol> (ordered list) is for ordered items.' },
        difficulty: 'beginner',
      },
    ],
  },
  {
    id: 'html.forms.quiz',
    lessonId: 'html.forms',
    questions: [
      {
        id: 'html.forms.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'ইমেইল নেওয়ার জন্য সবচেয়ে ভালো input type কোনটি?', en: 'What is the best input type for collecting an email?' },
        options: [
          { bn: 'type="text"', en: 'type="text"' },
          { bn: 'type="email"', en: 'type="email"' },
          { bn: 'type="name"', en: 'type="name"' },
          { bn: 'type="mail"', en: 'type="mail"' },
        ],
        answer: 1,
        explanation: { bn: 'type="email" উপযুক্ত কীবোর্ড ও বিল্ট-ইন validation দেয়।', en: 'type="email" gives a suitable keyboard and built-in validation.' },
        difficulty: 'easy',
      },
    ],
  },
  {
    id: 'html.a11y-seo.quiz',
    lessonId: 'html.a11y-seo',
    questions: [
      {
        id: 'html.a11y-seo.quiz.q1',
        type: 'true_false',
        prompt: { bn: 'শুধু রঙ দিয়ে error বোঝানো যথেষ্ট।', en: 'Using color alone to indicate an error is sufficient.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: false,
        explanation: { bn: 'রঙের সাথে text/icon-ও দিন, নইলে বর্ণান্ধ ব্যবহারকারী বুঝবে না।', en: 'Pair color with text/icons, otherwise color-blind users miss it.' },
        difficulty: 'easy',
      },
    ],
  },
];
