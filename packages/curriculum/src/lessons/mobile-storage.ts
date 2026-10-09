import type { Exercise, Lesson, Quiz } from '@devora/shared';

const MODULE = 'mobile-storage';

/**
 * Level 30 — Mobile Storage (skill: mobile).
 *
 * Prerequisites: Levels 27 (Mobile Development), 29 (Native Features). Covers
 * on-device persistence: what/why, AsyncStorage for ordinary data, SecureStore
 * for secrets, CHOOSING the right store, offline persistence/hydration,
 * caching with TTL, and pitfalls.
 *
 * Accuracy notes:
 *  - AsyncStorage (@react-native-async-storage/async-storage) is UNENCRYPTED
 *    key-value string storage, async (Promise-based). This app uses it for
 *    Zustand `persist` (settings/progress/mentor/onboarding) and for the dev
 *    session/user records.
 *  - SecureStore (expo-secure-store) stores small secrets ENCRYPTED in the OS
 *    keychain/keystore (setItemAsync/getItemAsync/deleteItemAsync). It is the
 *    CORRECT place for credentials/tokens. It is NOT currently installed in
 *    this app; the lessons teach the correct pattern without claiming the app
 *    ships it, and are honest that the app currently keeps its DEV session in
 *    AsyncStorage (acceptable for the mock/dev auth; production credentials
 *    belong in SecureStore).
 *  - The hard rule taught here: never store secrets/tokens in plain
 *    AsyncStorage for production; use SecureStore for secrets and AsyncStorage
 *    for non-sensitive preferences/cache.
 *
 * Natural Bangla; technical terms stay in English.
 */
