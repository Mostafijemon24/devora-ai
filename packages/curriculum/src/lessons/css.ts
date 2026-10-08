import type { Exercise, Lesson, Quiz } from '@devora/shared';

const MODULE = 'css';

export const cssLessons: Lesson[] = [
  {
    id: 'css.selectors',
    moduleId: MODULE,
    slug: 'selectors-and-specificity',
    title: { bn: 'Selector ও Specificity', en: 'Selectors & Specificity' },
    order: 0,
    difficulty: 'easy',
    estimatedMinutes: 18,
    content: {
      definition: {
        bn: 'Selector বলে দেয় কোন element-এ style প্রয়োগ হবে (tag, .class, #id)। একাধিক নিয়ম দ্বন্দ্ব করলে specificity ঠিক করে কোনটি জিতবে।',
        en: 'A selector decides which elements a style applies to (tag, .class, #id). When rules conflict, specificity decides which one wins.',
      },
      motivation: {
        bn: '"আমার CSS কাজ করছে না" সমস্যার বড় কারণ specificity। এটি বুঝলে অনেক সময় বাঁচে।',
        en: 'A huge share of "my CSS isn’t working" issues come from specificity. Understanding it saves hours.',
      },
      analogy: {
        bn: 'ভোটের মতো: #id = ১০০ ভোট, .class = ১০ ভোট, tag = ১ ভোট। বেশি ভোট পাওয়া নিয়ম জেতে।',
        en: 'Like votes: #id = 100 votes, .class = 10 votes, tag = 1 vote. The rule with more votes wins.',
      },
      syntax: ['p { color: gray; }', '.note { color: blue; }', '#alert { color: red; }'].join('\n'),
      commonMistakes: [
        {
          bn: 'সব কিছু ঠিক করতে !important ব্যবহার — পরে maintain করা কঠিন হয়।',
          en: 'Reaching for !important to fix everything — it makes maintenance painful later.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'css.selectors.quiz',
  },
  {
    id: 'css.box-model',
    moduleId: MODULE,
    slug: 'the-box-model',
    title: { bn: 'Box Model', en: 'The Box Model' },
    order: 1,
    difficulty: 'easy',
    estimatedMinutes: 18,
    content: {
      definition: {
        bn: 'প্রতিটি element একটি বাক্স: ভেতর থেকে বাইরে — content, padding, border, margin। box-sizing: border-box দিলে width-এর ভেতরেই padding+border ধরা হয়।',
        en: 'Every element is a box: from inside out — content, padding, border, margin. With box-sizing: border-box, width includes padding+border.',
      },
      motivation: {
        bn: 'Layout-এর ফাঁকা জায়গা, border, মাপ — সবই box model-নির্ভর। এটি না বুঝলে spacing এলোমেলো হয়।',
        en: 'Spacing, borders and sizes in a layout all depend on the box model. Misunderstand it and spacing goes chaotic.',
      },
      analogy: {
        bn: 'একটি ছবির ফ্রেমের মতো: content = ছবি, padding = ম্যাট বোর্ড, border = ফ্রেম, margin = দেয়ালে ফ্রেমের চারপাশের ফাঁক।',
        en: 'Like a framed picture: content = photo, padding = mat board, border = frame, margin = the gap around the frame on the wall.',
      },
      syntax: ['* { box-sizing: border-box; }', '.card { padding: 16px; border: 1px solid #ddd; margin: 12px; }'].join('\n'),
      commonMistakes: [
        {
          bn: 'box-sizing না দিয়ে width:100% + padding — তখন বাক্স পর্দার বাইরে চলে যায়।',
          en: 'width:100% + padding without box-sizing — the box overflows the screen.',
        },
      ],
    },
    exerciseIds: ['css.box-model.ex1'],
    quizId: 'css.box-model.quiz',
  },
  {
    id: 'css.color-typography',
    moduleId: MODULE,
    slug: 'colors-and-typography',
    title: { bn: 'Color ও Typography', en: 'Colors & Typography' },
    order: 2,
    difficulty: 'easy',
    estimatedMinutes: 16,
    content: {
      definition: {
        bn: 'Color (hex, rgb, hsl) ও font-সম্পর্কিত property (font-family, font-size, line-height, font-weight) দিয়ে লেখার চেহারা নিয়ন্ত্রণ করা হয়।',
        en: 'Colors (hex, rgb, hsl) and font-related properties (font-family, font-size, line-height, font-weight) control how text looks.',
      },
      motivation: {
        bn: 'ভালো typography পড়া সহজ করে ও পেশাদার দেখায়। line-height ও contrast পাঠযোগ্যতার মূল চাবিকাঠি।',
        en: 'Good typography improves readability and looks professional. line-height and contrast are key to legibility.',
      },
      analogy: {
        bn: 'বইয়ের ছাপার মতো: সঠিক ফন্ট, অক্ষরের মাপ ও লাইনের ফাঁক পড়াকে আরামদায়ক করে।',
        en: 'Like book printing: the right font, letter size and line spacing make reading comfortable.',
      },
      basicExample: ['body {', '  font-family: system-ui, sans-serif;', '  font-size: 16px;', '  line-height: 1.6;', '  color: #0f172a;', '}'].join('\n'),
      commonMistakes: [
        {
          bn: 'খুব হালকা রঙে text (কম contrast) — পড়া কষ্টকর ও inaccessible।',
          en: 'Text in very light colors (low contrast) — hard to read and inaccessible.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'css.color-typography.quiz',
  },
  {
    id: 'css.flexbox',
    moduleId: MODULE,
    slug: 'flexbox',
    title: { bn: 'Flexbox', en: 'Flexbox' },
    order: 3,
    difficulty: 'medium',
    estimatedMinutes: 22,
    content: {
      definition: {
        bn: 'Flexbox হলো এক-মাত্রিক (এক সারি বা এক কলাম) layout ব্যবস্থা। parent-এ display:flex দিলে children সহজে সাজানো যায়।',
        en: 'Flexbox is a one-dimensional layout system (a single row or column). Setting display:flex on a parent lays its children out easily.',
      },
      motivation: {
        bn: 'Navbar, card সারি, button সারি — অধিকাংশ সাধারণ layout flexbox-এ কয়েক লাইনে হয়ে যায়।',
        en: 'Navbars, card rows, button rows — most common layouts take just a few lines with flexbox.',
      },
      analogy: {
        bn: 'তাকের ওপর বই সাজানোর মতো: justify-content = বাঁ/মাঝ/ডান বরাবর ফাঁক, align-items = উপর/মাঝ/নিচ বরাবর সারিবদ্ধ।',
        en: 'Like arranging books on a shelf: justify-content = spacing along the row, align-items = aligning top/middle/bottom.',
      },
      syntax: ['.row {', '  display: flex;', '  justify-content: space-between;', '  align-items: center;', '  gap: 12px;', '}'].join('\n'),
      commonMistakes: [
        {
          bn: 'justify-content ও align-items গুলিয়ে ফেলা — main axis vs cross axis মনে রাখুন।',
          en: 'Confusing justify-content with align-items — remember main axis vs cross axis.',
        },
      ],
    },
    exerciseIds: ['css.flexbox.ex1'],
    quizId: 'css.flexbox.quiz',
  },
  {
    id: 'css.grid',
    moduleId: MODULE,
    slug: 'css-grid',
    title: { bn: 'CSS Grid', en: 'CSS Grid' },
    order: 4,
    difficulty: 'medium',
    estimatedMinutes: 22,
    content: {
      definition: {
        bn: 'Grid হলো দুই-মাত্রিক (সারি ও কলাম একসাথে) layout ব্যবস্থা। grid-template-columns দিয়ে কলাম সংজ্ঞায়িত করা হয়।',
        en: 'Grid is a two-dimensional layout system (rows and columns together). grid-template-columns defines the columns.',
      },
      motivation: {
        bn: 'ড্যাশবোর্ড, গ্যালারি, জটিল পেজ layout grid দিয়ে পরিষ্কারভাবে বানানো যায় — flexbox-এর চেয়ে শক্তিশালী।',
        en: 'Dashboards, galleries and complex page layouts are cleaner with grid — more powerful than flexbox for 2D.',
      },
      analogy: {
        bn: 'দাবার বোর্ড বা Excel শিটের মতো: আগে থেকেই সারি-কলামের ঘর ঠিক করা থাকে।',
        en: 'Like a chessboard or an Excel sheet: rows and columns of cells are defined up front.',
      },
      syntax: ['.gallery {', '  display: grid;', '  grid-template-columns: repeat(3, 1fr);', '  gap: 16px;', '}'].join('\n'),
      commonMistakes: [
        {
          bn: 'এক-মাত্রিক সারির জন্য grid ব্যবহার — সেখানে flexbox সহজ। দুই-মাত্রিকে grid।',
          en: 'Using grid for a simple one-dimensional row — flexbox is simpler there. Use grid for 2D.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'css.grid.quiz',
  },
  {
    id: 'css.positioning',
    moduleId: MODULE,
    slug: 'positioning-and-zindex',
    title: { bn: 'Positioning ও z-index', en: 'Positioning & z-index' },
    order: 5,
    difficulty: 'medium',
    estimatedMinutes: 18,
    content: {
      definition: {
        bn: 'position (static, relative, absolute, fixed, sticky) element-এর অবস্থান নিয়ন্ত্রণ করে; z-index ঠিক করে কে কার ওপরে থাকবে।',
        en: 'position (static, relative, absolute, fixed, sticky) controls where an element sits; z-index controls stacking order (who is on top).',
      },
      motivation: {
        bn: 'Tooltip, modal, sticky header, badge — এসব position ছাড়া বানানো যায় না।',
        en: 'Tooltips, modals, sticky headers, badges — none of these are possible without positioning.',
      },
      analogy: {
        bn: 'টেবিলে কাগজ সাজানোর মতো: absolute = নির্দিষ্ট জায়গায় রাখা, z-index = কোন কাগজ কার ওপরে।',
        en: 'Like stacking papers on a desk: absolute = place at a fixed spot, z-index = which paper is on top.',
      },
      syntax: ['.badge {', '  position: absolute;', '  top: -8px;', '  right: -8px;', '  z-index: 10;', '}'].join('\n'),
      commonMistakes: [
        {
          bn: 'absolute element-এর জন্য parent-এ position:relative না দেওয়া — তখন ভুল জায়গায় বসে।',
          en: 'Forgetting position:relative on the parent of an absolute element — it anchors to the wrong place.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'css.positioning.quiz',
  },
  {
    id: 'css.modern-functions',
    moduleId: MODULE,
    slug: 'modern-css-and-animations',
    title: { bn: 'Modern CSS ও Animation', en: 'Modern CSS & Animations' },
    order: 6,
    difficulty: 'medium',
    estimatedMinutes: 20,
    content: {
      definition: {
        bn: 'CSS variables (--color), আধুনিক function (clamp, min, max, calc) ও transition/animation দিয়ে নমনীয় ও প্রাণবন্ত UI বানানো যায়।',
        en: 'CSS variables (--color), modern functions (clamp, min, max, calc) and transition/animation let you build flexible, lively UIs.',
      },
      motivation: {
        bn: 'clamp() দিয়ে responsive font একলাইনে হয়; variables theme বানায় সহজ; transition ছোট ছোঁয়ায় UI পেশাদার করে।',
        en: 'clamp() makes responsive fonts in one line; variables make theming easy; transitions add a professional polish.',
      },
      analogy: {
        bn: 'clamp(min, preferred, max) = থার্মোস্ট্যাটের মতো: খুব ছোট/বড় হতে দেয় না, মাঝামাঝি রাখে।',
        en: 'clamp(min, preferred, max) = like a thermostat: never too small or too big, keeps it in range.',
      },
      syntax: [
        ':root { --brand: #4f46e5; }',
        '.title { font-size: clamp(1.5rem, 4vw, 3rem); color: var(--brand); }',
        '.btn { transition: transform 0.2s ease; }',
        '.btn:hover { transform: scale(1.05); }',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'সব কিছুতে animation — অতিরিক্ত নড়াচড়া বিরক্তিকর ও কর্মক্ষমতা কমায়।',
          en: 'Animating everything — excess motion is distracting and hurts performance.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'css.modern-functions.quiz',
  },
];

export const cssExercises: Exercise[] = [
  {
    id: 'css.box-model.ex1',
    lessonId: 'css.box-model',
    type: 'fix_the_bug',
    prompt: {
      bn: 'card-টি width:100% + padding দেওয়ায় পর্দার বাইরে যাচ্ছে। এক লাইন যোগ করে ঠিক করুন।',
      en: 'The card overflows because of width:100% + padding. Add one line to fix it.',
    },
    starterCode: ['.card {', '  width: 100%;', '  padding: 24px;', '}'].join('\n'),
    solution: ['.card {', '  box-sizing: border-box;', '  width: 100%;', '  padding: 24px;', '}'].join('\n'),
    hints: [
      { bn: 'একটি property padding+border-কে width-এর ভেতরে ধরতে বলে।', en: 'One property tells the browser to include padding+border inside width.' },
      { bn: 'box-sizing: border-box যোগ করুন।', en: 'Add box-sizing: border-box.' },
    ],
    difficulty: 'easy',
  },
  {
    id: 'css.flexbox.ex1',
    lessonId: 'css.flexbox',
    type: 'coding',
    prompt: {
      bn: '.navbar-এর ভেতরের আইটেমগুলো যেন দুই প্রান্তে ছড়িয়ে থাকে ও উল্লম্বভাবে মাঝে বসে — flexbox দিয়ে লিখুন।',
      en: 'Make .navbar spread items to both ends and center them vertically, using flexbox.',
    },
    starterCode: ['.navbar {', '  /* TODO */', '}'].join('\n'),
    solution: ['.navbar {', '  display: flex;', '  justify-content: space-between;', '  align-items: center;', '}'].join('\n'),
    hints: [
      { bn: 'parent-এ display:flex দিন।', en: 'Set display:flex on the parent.' },
      { bn: 'দুই প্রান্তে ছড়াতে justify-content: space-between।', en: 'Use justify-content: space-between to push to both ends.' },
      { bn: 'উল্লম্বে মাঝে রাখতে align-items: center।', en: 'Use align-items: center to center vertically.' },
    ],
    difficulty: 'medium',
  },
];

export const cssQuizzes: Quiz[] = [
  {
    id: 'css.selectors.quiz',
    lessonId: 'css.selectors',
    questions: [
      {
        id: 'css.selectors.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'নিচের কোনটির specificity সবচেয়ে বেশি?', en: 'Which of these has the highest specificity?' },
        options: [
          { bn: 'tag selector (p)', en: 'tag selector (p)' },
          { bn: 'class (.note)', en: 'class (.note)' },
          { bn: 'id (#alert)', en: 'id (#alert)' },
          { bn: 'সব সমান', en: 'All equal' },
        ],
        answer: 2,
        explanation: { bn: 'id selector-এর specificity সবচেয়ে বেশি।', en: 'An id selector has the highest specificity.' },
        difficulty: 'easy',
      },
    ],
  },
  {
    id: 'css.box-model.quiz',
    lessonId: 'css.box-model',
    questions: [
      {
        id: 'css.box-model.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'বাক্সের বাইরের ফাঁক কোনটি?', en: 'Which creates space OUTSIDE the box?' },
        options: [
          { bn: 'padding', en: 'padding' },
          { bn: 'margin', en: 'margin' },
          { bn: 'border', en: 'border' },
          { bn: 'content', en: 'content' },
        ],
        answer: 1,
        explanation: { bn: 'margin বাক্সের বাইরের ফাঁক; padding ভেতরের।', en: 'margin is outside the box; padding is inside.' },
        difficulty: 'easy',
      },
    ],
  },
  {
    id: 'css.color-typography.quiz',
    lessonId: 'css.color-typography',
    questions: [
      {
        id: 'css.color-typography.quiz.q1',
        type: 'fill_in_the_blank',
        prompt: { bn: 'লাইনের উচ্চতা/ফাঁক নিয়ন্ত্রণের property-র নাম কী?', en: 'Which property controls the spacing between lines of text?' },
        options: [],
        answer: 'line-height',
        explanation: { bn: 'line-height লাইনের মধ্যকার ফাঁক নিয়ন্ত্রণ করে।', en: 'line-height controls the space between lines.' },
        difficulty: 'easy',
      },
    ],
  },
  {
    id: 'css.flexbox.quiz',
    lessonId: 'css.flexbox',
    questions: [
      {
        id: 'css.flexbox.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'flex container-এ main axis বরাবর আইটেম সাজাতে কোনটি?', en: 'Which aligns items along the main axis in a flex container?' },
        options: [
          { bn: 'align-items', en: 'align-items' },
          { bn: 'justify-content', en: 'justify-content' },
          { bn: 'place-self', en: 'place-self' },
          { bn: 'float', en: 'float' },
        ],
        answer: 1,
        explanation: { bn: 'justify-content main axis বরাবর কাজ করে; align-items cross axis-এ।', en: 'justify-content works along the main axis; align-items along the cross axis.' },
        difficulty: 'medium',
      },
    ],
  },
  {
    id: 'css.grid.quiz',
    lessonId: 'css.grid',
    questions: [
      {
        id: 'css.grid.quiz.q1',
        type: 'predict_output',
        prompt: { bn: 'grid-template-columns: repeat(3, 1fr) কয়টি সমান কলাম বানায়?', en: 'How many equal columns does grid-template-columns: repeat(3, 1fr) create?' },
        options: [
          { bn: '১', en: '1' },
          { bn: '২', en: '2' },
          { bn: '৩', en: '3' },
          { bn: '৬', en: '6' },
        ],
        answer: 2,
        explanation: { bn: 'repeat(3, 1fr) তিনটি সমান প্রস্থের কলাম তৈরি করে।', en: 'repeat(3, 1fr) makes three equal-width columns.' },
        difficulty: 'medium',
      },
    ],
  },
  {
    id: 'css.positioning.quiz',
    lessonId: 'css.positioning',
    questions: [
      {
        id: 'css.positioning.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'স্ক্রল করলেও উপরে আটকে থাকা header-এর জন্য কোন position?', en: 'Which position keeps a header stuck at the top while scrolling?' },
        options: [
          { bn: 'static', en: 'static' },
          { bn: 'absolute', en: 'absolute' },
          { bn: 'sticky', en: 'sticky' },
          { bn: 'relative', en: 'relative' },
        ],
        answer: 2,
        explanation: { bn: 'position: sticky স্ক্রলে উপরে আটকে রাখে।', en: 'position: sticky keeps it pinned while scrolling.' },
        difficulty: 'medium',
      },
    ],
  },
  {
    id: 'css.modern-functions.quiz',
    lessonId: 'css.modern-functions',
    questions: [
      {
        id: 'css.modern-functions.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'responsive font-size এক লাইনে করতে কোন function সবচেয়ে উপযোগী?', en: 'Which function best sets a responsive font-size in one line?' },
        options: [
          { bn: 'calc()', en: 'calc()' },
          { bn: 'clamp()', en: 'clamp()' },
          { bn: 'url()', en: 'url()' },
          { bn: 'rgb()', en: 'rgb()' },
        ],
        answer: 1,
        explanation: { bn: 'clamp(min, preferred, max) responsive মাপের জন্য আদর্শ।', en: 'clamp(min, preferred, max) is ideal for responsive sizing.' },
        difficulty: 'medium',
      },
    ],
  },
];
