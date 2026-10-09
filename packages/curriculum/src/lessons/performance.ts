import type { Exercise, Lesson, Quiz } from '@devora/shared';

const MODULE = 'performance';

/**
 * Level 24 — Performance (skill: quality).
 *
 * Prerequisites: Levels 12-14 (React), 18 (Server State), 23 (Testing). Core
 * message: measure before optimizing. Covers profiling/measuring, avoiding
 * unnecessary React re-renders (and when NOT to memoize), large-list
 * virtualization, network/data performance (caching, pagination, overfetching),
 * images/assets/bundle size, perceived performance, and premature-optimization
 * trade-offs.
 *
 * Accuracy notes: rendering examples use React (React.memo / useMemo /
 * useCallback) and list examples use React Native's FlatList — the project's
 * real stack (Expo + React Native + TanStack Query). APIs are labelled.
 *
 * Natural Bangla; technical terms (performance, profile, re-render, memo,
 * virtualization, FlatList, pagination, bundle, caching) stay in English.
 */
export const performanceLessons: Lesson[] = [
  {
    id: 'perf.measure',
    moduleId: MODULE,
    slug: 'measure-before-you-optimize',
    title: { bn: 'Optimize করার আগে মাপুন', en: 'Measure Before You Optimize' },
    order: 0,
    difficulty: 'medium',
    estimatedMinutes: 20,
    content: {
      definition: {
        bn: 'performance কাজের প্রথম নিয়ম: অনুমান নয়, মাপা। কোথায় আসল ধীরগতি তা profiler/measurement দিয়ে খুঁজে বের করুন, তারপর সেই নির্দিষ্ট bottleneck ঠিক করুন, এবং পরিবর্তনের পর আবার মেপে নিশ্চিত হন আসলেই উন্নতি হয়েছে। মাপা ছাড়া optimization প্রায়ই ভুল জায়গায় শ্রম ও নতুন বাগ ডেকে আনে।',
        en: 'The first rule of performance work: measure, do not guess. Use a profiler/measurement to find where the real slowness is, then fix that specific bottleneck, and measure again after the change to confirm it actually improved. Optimizing without measuring usually wastes effort in the wrong place and invites new bugs.',
      },
      motivation: {
        bn: 'ডেভেলপাররা প্রায়ই "এটা ধীর মনে হয়" বলে অনুমানে optimize করে — কিন্তু আসল bottleneck সাধারণত অন্য কোথাও। পরিমাপ ভিত্তিক কাজ সময় বাঁচায়, কোড অকারণে জটিল হওয়া থেকে রক্ষা করে, এবং প্রমাণ দেয় যে পরিবর্তন সত্যিই কাজ করেছে।',
        en: 'Developers often optimize on a hunch — "this feels slow" — but the real bottleneck is usually elsewhere. Measurement-driven work saves time, prevents needlessly complex code, and proves that a change actually helped.',
      },
      analogy: {
        bn: 'এটি ডাক্তারের মতো: উপসর্গ শুনেই অস্ত্রোপচার করা হয় না; আগে পরীক্ষা (measure) করে আসল সমস্যা নির্ণয়, তারপর চিকিৎসা, তারপর ফলো-আপে উন্নতি যাচাই। ভুল নির্ণয়ে চিকিৎসা ক্ষতিকর।',
        en: 'It is like a doctor: you do not operate on symptoms alone; first run tests (measure) to diagnose the real problem, then treat, then verify improvement at follow-up. Treating a wrong diagnosis is harmful.',
      },
      syntax: [
        '// সহজ পরিমাপ: কোন অংশ কত সময় নেয়',
        'const t0 = performance.now();',
        'doExpensiveWork();',
        'console.log("took", performance.now() - t0, "ms");',
        '',
        '// React DevTools Profiler / React Native Perf monitor দিয়ে re-render মাপুন',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'না মেপে অনুমানে optimize করা। আসল bottleneck সাধারণত আপনি যা ভাবছেন তা নয়; আগে profiler দিয়ে মাপুন।',
          en: 'Optimizing on a guess without measuring. The real bottleneck is usually not what you think; measure with a profiler first.',
        },
        {
          bn: 'পরিবর্তনের পর আবার না মেপেই "দ্রুত হয়েছে" ধরে নেওয়া। পরিমাপ দিয়ে উন্নতি (বা অবনতি) যাচাই করুন।',
          en: 'Assuming "it got faster" without re-measuring. Verify the improvement (or regression) with measurement.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'perf.measure.quiz',
  },
  {
    id: 'perf.rendering',
    moduleId: MODULE,
    slug: 'avoiding-unnecessary-re-renders',
    title: { bn: 'অপ্রয়োজনীয় Re-render এড়ানো', en: 'Avoiding Unnecessary Re-renders' },
    order: 1,
    difficulty: 'hard',
    estimatedMinutes: 26,
    content: {
      definition: {
        bn: 'React একটি component পুনরায় render করে যখন তার state/props বদলায়। কখনো অপ্রয়োজনীয় re-render UI ধীর করে — বিশেষত ভারী component বা বড় tree-তে। এগুলো কমানো যায়: React.memo (একই props-এ child-কে re-render না করা), useMemo (ব্যয়বহুল হিসাব cache), useCallback (function-এর পরিচয় স্থির রাখা)। তবে এগুলো শুধু মেপে প্রমাণিত সমস্যায় ব্যবহার করুন।',
        en: 'React re-renders a component when its state/props change. Sometimes unnecessary re-renders slow the UI — especially heavy components or large trees. You can reduce them with React.memo (skip re-rendering a child with the same props), useMemo (cache an expensive computation), and useCallback (keep a function’s identity stable). But use these only for a measured, proven problem.',
      },
      motivation: {
        bn: 'অপ্রয়োজনীয় re-render সাধারণত দুইভাবে আসে: প্রতিটি render-এ নতুন object/function তৈরি করে child-কে বিনা কারণে re-render করানো, অথবা একই ভারী হিসাব বারবার চালানো। সঠিক জায়গায় memoization এগুলো কমায় — কিন্তু অকারণে সব জায়গায় memo দিলে কোড জটিল হয় ও উল্টো ধীর হতে পারে।',
        en: 'Unnecessary re-renders usually come two ways: creating a new object/function on every render that re-renders a child for no reason, or repeating the same heavy computation. Memoization in the right place reduces these — but memoizing everywhere needlessly complicates code and can even be slower.',
      },
      analogy: {
        bn: 'useMemo হলো একবার কষ্ট করে হিসাব করে উত্তরটি নোটবুকে লিখে রাখা: একই প্রশ্ন আবার এলে পুরো হিসাব না করে নোট থেকে পড়ে নেওয়া। কিন্তু প্রতিটি তুচ্ছ যোগফলও নোট করলে নোটবুক ব্যবস্থাপনাই বেশি খরচ হয়ে যায়।',
        en: 'useMemo is like doing a hard calculation once and writing the answer in a notebook: when the same question returns, read it from the note instead of recomputing. But noting down every trivial sum makes managing the notebook cost more than it saves.',
      },
      syntax: [
        'import { memo, useMemo, useCallback } from "react";',
        '',
        '// ব্যয়বহুল হিসাব deps না বদলালে পুনরায় চলবে না',
        'const sorted = useMemo(() => bigSort(items), [items]);',
        '',
        '// child memo + স্থির callback → অপ্রয়োজনীয় re-render কমে',
        'const onPress = useCallback(() => select(id), [id]);',
        'const Row = memo(function Row({ onPress }) { /* ... */ });',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'প্রমাণিত সমস্যা ছাড়াই সব জায়গায় useMemo/useCallback/memo ছিটিয়ে দেওয়া। এতে কোড জটিল হয় ও সামান্য overhead যোগ হয়; আগে মেপে তবেই প্রয়োগ করুন।',
          en: 'Sprinkling useMemo/useCallback/memo everywhere without a proven problem. It complicates code and adds slight overhead; measure first, then apply.',
        },
        {
          bn: 'React.memo করা child-কে প্রতিটি render-এ নতুন তৈরি inline object/function পাঠানো — তাতে memo অকার্যকর হয়ে যায়, কারণ props প্রতিবার "নতুন"।',
          en: 'Passing a freshly created inline object/function on every render to a React.memo child — this defeats memo, because the props are "new" each time.',
        },
      ],
    },
    exerciseIds: ['perf.rendering.ex1'],
    quizId: 'perf.rendering.quiz',
  },
  {
    id: 'perf.lists',
    moduleId: MODULE,
    slug: 'rendering-large-lists',
    title: { bn: 'বড় List Render করা', en: 'Rendering Large Lists' },
    order: 2,
    difficulty: 'hard',
    estimatedMinutes: 24,
    content: {
      definition: {
        bn: 'হাজার হাজার item-এর list একসাথে render করলে memory ও সময় উভয়ই বিপর্যস্ত হয়। সমাধান virtualization: শুধু পর্দায় দৃশ্যমান (ও কাছাকাছি) item render করা, বাকিগুলো দরকারমতো। React Native-এ এর জন্য FlatList ব্যবহার হয় (ScrollView + map নয়), একটি স্থিতিশীল keyExtractor সহ, যাতে React প্রতিটি item সঠিকভাবে শনাক্ত করে।',
        en: 'Rendering thousands of items at once wrecks both memory and time. The solution is virtualization: render only the items visible on screen (and nearby), and the rest on demand. In React Native this is done with FlatList (not ScrollView + map), with a stable keyExtractor so React identifies each item correctly.',
      },
      motivation: {
        bn: 'একটি অ্যাপে list প্রায় সবচেয়ে সাধারণ ভারী UI। সব item একবারে render করলে স্ক্রল আটকে যায়, অ্যাপ জমে যায়। FlatList-এর virtualization বড় list-কেও মসৃণ রাখে — এটি mobile performance-এর একটি মৌলিক টুল।',
        en: 'Lists are among the most common heavy UI in an app. Rendering all items at once makes scrolling stutter and the app freeze. FlatList’s virtualization keeps even large lists smooth — it is a fundamental tool for mobile performance.',
      },
      analogy: {
        bn: 'virtualization হলো একটি লম্বা স্ক্রলের বদলে পাতা উল্টানো বইয়ের মতো: আপনি যে পৃষ্ঠা দেখছেন কেবল সেটিই "খোলা"; পুরো বই একসাথে চোখের সামনে মেলে ধরতে হয় না। দরকারমতো পরের পাতা আসে।',
        en: 'Virtualization is like a page-turning book instead of one endless scroll: only the page you are viewing is "open"; you do not spread the whole book before your eyes at once. The next page comes as needed.',
      },
      syntax: [
        'import { FlatList } from "react-native";',
        '',
        '// ✅ virtualized: শুধু দৃশ্যমান item render হয়',
        '<FlatList',
        '  data={items}',
        '  keyExtractor={(item) => item.id}   // স্থিতিশীল key',
        '  renderItem={({ item }) => <Row item={item} />}',
        '/>',
        '// ❌ <ScrollView>{items.map(...)}</ScrollView>  // সব একসাথে render',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'বড় list-কে ScrollView-তে .map() দিয়ে render করা — সব item একবারে তৈরি হয়ে memory ও performance ভাঙে। বড় list-এ FlatList ব্যবহার করুন।',
          en: 'Rendering a big list with .map() inside a ScrollView — all items are created at once, breaking memory and performance. Use FlatList for big lists.',
        },
        {
          bn: 'key হিসেবে array index ব্যবহার করা (বা keyExtractor না দেওয়া)। তালিকা বদলালে ভুল পুনর্ব্যবহার/বাগ হয়; স্থিতিশীল অনন্য id দিন।',
          en: 'Using the array index as the key (or omitting keyExtractor). When the list changes it causes wrong reuse/bugs; provide a stable unique id.',
        },
      ],
    },
    exerciseIds: ['perf.lists.ex1'],
    quizId: 'perf.lists.quiz',
  },
  {
    id: 'perf.network',
    moduleId: MODULE,
    slug: 'network-and-data-performance',
    title: { bn: 'Network ও Data Performance', en: 'Network and Data Performance' },
    order: 3,
    difficulty: 'hard',
    estimatedMinutes: 26,
    content: {
      definition: {
        bn: 'network প্রায়ই একটি অ্যাপের সবচেয়ে ধীর অংশ, তাই কম ও স্মার্ট request করা মূল কৌশল: caching (একই data বারবার না আনা — TanStack Query এটি করে), pagination (হাজার row একসাথে নয়, পৃষ্ঠা-পৃষ্ঠা), overfetching এড়ানো (যা দরকার শুধু তাই আনা), এবং duplicate/অপ্রয়োজনীয় request কমানো।',
        en: 'The network is often an app’s slowest part, so making fewer, smarter requests is the key strategy: caching (do not refetch the same data — TanStack Query does this), pagination (not thousands of rows at once but page by page), avoiding overfetching (fetch only what you need), and cutting duplicate/unnecessary requests.',
      },
      motivation: {
        bn: 'mobile-এ network ধীর ও অনিশ্চিত (dhdব নেটওয়ার্ক, data খরচ)। অপ্রয়োজনীয় বা বিশাল request অ্যাপকে ধীর ও ব্যয়বহুল করে, battery/data নষ্ট করে। caching ও pagination user-কে দ্রুত অনুভূতি দেয় এবং server-এর চাপ কমায়।',
        en: 'On mobile the network is slow and uncertain (weak networks, data cost). Unnecessary or huge requests make the app slow and expensive, wasting battery/data. Caching and pagination make it feel fast to the user and reduce server load.',
      },
      analogy: {
        bn: 'network performance হলো বাজারে যাওয়ার মতো: প্রতিবার এক-একটি জিনিসের জন্য আলাদা করে না গিয়ে তালিকা করে একবারে আনা (fewer requests), ঘরে যা আছে তা আবার না কেনা (caching), আর পুরো দোকান বাড়ি না এনে যতটুকু দরকার ততটুকুই আনা (no overfetching)।',
        en: 'Network performance is like grocery shopping: instead of a separate trip per item, bring a list and get them in one go (fewer requests), do not re-buy what you already have at home (caching), and bring only what you need rather than the whole store (no overfetching).',
      },
      syntax: [
        '// caching: একই queryKey-র data cache থেকে instant (TanStack Query)',
        'useQuery({ queryKey: ["feed"], queryFn: fetchFeed, staleTime: 60_000 });',
        '',
        '// pagination: পৃষ্ঠা-পৃষ্ঠা, সব একসাথে নয়',
        'GET /feed?page=1&limit=20   → পরের পৃষ্ঠা দরকারমতো',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'এক তালিকার সব (হাজার হাজার) row একসাথে আনা, pagination ছাড়া। ধীর, ব্যয়বহুল ও স্মৃতি-ভারী; পৃষ্ঠা-পৃষ্ঠা আনুন।',
          en: 'Fetching all (thousands of) rows of a list at once, without pagination. It is slow, costly and memory-heavy; fetch page by page.',
        },
        {
          bn: 'একই data বারবার fetch করা বা প্রতিটি render-এ নতুন request পাঠানো। caching ব্যবহার করুন; data stale না হলে পুনরায় আনবেন না।',
          en: 'Refetching the same data repeatedly or firing a new request on every render. Use caching; do not refetch while the data is still fresh.',
        },
      ],
    },
    exerciseIds: ['perf.network.ex1'],
    quizId: 'perf.network.quiz',
  },
  {
    id: 'perf.assets',
    moduleId: MODULE,
    slug: 'images-assets-and-bundle-size',
    title: { bn: 'Image, Asset ও Bundle Size', en: 'Images, Assets and Bundle Size' },
    order: 4,
    difficulty: 'hard',
    estimatedMinutes: 22,
    content: {
      definition: {
        bn: 'অ্যাপের গতি কেবল কোড নয়, asset-এর উপরও নির্ভর করে: বড়, অপ্টিমাইজ-না-করা image ধীর load ও বেশি memory নেয়; অপ্রয়োজনীয় বড় dependency/কোড bundle size বাড়ায়, ফলে অ্যাপ ভারী ও ধীর শুরু হয়। সমাধান: সঠিক মাপের/ফরম্যাটের image, যা দরকার শুধু তাই import করা, এবং ভারী অংশ প্রয়োজনে lazy-load করা।',
        en: 'App speed depends not only on code but also on assets: large, unoptimized images load slowly and use more memory; unnecessary large dependencies/code grow the bundle size, making the app heavy and slow to start. The fixes: correctly sized/formatted images, importing only what you need, and lazy-loading heavy parts when needed.',
      },
      motivation: {
        bn: 'বড় bundle মানে user-এর দীর্ঘ download/startup; বড় image মানে ধীর স্ক্রিন ও বেশি data খরচ — mobile-এ এগুলো বিশেষভাবে অনুভূত হয়। asset ও bundle সচেতনভাবে সামলালে অ্যাপ হালকা, দ্রুত ও সাশ্রয়ী হয়।',
        en: 'A big bundle means a long download/startup for the user; big images mean slow screens and more data cost — both especially felt on mobile. Managing assets and the bundle consciously keeps the app light, fast and economical.',
      },
      analogy: {
        bn: 'bundle size হলো ভ্রমণের ব্যাগ: যত বেশি অপ্রয়োজনীয় জিনিস ভরবেন, তত ভারী ও ধীর চলাফেরা। শুধু যা দরকার তা নিলে যাত্রা দ্রুত ও সহজ হয়।',
        en: 'Bundle size is like a travel bag: the more unnecessary things you pack, the heavier and slower you move. Taking only what you need makes the journey fast and easy.',
      },
      syntax: [
        '// শুধু যা দরকার import করুন (পুরো লাইব্রেরি নয়)',
        'import debounce from "lodash/debounce"; // ✅ শুধু একটি অংশ',
        '// import _ from "lodash";             // ❌ পুরোটা bundle-এ',
        '',
        '// ভারী অংশ প্রয়োজনে lazy-load করুন',
        '// image: সঠিক resolution ও সংকুচিত ফরম্যাট ব্যবহার করুন',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'বিশাল, full-resolution image সরাসরি ছোট thumbnail-এ দেখানো। প্রয়োজনীয় মাপে সংকুচিত image ব্যবহার করুন।',
          en: 'Displaying huge, full-resolution images in a small thumbnail. Use images compressed to the needed size.',
        },
        {
          bn: 'একটি ছোট utility-র জন্য পুরো বড় লাইব্রেরি import করা। শুধু দরকারি অংশ import করুন, যাতে bundle ছোট থাকে।',
          en: 'Importing a whole large library for one small utility. Import only the needed part to keep the bundle small.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'perf.assets.quiz',
  },
  {
    id: 'perf.perceived',
    moduleId: MODULE,
    slug: 'perceived-performance',
    title: { bn: 'Perceived Performance', en: 'Perceived Performance' },
    order: 5,
    difficulty: 'hard',
    estimatedMinutes: 22,
    content: {
      definition: {
        bn: 'perceived performance হলো অ্যাপ user-এর কাছে কত দ্রুত "মনে হয়" — যা প্রকৃত সময়ের মতোই গুরুত্বপূর্ণ। কৌশল: দ্রুত ও অবিলম্বে feedback দেওয়া (চাপলেই সাড়া), ফাঁকা পর্দার বদলে skeleton/placeholder দেখানো, এবং optimistic update দিয়ে তাৎক্ষণিক অনুভূতি দেওয়া — যদিও পেছনে কাজ চলছে।',
        en: 'Perceived performance is how fast an app "feels" to the user — as important as the actual time. Techniques: give fast, immediate feedback (respond to a tap at once), show a skeleton/placeholder instead of a blank screen, and use optimistic updates for an instant feel — even while work happens in the background.',
      },
      motivation: {
        bn: 'user স্টপওয়াচ ধরে না; তারা অনুভব করে। একই সময়েও, feedback ও placeholder থাকলে অ্যাপ অনেক দ্রুত মনে হয়, আর ফাঁকা/নিস্তব্ধ পর্দা ধীর ও ভাঙা মনে হয়। তাই responsiveness ও perceived speed আলাদা, গুরুত্বপূর্ণ মাত্রা।',
        en: 'Users do not hold a stopwatch; they feel. For the same actual time, feedback and placeholders make an app feel much faster, while a blank/silent screen feels slow and broken. So responsiveness and perceived speed are a distinct, important dimension.',
      },
      analogy: {
        bn: 'এটি রেস্তোরাঁর মতো: ওয়েটার সঙ্গে সঙ্গে পানি ও মেনু দিলে অপেক্ষা ছোট মনে হয়, যদিও খাবার আসতে একই সময় লাগে। কিছুই না ঘটলে একই অপেক্ষা অসহনীয় মনে হয়।',
        en: 'It is like a restaurant: if the waiter brings water and the menu right away, the wait feels short, even though the food takes the same time. With nothing happening, the same wait feels unbearable.',
      },
      syntax: [
        '// ফাঁকা নয় — loading-এ skeleton; লেখার সময় তাৎক্ষণিক feedback',
        'if (isLoading) return <SkeletonList />;',
        '',
        '// optimistic: server-এর উত্তরের আগেই UI আপডেট (Level 18)',
        '// → অ্যাপ "তাৎক্ষণিক" মনে হয়; ব্যর্থতায় rollback',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'loading-এ ফাঁকা পর্দা দেখানো, কোনো feedback ছাড়া। skeleton/placeholder/spinner দিয়ে অপেক্ষা ছোট ও অ্যাপ জীবন্ত মনে করান।',
          en: 'Showing a blank screen while loading, with no feedback. Use a skeleton/placeholder/spinner to make the wait feel short and the app alive.',
        },
        {
          bn: 'user action-এ তাৎক্ষণিক সাড়া না দেওয়া (বোতাম চাপলে কিছুই ঘটে না যতক্ষণ না server উত্তর দেয়)। অবিলম্বে দৃশ্যমান feedback দিন।',
          en: 'Not responding to a user action immediately (nothing happens on tap until the server replies). Give visible feedback at once.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'perf.perceived.quiz',
  },
  {
    id: 'perf.pitfalls',
    moduleId: MODULE,
    slug: 'premature-optimization-and-trade-offs',
    title: { bn: 'Premature Optimization ও Trade-off', en: 'Premature Optimization and Trade-offs' },
    order: 6,
    difficulty: 'expert',
    estimatedMinutes: 22,
    content: {
      definition: {
        bn: 'premature optimization হলো প্রমাণিত প্রয়োজন ছাড়াই আগেভাগে optimize করা — যা সাধারণত কোডকে জটিল, পড়তে কঠিন ও বাগপ্রবণ করে, অথচ বাস্তব লাভ দেয় না। প্রতিটি optimization একটি trade-off: গতি বনাম পাঠযোগ্যতা/সরলতা/memory। সঠিক পথ: আগে পরিষ্কার, সঠিক কোড; তারপর মেপে, শুধু আসল bottleneck-এ optimize।',
        en: 'Premature optimization is optimizing ahead of a proven need — which usually makes code complex, hard to read and bug-prone, without real gain. Every optimization is a trade-off: speed vs readability/simplicity/memory. The right path: first clear, correct code; then measure, and optimize only the real bottleneck.',
      },
      motivation: {
        bn: '"হয়তো পরে ধীর হবে" ভেবে আগেভাগে চালাকি করা কোড প্রায়ই বৃথা জটিলতা আনে এবং আসল bug লুকায়। বেশিরভাগ কোড performance-critical নয়; শক্তি সেখানেই দিন যেখানে পরিমাপ প্রকৃত সমস্যা দেখায়।',
        en: 'Clever code written early for "it might get slow later" usually brings pointless complexity and hides real bugs. Most code is not performance-critical; spend effort where measurement shows a real problem.',
      },
      analogy: {
        bn: 'premature optimization হলো একটি দোকান না খুলেই হাজার মানুষের ভিড় সামলানোর জটিল ব্যবস্থা বানানো — অথচ এখনো একজন ক্রেতাও আসেনি। আগে কাজ চালু করুন; ভিড় হলে, মেপে, তবেই ব্যবস্থা বড় করুন।',
        en: 'Premature optimization is like building elaborate systems to handle a crowd of thousands before even opening the shop — when not a single customer has arrived yet. Get it working first; if a crowd comes, measure, and only then scale up.',
      },
      syntax: [
        '// ক্রম: correctness → clarity → (মাপা) → তবেই optimization',
        '// 1. সঠিক, পরিষ্কার কোড লিখুন',
        '// 2. profiler দিয়ে আসল bottleneck খুঁজুন',
        '// 3. শুধু সেটিই optimize করুন, trade-off জেনে',
        '// 4. আবার মেপে উন্নতি নিশ্চিত করুন',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'পরিমাপ ছাড়া আগেভাগে micro-optimization করে কোড জটিল করা। আগে পরিষ্কার ও সঠিক কোড; optimization প্রমাণিত দরকারে।',
          en: 'Doing early micro-optimizations without measurement and complicating the code. Clear and correct code first; optimize on a proven need.',
        },
        {
          bn: 'trade-off উপেক্ষা করা — গতি বাড়াতে গিয়ে কোড এতটাই দুর্বোধ্য করা যে রক্ষণাবেক্ষণ ও সঠিকতা ক্ষতিগ্রস্ত হয়। ভারসাম্য বিবেচনা করুন।',
          en: 'Ignoring the trade-off — making code so cryptic for speed that maintainability and correctness suffer. Weigh the balance.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'perf.pitfalls.quiz',
  },
];

export const performanceExercises: Exercise[] = [
  {
    id: 'perf.rendering.ex1',
    lessonId: 'perf.rendering',
    type: 'fix_the_bug',
    prompt: {
      bn: 'এই component প্রতিটি render-এ একটি ব্যয়বহুল sort আবার চালায়, যদিও items বদলায়নি — অপ্রয়োজনীয় কাজ। useMemo দিয়ে হিসাবটি cache করে শুধু items বদলালে পুনরায় চালিয়ে ঠিক করুন।',
      en: 'This component re-runs an expensive sort on every render even though items did not change — wasted work. Fix it by caching the computation with useMemo so it only re-runs when items change.',
    },
    starterCode: [
      'function Leaderboard({ items, theme }) {',
      '  const sorted = bigSort(items); // প্রতিটি render-এ চলে',
      '  return <List data={sorted} theme={theme} />;',
      '}',
    ].join('\n'),
    solution: [
      'import { useMemo } from "react";',
      '',
      'function Leaderboard({ items, theme }) {',
      '  const sorted = useMemo(() => bigSort(items), [items]);',
      '  return <List data={sorted} theme={theme} />;',
      '}',
    ].join('\n'),
    hints: [
      { bn: 'ব্যয়বহুল হিসাব প্রতিটি render-এ না চালিয়ে, নির্ভরতা না বদলালে cache করুন।', en: 'Do not run an expensive computation on every render; cache it while its dependencies are unchanged.' },
      { bn: 'useMemo(() => bigSort(items), [items]) ব্যবহার করুন।', en: 'Use useMemo(() => bigSort(items), [items]).' },
    ],
    difficulty: 'hard',
  },
  {
    id: 'perf.lists.ex1',
    lessonId: 'perf.lists',
    type: 'fix_the_bug',
    prompt: {
      bn: 'এই কোড হাজার হাজার item একটি ScrollView-তে .map() দিয়ে render করছে — সব একসাথে তৈরি হয়ে অ্যাপ জমে যায়। একটি স্থিতিশীল keyExtractor সহ FlatList দিয়ে virtualize করে ঠিক করুন।',
      en: 'This code renders thousands of items with .map() inside a ScrollView — all created at once, freezing the app. Fix it by virtualizing with a FlatList and a stable keyExtractor.',
    },
    starterCode: [
      'function Feed({ items }) {',
      '  return (',
      '    <ScrollView>',
      '      {items.map((item) => <Row key={item.id} item={item} />)}',
      '    </ScrollView>',
      '  );',
      '}',
    ].join('\n'),
    solution: [
      'import { FlatList } from "react-native";',
      '',
      'function Feed({ items }) {',
      '  return (',
      '    <FlatList',
      '      data={items}',
      '      keyExtractor={(item) => item.id}',
      '      renderItem={({ item }) => <Row item={item} />}',
      '    />',
      '  );',
      '}',
    ].join('\n'),
    hints: [
      { bn: 'বড় list-এ সব item একসাথে render করবেন না; virtualization দরকার।', en: 'Do not render all items of a big list at once; you need virtualization.' },
      { bn: 'FlatList-এ data, renderItem ও keyExtractor দিন।', en: 'Give FlatList data, renderItem and keyExtractor.' },
    ],
    difficulty: 'hard',
  },
  {
    id: 'perf.network.ex1',
    lessonId: 'perf.network',
    type: 'fix_the_bug',
    prompt: {
      bn: 'এই endpoint একসাথে সব (হাজার হাজার) order ফেরত দিচ্ছে — ধীর, ব্যয়বহুল ও স্মৃতি-ভারী। page ও limit প্যারামিটার দিয়ে pagination যোগ করে ঠিক করুন।',
      en: 'This endpoint returns all (thousands of) orders at once — slow, costly and memory-heavy. Fix it by adding pagination with page and limit parameters.',
    },
    starterCode: [
      'async function listOrders(req) {',
      '  return prisma.order.findMany();',
      '}',
    ].join('\n'),
    solution: [
      'async function listOrders(req) {',
      '  const page = Number(req.query.page ?? 1);',
      '  const limit = Math.min(Number(req.query.limit ?? 20), 100);',
      '  return prisma.order.findMany({',
      '    skip: (page - 1) * limit,',
      '    take: limit,',
      '    orderBy: { createdAt: "desc" },',
      '  });',
      '}',
    ].join('\n'),
    hints: [
      { bn: 'সব row একসাথে আনবেন না; পৃষ্ঠা-পৃষ্ঠা আনুন (skip/take)।', en: 'Do not fetch all rows at once; fetch page by page (skip/take).' },
      { bn: 'limit-এ একটি সর্বোচ্চ সীমা রাখুন যাতে client বিশাল page চাইতে না পারে।', en: 'Cap the limit so a client cannot request a huge page.' },
    ],
    difficulty: 'hard',
  },
];

export const performanceQuizzes: Quiz[] = [
  {
    id: 'perf.measure.quiz',
    lessonId: 'perf.measure',
    questions: [
      {
        id: 'perf.measure.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'performance কাজের প্রথম ধাপ কী হওয়া উচিত?', en: 'What should be the first step of performance work?' },
        options: [
          { bn: 'যেখানে মনে হয় ধীর সেখানে সঙ্গে সঙ্গে optimize করা', en: 'Immediately optimizing wherever it feels slow' },
          { bn: 'profiler/measurement দিয়ে আসল bottleneck খুঁজে বের করা', en: 'Finding the real bottleneck with a profiler/measurement' },
          { bn: 'সব কোড আবার লেখা', en: 'Rewriting all the code' },
          { bn: 'সব জায়গায় useMemo দেওয়া', en: 'Adding useMemo everywhere' },
        ],
        answer: 1,
        explanation: {
          bn: 'আগে মাপুন; আসল bottleneck সাধারণত অনুমানের চেয়ে ভিন্ন জায়গায় থাকে।',
          en: 'Measure first; the real bottleneck is usually in a different place than you guess.',
        },
        difficulty: 'medium',
      },
      {
        id: 'perf.measure.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'optimization-এর পর আবার মেপে উন্নতি নিশ্চিত করা উচিত।', en: 'After an optimization you should measure again to confirm the improvement.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: true,
        explanation: {
          bn: 'পুনঃপরিমাপ প্রমাণ করে পরিবর্তন সত্যিই সাহায্য করেছে (বা করেনি)।',
          en: 'Re-measuring proves the change actually helped (or did not).',
        },
        difficulty: 'medium',
      },
    ],
  },
  {
    id: 'perf.rendering.quiz',
    lessonId: 'perf.rendering',
    questions: [
      {
        id: 'perf.rendering.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'useMemo মূলত কীসের জন্য?', en: 'What is useMemo mainly for?' },
        options: [
          { bn: 'network request পাঠানো', en: 'Sending network requests' },
          { bn: 'একটি ব্যয়বহুল হিসাবের ফল cache করা, deps না বদলালে পুনরায় না চালানো', en: 'Caching an expensive computation so it does not re-run while deps are unchanged' },
          { bn: 'CSS যোগ করা', en: 'Adding CSS' },
          { bn: 'ডেটাবেজ query করা', en: 'Querying the database' },
        ],
        answer: 1,
        explanation: {
          bn: 'useMemo deps না বদলালে ব্যয়বহুল হিসাব পুনরায় চালানো এড়ায়।',
          en: 'useMemo avoids re-running an expensive computation while its deps are unchanged.',
        },
        difficulty: 'hard',
      },
      {
        id: 'perf.rendering.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'প্রমাণিত সমস্যা ছাড়াই সব component-এ memo/useMemo/useCallback দেওয়া সবসময় ভালো।', en: 'Adding memo/useMemo/useCallback to every component without a proven problem is always good.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: false,
        explanation: {
          bn: 'অপ্রয়োজনীয় memoization কোড জটিল করে ও overhead যোগ করে; আগে মেপে তবেই প্রয়োগ করুন।',
          en: 'Needless memoization complicates code and adds overhead; measure first, then apply.',
        },
        difficulty: 'hard',
      },
    ],
  },
  {
    id: 'perf.lists.quiz',
    lessonId: 'perf.lists',
    questions: [
      {
        id: 'perf.lists.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'React Native-এ হাজার হাজার item-এর list কীভাবে render করা উচিত?', en: 'In React Native, how should a list of thousands of items be rendered?' },
        options: [
          { bn: 'ScrollView-তে .map() দিয়ে সব একসাথে', en: 'All at once with .map() inside a ScrollView' },
          { bn: 'FlatList দিয়ে (virtualization — শুধু দৃশ্যমান item render)', en: 'With FlatList (virtualization — render only visible items)' },
          { bn: 'একটি বিশাল image হিসেবে', en: 'As one giant image' },
          { bn: 'কোনো list না দেখিয়ে', en: 'By not showing the list at all' },
        ],
        answer: 1,
        explanation: {
          bn: 'FlatList virtualize করে শুধু দৃশ্যমান item render করে, বড় list মসৃণ রাখে।',
          en: 'FlatList virtualizes, rendering only visible items and keeping big lists smooth.',
        },
        difficulty: 'hard',
      },
      {
        id: 'perf.lists.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'list-এর key হিসেবে array index ব্যবহার করা সবসময় নিরাপদ, এমনকি তালিকা বদলালেও।', en: 'Using the array index as a list key is always safe, even when the list changes.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: false,
        explanation: {
          bn: 'তালিকা reorder/পরিবর্তন হলে index-key ভুল পুনর্ব্যবহার/বাগ ঘটায়; স্থিতিশীল অনন্য id দিন।',
          en: 'On reorder/change an index key causes wrong reuse/bugs; use a stable unique id.',
        },
        difficulty: 'hard',
      },
    ],
  },
  {
    id: 'perf.network.quiz',
    lessonId: 'perf.network',
    questions: [
      {
        id: 'perf.network.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'একটি বিশাল তালিকা দক্ষভাবে লোড করার সেরা কৌশল কী?', en: 'What is the best strategy to load a huge list efficiently?' },
        options: [
          { bn: 'সব row একসাথে আনা', en: 'Fetch all rows at once' },
          { bn: 'pagination — পৃষ্ঠা-পৃষ্ঠা আনা', en: 'Pagination — fetch page by page' },
          { bn: 'প্রতিটি render-এ আবার সব আনা', en: 'Refetch everything on every render' },
          { bn: 'কখনো data না আনা', en: 'Never fetch data' },
        ],
        answer: 1,
        explanation: {
          bn: 'pagination কম data আনে, দ্রুত ও সাশ্রয়ী — পরের পৃষ্ঠা দরকারমতো।',
          en: 'Pagination fetches less data, is faster and cheaper — the next page on demand.',
        },
        difficulty: 'hard',
      },
      {
        id: 'perf.network.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'caching একই data বারবার fetch এড়িয়ে network performance উন্নত করতে পারে।', en: 'Caching can improve network performance by avoiding refetching the same data repeatedly.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: true,
        explanation: {
          bn: 'data fresh থাকলে cache থেকে instant দেখানো যায়, অপ্রয়োজনীয় request বাঁচে (যেমন TanStack Query)।',
          en: 'While data is fresh it can be shown instantly from cache, saving needless requests (e.g. TanStack Query).',
        },
        difficulty: 'hard',
      },
    ],
  },
  {
    id: 'perf.assets.quiz',
    lessonId: 'perf.assets',
    questions: [
      {
        id: 'perf.assets.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'bundle size ছোট রাখতে একটি ভালো অভ্যাস কোনটি?', en: 'Which is a good practice to keep the bundle size small?' },
        options: [
          { bn: 'একটি ছোট utility-র জন্য পুরো বড় লাইব্রেরি import করা', en: 'Importing a whole large library for one small utility' },
          { bn: 'শুধু যা দরকার তা import করা এবং ভারী অংশ lazy-load করা', en: 'Importing only what you need and lazy-loading heavy parts' },
          { bn: 'সব image full-resolution রাখা', en: 'Keeping all images full-resolution' },
          { bn: 'যত বেশি dependency তত ভালো', en: 'The more dependencies the better' },
        ],
        answer: 1,
        explanation: {
          bn: 'শুধু দরকারি অংশ import ও ভারী অংশ lazy-load করলে bundle হালকা ও startup দ্রুত হয়।',
          en: 'Importing only what you need and lazy-loading heavy parts keeps the bundle light and startup fast.',
        },
        difficulty: 'hard',
      },
      {
        id: 'perf.assets.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'একটি ছোট thumbnail-এ বিশাল full-resolution image ব্যবহার করা performance-এর জন্য কোনো সমস্যা নয়।', en: 'Using a huge full-resolution image in a small thumbnail is not a performance problem.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: false,
        explanation: {
          bn: 'বড় image ধীর load ও বেশি memory নেয়; প্রয়োজনীয় মাপে সংকুচিত image ব্যবহার করুন।',
          en: 'Large images load slowly and use more memory; use images compressed to the needed size.',
        },
        difficulty: 'hard',
      },
    ],
  },
  {
    id: 'perf.perceived.quiz',
    lessonId: 'perf.perceived',
    questions: [
      {
        id: 'perf.perceived.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'perceived performance উন্নত করার একটি উপায় কোনটি?', en: 'Which is a way to improve perceived performance?' },
        options: [
          { bn: 'loading-এ ফাঁকা পর্দা দেখানো', en: 'Showing a blank screen while loading' },
          { bn: 'skeleton/placeholder ও তাৎক্ষণিক feedback (এমনকি optimistic update) দেখানো', en: 'Showing a skeleton/placeholder and immediate feedback (even optimistic updates)' },
          { bn: 'কোনো feedback না দেওয়া', en: 'Giving no feedback' },
          { bn: 'অ্যাপ ধীর করা', en: 'Slowing the app down' },
        ],
        answer: 1,
        explanation: {
          bn: 'skeleton/feedback/optimistic update অপেক্ষা ছোট ও অ্যাপ দ্রুত অনুভব করায়।',
          en: 'Skeletons/feedback/optimistic updates make the wait feel short and the app feel fast.',
        },
        difficulty: 'hard',
      },
      {
        id: 'perf.perceived.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'অ্যাপ user-এর কাছে কত দ্রুত "মনে হয়" তা প্রকৃত সময়ের মতোই গুরুত্বপূর্ণ হতে পারে।', en: 'How fast an app "feels" to the user can be as important as the actual time.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: true,
        explanation: {
          bn: 'একই সময়েও feedback/placeholder থাকলে অভিজ্ঞতা অনেক দ্রুত ও ভালো মনে হয়।',
          en: 'For the same time, feedback/placeholders make the experience feel much faster and better.',
        },
        difficulty: 'hard',
      },
    ],
  },
  {
    id: 'perf.pitfalls.quiz',
    lessonId: 'perf.pitfalls',
    questions: [
      {
        id: 'perf.pitfalls.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: '"premature optimization" বলতে কী বোঝায়?', en: 'What does "premature optimization" mean?' },
        options: [
          { bn: 'test লেখার পর optimize করা', en: 'Optimizing after writing tests' },
          { bn: 'প্রমাণিত প্রয়োজন ছাড়াই আগেভাগে optimize করে কোড অকারণে জটিল করা', en: 'Optimizing ahead of a proven need and needlessly complicating code' },
          { bn: 'সবসময় মেপে optimize করা', en: 'Always measuring before optimizing' },
          { bn: 'কোড পরিষ্কার রাখা', en: 'Keeping code clean' },
        ],
        answer: 1,
        explanation: {
          bn: 'প্রমাণ ছাড়া আগেভাগে optimize প্রায়ই বৃথা জটিলতা ও বাগ আনে, বাস্তব লাভ নয়।',
          en: 'Optimizing early without proof usually brings pointless complexity and bugs, not real gains.',
        },
        difficulty: 'expert',
      },
      {
        id: 'perf.pitfalls.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'প্রতিটি optimization একটি trade-off (যেমন গতি বনাম পাঠযোগ্যতা/সরলতা) বহন করে।', en: 'Every optimization carries a trade-off (e.g. speed vs readability/simplicity).' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: true,
        explanation: {
          bn: 'তাই আগে পরিষ্কার-সঠিক কোড, তারপর মেপে শুধু আসল bottleneck-এ, trade-off জেনে optimize করুন।',
          en: 'So write clear, correct code first, then measure and optimize only the real bottleneck, aware of the trade-off.',
        },
        difficulty: 'expert',
      },
    ],
  },
];
