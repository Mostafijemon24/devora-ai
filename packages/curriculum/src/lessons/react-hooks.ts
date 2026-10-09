import type { Exercise, Lesson, Quiz } from '@devora/shared';

const MODULE = 'react-hooks';

/**
 * Level 13 — React Hooks (skill: react).
 *
 * Prerequisites: Level 12 (React). Goes deep on the hooks that power real apps:
 * the Rules of Hooks, useState patterns (functional updates, immutable state),
 * useEffect (the mental model, dependency array, cleanup), useRef, useMemo and
 * useCallback (and crucially WHEN NOT to reach for them), and extracting custom
 * hooks. Natural Bangla; technical terms (hook, state, effect, dependency,
 * cleanup, ref, memo, render) stay in English.
 */
export const reactHooksLessons: Lesson[] = [
  {
    id: 'hooks.rules',
    moduleId: MODULE,
    slug: 'what-hooks-are-and-the-rules',
    title: { bn: 'Hook কী ও এর নিয়ম', en: 'What Hooks Are & the Rules' },
    order: 0,
    difficulty: 'medium',
    estimatedMinutes: 18,
    content: {
      definition: {
        bn: 'hook হলো use দিয়ে শুরু হওয়া বিশেষ function (useState, useEffect) যা function component-কে state ও lifecycle-এর মতো React feature ব্যবহার করতে দেয়। দুটি কঠোর নিয়ম: (১) hook সবসময় component-এর একদম উপরের স্তরে (top level) কল করতে হবে — কখনো if, loop বা nested function-এর ভেতরে নয়; (২) hook কেবল React function component বা অন্য hook থেকে কল করা যাবে, সাধারণ function থেকে নয়।',
        en: 'A hook is a special function that starts with use (useState, useEffect) and lets a function component use React features like state and lifecycle. Two strict rules: (1) always call hooks at the top level of a component — never inside an if, loop or nested function; (2) only call hooks from a React function component or another hook, not from an ordinary function.',
      },
      motivation: {
        bn: 'React প্রতিটি hook-কে তাদের কল হওয়ার ক্রম দিয়ে চেনে। if বা loop-এর ভেতরে hook দিলে সেই ক্রম প্রতি render-এ বদলে যায় এবং React state গুলিয়ে ফেলে — ভয়ঙ্কর, খুঁজে বের করা কঠিন বাগ হয়। নিয়মটি বুঝলে এই পুরো শ্রেণির বাগ এড়ানো যায়।',
        en: 'React identifies each hook by the order in which it is called. Putting a hook inside an if or loop changes that order between renders and React mixes up the state — causing nasty, hard-to-find bugs. Understanding the rule avoids this entire class of bugs.',
      },
      analogy: {
        bn: 'hook-এর ক্রম হলো সিটে বসা অতিথিদের সারির মতো: React গুনে গুনে মনে রাখে ১ম সিটে state A, ২য় সিটে effect B। if দিয়ে কাউকে কখনো বসানো কখনো না বসালে পুরো সারি সরে যায় এবং React ভুল সিটে ভুল জন খোঁজে।',
        en: 'The order of hooks is like guests seated in a fixed row: React counts and remembers seat 1 is state A, seat 2 is effect B. If an if sometimes seats someone and sometimes not, the whole row shifts and React looks for the wrong person in the wrong seat.',
      },
      syntax: [
        'function Profile() {',
        '  // ✅ top level — সঠিক',
        '  const [name, setName] = useState("");',
        '  const [age, setAge] = useState(0);',
        '',
        '  // ❌ কখনো নয়: if-এর ভেতরে hook',
        '  // if (age > 18) { const [x] = useState(0); }',
        '',
        '  return <p>{name}</p>;',
        '}',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'শর্ত অনুযায়ী hook কল করা (if (cond) useEffect(...))। এতে render-ভেদে hook-এর সংখ্যা বদলায় ও React ভেঙে পড়ে। শর্তটি hook-এর ভেতরে রাখুন, hook-কে শর্তের ভেতরে নয়।',
          en: 'Calling a hook conditionally (if (cond) useEffect(...)). This changes the number of hooks per render and breaks React. Put the condition inside the hook, not the hook inside the condition.',
        },
        {
          bn: 'সাধারণ helper function থেকে hook কল করা। hook কেবল component বা use দিয়ে শুরু হওয়া custom hook থেকে কল করুন।',
          en: 'Calling a hook from an ordinary helper function. Only call hooks from a component or from a custom hook whose name starts with use.',
        },
      ],
    },
    exerciseIds: ['hooks.rules.ex1'],
    quizId: 'hooks.rules.quiz',
  },
  {
    id: 'hooks.state',
    moduleId: MODULE,
    slug: 'usestate-patterns',
    title: { bn: 'useState প্যাটার্ন', en: 'useState Patterns' },
    order: 1,
    difficulty: 'medium',
    estimatedMinutes: 22,
    content: {
      definition: {
        bn: 'useState গভীরে: যখন নতুন state পুরোনো state-এর উপর নির্ভর করে, তখন functional update ব্যবহার করুন — setCount(c => c + 1) — সরাসরি setCount(count + 1) নয়। object বা array state immutably বদলাতে হয়: পুরোনোটি mutate না করে নতুন কপি বানিয়ে ({ ...user, name } বা [...items, newItem]) set করুন।',
        en: 'useState in depth: when the new state depends on the previous state, use a functional update — setCount(c => c + 1) — rather than setCount(count + 1). Object or array state must be changed immutably: instead of mutating the old value, create a new copy ({ ...user, name } or [...items, newItem]) and set that.',
      },
      motivation: {
        bn: 'একই event-এ পরপর কয়েকবার setState করলে বা দ্রুত click-এ, সরাসরি count-নির্ভর আপডেট পুরোনো মান ব্যবহার করে ভুল ফল দেয়; functional update সবসময় সর্বশেষ মান পায়। আর immutable আপডেট না করলে React পরিবর্তন টের পায় না এবং UI আপডেট হয় না।',
        en: 'When you setState several times in one event, or on rapid clicks, a direct count-based update uses a stale value and gives wrong results; a functional update always gets the latest value. And without immutable updates React does not notice the change and the UI does not update.',
      },
      analogy: {
        bn: 'functional update হলো ব্যাংককে বলা "বর্তমান ব্যালেন্সে ১০০ যোগ করো" — তারা সর্বশেষ ব্যালেন্স দেখে যোগ করে। সরাসরি মান দেওয়া হলো "ব্যালেন্স ৫০০ করো" — মাঝে অন্য লেনদেন হলে ভুল হয়ে যায়।',
        en: 'A functional update is like telling the bank "add 100 to the current balance" — they add to the latest balance. Passing a direct value is like "set the balance to 500" — if another transaction happened in between, it is wrong.',
      },
      syntax: [
        '// পুরোনোর উপর নির্ভরশীল আপডেট -> functional:',
        'setCount((c) => c + 1);',
        '',
        '// object state immutably:',
        'setUser((prev) => ({ ...prev, name: "Rahim" }));',
        '',
        '// array-তে যোগ:',
        'setItems((prev) => [...prev, newItem]);',
        '// array থেকে বাদ:',
        'setItems((prev) => prev.filter((i) => i.id !== id));',
      ].join('\n'),
      basicExample: [
        'function Counter() {',
        '  const [count, setCount] = useState(0);',
        '  // দুইবার +1: functional হলে ফল +2, নাহলে +1',
        '  const addTwo = () => {',
        '    setCount((c) => c + 1);',
        '    setCount((c) => c + 1);',
        '  };',
        '  return <button onClick={addTwo}>{count}</button>;',
        '}',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'state object সরাসরি mutate করা (user.name = "x"; setUser(user))। একই রেফারেন্স হওয়ায় React আপডেট ধরে না। নতুন object বানান: { ...user, name }।',
          en: 'Mutating a state object directly (user.name = "x"; setUser(user)). Being the same reference, React does not detect the update. Build a new object: { ...user, name }.',
        },
        {
          bn: 'পরপর আপডেটে setCount(count + 1) ব্যবহার করা — count stale হতে পারে। নির্ভরশীল হলে setCount(c => c + 1)।',
          en: 'Using setCount(count + 1) across successive updates — count can be stale. When it depends on the previous, use setCount(c => c + 1).',
        },
      ],
    },
    exerciseIds: ['hooks.state.ex1'],
    quizId: 'hooks.state.quiz',
  },
  {
    id: 'hooks.effect',
    moduleId: MODULE,
    slug: 'useeffect-the-mental-model',
    title: { bn: 'useEffect: মানসিক মডেল', en: 'useEffect: The Mental Model' },
    order: 2,
    difficulty: 'hard',
    estimatedMinutes: 26,
    content: {
      definition: {
        bn: 'useEffect দিয়ে component-কে বাইরের কোনো কিছুর সাথে "সিঙ্ক" করা হয় (data fetch, subscription, timer, manual DOM) — যেসব কাজ render-এর সময় করা যায় না। গঠন: useEffect(() => { ... }, [deps])। dependency array নির্ধারণ করে effect কখন আবার চলবে: [] মানে শুধু একবার (mount-এ), [x] মানে x বদলালে, আর array না দিলে প্রতি render-এ।',
        en: 'useEffect is how you "synchronise" a component with something outside of it (data fetching, subscriptions, timers, manual DOM) — work that cannot be done during render. Shape: useEffect(() => { ... }, [deps]). The dependency array decides when the effect runs again: [] means only once (on mount), [x] means when x changes, and omitting the array means every render.',
      },
      motivation: {
        bn: 'নতুনরা সব কিছু useEffect-এ ঢুকিয়ে ফেলে, অথচ অনেক কাজ (যেমন event-এ হিসাব) effect-এ রাখার দরকারই নেই। সঠিক মানসিক মডেল — "effect বাইরের জগতের সাথে সিঙ্ক করার জন্য, ঘটনার প্রতিক্রিয়ার জন্য নয়" — এবং সঠিক dependency না বুঝলে অসীম লুপ ও stale data-র বাগ অবধারিত।',
        en: 'Beginners stuff everything into useEffect, yet much work (like computing something in response to an event) does not belong in an effect at all. Without the right mental model — "effects are for synchronising with the outside world, not for reacting to events" — and the right dependencies, infinite loops and stale-data bugs are inevitable.',
      },
      analogy: {
        bn: 'useEffect হলো একটি থার্মোস্ট্যাট: ঘরের তাপমাত্রা (dependency) বদলালে সে হিটার চালু/বন্ধ করে (effect)। dependency array হলো "কোন কোন মাপ দেখে সে প্রতিক্রিয়া দেবে" তার তালিকা — ভুল তালিকা দিলে হয় কখনো প্রতিক্রিয়া দেয় না, নয়তো অনবরত চালু-বন্ধ করে।',
        en: 'useEffect is like a thermostat: when the room’s temperature (a dependency) changes, it turns the heater on/off (the effect). The dependency array is the list of "which readings it should react to" — a wrong list means it either never reacts or constantly toggles.',
      },
      syntax: [
        'useEffect(() => {',
        '  // mount-এ একবার: subscription / fetch',
        '  console.log("mounted");',
        '}, []);',
        '',
        'useEffect(() => {',
        '  document.title = `Count: ${count}`;',
        '}, [count]); // count বদলালে আবার চলবে',
      ].join('\n'),
      practicalExample: [
        'function Clock() {',
        '  const [now, setNow] = useState(Date.now());',
        '  useEffect(() => {',
        '    const id = setInterval(() => setNow(Date.now()), 1000);',
        '    return () => clearInterval(id); // cleanup — পরবর্তী lesson',
        '  }, []);',
        '  return <p>{new Date(now).toLocaleTimeString()}</p>;',
        '}',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'dependency array একদম না দেওয়া, ফলে effect প্রতি render-এ চলে; effect-এ state সেট করলে অসীম লুপ হয়। যা যা ভেতরে ব্যবহার করছেন তা array-তে দিন।',
          en: 'Omitting the dependency array entirely, so the effect runs every render; setting state inside then causes an infinite loop. List everything you use inside in the array.',
        },
        {
          bn: 'যা effect ছাড়াই করা যায় (যেমন render-এর সময় derived মান হিসাব) তা-ও useEffect-এ রাখা। শুধু বাইরের জগতের সাথে সিঙ্কের জন্য effect ব্যবহার করুন।',
          en: 'Putting work that needs no effect (like computing a derived value during render) inside useEffect. Use effects only to synchronise with the outside world.',
        },
      ],
    },
    exerciseIds: ['hooks.effect.ex1'],
    quizId: 'hooks.effect.quiz',
  },
  {
    id: 'hooks.cleanup',
    moduleId: MODULE,
    slug: 'effect-cleanup-and-dependencies',
    title: { bn: 'Effect Cleanup ও Dependency', en: 'Effect Cleanup & Dependencies' },
    order: 3,
    difficulty: 'hard',
    estimatedMinutes: 24,
    content: {
      definition: {
        bn: 'useEffect-এর callback একটি cleanup function return করতে পারে: return () => { ... }। React এটি চালায় component unmount হওয়ার সময় এবং effect আবার চলার ঠিক আগে। cleanup দিয়ে timer বন্ধ (clearInterval), subscription বাতিল, বা চলমান request উপেক্ষা করা হয় — যাতে memory leak ও "ghost" আপডেট না হয়।',
        en: 'A useEffect callback can return a cleanup function: return () => { ... }. React runs it when the component unmounts and right before the effect runs again. Cleanup is where you stop timers (clearInterval), cancel subscriptions, or ignore an in-flight request — preventing memory leaks and "ghost" updates.',
      },
      motivation: {
        bn: 'cleanup ছাড়া একটি component বারবার mount/unmount হলে পুরোনো timer বা listener জমতে থাকে — অ্যাপ ধীর হয়, এমনকি unmounted component-এ setState করে warning/বাগ দেয়। সঠিক cleanup পেশাদার, leak-মুক্ত React কোডের চিহ্ন।',
        en: 'Without cleanup, as a component mounts/unmounts repeatedly, old timers or listeners pile up — the app slows down and may even setState on an unmounted component, causing warnings/bugs. Correct cleanup is the mark of professional, leak-free React code.',
      },
      analogy: {
        bn: 'effect হলো ঘরে ঢুকে বাতি জ্বালানো; cleanup হলো বেরোনোর সময় বাতি নেভানো। নেভাতে ভুলে গেলে ঘরের পর ঘর বাতি জ্বলতেই থাকে (leak)।',
        en: 'An effect is like entering a room and switching the light on; cleanup is switching it off as you leave. Forget to switch off and room after room stays lit (a leak).',
      },
      syntax: [
        'useEffect(() => {',
        '  const handler = () => console.log(window.innerWidth);',
        '  window.addEventListener("resize", handler);',
        '  // cleanup: listener সরানো',
        '  return () => window.removeEventListener("resize", handler);',
        '}, []);',
      ].join('\n'),
      practicalExample: [
        'useEffect(() => {',
        '  let ignore = false;',
        '  fetchUser(id).then((data) => {',
        '    if (!ignore) setUser(data); // পুরোনো request উপেক্ষা',
        '  });',
        '  return () => { ignore = true; };',
        '}, [id]); // id বদলালে আগেরটি বাতিল হয়',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'timer/listener/subscription বানিয়ে cleanup না দেওয়া। mount/unmount-এ এগুলো জমে leak হয়; সবসময় উপযুক্ত cleanup return করুন।',
          en: 'Creating a timer/listener/subscription without cleanup. They pile up across mount/unmount and leak; always return the appropriate cleanup.',
        },
        {
          bn: 'async fetch-এ race condition উপেক্ষা করা। দ্রুত dependency বদলালে পুরোনো response পরে এসে নতুনকে চাপা দেয়; একটি ignore flag দিয়ে পুরোনোটি বাতিল করুন।',
          en: 'Ignoring race conditions in async fetches. On rapidly changing deps an old response can arrive late and overwrite the new one; cancel the old one with an ignore flag.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'hooks.cleanup.quiz',
  },
  {
    id: 'hooks.ref',
    moduleId: MODULE,
    slug: 'useref-for-values-and-dom',
    title: { bn: 'useRef: মান ও DOM', en: 'useRef: Values & DOM' },
    order: 4,
    difficulty: 'hard',
    estimatedMinutes: 20,
    content: {
      definition: {
        bn: 'useRef একটি পরিবর্তনযোগ্য "বাক্স" দেয় যার .current property বদলালে re-render হয় না। দুটি মূল ব্যবহার: (১) একটি DOM element ধরা (ref={inputRef} দিয়ে, পরে inputRef.current.focus()); (২) render-এর মাঝে টিকে থাকা কিন্তু UI-তে না দেখানো মান রাখা (যেমন একটি timer id)। মনে রাখবেন: ref বদলালে component আবার আঁকে না — তাই যা পর্দায় দেখাতে হবে তা state-এ রাখুন, ref-এ নয়।',
        en: 'useRef gives a mutable "box" whose .current property can change without causing a re-render. Two main uses: (1) grabbing a DOM element (via ref={inputRef}, then inputRef.current.focus()); (2) holding a value that persists across renders but is not shown in the UI (like a timer id). Remember: changing a ref does not re-render the component — so keep anything you must show on screen in state, not a ref.',
      },
      motivation: {
        bn: 'কিছু কাজে সরাসরি DOM দরকার হয় (input-এ focus, media play, scroll)। আবার কিছু মান render-জুড়ে মনে রাখা দরকার কিন্তু বদলালে re-render চাই না — state দিলে অপ্রয়োজনীয় render হতো। useRef এই দুই প্রয়োজন মেটায়, state আর DOM-এর মাঝের ফাঁক পূরণ করে।',
        en: 'Some tasks need the DOM directly (focus an input, play media, scroll). Other values must be remembered across renders but should not re-render when they change — using state would cause needless renders. useRef serves both needs, filling the gap between state and the DOM.',
      },
      analogy: {
        bn: 'state হলো হোয়াইটবোর্ড (বদলালে সবাই দেখে, UI আপডেট হয়); ref হলো আপনার পকেটের নোটবুক (যেকোনো সময় লিখতে/পড়তে পারেন, কিন্তু কেউ দেখে না, বোর্ড বদলায় না)।',
        en: 'State is like a whiteboard (changing it is visible to all, the UI updates); a ref is like a notebook in your pocket (you can write/read any time, but no one sees it and the board does not change).',
      },
      syntax: [
        'const inputRef = useRef(null);',
        '',
        'function focusInput() {',
        '  inputRef.current.focus(); // DOM element',
        '}',
        '',
        'return <input ref={inputRef} />;',
        '',
        '// মান রাখা (re-render ছাড়া):',
        'const timerId = useRef(0);',
        'timerId.current = setInterval(/* ... */);',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'পর্দায় দেখানো দরকার এমন data ref-এ রাখা। ref বদলালে re-render হয় না, তাই UI পুরোনোই থেকে যায়। দৃশ্যমান data state-এ রাখুন।',
          en: 'Keeping data that must appear on screen in a ref. Changing a ref does not re-render, so the UI stays stale. Keep visible data in state.',
        },
        {
          bn: 'render চলাকালীন ref.current পড়া/লেখা। ref event handler বা effect-এ ব্যবহার করুন, render-এর মাঝখানে নয়।',
          en: 'Reading/writing ref.current during rendering. Use refs in event handlers or effects, not in the middle of render.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'hooks.ref.quiz',
  },
  {
    id: 'hooks.memo',
    moduleId: MODULE,
    slug: 'usememo-usecallback-and-when-not-to',
    title: { bn: 'useMemo/useCallback ও কখন নয়', en: 'useMemo/useCallback & When Not To' },
    order: 5,
    difficulty: 'expert',
    estimatedMinutes: 26,
    content: {
      definition: {
        bn: 'useMemo একটি ব্যয়বহুল হিসাবের ফল "মনে রাখে" (cache) এবং শুধু dependency বদলালে আবার হিসাব করে: useMemo(() => expensive(a), [a])। useCallback একইভাবে একটি function-এর রেফারেন্স স্থিতিশীল রাখে: useCallback(fn, [deps])। এগুলো optimization — অর্থাৎ ঐচ্ছিক, এবং শুধু প্রমাণিত performance সমস্যায় ব্যবহার্য।',
        en: 'useMemo "remembers" (caches) the result of an expensive calculation and only recomputes when a dependency changes: useMemo(() => expensive(a), [a]). useCallback similarly keeps a function’s reference stable: useCallback(fn, [deps]). These are optimizations — meaning optional, and to be used only for a proven performance problem.',
      },
      motivation: {
        bn: 'এই level-এর মূল পাঠ "কখন নয়"। নতুনরা সব জায়গায় useMemo/useCallback মুড়ে দেয়, কিন্তু প্রতিটি memo নিজেই কিছু খরচ ও জটিলতা যোগ করে; বেশিরভাগ হিসাব এত সস্তা যে memo করলে উল্টো ক্ষতি। নিয়ম: আগে মাপো (profile), সমস্যা প্রমাণিত হলে তবেই memoize করো।',
        en: 'The key lesson of this level is "when not to". Beginners wrap everything in useMemo/useCallback, but each memo itself adds some cost and complexity; most calculations are so cheap that memoizing them does more harm than good. The rule: measure first (profile), and memoize only once a problem is proven.',
      },
      analogy: {
        bn: 'useMemo হলো কঠিন অঙ্কের উত্তর খাতায় টুকে রাখা যাতে বারবার না কষতে হয়। কিন্তু ২+২-এর মতো সহজ অঙ্কও টুকে রাখলে টোকার পরিশ্রমই বেশি — তখন সরাসরি কষাই ভালো।',
        en: 'useMemo is like noting down the answer to a hard sum so you need not redo it. But jotting down an easy sum like 2+2 costs more effort than the sum itself — better to just compute it directly.',
      },
      syntax: [
        '// ব্যয়বহুল হিসাব cache (dependency a বদলালে পুনরায়):',
        'const sorted = useMemo(() => bigSort(items), [items]);',
        '',
        '// function রেফারেন্স স্থিতিশীল (memoized child-এর জন্য):',
        'const handleClick = useCallback(() => select(id), [id]);',
        '',
        '// ❌ অপ্রয়োজনীয়: সস্তা হিসাবে memo',
        '// const sum = useMemo(() => a + b, [a, b]);',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'performance সমস্যা প্রমাণ না করেই সব জায়গায় useMemo/useCallback দেওয়া। এতে কোড জটিল হয় ও সামান্য হলেও খরচ বাড়ে — আগে profile করুন।',
          en: 'Wrapping everything in useMemo/useCallback without proving a performance problem. It complicates the code and adds slight overhead — profile first.',
        },
        {
          bn: 'dependency array ভুল দেওয়া, ফলে memo পুরোনো (stale) মান ধরে রাখে। যা যা ভেতরে ব্যবহার করছেন সব dependency-তে দিন।',
          en: 'Giving a wrong dependency array, so the memo holds a stale value. Include every value you use inside in the dependencies.',
        },
      ],
    },
    exerciseIds: ['hooks.memo.ex1'],
    quizId: 'hooks.memo.quiz',
  },
  {
    id: 'hooks.custom',
    moduleId: MODULE,
    slug: 'custom-hooks',
    title: { bn: 'Custom Hook', en: 'Custom Hooks' },
    order: 6,
    difficulty: 'hard',
    estimatedMinutes: 22,
    content: {
      definition: {
        bn: 'custom hook হলো use দিয়ে শুরু হওয়া আপনার নিজের একটি function যা অন্য hook ব্যবহার করে পুনঃব্যবহারযোগ্য logic আলাদা করে। যেমন useToggle, useLocalStorage, useWindowWidth। এটি নতুন কোনো React feature নয় — শুধু একই hook-নির্ভর logic বহু component-এ ভাগ করার একটি রীতি। custom hook state/effect ধারণ করে কিন্তু UI (JSX) ফেরত দেয় না; দরকারি মান/function ফেরত দেয়।',
        en: 'A custom hook is your own function starting with use that reuses logic by calling other hooks. For example useToggle, useLocalStorage, useWindowWidth. It is not a new React feature — just a convention to share the same hook-based logic across many components. A custom hook holds state/effects but does not return UI (JSX); it returns the values/functions you need.',
      },
      motivation: {
        bn: 'একই useState+useEffect প্যাটার্ন (যেমন "window width ট্র্যাক করা") একাধিক component-এ কপি করলে পুনরাবৃত্তি ও বাগের ঝুঁকি বাড়ে। custom hook-এ তা একবার লিখে সব জায়গায় ব্যবহার করলে কোড পরিষ্কার, পরীক্ষাযোগ্য ও DRY থাকে।',
        en: 'Copying the same useState+useEffect pattern (like "track window width") into several components breeds repetition and bugs. Extracting it into a custom hook, written once and reused everywhere, keeps code clean, testable and DRY.',
      },
      analogy: {
        bn: 'custom hook হলো রান্নার একটি তৈরি মশলা-মিশ্রণ: প্রতিবার আলাদা করে সব মশলা মাপার বদলে একবার বানানো মিশ্রণ যেকোনো রান্নায় ঢেলে দেন। logic একবার বানিয়ে বহু component-এ পুনর্ব্যবহার।',
        en: 'A custom hook is like a pre-made spice mix: instead of measuring every spice separately each time, you pour in the mix you made once. Build the logic once and reuse it across many components.',
      },
      syntax: [
        'function useToggle(initial = false) {',
        '  const [on, setOn] = useState(initial);',
        '  const toggle = useCallback(() => setOn((v) => !v), []);',
        '  return [on, toggle];',
        '}',
        '',
        '// ব্যবহার:',
        'const [isOpen, toggleOpen] = useToggle();',
      ].join('\n'),
      practicalExample: [
        'function useWindowWidth() {',
        '  const [width, setWidth] = useState(window.innerWidth);',
        '  useEffect(() => {',
        '    const onResize = () => setWidth(window.innerWidth);',
        '    window.addEventListener("resize", onResize);',
        '    return () => window.removeEventListener("resize", onResize);',
        '  }, []);',
        '  return width;',
        '}',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'custom hook-এর নাম use দিয়ে শুরু না করা। তখন React-এর lint/নিয়ম একে hook হিসেবে চেনে না এবং Rules of Hooks প্রয়োগ হয় না।',
          en: 'Not starting a custom hook’s name with use. Then React’s lint/rules do not recognize it as a hook and the Rules of Hooks are not enforced.',
        },
        {
          bn: 'custom hook থেকে JSX ফেরত দেওয়া। hook logic ভাগ করে (মান/function ফেরত দেয়); UI ভাগ করতে চাইলে সাধারণ component ব্যবহার করুন।',
          en: 'Returning JSX from a custom hook. Hooks share logic (returning values/functions); to share UI, use a regular component instead.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'hooks.custom.quiz',
  },
];

export const reactHooksExercises: Exercise[] = [
  {
    id: 'hooks.rules.ex1',
    lessonId: 'hooks.rules',
    type: 'fix_the_bug',
    prompt: {
      bn: 'এই component Rules of Hooks ভাঙছে: useState একটি if-এর ভেতরে কল হচ্ছে। hook-কে component-এর top level-এ সরিয়ে শর্তটিকে পরে প্রয়োগ করে ঠিক করুন।',
      en: 'This component breaks the Rules of Hooks: useState is called inside an if. Fix it by moving the hook to the top level of the component and applying the condition afterwards.',
    },
    starterCode: [
      'function Greeting({ isLoggedIn }) {',
      '  if (isLoggedIn) {',
      '    const [name, setName] = useState("Rahim");',
      '    return <p>Hello, {name}</p>;',
      '  }',
      '  return <p>Please log in</p>;',
      '}',
    ].join('\n'),
    solution: [
      'function Greeting({ isLoggedIn }) {',
      '  const [name, setName] = useState("Rahim");',
      '  if (isLoggedIn) {',
      '    return <p>Hello, {name}</p>;',
      '  }',
      '  return <p>Please log in</p>;',
      '}',
    ].join('\n'),
    hints: [
      { bn: 'hook সবসময় component-এর একদম উপরে, যেকোনো if-এর আগে কল করুন।', en: 'Always call hooks at the very top of the component, before any if.' },
      { bn: 'useState-কে if-এর বাইরে তুলে আনুন; শর্ত শুধু return নির্ধারণ করুক।', en: 'Lift useState out of the if; let the condition only decide the return.' },
    ],
    difficulty: 'medium',
  },
  {
    id: 'hooks.state.ex1',
    lessonId: 'hooks.state',
    type: 'fix_the_bug',
    prompt: {
      bn: 'addItem function state array সরাসরি mutate করছে (push) এবং একই রেফারেন্স set করছে, তাই UI আপডেট হয় না। immutably নতুন array বানিয়ে ঠিক করুন।',
      en: 'The addItem function mutates the state array directly (push) and sets the same reference, so the UI does not update. Fix it by creating a new array immutably.',
    },
    starterCode: [
      'function List() {',
      '  const [items, setItems] = useState([]);',
      '  const addItem = (item) => {',
      '    items.push(item);',
      '    setItems(items);',
      '  };',
      '  return <button onClick={() => addItem("x")}>Add ({items.length})</button>;',
      '}',
    ].join('\n'),
    solution: [
      'function List() {',
      '  const [items, setItems] = useState([]);',
      '  const addItem = (item) => {',
      '    setItems((prev) => [...prev, item]);',
      '  };',
      '  return <button onClick={() => addItem("x")}>Add ({items.length})</button>;',
      '}',
    ].join('\n'),
    hints: [
      { bn: 'push পুরোনো array-কে mutate করে; নতুন array বানান: [...prev, item]।', en: 'push mutates the old array; build a new one: [...prev, item].' },
      { bn: 'পুরোনোর উপর নির্ভর করায় functional update ব্যবহার করুন: setItems(prev => ...)।', en: 'Since it depends on the previous value, use a functional update: setItems(prev => ...).' },
    ],
    difficulty: 'hard',
  },
  {
    id: 'hooks.effect.ex1',
    lessonId: 'hooks.effect',
    type: 'fix_the_bug',
    prompt: {
      bn: 'এই effect document.title-কে count দিয়ে আপডেট করে, কিন্তু dependency array নেই — তাই প্রতি render-এ চলে। শুধু count বদলালে চলার জন্য সঠিক dependency array যোগ করুন।',
      en: 'This effect updates document.title with count, but has no dependency array — so it runs on every render. Add the correct dependency array so it runs only when count changes.',
    },
    starterCode: ['useEffect(() => {', '  document.title = `Count: ${count}`;', '});'].join('\n'),
    solution: ['useEffect(() => {', '  document.title = `Count: ${count}`;', '}, [count]);'].join('\n'),
    hints: [
      { bn: 'effect callback-এর পরে একটি dependency array দিন।', en: 'Add a dependency array after the effect callback.' },
      { bn: 'effect ভেতরে count ব্যবহার করছে, তাই [count]।', en: 'The effect uses count inside, so [count].' },
    ],
    difficulty: 'hard',
  },
  {
    id: 'hooks.memo.ex1',
    lessonId: 'hooks.memo',
    type: 'predict_output',
    prompt: {
      bn: 'useMemo সম্পর্কে কোন বিবৃতিটি সঠিক?',
      en: 'Which statement about useMemo is correct?',
    },
    starterCode: 'const sorted = useMemo(() => bigSort(items), [items]);',
    solution: 'It recomputes only when items changes',
    hints: [
      { bn: 'useMemo dependency বদলালে তবেই আবার হিসাব করে।', en: 'useMemo only recomputes when a dependency changes.' },
      { bn: 'এটি একটি optimization — সস্তা হিসাবে দরকার নেই।', en: 'It is an optimization — not needed for cheap calculations.' },
    ],
    difficulty: 'expert',
  },
];

export const reactHooksQuizzes: Quiz[] = [
  {
    id: 'hooks.rules.quiz',
    lessonId: 'hooks.rules',
    questions: [
      {
        id: 'hooks.rules.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'hook কোথায় কল করা উচিত?', en: 'Where should hooks be called?' },
        options: [
          { bn: 'if বা loop-এর ভেতরে, সুবিধামতো', en: 'Inside ifs or loops, as convenient' },
          { bn: 'component-এর একদম top level-এ, শর্ত/loop-এর বাইরে', en: 'At the top level of the component, outside conditions/loops' },
          { bn: 'যেকোনো সাধারণ function-এ', en: 'In any ordinary function' },
          { bn: 'শুধু event handler-এর ভেতরে', en: 'Only inside event handlers' },
        ],
        answer: 1,
        explanation: {
          bn: 'hook-এর ক্রম প্রতি render-এ একই থাকতে হয়, তাই top level-এ কল করুন।',
          en: 'The order of hooks must stay the same every render, so call them at the top level.',
        },
        difficulty: 'medium',
      },
      {
        id: 'hooks.rules.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'শর্ত অনুযায়ী (if-এর ভেতরে) hook কল করা নিরাপদ।', en: 'Calling a hook conditionally (inside an if) is safe.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: false,
        explanation: {
          bn: 'শর্তাধীন hook কল render-ভেদে ক্রম বদলে দেয় ও React-কে ভাঙে।',
          en: 'A conditional hook call changes the order between renders and breaks React.',
        },
        difficulty: 'medium',
      },
    ],
  },
  {
    id: 'hooks.state.quiz',
    lessonId: 'hooks.state',
    questions: [
      {
        id: 'hooks.state.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'নতুন state পুরোনো state-এর উপর নির্ভর করলে কোনটি সঠিক?', en: 'When new state depends on the previous state, which is correct?' },
        options: [
          { bn: 'setCount(count + 1)', en: 'setCount(count + 1)' },
          { bn: 'setCount((c) => c + 1)', en: 'setCount((c) => c + 1)' },
          { bn: 'count = count + 1', en: 'count = count + 1' },
          { bn: 'count++', en: 'count++' },
        ],
        answer: 1,
        explanation: {
          bn: 'functional update সর্বশেষ মান পায়, তাই পরপর আপডেটেও সঠিক থাকে।',
          en: 'A functional update gets the latest value, staying correct even across successive updates.',
        },
        difficulty: 'medium',
      },
      {
        id: 'hooks.state.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'state object-কে সরাসরি mutate করে একই রেফারেন্স set করলে React সবসময় re-render করে।', en: 'Mutating a state object directly and setting the same reference always makes React re-render.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: false,
        explanation: {
          bn: 'একই রেফারেন্স হওয়ায় React পরিবর্তন ধরে না; নতুন কপি ({ ...prev }) দিন।',
          en: 'With the same reference React does not detect a change; pass a new copy ({ ...prev }).',
        },
        difficulty: 'hard',
      },
    ],
  },
  {
    id: 'hooks.effect.quiz',
    lessonId: 'hooks.effect',
    questions: [
      {
        id: 'hooks.effect.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'useEffect(fn, []) — খালি dependency array মানে effect কখন চলে?', en: 'useEffect(fn, []) — an empty dependency array means the effect runs when?' },
        options: [
          { bn: 'প্রতি render-এ', en: 'On every render' },
          { bn: 'শুধু একবার, mount-এ', en: 'Only once, on mount' },
          { bn: 'কখনো না', en: 'Never' },
          { bn: 'শুধু unmount-এ', en: 'Only on unmount' },
        ],
        answer: 1,
        explanation: {
          bn: 'খালি array মানে কোনো dependency নেই, তাই effect শুধু mount-এ একবার চলে।',
          en: 'An empty array means no dependencies, so the effect runs once on mount.',
        },
        difficulty: 'hard',
      },
      {
        id: 'hooks.effect.quiz.q2',
        type: 'multiple_choice',
        prompt: { bn: 'useEffect মূলত কোন কাজের জন্য?', en: 'What is useEffect mainly for?' },
        options: [
          { bn: 'render-এর সময় derived মান হিসাব করা', en: 'Computing derived values during render' },
          { bn: 'component-কে বাইরের জগতের সাথে সিঙ্ক করা (fetch, subscription, timer)', en: 'Synchronising the component with the outside world (fetch, subscription, timer)' },
          { bn: 'JSX ফেরত দেওয়া', en: 'Returning JSX' },
          { bn: 'props define করা', en: 'Defining props' },
        ],
        answer: 1,
        explanation: {
          bn: 'effect বাইরের জগতের সাথে সিঙ্কের জন্য; render-কালীন হিসাব effect ছাড়াই করা উচিত।',
          en: 'Effects synchronise with the outside world; render-time computation should be done without an effect.',
        },
        difficulty: 'hard',
      },
    ],
  },
  {
    id: 'hooks.cleanup.quiz',
    lessonId: 'hooks.cleanup',
    questions: [
      {
        id: 'hooks.cleanup.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'useEffect-এ cleanup function কীভাবে দেওয়া হয়?', en: 'How do you provide a cleanup function in useEffect?' },
        options: [
          { bn: 'effect-এর ভেতরে cleanup() কল করে', en: 'By calling cleanup() inside the effect' },
          { bn: 'effect callback থেকে একটি function return করে', en: 'By returning a function from the effect callback' },
          { bn: 'একটি দ্বিতীয় useEffect দিয়ে', en: 'With a second useEffect' },
          { bn: 'dependency array-তে null দিয়ে', en: 'By putting null in the dependency array' },
        ],
        answer: 1,
        explanation: {
          bn: 'effect callback থেকে return করা function-ই cleanup; React তা unmount ও পরবর্তী run-এর আগে চালায়।',
          en: 'The function returned from the effect callback is the cleanup; React runs it on unmount and before the next run.',
        },
        difficulty: 'hard',
      },
      {
        id: 'hooks.cleanup.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'timer বা event listener বানালে সংশ্লিষ্ট cleanup না দিলে memory leak হতে পারে।', en: 'Creating a timer or event listener without a matching cleanup can cause a memory leak.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: true,
        explanation: {
          bn: 'cleanup ছাড়া mount/unmount-এ এগুলো জমে leak ও ভুল আপডেট ঘটায়।',
          en: 'Without cleanup they pile up across mount/unmount, causing leaks and wrong updates.',
        },
        difficulty: 'hard',
      },
    ],
  },
  {
    id: 'hooks.ref.quiz',
    lessonId: 'hooks.ref',
    questions: [
      {
        id: 'hooks.ref.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'useRef-এর .current বদলালে কী হয়?', en: 'What happens when you change a useRef .current?' },
        options: [
          { bn: 'component re-render হয়', en: 'The component re-renders' },
          { bn: 'component re-render হয় না', en: 'The component does not re-render' },
          { bn: 'অ্যাপ crash করে', en: 'The app crashes' },
          { bn: 'সব state মুছে যায়', en: 'All state is cleared' },
        ],
        answer: 1,
        explanation: {
          bn: 'ref বদলালে re-render হয় না — তাই দৃশ্যমান data state-এ রাখুন, ref-এ নয়।',
          en: 'Changing a ref does not re-render — so keep visible data in state, not a ref.',
        },
        difficulty: 'hard',
      },
      {
        id: 'hooks.ref.quiz.q2',
        type: 'multiple_choice',
        prompt: { bn: 'একটি input-এ প্রোগ্রাম্যাটিকভাবে focus করতে কোনটি উপযুক্ত?', en: 'Which is appropriate to programmatically focus an input?' },
        options: [
          { bn: 'useMemo', en: 'useMemo' },
          { bn: 'useRef + ref={inputRef}', en: 'useRef + ref={inputRef}' },
          { bn: 'useCallback', en: 'useCallback' },
          { bn: 'একটি সাধারণ variable', en: 'A plain variable' },
        ],
        answer: 1,
        explanation: {
          bn: 'useRef DOM element ধরে; inputRef.current.focus() দিয়ে focus করা যায়।',
          en: 'useRef grabs the DOM element; you can focus with inputRef.current.focus().',
        },
        difficulty: 'hard',
      },
    ],
  },
  {
    id: 'hooks.memo.quiz',
    lessonId: 'hooks.memo',
    questions: [
      {
        id: 'hooks.memo.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'useMemo/useCallback কখন ব্যবহার করা উচিত?', en: 'When should you use useMemo/useCallback?' },
        options: [
          { bn: 'সব হিসাব ও function-এ সবসময়', en: 'Always, on every calculation and function' },
          { bn: 'profile করে প্রমাণিত performance সমস্যায়', en: 'For a performance problem proven by profiling' },
          { bn: 'কখনোই নয়', en: 'Never' },
          { bn: 'শুধু string-এর জন্য', en: 'Only for strings' },
        ],
        answer: 1,
        explanation: {
          bn: 'এগুলো optimization; অপ্রয়োজনে দিলে জটিলতা ও সামান্য খরচ বাড়ে — আগে মাপুন।',
          en: 'They are optimizations; using them needlessly adds complexity and slight overhead — measure first.',
        },
        difficulty: 'expert',
      },
      {
        id: 'hooks.memo.quiz.q2',
        type: 'multiple_choice',
        prompt: { bn: 'useMemo(() => bigSort(items), [items]) কখন আবার হিসাব করে?', en: 'When does useMemo(() => bigSort(items), [items]) recompute?' },
        options: [
          { bn: 'প্রতি render-এ', en: 'On every render' },
          { bn: 'শুধু items বদলালে', en: 'Only when items changes' },
          { bn: 'কখনো না', en: 'Never' },
          { bn: 'প্রতি সেকেন্ডে', en: 'Every second' },
        ],
        answer: 1,
        explanation: {
          bn: 'dependency [items] বদলালেই শুধু পুনরায় হিসাব হয়; নাহলে cache করা ফল ফেরে।',
          en: 'It recomputes only when the dependency [items] changes; otherwise it returns the cached result.',
        },
        difficulty: 'expert',
      },
    ],
  },
  {
    id: 'hooks.custom.quiz',
    lessonId: 'hooks.custom',
    questions: [
      {
        id: 'hooks.custom.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'একটি custom hook-এর নাম কীভাবে শুরু হওয়া উচিত?', en: 'How should a custom hook’s name start?' },
        options: [
          { bn: 'get দিয়ে', en: 'With get' },
          { bn: 'use দিয়ে', en: 'With use' },
          { bn: 'বড় হাতের অক্ষরে', en: 'With a capital letter' },
          { bn: 'hook দিয়ে', en: 'With hook' },
        ],
        answer: 1,
        explanation: {
          bn: 'use দিয়ে শুরু হলে React/lint একে hook হিসেবে চেনে ও Rules of Hooks প্রয়োগ করে।',
          en: 'Starting with use lets React/lint recognize it as a hook and enforce the Rules of Hooks.',
        },
        difficulty: 'hard',
      },
      {
        id: 'hooks.custom.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'custom hook সাধারণত JSX (UI) ফেরত দেয়, মান/function নয়।', en: 'A custom hook typically returns JSX (UI), not values/functions.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: false,
        explanation: {
          bn: 'custom hook logic ভাগ করে ও মান/function ফেরত দেয়; UI ভাগ করতে component ব্যবহার করুন।',
          en: 'A custom hook shares logic and returns values/functions; to share UI use a component.',
        },
        difficulty: 'hard',
      },
    ],
  },
];
