import type { Exercise, Lesson, Quiz } from '@devora/shared';

export const javascriptLessons: Lesson[] = [
  {
    id: 'javascript.array-map',
    moduleId: 'javascript',
    slug: 'array-map',
    title: { bn: 'JavaScript Array.map()', en: 'JavaScript Array.map()' },
    order: 10,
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
      basicExample: [
        'const numbers = [1, 2, 3];',
        'const doubled = numbers.map((n) => n * 2);',
        '// doubled -> [2, 4, 6]',
      ].join('\n'),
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
];

export const javascriptExercises: Exercise[] = [
  {
    id: 'javascript.array-map.ex1',
    lessonId: 'javascript.array-map',
    type: 'coding',
    prompt: {
      bn: 'prices array-এর প্রতিটি দামে 10% VAT যোগ করে নতুন array বানান map() দিয়ে।',
      en: 'Use map() to add 10% VAT to every price in the prices array and return a new array.',
    },
    starterCode: ['const prices = [100, 200, 300];', '', '// TODO: return prices with 10% VAT added'].join(
      '\n',
    ),
    solution: ['const prices = [100, 200, 300];', '', 'const withVat = prices.map((p) => p * 1.1);'].join(
      '\n',
    ),
    hints: [
      {
        bn: 'map() প্রতিটি item-এর জন্য একটা function চালায় — সেখানে কী return করবেন ভাবুন।',
        en: 'map() runs a function per item — think about what you should return.',
      },
      {
        bn: '10% যোগ করা মানে দামকে 1.1 দিয়ে গুণ করা।',
        en: 'Adding 10% means multiplying the price by 1.1.',
      },
      {
        bn: 'prices.map((p) => p * 1.1) — এটাই পুরো উত্তর।',
        en: 'prices.map((p) => p * 1.1) — that is the full answer.',
      },
    ],
    difficulty: 'easy',
  },
];

export const javascriptQuizzes: Quiz[] = [
  {
    id: 'javascript.array-map.quiz',
    lessonId: 'javascript.array-map',
    questions: [
      {
        id: 'javascript.array-map.quiz.q1',
        type: 'predict_output',
        prompt: {
          bn: 'নিচের কোডের output কী হবে?',
          en: 'What is the output of the following code?',
        },
        code: 'console.log([1, 2, 3].map((n) => n + 1));',
        options: [
          { bn: '[1, 2, 3]', en: '[1, 2, 3]' },
          { bn: '[2, 3, 4]', en: '[2, 3, 4]' },
          { bn: '[1, 2, 3, 4]', en: '[1, 2, 3, 4]' },
          { bn: 'undefined', en: 'undefined' },
        ],
        answer: 1,
        explanation: {
          bn: 'map() প্রতিটি item-এ 1 যোগ করে নতুন array [2, 3, 4] বানায়।',
          en: 'map() adds 1 to each item, producing a new array [2, 3, 4].',
        },
        difficulty: 'easy',
      },
      {
        id: 'javascript.array-map.quiz.q2',
        type: 'true_false',
        prompt: {
          bn: 'map() মূল array পরিবর্তন করে দেয়।',
          en: 'map() mutates the original array.',
        },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: false,
        explanation: {
          bn: 'map() মূল array অপরিবর্তিত রেখে একটি নতুন array ফেরত দেয়।',
          en: 'map() leaves the original array untouched and returns a new array.',
        },
        difficulty: 'easy',
      },
    ],
  },
];
