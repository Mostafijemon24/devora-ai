import type { Exercise, Lesson, Quiz } from '@devora/shared';

const MODULE = 'server-state';

/**
 * Level 18 — Server State / API (skill: react).
 *
 * Prerequisites: Levels 8 (REST), 16-17 (Forms, State Management). Server state
 * is fundamentally different from UI state: it is remote, shared, and can go
 * stale. Covers why server state is special, the four UI states (loading/
 * error/empty/success), TanStack Query basics (useQuery), cache + staleness,
 * invalidation + refetch, mutations, and optimistic updates + race conditions.
 * Natural Bangla; technical terms (server state, cache, query, mutation,
 * invalidation, refetch, stale, optimistic update) stay in English.
 */
export const serverStateLessons: Lesson[] = [
  {
    id: 'ss.whatis',
    moduleId: MODULE,
    slug: 'why-server-state-is-different',
    title: { bn: 'Server State কেন আলাদা', en: 'Why Server State Is Different' },
    order: 0,
    difficulty: 'medium',
    estimatedMinutes: 18,
    content: {
      definition: {
        bn: 'server state হলো এমন data যার আসল মালিক সার্ভার (user list, posts, orders) — আপনার অ্যাপ শুধু তার একটি সাময়িক কপি রাখে। এটি UI state থেকে আলাদা কারণ: এটি দূরবর্তী (async আনতে হয়), ভাগ-করা (অন্য user বদলাতে পারে), এবং stale হতে পারে (আপনার কপি পুরোনো হয়ে যেতে পারে)।',
        en: 'Server state is data truly owned by the server (user lists, posts, orders) — your app only holds a temporary copy of it. It differs from UI state because: it is remote (must be fetched asynchronously), shared (another user can change it), and can go stale (your copy may become outdated).',
      },
      motivation: {
        bn: 'useState/Zustand দিয়ে server data হাতে সামলালে আপনাকে নিজে loading/error ট্র্যাক, caching, আবার-fetch, দুটি request-এর race — সব সামলাতে হয়, যা দ্রুত বাগ ও পুনরাবৃত্ত কোডে ভরে যায়। server state-কে আলাদা সমস্যা হিসেবে চেনাই সঠিক টুল বাছার প্রথম ধাপ।',
        en: 'Handling server data by hand with useState/Zustand forces you to track loading/error, caching, refetching, and races between two requests — which quickly fills up with bugs and repeated code. Recognising server state as a distinct problem is the first step to choosing the right tool.',
      },
      analogy: {
        bn: 'server state হলো একটি লাইব্রেরির বইয়ের ফটোকপি: আসল বই লাইব্রেরিতে (সার্ভার), আপনার হাতে কেবল একটি কপি। অন্য কেউ আসল বই সম্পাদনা করলে আপনার কপি পুরোনো (stale) হয়ে যায় — তাই মাঝে মাঝে নতুন কপি আনতে হয়।',
        en: 'Server state is like a photocopy of a library book: the original stays in the library (the server), you hold only a copy. If someone edits the original, your copy becomes stale — so you must fetch a fresh copy from time to time.',
      },
      syntax: [
        '// UI state: আপনার, সম্পূর্ণ নিয়ন্ত্রণে',
        'const [isOpen, setOpen] = useState(false);',
        '',
        '// server state: সার্ভারের, শুধু কপি',
        '// - async আনতে হয়',
        '// - loading / error / stale সামলাতে হয়',
        '// => dedicated টুল (TanStack Query) এই কাজ সহজ করে',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'server data-কে সাধারণ UI state হিসেবে useState/global store-এ রেখে হাতে sync করা। এতে caching, refetch, race — সব নিজে সামলাতে হয়।',
          en: 'Keeping server data in useState/a global store as if it were UI state and syncing by hand. Then you must handle caching, refetch and races yourself.',
        },
        {
          bn: 'ধরে নেওয়া একবার fetch করা data চিরকাল টাটকা থাকবে। server data stale হয়; refetch/invalidation পরিকল্পনা করুন।',
          en: 'Assuming once-fetched data stays fresh forever. Server data goes stale; plan for refetch/invalidation.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'ss.whatis.quiz',
  },
  {
    id: 'ss.states',
    moduleId: MODULE,
    slug: 'loading-error-empty-success',
    title: { bn: 'Loading / Error / Empty / Success', en: 'Loading / Error / Empty / Success' },
    order: 1,
    difficulty: 'medium',
    estimatedMinutes: 20,
    content: {
      definition: {
        bn: 'প্রতিটি async data fetch-এর চারটি সম্ভাব্য UI অবস্থা সবসময় বিবেচনা করতে হয়: loading (আসছে), error (ব্যর্থ), empty (সফল কিন্তু ফলাফল শূন্য), এবং success (data আছে)। ভালো UI চারটিই আলাদাভাবে দেখায় — spinner, error বার্তা + retry, "কিছু নেই" বার্তা, এবং আসল data।',
        en: 'Every async data fetch has four possible UI states you must always consider: loading (in flight), error (failed), empty (succeeded but the result is zero), and success (there is data). A good UI shows all four distinctly — a spinner, an error message + retry, a "nothing here" message, and the actual data.',
      },
      motivation: {
        bn: 'নতুনরা শুধু success-এর কথা ভাবে, তাই অ্যাপ loading-এ ফাঁকা, error-এ সাদা পর্দা, আর empty-তে অদ্ভুত দেখায়। চারটি অবস্থা ইচ্ছাকৃতভাবে সামলানোই নির্ভরযোগ্য, পেশাদার UI-র মূল পার্থক্য।',
        en: 'Beginners think only of the success case, so the app looks blank while loading, white on error, and odd when empty. Deliberately handling all four states is what distinguishes reliable, professional UI.',
      },
      analogy: {
        bn: 'এটি একটি রেস্তোরাঁর অর্ডারের মতো: রান্না হচ্ছে (loading), রান্নাঘরে সমস্যা (error), মেনুতে ঐ পদ শেষ (empty), আর খাবার টেবিলে (success)। প্রতিটি অবস্থায় ওয়েটারের আলাদা বার্তা থাকা উচিত।',
        en: 'It is like a restaurant order: cooking (loading), a kitchen problem (error), the dish is sold out (empty), and the food on the table (success). The waiter should have a distinct message for each.',
      },
      syntax: [
        'if (isLoading) return <Spinner />;',
        'if (isError)   return <Error onRetry={refetch} />;',
        'if (data.length === 0) return <Empty />;',
        'return <List items={data} />;',
        '',
        '// চারটি অবস্থাই ইচ্ছাকৃতভাবে সামলান।',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'শুধু success case render করা, loading/error/empty উপেক্ষা করা। user ফাঁকা বা ভাঙা পর্দা দেখে।',
          en: 'Rendering only the success case and ignoring loading/error/empty. The user sees a blank or broken screen.',
        },
        {
          bn: 'empty (length === 0)-কে error ভেবে ফেলা। "কোনো ফল নেই" একটি বৈধ, সফল অবস্থা — আলাদা বার্তা দিন।',
          en: 'Mistaking empty (length === 0) for an error. "No results" is a valid, successful state — give it its own message.',
        },
      ],
    },
    exerciseIds: ['ss.states.ex1'],
    quizId: 'ss.states.quiz',
  },
  {
    id: 'ss.usequery',
    moduleId: MODULE,
    slug: 'fetching-with-usequery',
    title: { bn: 'useQuery দিয়ে Fetching', en: 'Fetching with useQuery' },
    order: 2,
    difficulty: 'hard',
    estimatedMinutes: 24,
    content: {
      definition: {
        bn: 'TanStack Query-র useQuery hook server data আনা ও সামলানো সহজ করে। এতে দুটি মূল জিনিস দেওয়া হয়: queryKey (এই data-কে cache-এ শনাক্ত করার অনন্য চাবি) এবং queryFn (data আনার async function)। বিনিময়ে পাওয়া যায় data, isLoading, isError ও refetch — loading/error নিজে ট্র্যাক করতে হয় না।',
        en: 'TanStack Query’s useQuery hook makes fetching and managing server data easy. You give it two key things: a queryKey (a unique key that identifies this data in the cache) and a queryFn (the async function that fetches data). In return you get data, isLoading, isError and refetch — you do not track loading/error yourself.',
      },
      motivation: {
        bn: 'useEffect + useState দিয়ে হাতে fetch করলে প্রতিটি screen-এ একই loading/error/cleanup কোড বারবার লিখতে হয়, আর caching পাওয়া যায় না। useQuery এই সব এক জায়গায় এনে কোড ছোট করে এবং একই queryKey-র data স্বয়ংক্রিয়ভাবে cache করে। (এই প্রজেক্টেও TanStack Query ব্যবহৃত হয়।)',
        en: 'Fetching by hand with useEffect + useState means repeating the same loading/error/cleanup code on every screen, with no caching. useQuery brings this together to shrink code and automatically caches data for the same queryKey. (This project itself uses TanStack Query.)',
      },
      analogy: {
        bn: 'useQuery হলো একজন ব্যক্তিগত সহকারী: আপনি শুধু বলেন "এই জিনিসটা (queryKey) এনে দাও (queryFn)", আর সে আনা, অপেক্ষার খবর (loading), ব্যর্থতার খবর (error) ও একটি কপি গুছিয়ে রাখা (cache) — সব সামলায়।',
        en: 'useQuery is like a personal assistant: you just say "fetch this thing (queryKey) using this (queryFn)", and it handles the fetching, the waiting updates (loading), the failure updates (error) and keeping a tidy copy (cache).',
      },
      syntax: [
        'import { useQuery } from "@tanstack/react-query";',
        '',
        'function Users() {',
        '  const { data, isLoading, isError, refetch } = useQuery({',
        '    queryKey: ["users"],',
        '    queryFn: () => fetch("/api/users").then((r) => r.json()),',
        '  });',
        '  if (isLoading) return <Spinner />;',
        '  if (isError)   return <Error onRetry={refetch} />;',
        '  return <List items={data} />;',
        '}',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'একাধিক ভিন্ন data-র জন্য একই queryKey ব্যবহার করা, ফলে cache গুলিয়ে যায়। প্রতিটি আলাদা data-র জন্য অনন্য, বর্ণনামূলক key দিন (যেমন ["user", id])।',
          en: 'Using the same queryKey for different data, which muddles the cache. Give each distinct data a unique, descriptive key (e.g. ["user", id]).',
        },
        {
          bn: 'queryKey-তে dependency (যেমন id) না রাখা। id বদলালেও key একই থাকলে পুরোনো data দেখায়; key-তে id অন্তর্ভুক্ত করুন।',
          en: 'Leaving a dependency (like id) out of the queryKey. If the key stays the same when id changes, it shows stale data; include id in the key.',
        },
      ],
    },
    exerciseIds: ['ss.usequery.ex1'],
    quizId: 'ss.usequery.quiz',
  },
  {
    id: 'ss.cache',
    moduleId: MODULE,
    slug: 'cache-and-staleness',
    title: { bn: 'Cache ও Staleness', en: 'Cache & Staleness' },
    order: 3,
    difficulty: 'hard',
    estimatedMinutes: 22,
    content: {
      definition: {
        bn: 'TanStack Query প্রতিটি queryKey-র data cache-এ রাখে। staleTime নির্ধারণ করে কতক্ষণ data "fresh" বিবেচিত হবে — fresh থাকলে আবার fetch হয় না, instantly cache থেকে দেখানো হয়। এই সময় পেরোলে data "stale" হয় এবং নির্দিষ্ট ঘটনায় (যেমন window-এ ফেরা) পটভূমিতে refetch হয়, পুরোনো data দেখাতে দেখাতেই।',
        en: 'TanStack Query stores each queryKey’s data in a cache. staleTime decides how long data is considered "fresh" — while fresh it is not refetched and is shown instantly from the cache. After this time it becomes "stale" and, on certain events (like refocusing the window), it refetches in the background while still showing the old data.',
      },
      motivation: {
        bn: 'caching ছাড়া প্রতিটি navigation-এ আবার fetch হয় — ধীর ও অপচয়ী। আবার চিরকাল cache রাখলে user পুরোনো data দেখে। staleTime বুঝে ঠিক করা হলো এই দুইয়ের ভারসাম্য: দ্রুত অথচ যথেষ্ট টাটকা। এটি অ্যাপের গতি ও নির্ভুলতা দুটোতেই সরাসরি প্রভাব ফেলে।',
        en: 'Without caching, every navigation refetches — slow and wasteful. But caching forever shows the user stale data. Tuning staleTime balances the two: fast yet fresh enough. It directly affects both the app’s speed and its accuracy.',
      },
      analogy: {
        bn: 'staleTime হলো দুধের "best before" সময়: এর মধ্যে ফ্রিজ থেকে সরাসরি খাওয়া যায় (cache থেকে instant)। সময় পেরোলে সন্দেহ হয়, তাই পটভূমিতে নতুন দুধ আনা হয় — তবু পুরোনোটা ফেলে দেওয়ার আগে ব্যবহারযোগ্য।',
        en: 'staleTime is like milk’s "best before" time: within it you drink straight from the fridge (instant from cache). Past it you are unsure, so fresh milk is fetched in the background — though the old is still usable until replaced.',
      },
      syntax: [
        'useQuery({',
        '  queryKey: ["users"],',
        '  queryFn: fetchUsers,',
        '  staleTime: 60_000,   // ৬০s fresh; এর মধ্যে refetch নয়',
        '});',
        '',
        '// fresh হলে: cache থেকে instant',
        '// stale হলে: পুরোনো দেখিয়ে পটভূমিতে নতুন আনা',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'staleTime: 0 (ডিফল্ট) রেখেও অভিযোগ করা যে "খুব বেশি fetch হচ্ছে"। প্রায়-স্থিতিশীল data-তে একটি যুক্তিসঙ্গত staleTime দিন।',
          en: 'Leaving staleTime: 0 (the default) and then complaining it "fetches too much". Give near-stable data a sensible staleTime.',
        },
        {
          bn: 'cache-কে চিরস্থায়ী সত্য ভাবা। cache শুধু দ্রুত দেখানোর জন্য; staleness ও invalidation দিয়ে তা টাটকা রাখতে হয়।',
          en: 'Treating the cache as permanent truth. The cache is just for fast display; staleness and invalidation keep it fresh.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'ss.cache.quiz',
  },
  {
    id: 'ss.mutations',
    moduleId: MODULE,
    slug: 'mutations-and-invalidation',
    title: { bn: 'Mutation ও Invalidation', en: 'Mutations & Invalidation' },
    order: 4,
    difficulty: 'hard',
    estimatedMinutes: 24,
    content: {
      definition: {
        bn: 'mutation হলো server-এ data বদলানো (create/update/delete) — useMutation দিয়ে করা হয়। mutation সফল হলে cache-এ রাখা সম্পর্কিত data এখন পুরোনো; তাই onSuccess-এ queryClient.invalidateQueries({ queryKey }) দিয়ে সেই query-কে "invalidate" করা হয়, যা স্বয়ংক্রিয়ভাবে নতুন data refetch করায়।',
        en: 'A mutation is changing data on the server (create/update/delete) — done with useMutation. After a mutation succeeds, the related data in the cache is now outdated; so in onSuccess you "invalidate" that query with queryClient.invalidateQueries({ queryKey }), which automatically refetches fresh data.',
      },
      motivation: {
        bn: 'একটি নতুন todo যোগ করার পর list যদি হালনাগাদ না হয়, user বিভ্রান্ত হয় ("যোগ হলো কি হলো না?")। invalidation হলো mutation ও তার প্রভাবিত query-র মধ্যে সেতু — এটি নিশ্চিত করে পর্দার data সবসময় server-এর সাথে মেলে, হাতে হাতে cache আপডেট না করেও।',
        en: 'If the list does not update after adding a new todo, the user is confused ("did it add or not?"). Invalidation is the bridge between a mutation and the queries it affects — it ensures the on-screen data always matches the server, without hand-updating the cache.',
      },
      analogy: {
        bn: 'invalidation হলো একটি পুরোনো নোটিশ ছিঁড়ে ফেলে "নতুন তথ্য আসছে" বলা: পরিবর্তনের পর পুরোনো কপিকে "আর বিশ্বাসযোগ্য নয়" চিহ্নিত করলে সিস্টেম নিজেই টাটকা কপি এনে টাঙিয়ে দেয়।',
        en: 'Invalidation is like tearing down an old notice and saying "fresh info incoming": after a change you mark the old copy "no longer trustworthy", and the system fetches and posts a fresh copy itself.',
      },
      syntax: [
        'const queryClient = useQueryClient();',
        'const addTodo = useMutation({',
        '  mutationFn: (todo) => api.post("/todos", todo),',
        '  onSuccess: () => {',
        '    queryClient.invalidateQueries({ queryKey: ["todos"] });',
        '  },',
        '});',
        '',
        'addTodo.mutate({ text: "Learn Query" });',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'mutation-এর পর সম্পর্কিত query invalidate না করা, ফলে পর্দায় পুরোনো list থেকে যায়। onSuccess-এ invalidateQueries দিন।',
          en: 'Not invalidating the related query after a mutation, leaving a stale list on screen. Call invalidateQueries in onSuccess.',
        },
        {
          bn: 'ভুল queryKey invalidate করা। যে query-র data বদলেছে ঠিক তার key invalidate করুন (যেমন mutation ["todos"]-কে প্রভাবিত করলে ["todos"])।',
          en: 'Invalidating the wrong queryKey. Invalidate exactly the key whose data changed (e.g. ["todos"] when a mutation affects ["todos"]).',
        },
      ],
    },
    exerciseIds: ['ss.mutations.ex1'],
    quizId: 'ss.mutations.quiz',
  },
  {
    id: 'ss.optimistic',
    moduleId: MODULE,
    slug: 'optimistic-updates-and-races',
    title: { bn: 'Optimistic Update ও Race', en: 'Optimistic Updates & Races' },
    order: 5,
    difficulty: 'expert',
    estimatedMinutes: 24,
    content: {
      definition: {
        bn: 'optimistic update মানে server-এর উত্তরের জন্য অপেক্ষা না করে UI-কে সঙ্গে সঙ্গে "সফল হয়েছে ধরে" আপডেট করা, এবং server ব্যর্থ হলে আগের অবস্থায় rollback করা। race condition তখন হয় যখন দ্রুত পরপর request-এর উত্তর ভুল ক্রমে এসে পুরোনো উত্তর নতুনকে চাপা দেয়; queryKey ও Query-র built-in cancellation এই সমস্যা সামলাতে সাহায্য করে।',
        en: 'An optimistic update means updating the UI immediately "as if it succeeded" without waiting for the server’s reply, and rolling back to the previous state if the server fails. A race condition happens when replies to rapid successive requests arrive out of order and an old reply overwrites a new one; queryKeys and Query’s built-in cancellation help handle this.',
      },
      motivation: {
        bn: 'like বোতাম বা checkbox-এ server-এর উত্তরের জন্য অপেক্ষা করলে UI ধীর লাগে। optimistic update তাৎক্ষণিক, স্ন্যাপি অভিজ্ঞতা দেয়। তবে এটি জটিল — ব্যর্থতায় rollback ও race সামলানো জরুরি, নাহলে UI ও server বেমানান হয়ে যায়।',
        en: 'Waiting for the server’s reply on a like button or checkbox makes the UI feel slow. An optimistic update gives an instant, snappy experience. But it is complex — you must roll back on failure and handle races, or the UI and server fall out of sync.',
      },
      analogy: {
        bn: 'optimistic update হলো বন্ধুকে ধার দেওয়ার আগেই "টাকা পেয়ে গেছি ধরে" হিসাব রাখা: সাধারণত ঠিক, কিন্তু সে ফেরত না দিলে হিসাব আগের অবস্থায় ফেরাতে (rollback) হয়।',
        en: 'An optimistic update is like booking "money received" before your friend actually repays: usually fine, but if they do not repay you must revert (roll back) the ledger to its previous state.',
      },
      syntax: [
        'useMutation({',
        '  mutationFn: toggleLike,',
        '  onMutate: async (id) => {',
        '    await queryClient.cancelQueries({ queryKey: ["post", id] });',
        '    const prev = queryClient.getQueryData(["post", id]);',
        '    queryClient.setQueryData(["post", id], optimisticValue);',
        '    return { prev };            // rollback-এর জন্য',
        '  },',
        '  onError: (err, id, ctx) =>',
        '    queryClient.setQueryData(["post", id], ctx.prev), // rollback',
        '});',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'optimistic update করে ব্যর্থতায় rollback না করা। server fail করলে UI ভুল "সফল" অবস্থায় আটকে থাকে — onError-এ আগের data ফেরান।',
          en: 'Doing an optimistic update but not rolling back on failure. If the server fails, the UI is stuck in a wrong "success" state — restore the previous data in onError.',
        },
        {
          bn: 'race condition উপেক্ষা করা। চলমান query বাতিল (cancelQueries) না করলে পুরোনো response নতুনকে চাপা দিতে পারে।',
          en: 'Ignoring race conditions. Without cancelling in-flight queries (cancelQueries) an old response can overwrite a newer one.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'ss.optimistic.quiz',
  },
];

export const serverStateExercises: Exercise[] = [
  {
    id: 'ss.states.ex1',
    lessonId: 'ss.states',
    type: 'fix_the_bug',
    prompt: {
      bn: 'এই component শুধু success case render করছে — loading ও error উপেক্ষা করছে, তাই loading-এ crash/ফাঁকা হয়। isLoading ও isError আলাদাভাবে সামলে ঠিক করুন।',
      en: 'This component renders only the success case — it ignores loading and error, so it crashes/blanks while loading. Fix it by handling isLoading and isError separately.',
    },
    starterCode: [
      'function Users({ data, isLoading, isError }) {',
      '  return <ul>{data.map((u) => <li key={u.id}>{u.name}</li>)}</ul>;',
      '}',
    ].join('\n'),
    solution: [
      'function Users({ data, isLoading, isError }) {',
      '  if (isLoading) return <Spinner />;',
      '  if (isError) return <Error />;',
      '  return <ul>{data.map((u) => <li key={u.id}>{u.name}</li>)}</ul>;',
      '}',
    ].join('\n'),
    hints: [
      { bn: 'data ব্যবহারের আগে isLoading ও isError পরীক্ষা করুন।', en: 'Check isLoading and isError before using data.' },
      { bn: 'loading হলে <Spinner />, error হলে <Error /> return করুন।', en: 'Return <Spinner /> while loading and <Error /> on error.' },
    ],
    difficulty: 'medium',
  },
  {
    id: 'ss.usequery.ex1',
    lessonId: 'ss.usequery',
    type: 'fix_the_bug',
    prompt: {
      bn: 'এই useQuery একটি নির্দিষ্ট user (id) আনছে, কিন্তু queryKey-তে id নেই — তাই id বদলালেও পুরোনো user-এর cache দেখায়। queryKey-তে id যোগ করে ঠিক করুন।',
      en: 'This useQuery fetches a specific user (id), but the queryKey omits id — so when id changes it shows the previous user’s cache. Fix it by adding id to the queryKey.',
    },
    starterCode: [
      'useQuery({',
      '  queryKey: ["user"],',
      '  queryFn: () => fetchUser(id),',
      '});',
    ].join('\n'),
    solution: [
      'useQuery({',
      '  queryKey: ["user", id],',
      '  queryFn: () => fetchUser(id),',
      '});',
    ].join('\n'),
    hints: [
      { bn: 'queryKey-তে query-র সব dependency অন্তর্ভুক্ত করতে হয়।', en: 'A queryKey must include all of the query’s dependencies.' },
      { bn: 'id যোগ করুন: ["user", id]।', en: 'Add id: ["user", id].' },
    ],
    difficulty: 'hard',
  },
  {
    id: 'ss.mutations.ex1',
    lessonId: 'ss.mutations',
    type: 'fix_the_bug',
    prompt: {
      bn: 'এই mutation সফল হলেও ["todos"] query invalidate করছে না, তাই নতুন todo list-এ দেখা যায় না। onSuccess-এ invalidateQueries যোগ করে ঠিক করুন।',
      en: 'This mutation succeeds but does not invalidate the ["todos"] query, so a new todo does not appear in the list. Fix it by adding invalidateQueries in onSuccess.',
    },
    starterCode: [
      'const addTodo = useMutation({',
      '  mutationFn: (todo) => api.post("/todos", todo),',
      '});',
    ].join('\n'),
    solution: [
      'const addTodo = useMutation({',
      '  mutationFn: (todo) => api.post("/todos", todo),',
      '  onSuccess: () => {',
      '    queryClient.invalidateQueries({ queryKey: ["todos"] });',
      '  },',
      '});',
    ].join('\n'),
    hints: [
      { bn: 'mutation সফল হলে সম্পর্কিত query invalidate করতে হয়।', en: 'When a mutation succeeds, invalidate the related query.' },
      { bn: 'onSuccess-এ queryClient.invalidateQueries({ queryKey: ["todos"] }) দিন।', en: 'In onSuccess call queryClient.invalidateQueries({ queryKey: ["todos"] }).' },
    ],
    difficulty: 'hard',
  },
];

export const serverStateQuizzes: Quiz[] = [
  {
    id: 'ss.whatis.quiz',
    lessonId: 'ss.whatis',
    questions: [
      {
        id: 'ss.whatis.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'server state-কে UI state থেকে আলাদা করে কোন বৈশিষ্ট্যটি?', en: 'Which trait sets server state apart from UI state?' },
        options: [
          { bn: 'এটি সবসময় একটি string', en: 'It is always a string' },
          { bn: 'এটি দূরবর্তী, ভাগ-করা ও stale হতে পারে', en: 'It is remote, shared and can go stale' },
          { bn: 'এটি কখনো বদলায় না', en: 'It never changes' },
          { bn: 'এটি শুধু local', en: 'It is purely local' },
        ],
        answer: 1,
        explanation: {
          bn: 'server data-র আসল মালিক সার্ভার; আপনার কপি পুরোনো হতে পারে, অন্যরা বদলাতে পারে।',
          en: 'The server owns the data; your copy can go stale and others can change it.',
        },
        difficulty: 'medium',
      },
      {
        id: 'ss.whatis.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'একবার fetch করা server data চিরকাল টাটকা থাকে, refetch-এর দরকার নেই।', en: 'Once-fetched server data stays fresh forever, needing no refetch.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: false,
        explanation: {
          bn: 'server data stale হয়; refetch/invalidation দিয়ে টাটকা রাখতে হয়।',
          en: 'Server data goes stale; refetch/invalidation keeps it fresh.',
        },
        difficulty: 'medium',
      },
    ],
  },
  {
    id: 'ss.states.quiz',
    lessonId: 'ss.states',
    questions: [
      {
        id: 'ss.states.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'async fetch-এ কোন চারটি UI অবস্থা সবসময় বিবেচনা করা উচিত?', en: 'Which four UI states should always be considered for an async fetch?' },
        options: [
          { bn: 'start, middle, end, done', en: 'start, middle, end, done' },
          { bn: 'loading, error, empty, success', en: 'loading, error, empty, success' },
          { bn: 'red, green, blue, yellow', en: 'red, green, blue, yellow' },
          { bn: 'open, close, pause, play', en: 'open, close, pause, play' },
        ],
        answer: 1,
        explanation: {
          bn: 'চারটি অবস্থা আলাদাভাবে সামলালে UI নির্ভরযোগ্য হয়।',
          en: 'Handling the four states distinctly makes the UI reliable.',
        },
        difficulty: 'medium',
      },
      {
        id: 'ss.states.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'ফলাফল শূন্য (empty) হওয়া একটি error — তাই error বার্তা দেখানো উচিত।', en: 'An empty result is an error — so you should show an error message.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: false,
        explanation: {
          bn: 'empty একটি বৈধ, সফল অবস্থা; "কিছু নেই" বার্তা দিন, error নয়।',
          en: 'Empty is a valid, successful state; show a "nothing here" message, not an error.',
        },
        difficulty: 'medium',
      },
    ],
  },
  {
    id: 'ss.usequery.quiz',
    lessonId: 'ss.usequery',
    questions: [
      {
        id: 'ss.usequery.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'useQuery-তে queryKey-র মূল ভূমিকা কী?', en: 'What is the main role of the queryKey in useQuery?' },
        options: [
          { bn: 'data-কে cache-এ অনন্যভাবে শনাক্ত করা', en: 'Uniquely identifying the data in the cache' },
          { bn: 'CSS class দেওয়া', en: 'Providing a CSS class' },
          { bn: 'component-কে style করা', en: 'Styling the component' },
          { bn: 'route নির্ধারণ করা', en: 'Deciding the route' },
        ],
        answer: 0,
        explanation: {
          bn: 'queryKey দিয়ে Query জানে কোন data cache-এ রাখা/খোঁজা/invalidate করতে হবে।',
          en: 'The queryKey lets Query know which data to cache/look up/invalidate.',
        },
        difficulty: 'hard',
      },
      {
        id: 'ss.usequery.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'একটি query id-র উপর নির্ভর করলে সেই id queryKey-তে অন্তর্ভুক্ত করা উচিত।', en: 'If a query depends on an id, that id should be included in the queryKey.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: true,
        explanation: {
          bn: 'key-তে id থাকলে id বদলালে সঠিক নতুন data আনা ও cache হয়।',
          en: 'With id in the key, changing id fetches and caches the correct new data.',
        },
        difficulty: 'hard',
      },
    ],
  },
  {
    id: 'ss.cache.quiz',
    lessonId: 'ss.cache',
    questions: [
      {
        id: 'ss.cache.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'staleTime কী নির্ধারণ করে?', en: 'What does staleTime decide?' },
        options: [
          { bn: 'কতক্ষণ data "fresh" বিবেচিত হবে (তার মধ্যে refetch নয়)', en: 'How long data is considered "fresh" (no refetch within it)' },
          { bn: 'component-এর রঙ', en: 'The component’s colour' },
          { bn: 'network-এর গতি', en: 'The network speed' },
          { bn: 'কয়টি component আছে', en: 'How many components exist' },
        ],
        answer: 0,
        explanation: {
          bn: 'fresh থাকলে cache থেকে instant দেখানো হয়; এরপর stale হলে পটভূমিতে refetch।',
          en: 'While fresh it is shown instantly from cache; after that, when stale, it refetches in the background.',
        },
        difficulty: 'hard',
      },
      {
        id: 'ss.cache.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'cache-এ থাকা data সবসময় server-এর বর্তমান সত্যের নিশ্চিত প্রতিফলন।', en: 'Data in the cache is always a guaranteed reflection of the server’s current truth.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: false,
        explanation: {
          bn: 'cache পুরোনো হতে পারে; staleness ও invalidation দিয়ে টাটকা রাখতে হয়।',
          en: 'The cache can be outdated; staleness and invalidation keep it fresh.',
        },
        difficulty: 'hard',
      },
    ],
  },
  {
    id: 'ss.mutations.quiz',
    lessonId: 'ss.mutations',
    questions: [
      {
        id: 'ss.mutations.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'একটি mutation সফল হওয়ার পর list টাটকা রাখতে সাধারণত কী করা হয়?', en: 'After a mutation succeeds, what is usually done to keep the list fresh?' },
        options: [
          { bn: 'পেজ reload করা', en: 'Reload the page' },
          { bn: 'সম্পর্কিত query invalidate করা (invalidateQueries)', en: 'Invalidate the related query (invalidateQueries)' },
          { bn: 'অ্যাপ বন্ধ করা', en: 'Close the app' },
          { bn: 'কিছুই না', en: 'Nothing' },
        ],
        answer: 1,
        explanation: {
          bn: 'invalidateQueries পুরোনো cache-কে বাতিল করে স্বয়ংক্রিয় refetch ঘটায়।',
          en: 'invalidateQueries marks the old cache invalid and triggers an automatic refetch.',
        },
        difficulty: 'hard',
      },
      {
        id: 'ss.mutations.quiz.q2',
        type: 'multiple_choice',
        prompt: { bn: 'server-এ data create/update/delete করতে TanStack Query-র কোনটি?', en: 'Which TanStack Query tool is for create/update/delete on the server?' },
        options: [
          { bn: 'useQuery', en: 'useQuery' },
          { bn: 'useMutation', en: 'useMutation' },
          { bn: 'useState', en: 'useState' },
          { bn: 'useMemo', en: 'useMemo' },
        ],
        answer: 1,
        explanation: {
          bn: 'useQuery পড়ার জন্য; data বদলানোর (write) জন্য useMutation।',
          en: 'useQuery is for reading; useMutation is for changing (writing) data.',
        },
        difficulty: 'hard',
      },
    ],
  },
  {
    id: 'ss.optimistic.quiz',
    lessonId: 'ss.optimistic',
    questions: [
      {
        id: 'ss.optimistic.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'optimistic update মানে কী?', en: 'What does an optimistic update mean?' },
        options: [
          { bn: 'server-এর উত্তরের জন্য অপেক্ষা করে তবেই UI বদলানো', en: 'Waiting for the server’s reply before changing the UI' },
          { bn: 'server-এর উত্তরের আগেই UI সঙ্গে সঙ্গে আপডেট করা, ব্যর্থতায় rollback', en: 'Updating the UI immediately before the server replies, rolling back on failure' },
          { bn: 'কখনো UI আপডেট না করা', en: 'Never updating the UI' },
          { bn: 'শুধু loading spinner দেখানো', en: 'Only showing a loading spinner' },
        ],
        answer: 1,
        explanation: {
          bn: 'optimistic update তাৎক্ষণিক অনুভূতি দেয়; তবে ব্যর্থতায় rollback আবশ্যক।',
          en: 'An optimistic update feels instant; but rollback on failure is required.',
        },
        difficulty: 'expert',
      },
      {
        id: 'ss.optimistic.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'optimistic update করলে server ব্যর্থ হওয়ার ক্ষেত্রে আগের অবস্থায় rollback করা প্রয়োজন।', en: 'With an optimistic update, rolling back to the previous state is needed if the server fails.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: true,
        explanation: {
          bn: 'rollback ছাড়া UI ভুল "সফল" অবস্থায় আটকে server-এর সাথে বেমানান হয়।',
          en: 'Without rollback the UI stays in a wrong "success" state, out of sync with the server.',
        },
        difficulty: 'expert',
      },
    ],
  },
];
