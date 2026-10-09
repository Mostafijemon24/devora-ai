import type { Exercise, Lesson, Quiz } from '@devora/shared';

const MODULE = 'mobile-navigation';

/**
 * Level 28 — Mobile Navigation (skill: mobile).
 *
 * Prerequisites: Levels 15 (Routing), 27 (Mobile Development). Covers navigation
 * with Expo Router: what it is, stack navigation, tab navigation, route params,
 * navigating programmatically, nested layouts + route groups, and deep linking.
 *
 * Accuracy notes: examples use EXACTLY the APIs this project's app uses — Expo
 * Router's file-based routing under app/, <Stack>/<Stack.Screen>, <Tabs>/
 * <Tabs.Screen>, route groups like (tabs)/(auth), dynamic [slug] segments,
 * useLocalSearchParams, <Link>, and the imperative router (router.push /
 * router.replace / router.back). Expo Router is built on React Navigation but
 * uses file-based routes, NOT the manual navigator-config/navigation.navigate
 * API — the two are not interchangeable.
 *
 * Natural Bangla; technical terms (Expo Router, Stack, Tabs, route group,
 * params, useLocalSearchParams, Link, router, deep linking) stay in English.
 */
export const mobileNavigationLessons: Lesson[] = [
  {
    id: 'nav.whatis',
    moduleId: MODULE,
    slug: 'navigation-with-expo-router',
    title: { bn: 'Expo Router দিয়ে Navigation', en: 'Navigation with Expo Router' },
    order: 0,
    difficulty: 'medium',
    estimatedMinutes: 18,
    content: {
      definition: {
        bn: 'Expo Router হলো একটি file-based navigation ব্যবস্থা: app/ ডিরেক্টরির ফাইল-কাঠামোই আপনার screen ও route নির্ধারণ করে (ঠিক Next.js App Router-এর ধারণার মতো, কিন্তু mobile-এর জন্য)। এটি React Navigation-এর উপর তৈরি, তাই stack/tab-এর মতো native navigation প্যাটার্ন পাওয়া যায়, কিন্তু route লেখা হয় ফাইল দিয়ে, হাতে-লেখা navigator-config দিয়ে নয়। (এই Devora অ্যাপ Expo Router ব্যবহার করে।)',
        en: 'Expo Router is a file-based navigation system: the file structure under app/ defines your screens and routes (much like the Next.js App Router concept, but for mobile). It is built on React Navigation, so you get native navigation patterns like stack/tab, but routes are expressed with files, not a hand-written navigator config. (This Devora app uses Expo Router.)',
      },
      motivation: {
        bn: 'file-based routing route আর কোডের অবস্থান মিলিয়ে দেয় — একটি নতুন ফাইল মানেই একটি নতুন screen, আলাদা করে route-config রক্ষণাবেক্ষণের দরকার নেই। এটি navigation সহজ, অনুমানযোগ্য ও স্কেলযোগ্য করে, এবং deep linking প্রায় বিনামূল্যে দেয়।',
        en: 'File-based routing maps routes to code location — a new file means a new screen, with no separate route config to maintain. This makes navigation simple, predictable and scalable, and gives deep linking almost for free.',
      },
      analogy: {
        bn: 'Expo Router-এর app/ ফোল্ডার হলো একটি ভবনের তলা-নকশা: প্রতিটি ঘর (ফাইল) একটি screen ও তার ঠিকানা (route)। নতুন ঘর বানালেই (ফাইল যোগ) নতুন গন্তব্য তৈরি হয়; আলাদা করে ঠিকানা-তালিকা হালনাগাদ করতে হয় না।',
        en: 'Expo Router’s app/ folder is like a building’s floor plan: each room (file) is a screen and its address (route). Building a new room (adding a file) creates a new destination; you do not update a separate address list.',
      },
      syntax: [
        '// Expo Router: ফাইল-কাঠামোই route (এই অ্যাপের মতো)',
        'app/',
        '  _layout.tsx         // navigator (Stack/Tabs)',
        '  (tabs)/             // route group',
        '    index.tsx         // "/" (Home tab)',
        '  lesson/[slug].tsx   // "/lesson/:slug" (dynamic)',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'Expo Router-এ React Navigation-এর হাতে-লেখা navigator-config ও navigation.navigate("ScreenName") প্যাটার্ন ব্যবহার করার চেষ্টা। Expo Router file-based; route-এ যান Link/router দিয়ে।',
          en: 'Trying to use React Navigation’s hand-written navigator config and navigation.navigate("ScreenName") pattern in Expo Router. Expo Router is file-based; navigate to routes with Link/router.',
        },
        {
          bn: 'screen ফাইল app/ ডিরেক্টরির বাইরে রাখা। route হওয়ার জন্য ফাইল অবশ্যই app/ (এই অ্যাপে src/app/)-এর ভেতরে থাকতে হবে।',
          en: 'Placing screen files outside the app/ directory. To become a route, a file must live inside app/ (src/app/ in this app).',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'nav.whatis.quiz',
  },
  {
    id: 'nav.stack',
    moduleId: MODULE,
    slug: 'stack-navigation',
    title: { bn: 'Stack Navigation', en: 'Stack Navigation' },
    order: 1,
    difficulty: 'medium',
    estimatedMinutes: 22,
    content: {
      definition: {
        bn: 'stack navigation screen-গুলোকে একটি স্তূপের (stack) মতো সাজায়: নতুন screen-এ গেলে সেটি উপরে "push" হয়, back করলে উপরেরটি সরে আগেরটি ফেরে। Expo Router-এ একটি _layout.tsx-এ <Stack> রাখা হয়, আর প্রতিটি screen স্বয়ংক্রিয়ভাবে stack-এর অংশ; <Stack.Screen> দিয়ে নির্দিষ্ট screen-এর option (header, title) দেওয়া যায়।',
        en: 'Stack navigation arranges screens like a stack: going to a new screen "pushes" it on top, and going back pops the top to reveal the previous one. In Expo Router you put a <Stack> in a _layout.tsx, and each screen is automatically part of the stack; <Stack.Screen> sets options (header, title) for a specific screen.',
      },
      motivation: {
        bn: 'stack হলো mobile navigation-এর সবচেয়ে মৌলিক প্যাটার্ন — তালিকা → বিস্তারিত → আরও বিস্তারিত, এবং back দিয়ে ফেরা। এই "push/back" মানসিক মডেল না বুঝলে navigation ও history বিভ্রান্তিকর হয়। Expo Router এটি ফাইল-কাঠামো থেকেই স্বয়ংক্রিয়ভাবে দেয়।',
        en: 'The stack is the most fundamental pattern of mobile navigation — list → detail → more detail, and back to return. Without the "push/back" mental model, navigation and history become confusing. Expo Router provides it automatically from the file structure.',
      },
      analogy: {
        bn: 'stack হলো হাতে ধরা একতাড়া কার্ড: নতুন কার্ড উপরে রাখা (push), আর উপরেরটি সরালে (back) নিচেরটি দেখা যায়। আপনি সবসময় সবচেয়ে উপরের কার্ডটিই (current screen) দেখেন।',
        en: 'A stack is like a held deck of cards: a new card is placed on top (push), and removing the top (back) reveals the one beneath. You always see the topmost card (the current screen).',
      },
      syntax: [
        '// app/_layout.tsx — Stack navigator (এই অ্যাপের মতো)',
        'import { Stack } from "expo-router";',
        '',
        'export default function Layout() {',
        '  return (',
        '    <Stack>',
        '      <Stack.Screen name="lesson/[slug]" options={{ headerShown: true }} />',
        '    </Stack>',
        '  );',
        '}',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'প্রতিটি screen-এ আলাদা করে back বোতাম হাতে বানানো। Stack স্বয়ংক্রিয়ভাবে back/history সামলায়; শুধু option দিয়ে header নিয়ন্ত্রণ করুন।',
          en: 'Hand-building a back button on every screen. The Stack handles back/history automatically; just control the header via options.',
        },
        {
          bn: 'protected পৃষ্ঠায় যাওয়ার সময় push ব্যবহার করে, পরে login-এ ফেরত এলে stack-এ পুরোনো protected screen রয়ে যাওয়া। প্রয়োজনে replace ব্যবহার করুন (পরের পাঠ দেখুন)।',
          en: 'Using push to go to a protected page, leaving an old protected screen in the stack when you later return to login. Use replace when appropriate (see the next lesson).',
        },
      ],
    },
    exerciseIds: ['nav.stack.ex1'],
    quizId: 'nav.stack.quiz',
  },
  {
    id: 'nav.tabs',
    moduleId: MODULE,
    slug: 'tab-navigation-and-groups',
    title: { bn: 'Tab Navigation ও Group', en: 'Tab Navigation and Groups' },
    order: 2,
    difficulty: 'medium',
    estimatedMinutes: 22,
    content: {
      definition: {
        bn: 'tab navigation নিচে (বা উপরে) কয়েকটি top-level section দেখায় যেগুলোর মধ্যে user সরাসরি switch করতে পারে (Home, Learn, Practice...)। Expo Router-এ এটি করা হয় একটি route group ফোল্ডার, যেমন (tabs)/, যার _layout.tsx-এ <Tabs> থাকে; প্রতিটি <Tabs.Screen> একটি tab। বন্ধনী-নামের group (parentheses) URL-এ অংশ যোগ করে না — এটি শুধু সংগঠনের জন্য।',
        en: 'Tab navigation shows a few top-level sections at the bottom (or top) between which the user can switch directly (Home, Learn, Practice...). In Expo Router this is done with a route group folder like (tabs)/, whose _layout.tsx holds a <Tabs>; each <Tabs.Screen> is a tab. A parenthesised group name adds no segment to the URL — it is purely for organisation.',
      },
      motivation: {
        bn: 'tab অ্যাপের প্রধান বিভাগগুলোতে এক-ট্যাপে পৌঁছানো দেয়, যা mobile-এ প্রত্যাশিত ও স্বাভাবিক। route group (parentheses) দিয়ে আপনি URL-কে পরিষ্কার রেখে ফাইলগুলো যুক্তিসঙ্গতভাবে সাজাতে পারেন (যেমন auth/onboarding/tabs আলাদা গুচ্ছ)।',
        en: 'Tabs give one-tap access to the app’s main sections, which is expected and natural on mobile. Route groups (parentheses) let you organise files logically while keeping the URL clean (e.g. separate auth/onboarding/tabs clusters).',
      },
      analogy: {
        bn: 'tab হলো একটি টিভির রিমোটের প্রিসেট বোতাম: এক চাপে পছন্দের চ্যানেলে (section)। route group হলো পেছনের তাকে চ্যানেলগুলোকে বিষয়-অনুযায়ী গুছিয়ে রাখা — দর্শক (URL) সেই গোছানো নাম দেখে না, শুধু চ্যানেল পায়।',
        en: 'Tabs are like the preset buttons on a TV remote: one press to your favourite channel (section). A route group is organising those channels by topic on a back shelf — the viewer (URL) does not see that organising name, just gets the channel.',
      },
      syntax: [
        '// app/(tabs)/_layout.tsx — Tabs navigator (এই অ্যাপের মতো)',
        'import { Tabs } from "expo-router";',
        '',
        'export default function TabsLayout() {',
        '  return (',
        '    <Tabs>',
        '      <Tabs.Screen name="index" options={{ title: "Home" }} />',
        '      <Tabs.Screen name="learn" options={{ title: "Learn" }} />',
        '    </Tabs>',
        '  );',
        '}',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'ধরে নেওয়া (tabs)-এর মতো group-নাম URL/route path-এ যোগ হয়। বন্ধনী-group শুধু সংগঠনের জন্য; এটি কোনো URL segment তৈরি করে না।',
          en: 'Assuming a group name like (tabs) is added to the URL/route path. A parenthesised group is only for organisation; it creates no URL segment.',
        },
        {
          bn: 'একটি screen-কে tab বানাতে আলাদা করে config রেজিস্টার করতে চাওয়া। (tabs)/ group-এর ভেতরে ফাইল রাখলেই তা স্বয়ংক্রিয়ভাবে একটি tab।',
          en: 'Trying to register config separately to make a screen a tab. Placing the file inside the (tabs)/ group makes it a tab automatically.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'nav.tabs.quiz',
  },
  {
    id: 'nav.params',
    moduleId: MODULE,
    slug: 'route-params',
    title: { bn: 'Route Params', en: 'Route Params' },
    order: 3,
    difficulty: 'hard',
    estimatedMinutes: 24,
    content: {
      definition: {
        bn: 'dynamic route দিয়ে একই screen বিভিন্ন ডেটার জন্য পুনর্ব্যবহার করা যায় — Expo Router-এ এটি লেখা হয় bracket ফাইল দিয়ে, যেমন lesson/[slug].tsx। screen-এর ভেতরে সেই param পড়া হয় useLocalSearchParams hook দিয়ে: const { slug } = useLocalSearchParams<{ slug: string }>()।',
        en: 'A dynamic route lets one screen be reused for different data — in Expo Router this is written with a bracket file, e.g. lesson/[slug].tsx. Inside the screen you read that param with the useLocalSearchParams hook: const { slug } = useLocalSearchParams<{ slug: string }>().',
      },
      motivation: {
        bn: 'প্রতিটি lesson/product/user-এর জন্য আলাদা screen লেখা অসম্ভব; একটি dynamic screen + param দিয়ে যেকোনো আইটেম দেখানো যায়। useLocalSearchParams Expo Router-এর সঠিক উপায় — web-এর বা React Navigation-এর ভিন্ন param-API নয়।',
        en: 'Writing a separate screen for every lesson/product/user is impossible; one dynamic screen + a param can show any item. useLocalSearchParams is Expo Router’s correct way — not the web’s or React Navigation’s different param APIs.',
      },
      analogy: {
        bn: 'dynamic route হলো একটি ফাঁকা "প্রোফাইল" ফর্ম টেমপ্লেট: একই টেমপ্লেট, কিন্তু param (slug/id) বদলে ভিন্ন ব্যক্তির তথ্য ভরে যায়। useLocalSearchParams হলো "এই মুহূর্তে কোন ব্যক্তির?" সেই নম্বরটি পড়া।',
        en: 'A dynamic route is like a blank "profile" form template: the same template, but changing the param (slug/id) fills in a different person’s data. useLocalSearchParams is reading "which person right now?" — that identifier.',
      },
      syntax: [
        '// app/lesson/[slug].tsx — dynamic route (এই অ্যাপের মতো)',
        'import { useLocalSearchParams } from "expo-router";',
        '',
        'export default function LessonScreen() {',
        '  const { slug } = useLocalSearchParams<{ slug: string }>();',
        '  const lesson = getLessonBySlug(slug);',
        '  // ...',
        '}',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'React Navigation-এর মতো route.params বা props থেকে param পড়ার চেষ্টা। Expo Router-এ useLocalSearchParams hook ব্যবহার করুন।',
          en: 'Trying to read params from route.params or props like in React Navigation. In Expo Router use the useLocalSearchParams hook.',
        },
        {
          bn: 'param সবসময় উপস্থিত ধরে নেওয়া। param অনুপস্থিত/ভুল হতে পারে; ব্যবহারের আগে যাচাই করুন (যেমন slug না থাকলে একটি fallback)।',
          en: 'Assuming a param is always present. A param can be missing/wrong; validate before use (e.g. a fallback when slug is absent).',
        },
      ],
    },
    exerciseIds: ['nav.params.ex1'],
    quizId: 'nav.params.quiz',
  },
  {
    id: 'nav.navigating',
    moduleId: MODULE,
    slug: 'navigating-between-screens',
    title: { bn: 'Screen-এর মধ্যে Navigate', en: 'Navigating Between Screens' },
    order: 4,
    difficulty: 'hard',
    estimatedMinutes: 24,
    content: {
      definition: {
        bn: 'Expo Router-এ এক screen থেকে আরেকটিতে যাওয়া দুইভাবে: ঘোষণামূলকভাবে <Link href="...">, অথবা imperative ভাবে router object দিয়ে — router.push (নতুন screen stack-এ যোগ), router.replace (current screen-কে প্রতিস্থাপন, back-এ ফেরত আসে না), এবং router.back (আগের screen-এ)। href হয় route path, যেমন "/lesson/react-hooks"।',
        en: 'In Expo Router you move between screens two ways: declaratively with <Link href="...">, or imperatively with the router object — router.push (add a new screen to the stack), router.replace (replace the current screen, so back does not return to it), and router.back (go to the previous screen). The href is a route path, e.g. "/lesson/react-hooks".',
      },
      motivation: {
        bn: 'push আর replace-এর পার্থক্য navigation-এর সঠিকতার জন্য গুরুত্বপূর্ণ: login সফল হলে router.replace("/") ব্যবহার করলে user back চেপে login-এ ফিরে যেতে পারে না — ঠিক যেমন এই অ্যাপ করে। ভুল করে push করলে history-তে অবাঞ্ছিত screen জমে।',
        en: 'The difference between push and replace matters for correct navigation: on successful login, using router.replace("/") means the user cannot go "back" into login — exactly as this app does. Using push by mistake leaves unwanted screens in the history.',
      },
      analogy: {
        bn: 'push হলো বইয়ের নতুন পাতা যোগ করা (পেছনে ফিরে আগেরটা পড়া যায়); replace হলো বর্তমান পাতাটিই মুছে নতুন লেখা (পুরোনোটা আর ফেরত আসে না)। login-এর পর home-এ গেলে login পাতাটি "মুছে ফেলা"-ই ঠিক।',
        en: 'push is like adding a new page to a book (you can flip back to the previous one); replace is erasing the current page and writing anew (the old one does not return). After login, going to home should "erase" the login page.',
      },
      syntax: [
        'import { Link, router } from "expo-router";',
        '',
        '// declarative',
        '<Link href="/lesson/react-hooks">React Hooks</Link>',
        '',
        '// imperative',
        'router.push("/lesson/react-hooks");  // stack-এ যোগ',
        'router.replace("/");                 // প্রতিস্থাপন (back-এ ফিরবে না)',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'login/redirect-এর মতো ক্ষেত্রে push ব্যবহার করা যেখানে replace দরকার। তাহলে user back চেপে login/আগের অবস্থায় ফিরে যেতে পারে; এমন ক্ষেত্রে router.replace ব্যবহার করুন।',
          en: 'Using push where replace is needed, as in a login/redirect. Then the user can go back into login/the previous state; use router.replace in such cases.',
        },
        {
          bn: 'React Navigation-এর navigation.navigate("ScreenName", params) ব্যবহার করা। Expo Router-এ route path-সহ Link/router.push ব্যবহার করুন (যেমন "/lesson/react-hooks")।',
          en: 'Using React Navigation’s navigation.navigate("ScreenName", params). In Expo Router use Link/router.push with a route path (e.g. "/lesson/react-hooks").',
        },
      ],
    },
    exerciseIds: ['nav.navigating.ex1'],
    quizId: 'nav.navigating.quiz',
  },
  {
    id: 'nav.layouts',
    moduleId: MODULE,
    slug: 'nested-layouts-and-route-protection',
    title: { bn: 'Nested Layout ও Route Protection', en: 'Nested Layouts and Route Protection' },
    order: 5,
    difficulty: 'hard',
    estimatedMinutes: 26,
    content: {
      definition: {
        bn: 'Expo Router-এ navigation গঠিত হয় nested _layout.tsx ফাইল দিয়ে: একটি root _layout একটি Stack ধরে, আর তার ভেতরের (tabs)/_layout একটি Tabs ধরে — ফলে একটি tab-UI-র ভেতরে stack screen push করা যায়। route protection করা হয় layout-এ auth অবস্থা দেখে: logged-out হলে router.replace("/(auth)/login")। কিন্তু মনে রাখুন — এই client-side redirect শুধু UX; আসল নিরাপত্তা server-এ (Level 19)।',
        en: 'In Expo Router, navigation is structured with nested _layout.tsx files: a root _layout holds a Stack, and the inner (tabs)/_layout holds a Tabs — so you can push stack screens on top of a tab UI. Route protection is done in a layout by checking auth state: if logged out, router.replace("/(auth)/login"). But remember — this client-side redirect is only UX; real security is on the server (Level 19).',
      },
      motivation: {
        bn: 'nested layout বাস্তব অ্যাপের মতো জটিল navigation গড়তে দেয় (tab + stack + modal একসাথে), পুনরাবৃত্তি ছাড়া শেয়ারড shell সহ। আর layout-এ auth-gate রাখলে অননুমোদিত user protected screen দেখেন না — তবে এটি কেবল অভিজ্ঞতার জন্য; ডেটা-সুরক্ষা অবশ্যই server-এ জোরদার করতে হবে।',
        en: 'Nested layouts let you build complex, real-app navigation (tab + stack + modal together), with a shared shell and no repetition. An auth gate in a layout keeps unauthorised users from seeing protected screens — but this is for experience only; data security must still be enforced on the server.',
      },
      analogy: {
        bn: 'nested layout হলো ভবনের তলার মধ্যে ঘর, ঘরের মধ্যে আলমারি: প্রতিটি স্তরের নিজস্ব কাঠামো, কিন্তু একসাথে এক সুসংগঠিত ভবন। layout-এর auth-gate হলো লবির অভ্যর্থনা যা পরিচয়হীন দর্শনার্থীকে ভদ্রভাবে ফিরিয়ে দেয় — কিন্তু আসল ভল্ট (server) আলাদাভাবে তালাবদ্ধ।',
        en: 'Nested layouts are like rooms within a floor, and cabinets within a room: each level has its own structure, but together one organised building. A layout’s auth gate is like a lobby reception that politely turns away visitors with no ID — but the real vault (server) is locked separately.',
      },
      syntax: [
        '// root _layout.tsx-এ auth-gate (এই অ্যাপের মতো, সরলীকৃত)',
        'const segments = useSegments();',
        'useEffect(() => {',
        '  const inAuth = segments[0] === "(auth)";',
        '  if (status === "unauthenticated" && !inAuth) {',
        '    router.replace("/(auth)/login"); // UX gate; নিরাপত্তা server-এ',
        '  }',
        '}, [status, segments]);',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'client-side route protection (layout redirect)-কে যথেষ্ট নিরাপত্তা ভাবা। এটি শুধু UX; সংরক্ষিত ডেটা/কাজের অনুমতি সবসময় server-এ যাচাই করুন (Level 19)।',
          en: 'Treating client-side route protection (a layout redirect) as sufficient security. It is only UX; always verify access to protected data/actions on the server (Level 19).',
        },
        {
          bn: 'সব navigation একটি বিশাল single layout-এ ঠেসে দেওয়া। সম্পর্কিত screen-গুলোকে nested _layout/route group দিয়ে সংগঠিত করুন।',
          en: 'Cramming all navigation into one giant single layout. Organise related screens with nested _layout/route groups.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'nav.layouts.quiz',
  },
  {
    id: 'nav.deeplinking',
    moduleId: MODULE,
    slug: 'deep-linking',
    title: { bn: 'Deep Linking', en: 'Deep Linking' },
    order: 6,
    difficulty: 'hard',
    estimatedMinutes: 22,
    content: {
      definition: {
        bn: 'deep linking হলো একটি URL (যেমন devora://lesson/react-hooks বা একটি https link) সরাসরি অ্যাপের ভেতরের একটি নির্দিষ্ট screen-এ খোলা। Expo Router-এ এটি অনেকটা স্বয়ংক্রিয়: যেহেতু route-গুলো ইতিমধ্যে ফাইল-পাথের সাথে map করা, একটি link সেই পাথে সরাসরি গন্তব্যে নিয়ে যায় (app.json-এ একটি scheme সেট করা হয়)।',
        en: 'Deep linking is opening a URL (e.g. devora://lesson/react-hooks or an https link) straight to a specific screen inside the app. In Expo Router this is largely automatic: because routes already map to file paths, a link takes you directly to that path’s destination (you set a scheme in app.json).',
      },
      motivation: {
        bn: 'deep link দিয়ে notification, ইমেইল, বা শেয়ার-করা লিংক থেকে user সরাসরি সঠিক কনটেন্টে পৌঁছায় — অ্যাপ খুলে হাতে খুঁজতে হয় না। Expo Router-এর file-based route এটি প্রায় বিনামূল্যে দেয়, কারণ URL-কাঠামোই আপনার route-কাঠামো।',
        en: 'Deep links let users reach the right content directly from a notification, email, or shared link — no opening the app and searching by hand. Expo Router’s file-based routes give this almost for free, because the URL structure is your route structure.',
      },
      analogy: {
        bn: 'deep link হলো একটি বইয়ের নির্দিষ্ট পৃষ্ঠার সরাসরি বুকমার্ক: পুরো বই শুরু থেকে উল্টানোর দরকার নেই, বুকমার্কে চাপলেই ঠিক পৃষ্ঠায়। সাধারণ app-খোলা হলো শুধু মলাট খোলা; deep link হলো সরাসরি অধ্যায়ে।',
        en: 'A deep link is a direct bookmark to a specific page of a book: no need to flip from the start, tapping the bookmark lands on the exact page. Opening the app normally is just opening the cover; a deep link goes straight to the chapter.',
      },
      syntax: [
        '// app.json-এ একটি scheme (এই অ্যাপেও সেট করা)',
        '{ "expo": { "scheme": "devora" } }',
        '',
        '// route = ফাইল পাথ, তাই এই link সরাসরি screen খোলে:',
        '// devora://lesson/react-hooks  →  app/lesson/[slug].tsx (slug="react-hooks")',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'deep link-এর জন্য হাতে আলাদা URL-parsing/routing লেখা। Expo Router-এ route ইতিমধ্যে ফাইল-পাথে map করা; সাধারণত শুধু scheme সেট করাই যথেষ্ট।',
          en: 'Hand-writing separate URL-parsing/routing for deep links. In Expo Router routes already map to file paths; usually just setting the scheme suffices.',
        },
        {
          bn: 'deep link-এ আসা param বিশ্বাস করে যাচাই না করা। link থেকে আসা slug/id অবৈধ হতে পারে; ব্যবহারের আগে যাচাই ও fallback রাখুন।',
          en: 'Trusting params from a deep link without validating. A slug/id from a link may be invalid; validate and keep a fallback before use.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'nav.deeplinking.quiz',
  },
];

export const mobileNavigationExercises: Exercise[] = [
  {
    id: 'nav.stack.ex1',
    lessonId: 'nav.stack',
    type: 'fix_the_bug',
    prompt: {
      bn: 'এই কোড React Navigation-এর navigation.navigate("Lesson", { slug }) প্যাটার্ন ব্যবহার করছে, কিন্তু অ্যাপটি Expo Router ব্যবহার করে। Expo Router-এর route path-সহ router.push দিয়ে ঠিক করুন।',
      en: 'This code uses React Navigation’s navigation.navigate("Lesson", { slug }) pattern, but the app uses Expo Router. Fix it with Expo Router’s router.push using a route path.',
    },
    starterCode: [
      'function openLesson(navigation, slug) {',
      '  navigation.navigate("Lesson", { slug });',
      '}',
    ].join('\n'),
    solution: [
      'import { router } from "expo-router";',
      '',
      'function openLesson(slug) {',
      '  router.push(`/lesson/${slug}`);',
      '}',
    ].join('\n'),
    hints: [
      { bn: 'Expo Router screen-নাম নয়, route path ব্যবহার করে (ফাইল app/lesson/[slug].tsx → "/lesson/:slug")।', en: 'Expo Router uses a route path, not a screen name (file app/lesson/[slug].tsx → "/lesson/:slug").' },
      { bn: 'router.push(`/lesson/${slug}`) ব্যবহার করুন।', en: 'Use router.push(`/lesson/${slug}`).' },
    ],
    difficulty: 'hard',
  },
  {
    id: 'nav.params.ex1',
    lessonId: 'nav.params',
    type: 'fix_the_bug',
    prompt: {
      bn: 'এই Expo Router screen React Navigation-এর মতো props.route.params থেকে slug পড়ার চেষ্টা করছে — যা এখানে কাজ করে না। useLocalSearchParams hook দিয়ে ঠিক করুন।',
      en: 'This Expo Router screen tries to read slug from props.route.params like React Navigation — which does not work here. Fix it with the useLocalSearchParams hook.',
    },
    starterCode: [
      'export default function LessonScreen(props) {',
      '  const { slug } = props.route.params;',
      '  return <Lesson slug={slug} />;',
      '}',
    ].join('\n'),
    solution: [
      'import { useLocalSearchParams } from "expo-router";',
      '',
      'export default function LessonScreen() {',
      '  const { slug } = useLocalSearchParams<{ slug: string }>();',
      '  return <Lesson slug={slug} />;',
      '}',
    ].join('\n'),
    hints: [
      { bn: 'Expo Router-এ param props/route.params-এ আসে না।', en: 'In Expo Router params do not arrive via props/route.params.' },
      { bn: 'useLocalSearchParams<{ slug: string }>() দিয়ে param পড়ুন।', en: 'Read the param with useLocalSearchParams<{ slug: string }>().' },
    ],
    difficulty: 'hard',
  },
  {
    id: 'nav.navigating.ex1',
    lessonId: 'nav.navigating',
    type: 'fix_the_bug',
    prompt: {
      bn: 'login সফল হওয়ার পর এই কোড router.push("/") ব্যবহার করছে — ফলে user back চেপে login screen-এ ফিরে যেতে পারে, যা অবাঞ্ছিত। login screen-কে প্রতিস্থাপন করতে router.replace ব্যবহার করে ঠিক করুন।',
      en: 'After a successful login this code uses router.push("/") — so the user can press back and return to the login screen, which is undesirable. Fix it by using router.replace to replace the login screen.',
    },
    starterCode: [
      'async function onLogin() {',
      '  await login(email, password);',
      '  router.push("/");',
      '}',
    ].join('\n'),
    solution: [
      'async function onLogin() {',
      '  await login(email, password);',
      '  router.replace("/");',
      '}',
    ].join('\n'),
    hints: [
      { bn: 'push আগের screen (login) stack-এ রেখে দেয়, তাই back-এ ফিরে আসে।', en: 'push leaves the previous screen (login) in the stack, so back returns to it.' },
      { bn: 'router.replace("/") ব্যবহার করুন যাতে login screen প্রতিস্থাপিত হয়।', en: 'Use router.replace("/") so the login screen is replaced.' },
    ],
    difficulty: 'hard',
  },
];

export const mobileNavigationQuizzes: Quiz[] = [
  {
    id: 'nav.whatis.quiz',
    lessonId: 'nav.whatis',
    questions: [
      {
        id: 'nav.whatis.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'Expo Router-এ একটি screen/route কীভাবে সংজ্ঞায়িত হয়?', en: 'How is a screen/route defined in Expo Router?' },
        options: [
          { bn: 'একটি হাতে-লেখা navigator-config object দিয়ে', en: 'With a hand-written navigator config object' },
          { bn: 'app/ ডিরেক্টরির ফাইল-কাঠামো দিয়ে (file-based)', en: 'With the file structure under the app/ directory (file-based)' },
          { bn: 'একটি CSS ফাইল দিয়ে', en: 'With a CSS file' },
          { bn: 'একটি ডেটাবেজ টেবিল দিয়ে', en: 'With a database table' },
        ],
        answer: 1,
        explanation: {
          bn: 'Expo Router file-based: app/-এর ফাইল-কাঠামোই screen ও route নির্ধারণ করে।',
          en: 'Expo Router is file-based: the file structure under app/ defines screens and routes.',
        },
        difficulty: 'medium',
      },
      {
        id: 'nav.whatis.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'Expo Router React Navigation-এর উপর তৈরি, কিন্তু route হাতে-লেখা config নয়, ফাইল দিয়ে প্রকাশ করা হয়।', en: 'Expo Router is built on React Navigation, but routes are expressed with files rather than a hand-written config.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: true,
        explanation: {
          bn: 'Expo Router native navigation (React Navigation) ব্যবহার করে, কিন্তু file-based route দিয়ে।',
          en: 'Expo Router uses native navigation (React Navigation) but via file-based routes.',
        },
        difficulty: 'medium',
      },
    ],
  },
  {
    id: 'nav.stack.quiz',
    lessonId: 'nav.stack',
    questions: [
      {
        id: 'nav.stack.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'stack navigation-এ নতুন screen-এ গেলে কী ঘটে?', en: 'In stack navigation, what happens when you go to a new screen?' },
        options: [
          { bn: 'আগের সব screen মুছে যায়', en: 'All previous screens are deleted' },
          { bn: 'নতুন screen উপরে push হয়; back করলে আগেরটি ফেরে', en: 'The new screen is pushed on top; back reveals the previous one' },
          { bn: 'অ্যাপ বন্ধ হয়', en: 'The app closes' },
          { bn: 'কিছুই হয় না', en: 'Nothing happens' },
        ],
        answer: 1,
        explanation: {
          bn: 'stack screen-গুলো স্তূপ করে; push উপরে যোগ করে, back উপরেরটি সরায়।',
          en: 'A stack piles screens; push adds on top, back pops the top.',
        },
        difficulty: 'medium',
      },
      {
        id: 'nav.stack.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'Expo Router-এ Stack স্বয়ংক্রিয়ভাবে back/history সামলায়; প্রতিটি screen-এ হাতে back বোতাম বানাতে হয় না।', en: 'In Expo Router the Stack handles back/history automatically; you need not hand-build a back button on every screen.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: true,
        explanation: {
          bn: 'Stack navigator back ও history নিজেই সামলায়; option দিয়ে header নিয়ন্ত্রণ করা যায়।',
          en: 'The Stack navigator handles back and history itself; the header is controlled via options.',
        },
        difficulty: 'medium',
      },
    ],
  },
  {
    id: 'nav.tabs.quiz',
    lessonId: 'nav.tabs',
    questions: [
      {
        id: 'nav.tabs.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'Expo Router-এ (tabs)-এর মতো একটি বন্ধনী-group-নাম URL-এ কী করে?', en: 'In Expo Router, what does a parenthesised group name like (tabs) do to the URL?' },
        options: [
          { bn: 'URL-এ "/tabs" segment যোগ করে', en: 'Adds a "/tabs" segment to the URL' },
          { bn: 'URL-এ কোনো segment যোগ করে না; এটি শুধু সংগঠনের জন্য', en: 'Adds no segment to the URL; it is only for organisation' },
          { bn: 'URL সম্পূর্ণ মুছে দেয়', en: 'Erases the URL entirely' },
          { bn: 'route অকার্যকর করে', en: 'Disables the route' },
        ],
        answer: 1,
        explanation: {
          bn: 'বন্ধনী-group শুধু ফাইল সংগঠনের জন্য; এটি URL path-এ অংশ যোগ করে না।',
          en: 'A parenthesised group is only for organising files; it adds no segment to the URL path.',
        },
        difficulty: 'medium',
      },
      {
        id: 'nav.tabs.quiz.q2',
        type: 'multiple_choice',
        prompt: { bn: 'Expo Router-এ tab navigation সেট করতে কী ব্যবহার হয়?', en: 'What is used to set up tab navigation in Expo Router?' },
        options: [
          { bn: 'একটি group ফোল্ডারের _layout-এ <Tabs> ও <Tabs.Screen>', en: 'A <Tabs> with <Tabs.Screen> in a group folder’s _layout' },
          { bn: 'একটি .css ফাইল', en: 'A .css file' },
          { bn: 'একটি ডেটাবেজ টেবিল', en: 'A database table' },
          { bn: 'tab সম্ভব নয়', en: 'Tabs are not possible' },
        ],
        answer: 0,
        explanation: {
          bn: '(tabs)/_layout.tsx-এ <Tabs> রেখে প্রতিটি <Tabs.Screen> একটি tab হয়।',
          en: 'Putting <Tabs> in (tabs)/_layout.tsx makes each <Tabs.Screen> a tab.',
        },
        difficulty: 'medium',
      },
    ],
  },
  {
    id: 'nav.params.quiz',
    lessonId: 'nav.params',
    questions: [
      {
        id: 'nav.params.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'Expo Router-এ একটি dynamic route-এর param কীভাবে পড়া হয়?', en: 'How is a dynamic route’s param read in Expo Router?' },
        options: [
          { bn: 'props.route.params দিয়ে', en: 'Via props.route.params' },
          { bn: 'useLocalSearchParams hook দিয়ে', en: 'Via the useLocalSearchParams hook' },
          { bn: 'window.location দিয়ে', en: 'Via window.location' },
          { bn: 'পড়া যায় না', en: 'It cannot be read' },
        ],
        answer: 1,
        explanation: {
          bn: 'Expo Router-এ dynamic param useLocalSearchParams hook দিয়ে পড়া হয়।',
          en: 'In Expo Router a dynamic param is read with the useLocalSearchParams hook.',
        },
        difficulty: 'hard',
      },
      {
        id: 'nav.params.quiz.q2',
        type: 'multiple_choice',
        prompt: { bn: 'Expo Router-এ একটি dynamic route ফাইল কীভাবে লেখা হয়?', en: 'How is a dynamic route file written in Expo Router?' },
        options: [
          { bn: 'lesson/:slug.tsx', en: 'lesson/:slug.tsx' },
          { bn: 'lesson/[slug].tsx (bracket)', en: 'lesson/[slug].tsx (bracket)' },
          { bn: 'lesson/slug.css', en: 'lesson/slug.css' },
          { bn: 'dynamic route সম্ভব নয়', en: 'Dynamic routes are not possible' },
        ],
        answer: 1,
        explanation: {
          bn: 'bracket ফাইল, যেমন lesson/[slug].tsx, একটি dynamic segment তৈরি করে।',
          en: 'A bracket file, e.g. lesson/[slug].tsx, creates a dynamic segment.',
        },
        difficulty: 'hard',
      },
    ],
  },
  {
    id: 'nav.navigating.quiz',
    lessonId: 'nav.navigating',
    questions: [
      {
        id: 'nav.navigating.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'login সফল হওয়ার পর কোনটি ব্যবহার করলে user back চেপে login-এ ফিরতে পারবে না?', en: 'After a successful login, which one prevents the user from going back into login?' },
        options: [
          { bn: 'router.push("/")', en: 'router.push("/")' },
          { bn: 'router.replace("/")', en: 'router.replace("/")' },
          { bn: 'router.back()', en: 'router.back()' },
          { bn: 'কোনোটিই নয়', en: 'None of these' },
        ],
        answer: 1,
        explanation: {
          bn: 'router.replace current (login) screen-কে প্রতিস্থাপন করে, তাই back-এ আর ফিরে আসে না।',
          en: 'router.replace replaces the current (login) screen, so back no longer returns to it.',
        },
        difficulty: 'hard',
      },
      {
        id: 'nav.navigating.quiz.q2',
        type: 'multiple_choice',
        prompt: { bn: 'Expo Router-এ ঘোষণামূলকভাবে (declaratively) এক route-এ যেতে কী ব্যবহার হয়?', en: 'What is used to navigate declaratively to a route in Expo Router?' },
        options: [
          { bn: '<a href> ট্যাগ', en: 'An <a href> tag' },
          { bn: '<Link href="/..."> component', en: 'A <Link href="/..."> component' },
          { bn: 'navigation.navigate("Screen")', en: 'navigation.navigate("Screen")' },
          { bn: 'window.open', en: 'window.open' },
        ],
        answer: 1,
        explanation: {
          bn: 'Expo Router-এ <Link href="/..."> দিয়ে route path-এ ঘোষণামূলকভাবে navigate করা যায়।',
          en: 'In Expo Router <Link href="/..."> navigates declaratively to a route path.',
        },
        difficulty: 'hard',
      },
    ],
  },
  {
    id: 'nav.layouts.quiz',
    lessonId: 'nav.layouts',
    questions: [
      {
        id: 'nav.layouts.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'Expo Router-এ nested navigation কাঠামো কীভাবে তৈরি হয়?', en: 'How is nested navigation structure built in Expo Router?' },
        options: [
          { bn: 'একটি বিশাল single config object দিয়ে', en: 'With one giant single config object' },
          { bn: 'nested _layout.tsx ফাইল দিয়ে (root Stack, ভেতরে (tabs) Tabs ইত্যাদি)', en: 'With nested _layout.tsx files (root Stack, inner (tabs) Tabs, etc.)' },
          { bn: 'CSS দিয়ে', en: 'With CSS' },
          { bn: 'nested navigation সম্ভব নয়', en: 'Nested navigation is not possible' },
        ],
        answer: 1,
        explanation: {
          bn: 'প্রতিটি ফোল্ডারের _layout.tsx একটি navigator ধরে; এরা nest করে জটিল navigation গড়ে।',
          en: 'Each folder’s _layout.tsx holds a navigator; these nest to build complex navigation.',
        },
        difficulty: 'hard',
      },
      {
        id: 'nav.layouts.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'একটি layout-এ client-side redirect (auth-gate) যথেষ্ট নিরাপত্তা; server-এ আর access যাচাই করার দরকার নেই।', en: 'A client-side redirect (auth gate) in a layout is sufficient security; no need to verify access on the server.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: false,
        explanation: {
          bn: 'client-side redirect শুধু UX; সংরক্ষিত ডেটা/কাজের অনুমতি সবসময় server-এ যাচাই করতে হবে (Level 19)।',
          en: 'A client-side redirect is only UX; access to protected data/actions must always be verified on the server (Level 19).',
        },
        difficulty: 'hard',
      },
    ],
  },
  {
    id: 'nav.deeplinking.quiz',
    lessonId: 'nav.deeplinking',
    questions: [
      {
        id: 'nav.deeplinking.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'deep linking কী করে?', en: 'What does deep linking do?' },
        options: [
          { bn: 'অ্যাপ সম্পূর্ণ বন্ধ করে', en: 'Closes the app entirely' },
          { bn: 'একটি URL সরাসরি অ্যাপের ভেতরের একটি নির্দিষ্ট screen-এ খোলে', en: 'Opens a URL straight to a specific screen inside the app' },
          { bn: 'ডেটাবেজ মুছে ফেলে', en: 'Deletes the database' },
          { bn: 'শুধু হোম screen খোলে', en: 'Only opens the home screen' },
        ],
        answer: 1,
        explanation: {
          bn: 'deep link URL থেকে সরাসরি নির্দিষ্ট গন্তব্য screen খোলে; Expo Router-এ route=ফাইল-পাথ বলে প্রায় স্বয়ংক্রিয়।',
          en: 'A deep link opens a specific destination screen straight from a URL; in Expo Router it is nearly automatic since route = file path.',
        },
        difficulty: 'hard',
      },
      {
        id: 'nav.deeplinking.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'deep link থেকে আসা param (slug/id) যাচাই ছাড়াই বিশ্বাস করা নিরাপদ।', en: 'It is safe to trust a param (slug/id) coming from a deep link without validation.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: false,
        explanation: {
          bn: 'link-এর param অবৈধ হতে পারে; ব্যবহারের আগে যাচাই ও fallback রাখুন।',
          en: 'A link’s param can be invalid; validate and keep a fallback before use.',
        },
        difficulty: 'hard',
      },
    ],
  },
];
