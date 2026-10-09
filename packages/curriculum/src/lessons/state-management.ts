import type { Exercise, Lesson, Quiz } from '@devora/shared';

const MODULE = 'state-management';

/**
 * Level 17 — State Management (skill: react).
 *
 * Prerequisites: Levels 12-16. Teaches how to CHOOSE where state lives rather
 * than reaching for a global store by default: local vs shared state, state
 * ownership, useReducer for complex local state, Context's role and limits,
 * Zustand as a lightweight global store, Redux Toolkit for large apps, and
 * avoiding unnecessary complexity. Natural Bangla; technical terms (state,
 * store, reducer, action, context, selector, global) stay in English.
 */
export const stateManagementLessons: Lesson[] = [
  {
    id: 'sm.local',
    moduleId: MODULE,
    slug: 'local-vs-shared-state',
    title: { bn: 'Local বনাম Shared State', en: 'Local vs Shared State' },
    order: 0,
    difficulty: 'medium',
    estimatedMinutes: 18,
    content: {
      definition: {
        bn: 'state দুই ধরনের বিবেচনা করা যায়: local state যা শুধু একটি component (বা তার ছোট subtree)-এ লাগে, আর shared state যা অ্যাপের দূরবর্তী একাধিক অংশে লাগে। প্রথম প্রশ্ন সবসময়: "এই state-এর মালিক কে?" — যত কম component-এর যত কাছাকাছি রাখা যায়, তত ভালো।',
        en: 'State can be thought of in two kinds: local state needed only by one component (or its small subtree), and shared state needed by distant parts of the app. The first question is always: "who owns this state?" — the closer and to the fewer components it lives, the better.',
      },
      motivation: {
        bn: 'নতুনরা সব state-কে global store-এ তুলে ফেলে, ভাবে এটাই "সঠিক"। কিন্তু অপ্রয়োজনে global করা কোডকে জটিল, ধীর ও বোঝা-কঠিন করে। বেশিরভাগ state আসলে local-ই থাকা উচিত; global tooling-এ হাত দেওয়ার আগে এই পার্থক্য বোঝা জরুরি।',
        en: 'Beginners lift all state into a global store, thinking that is "correct". But needless globalisation makes code complex, slow and hard to follow. Most state should actually stay local; understanding this distinction is essential before reaching for global tooling.',
      },
      analogy: {
        bn: 'local state হলো আপনার নিজের ডেস্কের জিনিস — শুধু আপনার দরকার। shared state হলো অফিসের কমন নোটিশ বোর্ড — অনেকের দরকার। সব কিছু নোটিশ বোর্ডে টাঙালে বোর্ড অগোছালো আর অকেজো হয়ে যায়।',
        en: 'Local state is like items on your own desk — only you need them. Shared state is the office’s common notice board — many need it. Pinning everything to the notice board makes it cluttered and useless.',
      },
      syntax: [
        '// local: একটি component-এর নিজস্ব',
        'const [isOpen, setOpen] = useState(false);',
        '',
        '// shared হলে: প্রথমে lift করুন (parent-এ),',
        '// তারপরও বহু-দূর লাগলে Context/store বিবেচনা করুন।',
        '// সিদ্ধান্তের ক্রম: local -> lift -> context -> store',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'ডিফল্টভাবে সব state global store-এ রাখা। আগে local রাখুন; সত্যিই বহু-দূর দরকার হলে তবেই shared-এ নিন।',
          en: 'Defaulting all state to a global store. Keep it local first; move to shared only when it is genuinely needed far away.',
        },
        {
          bn: 'server থেকে আসা data (user list, posts)-কে এই "UI state" tooling দিয়ে সামলানো। server state-এর জন্য আলাদা টুল (Level 18) ভালো।',
          en: 'Managing server data (user lists, posts) with this "UI state" tooling. Server state is better handled by dedicated tools (Level 18).',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'sm.local.quiz',
  },
  {
    id: 'sm.reducer',
    moduleId: MODULE,
    slug: 'usereducer-for-complex-state',
    title: { bn: 'জটিল State-এ useReducer', en: 'useReducer for Complex State' },
    order: 1,
    difficulty: 'hard',
    estimatedMinutes: 24,
    content: {
      definition: {
        bn: 'useReducer হলো useState-এর বিকল্প যখন state জটিল বা পরপর নির্ভরশীল। আপনি একটি reducer function লেখেন (state, action) => newState, আর dispatch(action) দিয়ে পরিবর্তন ঘটান। reducer-এ সব আপডেট-logic এক জায়গায় কেন্দ্রীভূত থাকে এবং state immutably বদলানো হয়।',
        en: 'useReducer is an alternative to useState when state is complex or the updates depend on each other. You write a reducer function (state, action) => newState, and trigger changes with dispatch(action). The reducer centralises all update logic in one place and changes state immutably.',
      },
      motivation: {
        bn: 'অনেকগুলো সম্পর্কিত useState (যেমন একটি form wizard-এর step, data, error) আলাদা থাকলে আপডেট ছড়িয়ে পড়ে ও বাগ বাড়ে। useReducer সব রূপান্তর একটি জায়গায় (reducer) এনে কোডকে অনুমানযোগ্য ও পরীক্ষাযোগ্য করে। এটি Redux-এর মূল ধারণারও ভিত্তি।',
        en: 'Several related useStates (like a form wizard’s step, data, errors) kept separate scatter the updates and breed bugs. useReducer brings all transitions into one place (the reducer), making code predictable and testable. It is also the foundation of Redux’s core idea.',
      },
      analogy: {
        bn: 'useState হলো প্রতিটি সুইচ আলাদা হাতে চাপা; useReducer হলো একটি কেন্দ্রীয় কন্ট্রোল প্যানেল যেখানে আপনি শুধু কমান্ড (action) দেন — "lights on", আর প্যানেল (reducer) জানে কী কী বদলাতে হবে।',
        en: 'useState is flipping each switch by hand; useReducer is a central control panel where you just issue a command (action) — "lights on" — and the panel (reducer) knows exactly what to change.',
      },
      syntax: [
        'function reducer(state, action) {',
        '  switch (action.type) {',
        '    case "increment": return { count: state.count + 1 };',
        '    case "reset":     return { count: 0 };',
        '    default:          return state;',
        '  }',
        '}',
        '',
        'const [state, dispatch] = useReducer(reducer, { count: 0 });',
        'dispatch({ type: "increment" });',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'reducer-এ state সরাসরি mutate করা (state.count++)। reducer-কে pure রাখুন ও নতুন object ফেরত দিন।',
          en: 'Mutating state directly in the reducer (state.count++). Keep the reducer pure and return a new object.',
        },
        {
          bn: 'সরল একটিমাত্র boolean/number-এর জন্যও useReducer ব্যবহার করা। সহজ ক্ষেত্রে useState-ই ভালো; useReducer জটিল, সম্পর্কিত state-এর জন্য।',
          en: 'Using useReducer even for a single simple boolean/number. useState is better for simple cases; useReducer is for complex, related state.',
        },
      ],
    },
    exerciseIds: ['sm.reducer.ex1'],
    quizId: 'sm.reducer.quiz',
  },
  {
    id: 'sm.context',
    moduleId: MODULE,
    slug: 'context-as-state-tool-and-its-limits',
    title: { bn: 'State-টুল হিসেবে Context ও সীমা', en: 'Context as a State Tool & Its Limits' },
    order: 2,
    difficulty: 'hard',
    estimatedMinutes: 22,
    content: {
      definition: {
        bn: 'Context (Level 14) গভীরে data পৌঁছাতে পারে, এবং useReducer-এর সাথে মিলে এটি একটি সরল global-ish state সমাধান দিতে পারে (Provider-এ state+dispatch রেখে)। কিন্তু Context নিজে কোনো state-অপ্টিমাইজেশন করে না: value বদলালে তার সব consumer re-render হয়। তাই দ্রুত-বদলানো বা বড় state-এর জন্য এটি আদর্শ নয়।',
        en: 'Context (Level 14) can deliver data deep, and combined with useReducer it can provide a simple global-ish state solution (putting state+dispatch in the Provider). But Context itself does no state optimization: when the value changes, all its consumers re-render. So it is not ideal for rapidly changing or large state.',
      },
      motivation: {
        bn: 'theme/auth/locale-এর মতো স্থিতিশীল, কদাচিৎ-বদলানো global data-র জন্য Context-ই যথেষ্ট — বাড়তি library লাগে না। কিন্তু একটি বড়, প্রায়ই-বদলানো store Context-এ রাখলে পুরো অ্যাপ অকারণে re-render করে ধীর হয়। কখন Context যথেষ্ট আর কখন নয় — তা জানাই এই lesson-এর লক্ষ্য।',
        en: 'For stable, rarely changing global data like theme/auth/locale, Context alone is enough — no extra library needed. But putting a large, frequently changing store in Context re-renders the whole app needlessly and slows it. Knowing when Context suffices and when it does not is the goal of this lesson.',
      },
      analogy: {
        bn: 'Context হলো একটি মাইকের ঘোষণা: একবার বললে পুরো হলের সবাই শোনে। বিরল, গুরুত্বপূর্ণ ঘোষণার জন্য দারুণ; কিন্তু প্রতি সেকেন্ডে ঘোষণা দিলে সবাই বিরক্ত ও কাজ থমকে যায় (সব consumer re-render)।',
        en: 'Context is like a microphone announcement: say it once and the whole hall hears. Great for rare, important announcements; but announcing every second annoys everyone and stalls work (all consumers re-render).',
      },
      syntax: [
        'const StoreContext = createContext(null);',
        '',
        'function StoreProvider({ children }) {',
        '  const [state, dispatch] = useReducer(reducer, initial);',
        '  return (',
        '    <StoreContext.Provider value={{ state, dispatch }}>',
        '      {children}',
        '    </StoreContext.Provider>',
        '  );',
        '}',
        '// ব্যবহার: const { state, dispatch } = useContext(StoreContext);',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'একটিই বিশাল Context-এ পুরো অ্যাপের সব state রাখা। যেকোনো ছোট পরিবর্তনে সব consumer re-render হয়; দরকারে একাধিক ছোট Context-এ ভাগ করুন।',
          en: 'Keeping all of the app’s state in one giant Context. Any small change re-renders all consumers; split into several smaller Contexts when needed.',
        },
        {
          bn: 'Context-কে একটি performance-optimized store ভাবা। এটি data বিতরণের টুল; বড়/দ্রুত state-এ Zustand/Redux-এর মতো store ভালো।',
          en: 'Thinking of Context as a performance-optimized store. It is a data-distribution tool; for large/fast state a store like Zustand/Redux is better.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'sm.context.quiz',
  },
  {
    id: 'sm.zustand',
    moduleId: MODULE,
    slug: 'zustand-a-lightweight-store',
    title: { bn: 'Zustand: হালকা Store', en: 'Zustand: A Lightweight Store' },
    order: 3,
    difficulty: 'hard',
    estimatedMinutes: 24,
    content: {
      definition: {
        bn: 'Zustand একটি ছোট, সরল global state library। create() দিয়ে একটি store বানানো হয় যেখানে state ও তা বদলানোর function থাকে। component-এ একটি selector দিয়ে শুধু প্রয়োজনীয় অংশ নেওয়া হয় (useStore(s => s.count)), ফলে কেবল সেই অংশ বদলালেই component re-render হয় — Context-এর "সবাই re-render" সমস্যা এড়ায়।',
        en: 'Zustand is a small, simple global state library. You create a store with create(), holding state and the functions to change it. In a component you take only the part you need with a selector (useStore(s => s.count)), so the component re-renders only when that part changes — avoiding Context’s "everyone re-renders" problem.',
      },
      motivation: {
        bn: 'অনেক অ্যাপে কিছু সত্যিকারের global UI state থাকে (cart, theme toggle, sidebar) যা Context-এ রাখলে re-render সমস্যা হয়, আবার Redux-এর পুরো boilerplate অতিরিক্ত। Zustand এই মাঝের জায়গাটা পূরণ করে — কম কোড, selector-ভিত্তিক দক্ষতা। (এই প্রজেক্টেও Zustand ব্যবহৃত হয়।)',
        en: 'Many apps have some genuinely global UI state (cart, theme toggle, sidebar) where Context causes re-render problems, while Redux’s full boilerplate is overkill. Zustand fills that middle ground — little code, selector-based efficiency. (This project itself uses Zustand.)',
      },
      analogy: {
        bn: 'Zustand store হলো একটি কেন্দ্রীয় ভাঁড়ার ঘর, আর selector হলো শুধু আপনার দরকারি তাক থেকে জিনিস নেওয়া — পুরো ঘর না ঘেঁটে। তাই অন্য তাক বদলালে আপনি নির্বিকার থাকেন।',
        en: 'A Zustand store is a central pantry, and a selector is taking only from the shelf you need — without rummaging the whole room. So when another shelf changes, you stay unbothered.',
      },
      syntax: [
        'import { create } from "zustand";',
        '',
        'const useCounter = create((set) => ({',
        '  count: 0,',
        '  increment: () => set((s) => ({ count: s.count + 1 })),',
        '}));',
        '',
        '// component-এ selector দিয়ে শুধু যা দরকার:',
        'const count = useCounter((s) => s.count);',
        'const increment = useCounter((s) => s.increment);',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'selector ছাড়া পুরো store object নেওয়া (useCounter())। তখন store-এর যেকোনো পরিবর্তনে component re-render হয়; সরু selector ব্যবহার করুন।',
          en: 'Taking the whole store object without a selector (useCounter()). Then any store change re-renders the component; use narrow selectors.',
        },
        {
          bn: 'server data-ও Zustand-এ জমা করা ও হাতে sync করা। caching/refetch-এর জন্য server-state টুল (Level 18) ভালো।',
          en: 'Stashing server data in Zustand and syncing it by hand. For caching/refetch a server-state tool (Level 18) is better.',
        },
      ],
    },
    exerciseIds: ['sm.zustand.ex1'],
    quizId: 'sm.zustand.quiz',
  },
  {
    id: 'sm.redux',
    moduleId: MODULE,
    slug: 'redux-toolkit-for-large-apps',
    title: { bn: 'বড় অ্যাপে Redux Toolkit', en: 'Redux Toolkit for Large Apps' },
    order: 4,
    difficulty: 'hard',
    estimatedMinutes: 24,
    content: {
      definition: {
        bn: 'Redux একটি অনুমানযোগ্য global state container যা একটিই store, action ও reducer-এর উপর দাঁড়িয়ে। Redux Toolkit (RTK) হলো আধুনিক, সরকারি-সুপারিশকৃত উপায় যা boilerplate অনেক কমায়: createSlice দিয়ে state + reducer + action একসাথে লেখা যায়, এবং এটি immutable আপডেট (Immer-এর মাধ্যমে) সহজ করে।',
        en: 'Redux is a predictable global state container built on a single store, actions and reducers. Redux Toolkit (RTK) is the modern, officially recommended way that greatly reduces boilerplate: createSlice writes state + reducers + actions together, and it makes immutable updates easy (via Immer).',
      },
      motivation: {
        bn: 'খুব বড় অ্যাপে (অনেক দল, জটিল state, কঠোর অনুমানযোগ্যতা ও DevTools/time-travel debugging দরকার) Redux-এর কাঠামো মূল্যবান। তবে এটি ভারী; ছোট-মাঝারি অ্যাপে Zustand বা Context প্রায়ই যথেষ্ট। "সবসময় Redux" একটি পুরোনো ভুল ধারণা — প্রয়োজন বুঝে বাছুন।',
        en: 'For very large apps (many teams, complex state, a need for strict predictability and DevTools/time-travel debugging), Redux’s structure is valuable. But it is heavier; for small-to-medium apps Zustand or Context is often enough. "Always Redux" is an outdated misconception — choose by need.',
      },
      analogy: {
        bn: 'Redux হলো একটি বড় প্রতিষ্ঠানের কঠোর নথিভুক্তি ব্যবস্থা: প্রতিটি পরিবর্তন একটি আনুষ্ঠানিক আবেদন (action) আকারে যায়, লিপিবদ্ধ হয়, তাই পেছনে ফিরে দেখা যায়। ছোট দোকানে এত কড়া ব্যবস্থা বাড়াবাড়ি; বড় প্রতিষ্ঠানে অপরিহার্য।',
        en: 'Redux is like a large organisation’s strict record-keeping: every change goes as a formal request (action), gets logged, so you can trace back. For a small shop such rigour is overkill; for a big organisation it is essential.',
      },
      syntax: [
        'import { createSlice, configureStore } from "@reduxjs/toolkit";',
        '',
        'const counter = createSlice({',
        '  name: "counter",',
        '  initialState: { value: 0 },',
        '  reducers: {',
        '    increment: (state) => { state.value += 1; }, // Immer: নিরাপদ',
        '  },',
        '});',
        'const store = configureStore({ reducer: { counter: counter.reducer } });',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'ছোট অ্যাপেও "সবাই ব্যবহার করে" বলে Redux বেছে নেওয়া। অপ্রয়োজনীয় জটিলতা; প্রয়োজন অনুযায়ী local/Context/Zustand/Redux বাছুন।',
          en: 'Choosing Redux for a small app just because "everyone uses it". Needless complexity; pick local/Context/Zustand/Redux by actual need.',
        },
        {
          bn: 'পুরোনো হাতে-লেখা Redux (অনেক boilerplate) ব্যবহার করা। আধুনিক Redux Toolkit (createSlice) সরকারি সুপারিশ — অনেক কম কোড।',
          en: 'Using old hand-written Redux (lots of boilerplate). Modern Redux Toolkit (createSlice) is the official recommendation — far less code.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'sm.redux.quiz',
  },
  {
    id: 'sm.choosing',
    moduleId: MODULE,
    slug: 'choosing-the-right-tool',
    title: { bn: 'সঠিক টুল বাছাই', en: 'Choosing the Right Tool' },
    order: 5,
    difficulty: 'hard',
    estimatedMinutes: 20,
    content: {
      definition: {
        bn: 'একটি ব্যবহারিক সিদ্ধান্ত-মই: (১) আগে useState দিয়ে local রাখুন; (২) কাছাকাছি কয়েকটি component-এ লাগলে state lift করুন; (৩) জটিল সম্পর্কিত local state-এ useReducer; (৪) স্থিতিশীল, প্রায়-global data (theme/auth) হলে Context; (৫) প্রায়ই-বদলানো global UI state হলে Zustand; (৬) খুব বড়, কঠোর অনুমানযোগ্যতা দরকার হলে Redux Toolkit। আর server data আলাদা — তার জন্য server-state টুল।',
        en: 'A practical decision ladder: (1) start local with useState; (2) if a few nearby components need it, lift the state; (3) for complex related local state, useReducer; (4) for stable, mostly-global data (theme/auth), Context; (5) for frequently changing global UI state, Zustand; (6) for very large apps needing strict predictability, Redux Toolkit. And server data is separate — use a server-state tool for it.',
      },
      motivation: {
        bn: 'এই level-এর মূল শিক্ষা: কোনো একটি টুল সর্বরোগহর নয়। সঠিক প্রশ্ন "কোন library ভালো?" নয়, বরং "এই নির্দিষ্ট state-এর প্রকৃতি কী?"। অপ্রয়োজনীয় জটিলতা এড়িয়ে সবচেয়ে সরল যথেষ্ট সমাধান বাছাই করাই পরিপক্ব engineering।',
        en: 'The key lesson of this level: no single tool is a cure-all. The right question is not "which library is best?" but "what is the nature of this particular state?". Avoiding needless complexity and picking the simplest sufficient solution is mature engineering.',
      },
      analogy: {
        bn: 'state tool বাছা হলো যানবাহন বাছার মতো: কাছের দোকানে হেঁটে (useState), শহরে সাইকেল/রিকশা (Context/Zustand), দূরের শহরে ট্রেন (Redux)। পাশের দোকানে যেতে ট্রেন ভাড়া করা যেমন অর্থহীন, তেমনি ছোট state-এ Redux।',
        en: 'Choosing a state tool is like choosing transport: walk to the nearby shop (useState), a bike/rickshaw across town (Context/Zustand), a train to a far city (Redux). Hiring a train to reach the next-door shop is as pointless as Redux for tiny state.',
      },
      syntax: [
        '// সিদ্ধান্ত-মই (সরল থেকে জটিল):',
        'useState           -> local, একক component',
        'lift state up      -> কাছের কয়েকটি component',
        'useReducer         -> জটিল, সম্পর্কিত local state',
        'Context            -> স্থিতিশীল global (theme/auth/locale)',
        'Zustand            -> প্রায়ই-বদলানো global UI state',
        'Redux Toolkit      -> খুব বড় অ্যাপ, কঠোর অনুমানযোগ্যতা',
        '// server data -> server-state টুল (Level 18)',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'প্রজেক্টের শুরুতেই একটি বড় global store বেছে সব state সেখানে রাখা। সরল থেকে শুরু করে প্রয়োজনে ধাপে ধাপে উপরে উঠুন।',
          en: 'Picking a big global store at project start and putting all state there. Start simple and climb the ladder only as needed.',
        },
        {
          bn: 'server state ও UI state একই টুলে গুলিয়ে ফেলা। এরা আলাদা সমস্যা; server data-র জন্য caching/refetch টুল আলাদা।',
          en: 'Conflating server state and UI state in the same tool. They are different problems; server data needs a caching/refetch tool of its own.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'sm.choosing.quiz',
  },
];

export const stateManagementExercises: Exercise[] = [
  {
    id: 'sm.reducer.ex1',
    lessonId: 'sm.reducer',
    type: 'fix_the_bug',
    prompt: {
      bn: 'এই reducer state সরাসরি mutate করছে (state.count++) এবং একই object ফেরত দিচ্ছে, যা React-এ ভুল। নতুন object ফেরত দিয়ে pure রাখুন।',
      en: 'This reducer mutates state directly (state.count++) and returns the same object, which is wrong in React. Keep it pure by returning a new object.',
    },
    starterCode: [
      'function reducer(state, action) {',
      '  if (action.type === "increment") {',
      '    state.count++;',
      '    return state;',
      '  }',
      '  return state;',
      '}',
    ].join('\n'),
    solution: [
      'function reducer(state, action) {',
      '  if (action.type === "increment") {',
      '    return { ...state, count: state.count + 1 };',
      '  }',
      '  return state;',
      '}',
    ].join('\n'),
    hints: [
      { bn: 'reducer pure হওয়া উচিত — পুরোনো state mutate করবেন না।', en: 'A reducer should be pure — do not mutate the old state.' },
      { bn: 'নতুন object ফেরত দিন: { ...state, count: state.count + 1 }।', en: 'Return a new object: { ...state, count: state.count + 1 }.' },
    ],
    difficulty: 'hard',
  },
  {
    id: 'sm.zustand.ex1',
    lessonId: 'sm.zustand',
    type: 'fix_the_bug',
    prompt: {
      bn: 'এই component পুরো Zustand store object নিচ্ছে (selector ছাড়া), তাই store-এর যেকোনো পরিবর্তনে অকারণে re-render হয়। শুধু count নিতে একটি সরু selector ব্যবহার করুন।',
      en: 'This component takes the whole Zustand store object (no selector), so any store change re-renders it needlessly. Use a narrow selector to take only count.',
    },
    starterCode: ['function Counter() {', '  const store = useCounter();', '  return <p>{store.count}</p>;', '}'].join('\n'),
    solution: ['function Counter() {', '  const count = useCounter((s) => s.count);', '  return <p>{count}</p>;', '}'].join('\n'),
    hints: [
      { bn: 'useCounter-এ একটি selector function পাস করুন।', en: 'Pass a selector function to useCounter.' },
      { bn: 'শুধু count নিন: useCounter((s) => s.count)।', en: 'Take only count: useCounter((s) => s.count).' },
    ],
    difficulty: 'hard',
  },
];

export const stateManagementQuizzes: Quiz[] = [
  {
    id: 'sm.local.quiz',
    lessonId: 'sm.local',
    questions: [
      {
        id: 'sm.local.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'state নিয়ে প্রথম প্রশ্ন কোনটি হওয়া উচিত?', en: 'What should the first question about state be?' },
        options: [
          { bn: 'কোন library ব্যবহার করব?', en: 'Which library should I use?' },
          { bn: 'এই state-এর মালিক কে / কোথায় থাকা উচিত?', en: 'Who owns this state / where should it live?' },
          { bn: 'কোন রঙ দেব?', en: 'What colour should I use?' },
          { bn: 'কয়টি component আছে?', en: 'How many components are there?' },
        ],
        answer: 1,
        explanation: {
          bn: 'মালিকানা ঠিক করলে বোঝা যায় state local থাকবে নাকি shared — এটাই মূল সিদ্ধান্ত।',
          en: 'Deciding ownership tells you whether state is local or shared — the core decision.',
        },
        difficulty: 'medium',
      },
      {
        id: 'sm.local.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'বেশিরভাগ state ডিফল্টভাবে global store-এ রাখাই সেরা অভ্যাস।', en: 'Putting most state in a global store by default is the best practice.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: false,
        explanation: {
          bn: 'বেশিরভাগ state local থাকা উচিত; অপ্রয়োজনীয় global জটিলতা ও re-render বাড়ায়।',
          en: 'Most state should stay local; needless globalisation adds complexity and re-renders.',
        },
        difficulty: 'medium',
      },
    ],
  },
  {
    id: 'sm.reducer.quiz',
    lessonId: 'sm.reducer',
    questions: [
      {
        id: 'sm.reducer.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'useReducer কখন useState-এর চেয়ে ভালো মানায়?', en: 'When does useReducer fit better than useState?' },
        options: [
          { bn: 'একটিমাত্র সরল boolean-এ', en: 'For a single simple boolean' },
          { bn: 'জটিল বা পরস্পর-নির্ভরশীল state-এ', en: 'For complex or interdependent state' },
          { bn: 'কখনোই নয়', en: 'Never' },
          { bn: 'শুধু string-এ', en: 'Only for strings' },
        ],
        answer: 1,
        explanation: {
          bn: 'reducer সব আপডেট-logic এক জায়গায় আনে, তাই জটিল state-এ এটি অনুমানযোগ্য।',
          en: 'A reducer brings all update logic into one place, making complex state predictable.',
        },
        difficulty: 'hard',
      },
      {
        id: 'sm.reducer.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'একটি reducer pure হওয়া উচিত এবং পুরোনো state mutate না করে নতুন state ফেরত দেওয়া উচিত।', en: 'A reducer should be pure and return new state without mutating the old state.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: true,
        explanation: {
          bn: 'pure reducer পূর্বানুমানযোগ্য ও পরীক্ষাযোগ্য; mutation বাগ ঘটায়।',
          en: 'A pure reducer is predictable and testable; mutation causes bugs.',
        },
        difficulty: 'hard',
      },
    ],
  },
  {
    id: 'sm.context.quiz',
    lessonId: 'sm.context',
    questions: [
      {
        id: 'sm.context.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'Context state-টুল হিসেবে ব্যবহারের মূল সীমাবদ্ধতা কী?', en: 'What is the key limitation of using Context as a state tool?' },
        options: [
          { bn: 'এটি শুধু string রাখতে পারে', en: 'It can only hold strings' },
          { bn: 'value বদলালে সব consumer re-render হয়', en: 'When the value changes, all consumers re-render' },
          { bn: 'এটি গভীরে data পাঠাতে পারে না', en: 'It cannot pass data deep' },
          { bn: 'এটি শুধু class component-এ চলে', en: 'It only works in class components' },
        ],
        answer: 1,
        explanation: {
          bn: 'Context optimization করে না; তাই দ্রুত-বদলানো বড় state-এ অনেক re-render হয়।',
          en: 'Context does no optimization; so rapidly changing large state causes many re-renders.',
        },
        difficulty: 'hard',
      },
      {
        id: 'sm.context.quiz.q2',
        type: 'multiple_choice',
        prompt: { bn: 'কোন ধরনের data-র জন্য Context সাধারণত যথেষ্ট?', en: 'For what kind of data is Context usually enough?' },
        options: [
          { bn: 'স্থিতিশীল, কদাচিৎ-বদলানো (theme/auth/locale)', en: 'Stable, rarely changing (theme/auth/locale)' },
          { bn: 'প্রতি সেকেন্ডে বদলানো data', en: 'Data that changes every second' },
          { bn: 'বিশাল server list', en: 'Huge server lists' },
          { bn: 'animation frame data', en: 'Animation frame data' },
        ],
        answer: 0,
        explanation: {
          bn: 'স্থিতিশীল global data-তে re-render সমস্যা নগণ্য, তাই Context যথেষ্ট।',
          en: 'For stable global data the re-render concern is negligible, so Context suffices.',
        },
        difficulty: 'hard',
      },
    ],
  },
  {
    id: 'sm.zustand.quiz',
    lessonId: 'sm.zustand',
    questions: [
      {
        id: 'sm.zustand.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'Zustand-এ অপ্রয়োজনীয় re-render এড়াতে কী ব্যবহার করা হয়?', en: 'In Zustand, what is used to avoid needless re-renders?' },
        options: [
          { bn: 'পুরো store object নেওয়া', en: 'Taking the whole store object' },
          { bn: 'একটি selector (useStore(s => s.part))', en: 'A selector (useStore(s => s.part))' },
          { bn: 'useEffect', en: 'useEffect' },
          { bn: 'একটি Context', en: 'A Context' },
        ],
        answer: 1,
        explanation: {
          bn: 'selector দিয়ে শুধু দরকারি অংশ নিলে কেবল সেটি বদলালেই re-render হয়।',
          en: 'A selector takes only the needed slice, so re-render happens only when that slice changes.',
        },
        difficulty: 'hard',
      },
      {
        id: 'sm.zustand.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'Zustand Context ও পূর্ণ Redux-এর মাঝামাঝি একটি হালকা global store সমাধান।', en: 'Zustand is a lightweight global store sitting between Context and full Redux.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: true,
        explanation: {
          bn: 'Zustand কম boilerplate-এ selector-ভিত্তিক দক্ষতা দেয়।',
          en: 'Zustand provides selector-based efficiency with little boilerplate.',
        },
        difficulty: 'medium',
      },
    ],
  },
  {
    id: 'sm.redux.quiz',
    lessonId: 'sm.redux',
    questions: [
      {
        id: 'sm.redux.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'আধুনিক Redux-এ boilerplate কমাতে সরকারি-সুপারিশকৃত কী?', en: 'What is the officially recommended way to reduce boilerplate in modern Redux?' },
        options: [
          { bn: 'হাতে action/reducer লেখা', en: 'Hand-writing actions/reducers' },
          { bn: 'Redux Toolkit (createSlice)', en: 'Redux Toolkit (createSlice)' },
          { bn: 'শুধু useState', en: 'Only useState' },
          { bn: 'jQuery', en: 'jQuery' },
        ],
        answer: 1,
        explanation: {
          bn: 'createSlice state+reducer+action একসাথে লেখে এবং Immer দিয়ে immutable আপডেট সহজ করে।',
          en: 'createSlice writes state+reducers+actions together and eases immutable updates via Immer.',
        },
        difficulty: 'hard',
      },
      {
        id: 'sm.redux.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'প্রতিটি অ্যাপে, এমনকি ছোট অ্যাপেও, Redux ব্যবহার করা উচিত।', en: 'Every app, even a small one, should use Redux.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: false,
        explanation: {
          bn: 'Redux বড়, জটিল অ্যাপে মূল্যবান; ছোট অ্যাপে অপ্রয়োজনীয় জটিলতা।',
          en: 'Redux is valuable for large, complex apps; for small apps it is needless complexity.',
        },
        difficulty: 'hard',
      },
    ],
  },
  {
    id: 'sm.choosing.quiz',
    lessonId: 'sm.choosing',
    questions: [
      {
        id: 'sm.choosing.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'সিদ্ধান্ত-মই অনুযায়ী সাধারণত কোথা থেকে শুরু করা উচিত?', en: 'According to the decision ladder, where should you usually start?' },
        options: [
          { bn: 'Redux Toolkit দিয়ে', en: 'With Redux Toolkit' },
          { bn: 'local useState দিয়ে', en: 'With local useState' },
          { bn: 'একটি বিশাল Context দিয়ে', en: 'With one giant Context' },
          { bn: 'server-state টুল দিয়ে', en: 'With a server-state tool' },
        ],
        answer: 1,
        explanation: {
          bn: 'সরল থেকে শুরু (useState); প্রয়োজন হলে ধাপে ধাপে উপরে উঠুন।',
          en: 'Start simple (useState); climb the ladder only as needed.',
        },
        difficulty: 'hard',
      },
      {
        id: 'sm.choosing.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'server থেকে আসা data সাধারণ UI-state টুলের চেয়ে একটি dedicated server-state টুল দিয়ে সামলানো ভালো।', en: 'Data from the server is better handled by a dedicated server-state tool than by a general UI-state tool.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: true,
        explanation: {
          bn: 'server data-র caching/refetch/invalidation আলাদা সমস্যা; তার জন্য আলাদা টুল (Level 18)।',
          en: 'Server data’s caching/refetch/invalidation is a separate problem; it needs a dedicated tool (Level 18).',
        },
        difficulty: 'hard',
      },
    ],
  },
];
