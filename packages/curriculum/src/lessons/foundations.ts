import type { Lesson } from '@devora/shared';

export const foundationsLessons: Lesson[] = [
  {
    id: 'foundations.how-web-works',
    moduleId: 'developer-foundations',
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
  },
];