export const mobileStorageLessons: Lesson[] = [
  {
    id: 'ms.whatis',
    moduleId: MODULE,
    slug: 'persistent-storage-on-mobile',
    title: { bn: 'Mobile-এ Persistent Storage', en: 'Persistent Storage on Mobile' },
    order: 0,
    difficulty: 'medium',
    estimatedMinutes: 18,
    content: {
      definition: {
        bn: 'persistent storage হলো এমন ডেটা যা অ্যাপ বন্ধ করে আবার খুললেও টিকে থাকে — মেমরিতে থাকা state অ্যাপ বন্ধ হলে মুছে যায়, কিন্তু storage ডিস্কে সংরক্ষিত থাকে। mobile-এ এটি সাধারণত একটি key-value মডেল: একটি key-এর নিচে একটি string মান সংরক্ষণ করা হয় (জটিল object হলে JSON.stringify করে)।',
        en: 'Persistent storage is data that survives closing and reopening the app — in-memory state is lost when the app closes, but storage is saved to disk. On mobile it is typically a key-value model: a string value is stored under a key (a complex object is JSON.stringify’d first).',
      },
      motivation: {
        bn: 'persistent storage ছাড়া প্রতিবার অ্যাপ খুললে user আবার login, আবার সেটিংস, আবার শুরু থেকে — অসহনীয়। storage দিয়ে ভাষা-পছন্দ, progress, session সংরক্ষিত থাকে, তাই অভিজ্ঞতা ধারাবাহিক হয়। এই অ্যাপও storage দিয়ে settings/progress মনে রাখে।',
        en: 'Without persistent storage, every app launch forces the user to log in again, re-set settings, start over — unbearable. Storage preserves language preference, progress, and session, so the experience is continuous. This app, too, remembers settings/progress via storage.',
      },
      analogy: {
        bn: 'মেমরির state হলো হোয়াইটবোর্ডের লেখা — ঘর ছাড়লে মুছে যায়; persistent storage হলো একটি নোটবই — পরে এসেও পড়া যায়। key হলো নোটবইয়ের পৃষ্ঠার লেবেল, value হলো সেই পৃষ্ঠার লেখা।',
        en: 'In-memory state is like writing on a whiteboard — wiped when you leave the room; persistent storage is a notebook — readable when you return. The key is the notebook page’s label, the value is what’s written on that page.',
      },
      syntax: [
        '// key-value মডেল (object হলে JSON string করে রাখা)',
        'await Storage.setItem("devora.settings", JSON.stringify({ language: "bn" }));',
        'const raw = await Storage.getItem("devora.settings");',
        'const settings = raw ? JSON.parse(raw) : null;',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'object সরাসরি সংরক্ষণের চেষ্টা। key-value storage শুধু string রাখে; আগে JSON.stringify, পড়ার সময় JSON.parse করুন।',
          en: 'Trying to store an object directly. Key-value storage holds only strings; JSON.stringify first, and JSON.parse when reading.',
        },
        {
          bn: 'সব ধরনের ডেটা একই storage-এ রাখা। সংবেদনশীল secret আর সাধারণ preference আলাদা storage-এ রাখতে হয় (পরের পাঠ দেখুন)।',
          en: 'Putting every kind of data in the same storage. Sensitive secrets and ordinary preferences belong in different stores (see later lessons).',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'ms.whatis.quiz',
  },
  {
    id: 'ms.asyncstorage',
    moduleId: MODULE,
    slug: 'asyncstorage-for-ordinary-data',
    title: { bn: 'সাধারণ ডেটার জন্য AsyncStorage', en: 'AsyncStorage for Ordinary Data' },
    order: 1,
    difficulty: 'medium',
    estimatedMinutes: 22,
    content: {
      definition: {
        bn: 'AsyncStorage (@react-native-async-storage/async-storage) হলো একটি সরল, async, এনক্রিপ্ট-না-করা key-value storage — সাধারণ, অ-সংবেদনশীল ডেটার জন্য উপযুক্ত (ভাষা-পছন্দ, থিম, progress, cache)। এর API Promise-ভিত্তিক: setItem(key, value)/getItem(key)/removeItem(key), সবই await করতে হয়। এই অ্যাপ Zustand-এর persist (settings/progress) এর জন্য AsyncStorage ব্যবহার করে।',
        en: 'AsyncStorage (@react-native-async-storage/async-storage) is a simple, async, UNencrypted key-value store — suited to ordinary, non-sensitive data (language preference, theme, progress, cache). Its API is Promise-based: setItem(key, value)/getItem(key)/removeItem(key), all awaited. This app uses AsyncStorage for Zustand’s persist (settings/progress).',
      },
      motivation: {
        bn: 'অধিকাংশ অ্যাপ-state সংবেদনশীল নয় — এগুলোর জন্য AsyncStorage সহজ, দ্রুত ও যথেষ্ট। Zustand persist এর সাথে মিলিয়ে এটি store-কে স্বয়ংক্রিয়ভাবে ডিস্কে রাখে ও শুরুতে hydrate করে, তাই আপনাকে হাতে কম লিখতে হয়।',
        en: 'Most app state is not sensitive — for it AsyncStorage is simple, fast and sufficient. Combined with Zustand persist it automatically saves the store to disk and hydrates on startup, so you write less by hand.',
      },
      analogy: {
        bn: 'AsyncStorage হলো টেবিলের ড্রয়ার: দ্রুত, হাতের কাছে, দৈনন্দিন জিনিস রাখার জন্য — কিন্তু তালাবিহীন, তাই মূল্যবান গোপন জিনিস (secret) এখানে রাখা উচিত নয়। আর ড্রয়ার খুলতে একটু সময় লাগে (async), তাই অপেক্ষা (await) করতে হয়।',
        en: 'AsyncStorage is like a desk drawer: fast, at hand, for everyday items — but unlocked, so you should not keep valuables (secrets) there. And the drawer takes a moment to open (async), so you must wait (await).',
      },
      syntax: [
        'import AsyncStorage from "@react-native-async-storage/async-storage";',
        '',
        'await AsyncStorage.setItem("devora.lang", "bn");',
        'const lang = await AsyncStorage.getItem("devora.lang"); // await জরুরি',
        'await AsyncStorage.removeItem("devora.lang");',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'AsyncStorage-কে synchronous ভাবা। getItem একটি Promise ফেরায়; await না করলে মান নয়, Promise পাবেন।',
          en: 'Treating AsyncStorage as synchronous. getItem returns a Promise; without await you get a Promise, not the value.',
        },
        {
          bn: 'AsyncStorage-এ token/পাসওয়ার্ডের মতো secret রাখা। এটি এনক্রিপ্ট-না-করা; secret-এর জন্য SecureStore ব্যবহার করুন (পরের পাঠ)।',
          en: 'Storing secrets like tokens/passwords in AsyncStorage. It is unencrypted; use SecureStore for secrets (next lesson).',
        },
      ],
    },
    exerciseIds: ['ms.asyncstorage.ex1'],
    quizId: 'ms.asyncstorage.quiz',
  },
  {
    id: 'ms.securestore',
    moduleId: MODULE,
    slug: 'securestore-for-secrets',
    title: { bn: 'Secret-এর জন্য SecureStore', en: 'SecureStore for Secrets' },
    order: 2,
    difficulty: 'medium',
    estimatedMinutes: 22,
    content: {
      definition: {
        bn: 'SecureStore (expo-secure-store) ছোট সংবেদনশীল মান — যেমন auth token বা credential — OS-এর এনক্রিপ্টেড keychain (iOS) / keystore (Android)-এ রাখে। API: setItemAsync(key, value)/getItemAsync(key)/deleteItemAsync(key)। এটি অল্প পরিমাণ secret-এর জন্য; বড় বা অ-সংবেদনশীল ডেটার জন্য নয়। (দ্রষ্টব্য: এই অ্যাপে expo-secure-store এখনো যুক্ত নেই; production credential-এর সঠিক স্থান এটিই।)',
        en: 'SecureStore (expo-secure-store) keeps small sensitive values — like an auth token or credential — in the OS’s encrypted keychain (iOS) / keystore (Android). API: setItemAsync(key, value)/getItemAsync(key)/deleteItemAsync(key). It is for small secrets; not for large or non-sensitive data. (Note: expo-secure-store is not yet wired into this app; it is the correct home for production credentials.)',
      },
      motivation: {
        bn: 'token/credential AsyncStorage-এ (এনক্রিপ্ট-না-করা) রাখা একটি নিরাপত্তা ঝুঁকি — root/জেলব্রেক বা backup থেকে তা পড়া যেতে পারে। SecureStore OS-এর হার্ডওয়্যার-সমর্থিত এনক্রিপশন ব্যবহার করে, তাই secret উল্লেখযোগ্যভাবে বেশি সুরক্ষিত থাকে।',
        en: 'Keeping tokens/credentials in AsyncStorage (unencrypted) is a security risk — they can be read from a rooted/jailbroken device or a backup. SecureStore uses the OS’s hardware-backed encryption, so secrets are significantly better protected.',
      },
      analogy: {
        bn: 'AsyncStorage যদি খোলা ড্রয়ার হয়, SecureStore হলো দেয়ালে গাঁথা তালাবদ্ধ সিন্দুক (keychain/keystore): মূল্যবান গোপন জিনিস (token) এখানেই রাখা উচিত, সাধারণ কাগজপত্র (preference) নয়।',
        en: 'If AsyncStorage is an open drawer, SecureStore is a locked wall safe (keychain/keystore): valuables (tokens) belong here, not everyday papers (preferences).',
      },
      syntax: [
        '// expo-secure-store (সঠিক প্যাটার্ন; এই অ্যাপে এখনো যুক্ত নয়)',
        'import * as SecureStore from "expo-secure-store";',
        '',
        'await SecureStore.setItemAsync("authToken", token);',
        'const token = await SecureStore.getItemAsync("authToken");',
        'await SecureStore.deleteItemAsync("authToken");',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'SecureStore-এ বড় বা অ-সংবেদনশীল ডেটা (যেমন পুরো cache) রাখা। এটি ছোট secret-এর জন্য; সাধারণ ডেটা AsyncStorage-এ রাখুন।',
          en: 'Storing large or non-sensitive data (e.g. a whole cache) in SecureStore. It is for small secrets; keep ordinary data in AsyncStorage.',
        },
        {
          bn: 'SecureStore-ও synchronous ভাবা। এর API-ও async (setItemAsync/getItemAsync); await করুন।',
          en: 'Treating SecureStore as synchronous too. Its API is also async (setItemAsync/getItemAsync); await it.',
        },
      ],
    },
    exerciseIds: ['ms.securestore.ex1'],
    quizId: 'ms.securestore.quiz',
  },
  {
    id: 'ms.choosing',
    moduleId: MODULE,
    slug: 'choosing-the-right-store',
    title: { bn: 'সঠিক Store বেছে নেওয়া', en: 'Choosing the Right Store' },
    order: 3,
    difficulty: 'hard',
    estimatedMinutes: 22,
    content: {
      definition: {
        bn: 'সঠিক storage নির্বাচনের নিয়মটি সরল কিন্তু গুরুত্বপূর্ণ: secret (token, credential, API-key-সদৃশ মান) → SecureStore (এনক্রিপ্টেড)। সাধারণ, অ-সংবেদনশীল preference/state/cache (ভাষা, থিম, progress) → AsyncStorage। বড় কাঠামোগত ডেটা বা জটিল কোয়েরি → একটি on-device database (যেমন SQLite)। মূল বিভাজক প্রশ্ন: "এই মান ফাঁস হলে কি ক্ষতি?"',
        en: 'The rule for choosing storage is simple but important: secrets (token, credential, API-key-like values) → SecureStore (encrypted). Ordinary, non-sensitive preferences/state/cache (language, theme, progress) → AsyncStorage. Large structured data or complex queries → an on-device database (e.g. SQLite). The key dividing question: "what is the harm if this value leaks?"',
      },
      motivation: {
        bn: 'ভুল store বাছাই দুই দিকেই ক্ষতিকর: secret-কে AsyncStorage-এ রাখলে নিরাপত্তা ঝুঁকি; আবার সাধারণ cache-কে SecureStore-এ ঠেসে দিলে অপ্রয়োজনীয় জটিলতা ও সীমাবদ্ধতা। সচেতন নির্বাচন অ্যাপকে নিরাপদ ও কার্যক্ষম রাখে।',
        en: 'The wrong choice hurts both ways: putting a secret in AsyncStorage is a security risk; cramming ordinary cache into SecureStore adds needless complexity and limits. A deliberate choice keeps the app both secure and efficient.',
      },
      analogy: {
        bn: 'এটা জিনিসপত্র গোছানোর মতো: পাসপোর্ট-গয়না (secret) যায় সিন্দুকে (SecureStore), দৈনন্দিন কাগজ (preference) যায় ড্রয়ারে (AsyncStorage), আর বড় ফাইল-আর্কাইভ (structured data) যায় আলমারিতে (database)। সব এক জায়গায় রাখা বিশৃঙ্খল ও অনিরাপদ।',
        en: 'It is like organising belongings: passport/jewellery (secrets) go in the safe (SecureStore), everyday papers (preferences) in the drawer (AsyncStorage), and a big file archive (structured data) in the cabinet (database). Putting everything in one place is messy and unsafe.',
      },
      syntax: [
        '// নিয়ম: ফাঁস হলে ক্ষতি? → SecureStore; নয়তো → AsyncStorage',
        'await SecureStore.setItemAsync("authToken", token);      // secret',
        'await AsyncStorage.setItem("devora.lang", "bn");          // preference',
        'await AsyncStorage.setItem("cache.lessons", JSON.stringify(list)); // cache',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'সুবিধার জন্য সব কিছু AsyncStorage-এ রাখা, token-সহ। secret সবসময় SecureStore-এ রাখুন।',
          en: 'Putting everything in AsyncStorage for convenience, including tokens. Always keep secrets in SecureStore.',
        },
        {
          bn: 'ভাবা SecureStore-ই সবচেয়ে ভালো তাই সব সেখানে রাখা। অ-সংবেদনশীল/বড় ডেটা SecureStore-এর জন্য নয়; উপযুক্ত store বাছুন।',
          en: 'Thinking SecureStore is "best" so putting everything there. Non-sensitive/large data is not for SecureStore; pick the appropriate store.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'ms.choosing.quiz',
  },
  {
    id: 'ms.offline',
    moduleId: MODULE,
    slug: 'offline-persistence-and-hydration',
    title: { bn: 'Offline Persistence ও Hydration', en: 'Offline Persistence and Hydration' },
    order: 4,
    difficulty: 'hard',
    estimatedMinutes: 24,
    content: {
      definition: {
        bn: 'offline persistence মানে প্রয়োজনীয় ডেটা ডিস্কে রেখে দেওয়া যাতে ইন্টারনেট ছাড়াও অ্যাপ কাজ করে। প্যাটার্ন: state-কে JSON করে storage-এ লিখুন; অ্যাপ শুরুতে সেটি পড়ে state পুনরুদ্ধার করুন — একে বলে "hydration"। এই অ্যাপে Zustand persist স্বয়ংক্রিয়ভাবে এটি করে (settings/progress ডিস্কে, শুরুতে hydrate; একটি hydrated ফ্ল্যাগ UI-কে জানায় কখন ডেটা প্রস্তুত)।',
        en: 'Offline persistence means keeping needed data on disk so the app works without internet. The pattern: serialise state to JSON and write it to storage; on startup read it back to restore state — this is "hydration". In this app Zustand persist does this automatically (settings/progress on disk, hydrated at startup; a hydrated flag tells the UI when data is ready).',
      },
      motivation: {
        bn: 'mobile-এ সংযোগ অনিশ্চিত — ট্রেন, লিফট, কম ডেটা। offline persistence থাকলে user নেট ছাড়াও তাদের progress, সেটিংস ও ক্যাশড কনটেন্ট দেখতে পায়, ফলে অ্যাপ নির্ভরযোগ্য অনুভূত হয়। hydration ফ্ল্যাগ ছাড়া UI ফাঁকা/ভুল অবস্থায় ঝলকাতে পারে।',
        en: 'On mobile, connectivity is uncertain — trains, lifts, low data. With offline persistence the user sees their progress, settings and cached content even without a network, so the app feels reliable. Without a hydration flag the UI can flash in an empty/wrong state.',
      },
      analogy: {
        bn: 'persistence হলো বাইরে যাওয়ার আগে জরুরি জিনিস ব্যাগে গুছিয়ে নেওয়া; hydration হলো ফিরে এসে ব্যাগ খুলে আবার সব জায়গামতো সাজানো। hydrated ফ্ল্যাগ হলো "সাজানো শেষ, এখন ব্যবহার করা যাবে" সংকেত।',
        en: 'Persistence is packing essentials into a bag before going out; hydration is unpacking and arranging everything back in place on return. The hydrated flag is the "unpacking done, ready to use now" signal.',
      },
      syntax: [
        '// এই অ্যাপের Zustand persist (সরলীকৃত)',
        'persist(creator, {',
        '  name: "devora.settings",',
        '  storage: createJSONStorage(() => AsyncStorage), // ডিস্কে JSON',
        '});',
        '// শুরুতে স্বয়ংক্রিয় hydration; hydrated ফ্ল্যাগ দেখে UI render',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'hydration শেষ হওয়ার আগেই persisted state ব্যবহার করে UI render করা, ফলে ভুল/ফাঁকা অবস্থা ঝলকায়। hydrated ফ্ল্যাগ না হলে অপেক্ষা করুন।',
          en: 'Rendering the UI using persisted state before hydration finishes, flashing a wrong/empty state. Wait until the hydrated flag is set.',
        },
        {
          bn: 'সব কিছু persist করা (যেমন ক্ষণস্থায়ী loading state)। partialize দিয়ে শুধু যা দরকার তা-ই সংরক্ষণ করুন।',
          en: 'Persisting everything (e.g. transient loading state). Use partialize to persist only what is needed.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'ms.offline.quiz',
  },
  {
    id: 'ms.caching',
    moduleId: MODULE,
    slug: 'caching-and-ttl',
    title: { bn: 'Caching ও TTL', en: 'Caching and TTL' },
    order: 5,
    difficulty: 'hard',
    estimatedMinutes: 24,
    content: {
      definition: {
        bn: 'caching হলো আগে আনা ডেটা পরে দ্রুত দেখানোর জন্য সংরক্ষণ করা। কিন্তু cache বাসি (stale) হতে পারে, তাই প্রতিটি cache entry-র সাথে একটি timestamp রেখে একটি TTL (time-to-live) ঠিক করা হয়: TTL পেরোলে cache-কে "expired" ধরে নতুন করে আনা হয়। এতে দ্রুততা ও সতেজতার মধ্যে ভারসাম্য থাকে।',
        en: 'Caching is storing previously fetched data to show it quickly later. But a cache can go stale, so you store a timestamp with each cache entry and set a TTL (time-to-live): once the TTL passes, the cache is treated as "expired" and refetched. This balances speed with freshness.',
      },
      motivation: {
        bn: 'cache না থাকলে প্রতিবার নেটওয়ার্ক কল — ধীর, ব্যয়বহুল, offline-এ অকার্যকর। কিন্তু মেয়াদ ছাড়া cache ব্যবহারকারীকে পুরোনো/ভুল তথ্য দেখায়। timestamp+TTL দিয়ে আপনি গতি পান, আবার নির্দিষ্ট সময় পর তাজা ডেটাও নিশ্চিত করেন।',
        en: 'Without a cache, every action means a network call — slow, costly, useless offline. But a cache with no expiry shows users old/wrong data. With timestamp+TTL you get speed, yet guarantee fresh data after a set time.',
      },
      analogy: {
        bn: 'cache হলো ফ্রিজে রাখা রান্না: দ্রুত পরিবেশন করা যায়, কিন্তু প্রতিটি পাত্রে তারিখ (timestamp) লিখে রাখলে বোঝা যায় কবে এটি আর "তাজা" নয় (TTL পেরিয়েছে) — তখন নতুন রান্না (refetch) দরকার।',
        en: 'A cache is like cooked food in the fridge: quick to serve, but writing a date (timestamp) on each container tells you when it is no longer "fresh" (TTL passed) — then you need to cook anew (refetch).',
      },
      syntax: [
        'const TTL = 10 * 60 * 1000; // 10 মিনিট',
        'const raw = await AsyncStorage.getItem("cache.lessons");',
        'const entry = raw ? JSON.parse(raw) : null;',
        'const fresh = entry && Date.now() - entry.savedAt < TTL;',
        'const data = fresh ? entry.data : await refetchAndCache();',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'timestamp/TTL ছাড়া cache ব্যবহার, ফলে চিরকাল বাসি ডেটা। প্রতিটি entry-তে savedAt রাখুন ও TTL যাচাই করুন।',
          en: 'Using a cache with no timestamp/TTL, serving stale data forever. Store savedAt with each entry and check the TTL.',
        },
        {
          bn: 'ডেটা পরিবর্তনের পরও cache invalidate না করা। লেখা/আপডেটের পর সংশ্লিষ্ট cache মুছে বা রিফ্রেশ করুন।',
          en: 'Not invalidating the cache after data changes. Clear or refresh the relevant cache after writes/updates.',
        },
      ],
    },
    exerciseIds: ['ms.caching.ex1'],
    quizId: 'ms.caching.quiz',
  },
  {
    id: 'ms.pitfalls',
    moduleId: MODULE,
    slug: 'storage-pitfalls',
    title: { bn: 'Storage-এর ফাঁদ', en: 'Storage Pitfalls' },
    order: 6,
    difficulty: 'hard',
    estimatedMinutes: 20,
    content: {
      definition: {
        bn: 'storage-এর সাধারণ ফাঁদ: (১) async API-কে sync ভাবা (await ভুলে যাওয়া); (২) secret AsyncStorage-এ রাখা; (৩) object stringify/parse ভুল করা বা corrupt ডেটা না সামলানো; (৪) সময়ের সাথে data-shape বদলালে migration না করা, ফলে পুরোনো সংরক্ষিত ডেটা ভেঙে পড়া; (৫) সীমাহীন ডেটা জমিয়ে storage ফুলিয়ে ফেলা।',
        en: 'Common storage pitfalls: (1) treating an async API as sync (forgetting await); (2) keeping secrets in AsyncStorage; (3) mishandling object stringify/parse or not handling corrupt data; (4) failing to migrate when the data shape changes over time, breaking old saved data; (5) letting unbounded data bloat storage.',
      },
      motivation: {
        bn: 'storage বাগ নীরব ও ভয়ানক: ভুল await → দৌড়-প্রতিযোগিতা (race); secret ফাঁস → নিরাপত্তা দুর্ঘটনা; migration-হীন আপডেট → পুরোনো user-দের অ্যাপ crash বা ডেটা হারানো। এই ফাঁদগুলো জানা থাকলে production-এ ব্যয়বহুল ভুল এড়ানো যায়।',
        en: 'Storage bugs are silent and nasty: a wrong await → races; a leaked secret → a security incident; an update with no migration → crashes or lost data for existing users. Knowing these pitfalls avoids costly production mistakes.',
      },
      analogy: {
        bn: 'এটা একটি গুদাম চালানোর মতো: লেবেল ভুল (parse) হলে জিনিস হারায়; মূল্যবান জিনিস খোলা তাকে (AsyncStorage) রাখলে চুরি যায়; নতুন লেআউট চালু করে পুরোনো তালিকা হালনাগাদ না করলে (migration) কর্মীরা জিনিস খুঁজে পায় না।',
        en: 'It is like running a warehouse: wrong labels (parse) lose items; valuables on an open shelf (AsyncStorage) get stolen; rolling out a new layout without updating the old index (migration) leaves staff unable to find things.',
      },
      syntax: [
        '// corrupt/অনুপস্থিত ডেটা নিরাপদে সামলানো + migration',
        'let data = null;',
        'try {',
        '  const raw = await AsyncStorage.getItem(KEY);',
        '  data = raw ? migrate(JSON.parse(raw)) : null;',
        '} catch { data = null; } // corrupt হলে crash নয়',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'JSON.parse-কে try/catch ছাড়া কল করা। corrupt/অসম্পূর্ণ ডেটা parse-এ crash করতে পারে; নিরাপদে সামলান ও fallback দিন।',
          en: 'Calling JSON.parse without try/catch. Corrupt/partial data can crash parsing; handle it safely with a fallback.',
        },
        {
          bn: 'data-shape পরিবর্তনের সময় migration না রাখা। পুরোনো সংরক্ষিত ডেটা নতুন কোডে ভেঙে পড়ে; version/migrate কৌশল রাখুন।',
          en: 'Not providing migration when the data shape changes. Old saved data breaks under new code; keep a version/migrate strategy.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'ms.pitfalls.quiz',
  },
];

export const mobileStorageExercises: Exercise[] = [
  {
    id: 'ms.asyncstorage.ex1',
    lessonId: 'ms.asyncstorage',
    type: 'fix_the_bug',
    prompt: {
      bn: 'এই কোড AsyncStorage.getItem-কে synchronous ভেবে ব্যবহার করছে, তাই lang আসলে একটি Promise — মান নয়। await দিয়ে ঠিক করুন।',
      en: 'This code uses AsyncStorage.getItem as if synchronous, so lang is actually a Promise — not the value. Fix it with await.',
    },
    starterCode: [
      'function getLanguage() {',
      '  const lang = AsyncStorage.getItem("devora.lang");',
      '  return lang ?? "bn";',
      '}',
    ].join('\n'),
    solution: [
      'async function getLanguage() {',
      '  const lang = await AsyncStorage.getItem("devora.lang");',
      '  return lang ?? "bn";',
      '}',
    ].join('\n'),
    hints: [
      { bn: 'AsyncStorage-এর API async; getItem একটি Promise ফেরায়।', en: 'AsyncStorage’s API is async; getItem returns a Promise.' },
      { bn: 'ফাংশনটি async করে getItem-এ await ব্যবহার করুন।', en: 'Make the function async and await getItem.' },
    ],
    difficulty: 'medium',
  },
  {
    id: 'ms.securestore.ex1',
    lessonId: 'ms.securestore',
    type: 'fix_the_bug',
    prompt: {
      bn: 'এই কোড auth token-কে এনক্রিপ্ট-না-করা AsyncStorage-এ রাখছে — একটি নিরাপত্তা ঝুঁকি। token (একটি secret) SecureStore-এ রেখে ঠিক করুন।',
      en: 'This code stores the auth token in unencrypted AsyncStorage — a security risk. Fix it by keeping the token (a secret) in SecureStore.',
    },
    starterCode: [
      'async function saveToken(token) {',
      '  await AsyncStorage.setItem("authToken", token);',
      '}',
    ].join('\n'),
    solution: [
      'import * as SecureStore from "expo-secure-store";',
      '',
      'async function saveToken(token) {',
      '  await SecureStore.setItemAsync("authToken", token);',
      '}',
    ].join('\n'),
    hints: [
      { bn: 'token একটি secret; এনক্রিপ্ট-না-করা AsyncStorage-এ নয়।', en: 'A token is a secret; not for unencrypted AsyncStorage.' },
      { bn: 'SecureStore.setItemAsync দিয়ে keychain/keystore-এ এনক্রিপ্টেড রাখুন।', en: 'Use SecureStore.setItemAsync to store it encrypted in the keychain/keystore.' },
    ],
    difficulty: 'medium',
  },
  {
    id: 'ms.caching.ex1',
    lessonId: 'ms.caching',
    type: 'fix_the_bug',
    prompt: {
      bn: 'এই cache কখনো মেয়াদোত্তীর্ণ হয় না, তাই চিরকাল বাসি ডেটা ফেরায়। savedAt timestamp ও একটি TTL যাচাই যোগ করে ঠিক করুন।',
      en: 'This cache never expires, so it returns stale data forever. Fix it by adding a savedAt timestamp and a TTL check.',
    },
    starterCode: [
      'async function getLessons() {',
      '  const raw = await AsyncStorage.getItem("cache.lessons");',
      '  if (raw) return JSON.parse(raw);',
      '  return refetchAndCache();',
      '}',
    ].join('\n'),
    solution: [
      'const TTL = 10 * 60 * 1000; // 10 মিনিট',
      '',
      'async function getLessons() {',
      '  const raw = await AsyncStorage.getItem("cache.lessons");',
      '  if (raw) {',
      '    const entry = JSON.parse(raw);',
      '    if (Date.now() - entry.savedAt < TTL) return entry.data;',
      '  }',
      '  const data = await fetchLessons();',
      '  await AsyncStorage.setItem(',
      '    "cache.lessons",',
      '    JSON.stringify({ savedAt: Date.now(), data }),',
      '  );',
      '  return data;',
      '}',
    ].join('\n'),
    hints: [
      { bn: 'প্রতিটি cache entry-র সাথে savedAt রাখুন।', en: 'Store savedAt with each cache entry.' },
      { bn: 'Date.now() - savedAt < TTL হলে cache ব্যবহার করুন; নয়তো refetch।', en: 'Use the cache if Date.now() - savedAt < TTL; otherwise refetch.' },
    ],
    difficulty: 'hard',
  },
];

export const mobileStorageQuizzes: Quiz[] = [
  {
    id: 'ms.whatis.quiz',
    lessonId: 'ms.whatis',
    questions: [
      {
        id: 'ms.whatis.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'persistent storage আর in-memory state-এর মূল পার্থক্য কী?', en: 'What is the key difference between persistent storage and in-memory state?' },
        options: [
          { bn: 'কোনো পার্থক্য নেই', en: 'There is no difference' },
          { bn: 'persistent storage অ্যাপ বন্ধ করেও টিকে থাকে; in-memory state বন্ধ হলে মুছে যায়', en: 'Persistent storage survives closing the app; in-memory state is lost on close' },
          { bn: 'in-memory state ডিস্কে, storage মেমরিতে', en: 'In-memory state is on disk, storage is in memory' },
          { bn: 'storage শুধু ছবি রাখে', en: 'Storage only holds images' },
        ],
        answer: 1,
        explanation: {
          bn: 'storage ডিস্কে থাকে বলে অ্যাপ বন্ধ করেও টিকে থাকে; মেমরির state বন্ধ হলে চলে যায়।',
          en: 'Storage is on disk so it survives app close; in-memory state goes away on close.',
        },
        difficulty: 'medium',
      },
      {
        id: 'ms.whatis.quiz.q2',
        type: 'multiple_choice',
        prompt: { bn: 'key-value storage-এ একটি object কীভাবে রাখা হয়?', en: 'How is an object stored in key-value storage?' },
        options: [
          { bn: 'সরাসরি object রাখা যায়', en: 'The object can be stored directly' },
          { bn: 'JSON.stringify করে string হিসেবে; পড়ার সময় JSON.parse', en: 'As a string via JSON.stringify; JSON.parse when reading' },
          { bn: 'object কখনো রাখা যায় না', en: 'Objects can never be stored' },
          { bn: 'ছবিতে রূপান্তর করে', en: 'By converting to an image' },
        ],
        answer: 1,
        explanation: {
          bn: 'key-value storage string রাখে; তাই object আগে stringify, পড়ার সময় parse করা হয়।',
          en: 'Key-value storage holds strings; so an object is stringify’d first and parsed when read.',
        },
        difficulty: 'medium',
      },
    ],
  },
  {
    id: 'ms.asyncstorage.quiz',
    lessonId: 'ms.asyncstorage',
    questions: [
      {
        id: 'ms.asyncstorage.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'AsyncStorage কোন ধরনের ডেটার জন্য উপযুক্ত?', en: 'What kind of data is AsyncStorage suited to?' },
        options: [
          { bn: 'auth token ও পাসওয়ার্ডের মতো secret', en: 'Secrets like auth tokens and passwords' },
          { bn: 'সাধারণ, অ-সংবেদনশীল ডেটা (preference, progress, cache)', en: 'Ordinary, non-sensitive data (preferences, progress, cache)' },
          { bn: 'শুধু গোপন API key', en: 'Only secret API keys' },
          { bn: 'কোনো ডেটাই নয়', en: 'No data at all' },
        ],
        answer: 1,
        explanation: {
          bn: 'AsyncStorage এনক্রিপ্ট-না-করা; সাধারণ অ-সংবেদনশীল ডেটার জন্য উপযুক্ত, secret-এর জন্য নয়।',
          en: 'AsyncStorage is unencrypted; suited to ordinary non-sensitive data, not secrets.',
        },
        difficulty: 'medium',
      },
      {
        id: 'ms.asyncstorage.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'AsyncStorage.getItem একটি Promise ফেরায়, তাই মান পেতে await করতে হয়।', en: 'AsyncStorage.getItem returns a Promise, so you must await to get the value.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: true,
        explanation: {
          bn: 'AsyncStorage async; await না করলে মানের বদলে Promise পাবেন।',
          en: 'AsyncStorage is async; without await you get a Promise instead of the value.',
        },
        difficulty: 'medium',
      },
    ],
  },
  {
    id: 'ms.securestore.quiz',
    lessonId: 'ms.securestore',
    questions: [
      {
        id: 'ms.securestore.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'SecureStore কী রাখার জন্য সঠিক স্থান?', en: 'What is SecureStore the correct place for?' },
        options: [
          { bn: 'বড় ক্যাশ ও ছবি', en: 'Large caches and images' },
          { bn: 'ছোট secret যেমন auth token/credential (এনক্রিপ্টেড keychain/keystore)', en: 'Small secrets like auth tokens/credentials (encrypted keychain/keystore)' },
          { bn: 'ভাষা-পছন্দের মতো সাধারণ preference', en: 'Ordinary preferences like language choice' },
          { bn: 'ক্ষণস্থায়ী loading state', en: 'Transient loading state' },
        ],
        answer: 1,
        explanation: {
          bn: 'SecureStore OS keychain/keystore-এ ছোট secret এনক্রিপ্টেড রাখে; সাধারণ/বড় ডেটার জন্য নয়।',
          en: 'SecureStore keeps small secrets encrypted in the OS keychain/keystore; not for ordinary/large data.',
        },
        difficulty: 'medium',
      },
      {
        id: 'ms.securestore.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'production-এ auth token এনক্রিপ্ট-না-করা AsyncStorage-এ রাখা একটি নিরাপত্তা ঝুঁকি।', en: 'Storing an auth token in unencrypted AsyncStorage in production is a security risk.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: true,
        explanation: {
          bn: 'AsyncStorage এনক্রিপ্ট-না-করা; token root/backup থেকে পড়া যেতে পারে, তাই SecureStore ব্যবহার করুন।',
          en: 'AsyncStorage is unencrypted; a token can be read from a rooted device/backup, so use SecureStore.',
        },
        difficulty: 'medium',
      },
    ],
  },
  {
    id: 'ms.choosing.quiz',
    lessonId: 'ms.choosing',
    questions: [
      {
        id: 'ms.choosing.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'একটি auth token কোথায় রাখা উচিত?', en: 'Where should an auth token be stored?' },
        options: [
          { bn: 'AsyncStorage-এ, সুবিধার জন্য', en: 'In AsyncStorage, for convenience' },
          { bn: 'SecureStore-এ, কারণ এটি একটি secret', en: 'In SecureStore, because it is a secret' },
          { bn: 'একটি সাধারণ JS ভেরিয়েবলে চিরকাল', en: 'In a plain JS variable forever' },
          { bn: 'frontend কোডে হার্ডকোড করে', en: 'Hardcoded in frontend code' },
        ],
        answer: 1,
        explanation: {
          bn: 'token secret; এনক্রিপ্টেড SecureStore-এ রাখা উচিত, AsyncStorage-এ নয়।',
          en: 'A token is a secret; it belongs in encrypted SecureStore, not AsyncStorage.',
        },
        difficulty: 'hard',
      },
      {
        id: 'ms.choosing.quiz.q2',
        type: 'multiple_choice',
        prompt: { bn: 'store বাছাইয়ের মূল বিভাজক প্রশ্ন কোনটি?', en: 'What is the key dividing question for choosing a store?' },
        options: [
          { bn: '"ডেটাটি কি বড়?" শুধু', en: 'Only "is the data large?"' },
          { bn: '"এই মান ফাঁস হলে কি ক্ষতি?" — ক্ষতি হলে SecureStore, নয়তো AsyncStorage', en: '"What is the harm if this value leaks?" — if harmful, SecureStore; otherwise AsyncStorage' },
          { bn: '"ডেটাটি কি সুন্দর দেখায়?"', en: '"Does the data look nice?"' },
          { bn: 'কোনো প্রশ্ন দরকার নেই', en: 'No question is needed' },
        ],
        answer: 1,
        explanation: {
          bn: 'সংবেদনশীলতা-ই মূল মাপকাঠি: ফাঁসে ক্ষতি হলে SecureStore, নয়তো AsyncStorage (বা বড় হলে database)।',
          en: 'Sensitivity is the key measure: if a leak is harmful use SecureStore, otherwise AsyncStorage (or a database if large).',
        },
        difficulty: 'hard',
      },
    ],
  },
  {
    id: 'ms.offline.quiz',
    lessonId: 'ms.offline',
    questions: [
      {
        id: 'ms.offline.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'অ্যাপ শুরুতে সংরক্ষিত state পড়ে পুনরুদ্ধার করাকে কী বলে?', en: 'What is reading saved state back on startup to restore it called?' },
        options: [
          { bn: 'serialization', en: 'Serialization' },
          { bn: 'hydration', en: 'Hydration' },
          { bn: 'compilation', en: 'Compilation' },
          { bn: 'minification', en: 'Minification' },
        ],
        answer: 1,
        explanation: {
          bn: 'ডিস্ক থেকে state পুনরুদ্ধার করাকে hydration বলে; এই অ্যাপে Zustand persist তা করে।',
          en: 'Restoring state from disk is called hydration; Zustand persist does it in this app.',
        },
        difficulty: 'hard',
      },
      {
        id: 'ms.offline.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'hydration শেষ হওয়ার আগে persisted state দিয়ে UI render করলে ভুল/ফাঁকা অবস্থা ঝলকাতে পারে।', en: 'Rendering the UI with persisted state before hydration finishes can flash a wrong/empty state.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: true,
        explanation: {
          bn: 'hydration শেষ না হলে ডেটা প্রস্তুত নয়; তাই hydrated ফ্ল্যাগ দেখে render করা উচিত।',
          en: 'Until hydration finishes the data is not ready; so render after the hydrated flag is set.',
        },
        difficulty: 'hard',
      },
    ],
  },
  {
    id: 'ms.caching.quiz',
    lessonId: 'ms.caching',
    questions: [
      {
        id: 'ms.caching.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'cache বাসি (stale) হওয়া এড়াতে প্রতিটি entry-র সাথে কী রাখা উচিত?', en: 'To avoid a cache going stale, what should be stored with each entry?' },
        options: [
          { bn: 'একটি র‍্যান্ডম রঙ', en: 'A random colour' },
          { bn: 'একটি savedAt timestamp, এবং একটি TTL দিয়ে মেয়াদ যাচাই', en: 'A savedAt timestamp, and check expiry with a TTL' },
          { bn: 'user-এর পাসওয়ার্ড', en: 'The user’s password' },
          { bn: 'কিছুই না', en: 'Nothing' },
        ],
        answer: 1,
        explanation: {
          bn: 'timestamp+TTL দিয়ে cache কখন expired তা বোঝা যায়, তখন refetch করা হয়।',
          en: 'timestamp+TTL tells when the cache is expired, then it is refetched.',
        },
        difficulty: 'hard',
      },
      {
        id: 'ms.caching.quiz.q2',
        type: 'multiple_choice',
        prompt: { bn: 'অন্তর্নিহিত ডেটা পরিবর্তনের পর cache নিয়ে কী করা উচিত?', en: 'After the underlying data changes, what should be done with the cache?' },
        options: [
          { bn: 'কিছুই না; পুরোনো cache রেখে দেওয়া', en: 'Nothing; keep the old cache' },
          { bn: 'সংশ্লিষ্ট cache invalidate (মুছে/রিফ্রেশ) করা', en: 'Invalidate (clear/refresh) the relevant cache' },
          { bn: 'অ্যাপ বন্ধ করে দেওয়া', en: 'Close the app' },
          { bn: 'সব secret মুছে ফেলা', en: 'Delete all secrets' },
        ],
        answer: 1,
        explanation: {
          bn: 'লেখা/আপডেটের পর সংশ্লিষ্ট cache invalidate না করলে বাসি ডেটা দেখায়।',
          en: 'Not invalidating the relevant cache after writes/updates shows stale data.',
        },
        difficulty: 'hard',
      },
    ],
  },
  {
    id: 'ms.pitfalls.quiz',
    lessonId: 'ms.pitfalls',
    questions: [
      {
        id: 'ms.pitfalls.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'সংরক্ষিত ডেটার shape সময়ের সাথে বদলালে পুরোনো user-দের ভাঙা এড়াতে কী দরকার?', en: 'When saved data’s shape changes over time, what is needed to avoid breaking existing users?' },
        options: [
          { bn: 'কিছুই না', en: 'Nothing' },
          { bn: 'একটি migration কৌশল (version/migrate) যা পুরোনো ডেটা নতুন shape-এ আনে', en: 'A migration strategy (version/migrate) that brings old data to the new shape' },
          { bn: 'সব user-কে ডিলিট করা', en: 'Delete all users' },
          { bn: 'secret ঘোরানো', en: 'Rotating secrets' },
        ],
        answer: 1,
        explanation: {
          bn: 'migration ছাড়া পুরোনো সংরক্ষিত ডেটা নতুন কোডে ভেঙে পড়ে; version/migrate রাখুন।',
          en: 'Without migration, old saved data breaks under new code; keep a version/migrate approach.',
        },
        difficulty: 'hard',
      },
      {
        id: 'ms.pitfalls.quiz.q2',
        type: 'multiple_choice',
        prompt: { bn: 'storage থেকে পড়া ডেটায় JSON.parse করার সময় কোনটি নিরাপদ অভ্যাস?', en: 'When JSON.parse-ing data read from storage, which is a safe practice?' },
        options: [
          { bn: 'সবসময় ধরে নেওয়া ডেটা বৈধ', en: 'Always assume the data is valid' },
          { bn: 'try/catch-এ parse করা এবং corrupt হলে fallback দেওয়া', en: 'Parse inside try/catch and fall back if corrupt' },
          { bn: 'parse কখনো না করা', en: 'Never parse at all' },
          { bn: 'error চুপচাপ উপেক্ষা করে crash হতে দেওয়া', en: 'Silently ignore errors and let it crash' },
        ],
        answer: 1,
        explanation: {
          bn: 'corrupt/অসম্পূর্ণ ডেটা parse-এ crash করতে পারে; try/catch ও fallback রাখুন।',
          en: 'Corrupt/partial data can crash parsing; use try/catch and a fallback.',
        },
        difficulty: 'hard',
      },
    ],
  },
];
