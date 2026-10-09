import type { Exercise, Lesson, Quiz } from '@devora/shared';

const MODULE = 'react-architecture';

/**
 * Level 14 — React Architecture (skill: react).
 *
 * Prerequisites: Levels 12 (React) and 13 (React Hooks). Moves from "can write
 * a component" to "can structure an app": lifting state, composition over
 * prop-drilling, Context for global-ish state (and its limits), container vs
 * presentational split, folder/feature structure, and error boundaries.
 * Natural Bangla; technical terms (state, prop drilling, context, provider,
 * composition, component) stay in English.
 */
export const reactArchitectureLessons: Lesson[] = [
  {
    id: 'arch.lifting',
    moduleId: MODULE,
    slug: 'lifting-state-up',
    title: { bn: 'State উপরে তোলা (Lifting)', en: 'Lifting State Up' },
    order: 0,
    difficulty: 'medium',
    estimatedMinutes: 20,
    content: {
      definition: {
        bn: 'যখন দুটি বা তার বেশি component-কে একই data ভাগ করতে হয়, তখন সেই state তাদের নিকটতম সাধারণ parent-এ সরিয়ে নেওয়া হয় — একে "lifting state up" বলে। parent state ধরে রাখে এবং সেটি props দিয়ে নিচে পাঠায়, আর পরিবর্তনের function-ও props হিসেবে পাঠায়। ফলে একটিই "source of truth" থাকে।',
        en: 'When two or more components need to share the same data, you move that state up to their nearest common parent — this is called "lifting state up". The parent holds the state and passes it down via props, also passing down the function to change it. The result is a single "source of truth".',
      },
      motivation: {
        bn: 'দুটি component আলাদা আলাদা নিজের কপি রাখলে তারা সহজেই অসামঞ্জস্যপূর্ণ (out of sync) হয়ে যায় — একটি বদলায়, অন্যটি বদলায় না। state উপরে তুলে একটিই উৎস রাখলে পুরো UI সবসময় একই সত্যের উপর দাঁড়ায়।',
        en: 'If two components each keep their own copy, they easily fall out of sync — one changes, the other does not. Lifting the state up to a single source keeps the whole UI standing on the same truth.',
      },
      analogy: {
        bn: 'দুই ভাই আলাদা আলাদা দেয়ালঘড়ি রাখলে সময় মিলবে না। একটিই কেন্দ্রীয় ঘড়ি (parent state) রেখে দুজনই সেটি দেখলে সময় সবসময় এক থাকে।',
        en: 'If two brothers each keep their own wall clock, the times will not match. Keeping one central clock (parent state) that both read keeps the time always the same.',
      },
      syntax: [
        'function Parent() {',
        '  const [query, setQuery] = useState("");',
        '  return (',
        '    <>',
        '      <SearchBox value={query} onChange={setQuery} />',
        '      <Results query={query} />',
        '    </>',
        '  );',
        '}',
        '// query parent-এ: SearchBox বদলায়, Results পড়ে — এক উৎস।',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'একই data দুই sibling component-এ আলাদা state হিসেবে রাখা, ফলে তারা sync হারায়। একটিই source of truth-এ তুলে আনুন।',
          en: 'Keeping the same data as separate state in two sibling components, so they lose sync. Lift it to a single source of truth.',
        },
        {
          bn: 'প্রয়োজনের চেয়ে অনেক উপরে state তোলা। যতটা দরকার ঠিক ততটুকু উপরে (নিকটতম সাধারণ parent) রাখুন, root-এ নয়।',
          en: 'Lifting state far higher than needed. Keep it only as high as required (the nearest common parent), not at the root.',
        },
      ],
    },
    exerciseIds: ['arch.lifting.ex1'],
    quizId: 'arch.lifting.quiz',
  },
  {
    id: 'arch.composition',
    moduleId: MODULE,
    slug: 'composition-over-prop-drilling',
    title: { bn: 'Prop Drilling-এর বদলে Composition', en: 'Composition over Prop Drilling' },
    order: 1,
    difficulty: 'hard',
    estimatedMinutes: 22,
    content: {
      definition: {
        bn: '"prop drilling" হলো একটি prop-কে অনেকগুলো মধ্যবর্তী component-এর ভেতর দিয়ে কেবল পাস করে নিচে পৌঁছানো, যেখানে মাঝের component-গুলো সেই prop ব্যবহারই করে না। এর একটি সমাধান composition: children বা JSX-কে prop হিসেবে পাঠিয়ে (component কে slot বানিয়ে) মাঝের স্তর এড়ানো, যাতে data সরাসরি যেখানে দরকার সেখানে বসে।',
        en: '"Prop drilling" is passing a prop down through many intermediate components just to reach the bottom, where the middle components do not even use it. One solution is composition: passing children or JSX as props (making a component a slot) to skip the middle layers, so data lands directly where it is needed.',
      },
      motivation: {
        bn: 'prop drilling কোড ভঙ্গুর করে — একটি prop-এর নাম বদলালে পুরো শৃঙ্খলে হাত দিতে হয়, আর মাঝের component অপ্রয়োজনীয় prop-এ ভরে যায়। composition দিয়ে এই শৃঙ্খল ভেঙে কোড নমনীয় ও পরিষ্কার রাখা যায়, Context টেনে আনার আগেই।',
        en: 'Prop drilling makes code brittle — renaming one prop forces changes down the whole chain, and middle components get cluttered with props they do not need. Composition breaks this chain to keep code flexible and clean, even before reaching for Context.',
      },
      analogy: {
        bn: 'prop drilling হলো একটি প্যাকেট পৌঁছাতে প্রতিটি তলার মানুষকে হাত বদল করে উপরে ওঠানো। composition হলো একটি লিফট বসানো: প্যাকেট সরাসরি নির্দিষ্ট তলায় পৌঁছায়, মাঝের কাউকে ছুঁতে হয় না।',
        en: 'Prop drilling is like handing a parcel floor by floor to get it up. Composition is installing a lift: the parcel goes straight to the right floor without touching anyone in between.',
      },
      syntax: [
        '// drilling (খারাপ): user কেবল Avatar-এ লাগে',
        '<Layout user={user}><Sidebar user={user}><Avatar user={user} /></Sidebar></Layout>',
        '',
        '// composition (ভালো): slot হিসেবে পাঠান',
        'function Layout({ children }) { return <div>{children}</div>; }',
        '<Layout>',
        '  <Sidebar>',
        '    <Avatar user={user} />   {/* user সরাসরি এখানে */}',
        '  </Sidebar>',
        '</Layout>',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'সামান্য দু-এক স্তরের jন্যই সঙ্গে সঙ্গে Context ধরা। আগে composition (children/slot) দিয়ে দেখুন — প্রায়ই তাতেই সমাধান হয়।',
          en: 'Reaching for Context immediately for just a level or two. Try composition (children/slots) first — it often solves it.',
        },
        {
          bn: 'মাঝের component-কে ব্যবহার-না-করা prop দিয়ে ভরিয়ে ফেলা। এতে কোন component সত্যিই কী ব্যবহার করে তা অস্পষ্ট হয়।',
          en: 'Stuffing middle components with props they do not use. It obscures what each component actually depends on.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'arch.composition.quiz',
  },
  {
    id: 'arch.context',
    moduleId: MODULE,
    slug: 'context-for-shared-state',
    title: { bn: 'শেয়ার্ড State-এ Context', en: 'Context for Shared State' },
    order: 2,
    difficulty: 'hard',
    estimatedMinutes: 26,
    content: {
      definition: {
        bn: 'Context দিয়ে এমন data (যেমন theme, ভাষা, logged-in user) গাছের অনেক গভীরে পাঠানো যায় props-এর শৃঙ্খল ছাড়াই। তিন ধাপ: createContext দিয়ে একটি context বানান, একটি Provider দিয়ে value সরবরাহ করুন (<ThemeContext.Provider value={...}>), আর যেকোনো child-এ useContext(ThemeContext) দিয়ে সেই value পড়ুন।',
        en: 'Context lets you pass data (like theme, language, the logged-in user) deep down the tree without a chain of props. Three steps: create a context with createContext, supply a value through a Provider (<ThemeContext.Provider value={...}>), and read it in any child with useContext(ThemeContext).',
      },
      motivation: {
        bn: 'কিছু data প্রায় সব জায়গায় লাগে (theme, auth, locale)। এগুলোর জন্য gভীর prop drilling অসহনীয়। Context এই "global-ish" data পরিষ্কারভাবে সরবরাহ করে। তবে সতর্কতা: Context-এর value বদলালে তার সব consumer re-render হয়, তাই দ্রুত-বদলানো data এতে না রাখাই ভালো।',
        en: 'Some data is needed almost everywhere (theme, auth, locale). Deep prop drilling for these is unbearable. Context supplies this "global-ish" data cleanly. But beware: when a Context value changes, all its consumers re-render, so it is best not to put rapidly changing data in it.',
      },
      analogy: {
        bn: 'Context হলো বাড়ির কেন্দ্রীয় বিদ্যুৎ লাইন: প্রতিটি ঘরে আলাদা তার টেনে (prop drilling) না এনে, যেকোনো ঘরে প্লাগ (useContext) লাগালেই বিদ্যুৎ পাওয়া যায়। কিন্তু লাইনে ভোল্টেজ বদলালে (value বদল) সব প্লাগই তা টের পায়।',
        en: 'Context is like a home’s central electricity line: instead of running a separate wire (prop drilling) to each room, you just plug in (useContext) in any room to get power. But if the voltage on the line changes (value change), every plug feels it.',
      },
      syntax: [
        'const ThemeContext = createContext("light");',
        '',
        'function App() {',
        '  const [theme, setTheme] = useState("dark");',
        '  return (',
        '    <ThemeContext.Provider value={theme}>',
        '      <Toolbar />',
        '    </ThemeContext.Provider>',
        '  );',
        '}',
        '',
        'function Toolbar() {',
        '  const theme = useContext(ThemeContext); // গভীরেও সরাসরি',
        '  return <div className={theme}>...</div>;',
        '}',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'সব state Context-এ ঢেলে একে global store বানিয়ে ফেলা। দ্রুত-বদলানো value সব consumer-কে re-render করায় — Context "স্থিতিশীল, প্রায়-global" data-র জন্য।',
          en: 'Dumping all state into Context, turning it into a global store. Rapidly changing values re-render all consumers — Context is for "stable, mostly-global" data.',
        },
        {
          bn: 'Provider-এ value হিসেবে প্রতি render-এ নতুন object দেওয়া ({...}) যা অকারণে consumer re-render করায়। দরকারে value memoize করুন।',
          en: 'Passing a new object ({...}) as the Provider value on every render, needlessly re-rendering consumers. Memoize the value when needed.',
        },
      ],
    },
    exerciseIds: ['arch.context.ex1'],
    quizId: 'arch.context.quiz',
  },
  {
    id: 'arch.container',
    moduleId: MODULE,
    slug: 'presentational-and-container-components',
    title: { bn: 'Presentational ও Container Component', en: 'Presentational & Container Components' },
    order: 3,
    difficulty: 'hard',
    estimatedMinutes: 22,
    content: {
      definition: {
        bn: 'একটি কার্যকর কাঠামো: দায়িত্ব আলাদা করা। presentational component শুধু "কেমন দেখাবে" সামলায় — props নেয়, JSX ফেরত দেয়, নিজে data fetch বা জটিল logic রাখে না। container component "কীভাবে কাজ করে" সামলায় — state, data fetching, logic রেখে presentational-কে প্রয়োজনীয় props দেয়।',
        en: 'An effective structure: separate responsibilities. A presentational component handles only "how it looks" — it takes props, returns JSX, and holds no data fetching or complex logic. A container component handles "how it works" — it holds state, data fetching and logic, feeding the presentational one the props it needs.',
      },
      motivation: {
        bn: 'logic আর UI একই component-এ মিশে গেলে পরীক্ষা করা ও পুনর্ব্যবহার কঠিন হয়। এই বিভাজনে presentational component সহজে পুনর্ব্যবহারযোগ্য ও পরীক্ষাযোগ্য থাকে (শুধু props দিন), আর logic এক জায়গায় কেন্দ্রীভূত থাকে। (hooks-যুগে এই ভাগ প্রায়ই custom hook দিয়েও করা হয়।)',
        en: 'When logic and UI are mixed in one component, testing and reuse become hard. With this split a presentational component stays easily reusable and testable (just pass props), while logic is centralised in one place. (In the hooks era this split is often done with a custom hook too.)',
      },
      analogy: {
        bn: 'রেস্তোরাঁয় রাঁধুনি (container: কাঁচামাল, রান্নার logic) আর ওয়েটার (presentational: শুধু সুন্দরভাবে পরিবেশন) আলাদা। ওয়েটার জানে না কীভাবে রান্না হলো — শুধু প্লেট (props) পেয়ে সাজিয়ে দেয়।',
        en: 'In a restaurant the cook (container: ingredients, cooking logic) and the waiter (presentational: just serves nicely) are separate. The waiter does not know how it was cooked — just takes the plate (props) and presents it.',
      },
      syntax: [
        '// presentational: শুধু props -> UI',
        'function UserCard({ name, email }) {',
        '  return <div><h3>{name}</h3><p>{email}</p></div>;',
        '}',
        '',
        '// container: state/logic + presentational ব্যবহার',
        'function UserCardContainer({ id }) {',
        '  const user = useUser(id); // custom hook-এ logic',
        '  if (!user) return <Spinner />;',
        '  return <UserCard name={user.name} email={user.email} />;',
        '}',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'presentational component-এর ভেতরেই fetch/complex logic ঢুকিয়ে দেওয়া। এতে পুনর্ব্যবহার ও পরীক্ষা কঠিন হয় — logic container বা custom hook-এ রাখুন।',
          en: 'Putting fetch/complex logic inside a presentational component. It hurts reuse and testing — keep logic in a container or custom hook.',
        },
        {
          bn: 'নিয়মটিকে কঠোর ধর্ম বানিয়ে ছোট অ্যাপেও অতিরিক্ত বিভাজন করা। এটি একটি নির্দেশিকা; যেখানে জটিলতা বাড়ে সেখানেই প্রয়োগ করুন।',
          en: 'Treating the rule as dogma and over-splitting even a small app. It is a guideline; apply it where complexity actually grows.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'arch.container.quiz',
  },
  {
    id: 'arch.structure',
    moduleId: MODULE,
    slug: 'feature-based-folder-structure',
    title: { bn: 'Feature-ভিত্তিক Folder Structure', en: 'Feature-Based Folder Structure' },
    order: 4,
    difficulty: 'medium',
    estimatedMinutes: 20,
    content: {
      definition: {
        bn: 'অ্যাপ বড় হলে ফাইল সাজানোর দুটি ধারা: type-ভিত্তিক (সব component একসাথে, সব hook একসাথে) বা feature-ভিত্তিক (প্রতিটি feature-এর নিজের ফোল্ডারে তার component, hook, API, test একসাথে)। বড় অ্যাপে feature-ভিত্তিক কাঠামো সাধারণত ভালো — একটি feature নিয়ে কাজ করতে এক জায়গাতেই সব পাওয়া যায়।',
        en: 'As an app grows, two ways to organise files emerge: type-based (all components together, all hooks together) or feature-based (each feature’s own folder holds its components, hooks, API and tests together). For larger apps a feature-based structure is usually better — working on one feature, everything is in one place.',
      },
      motivation: {
        bn: 'type-ভিত্তিক কাঠামোয় একটি feature বদলাতে গেলে components/, hooks/, api/ — নানা ফোল্ডারে ঘুরতে হয়। feature-ভিত্তিক কাঠামোয় সম্পর্কিত সব কোড পাশাপাশি থাকে, তাই নতুন সদস্যও দ্রুত বুঝতে পারে, আর feature মুছে ফেলা মানে এক ফোল্ডার মুছে ফেলা।',
        en: 'In a type-based structure, changing one feature means hopping across components/, hooks/, api/ folders. In a feature-based structure all related code sits together, so even a new teammate understands it fast, and deleting a feature means deleting one folder.',
      },
      analogy: {
        bn: 'type-ভিত্তিক হলো সব চামচ এক ড্রয়ারে, সব প্লেট আরেক ড্রয়ারে — এক পদ রাঁধতে সারা রান্নাঘর ঘুরতে হয়। feature-ভিত্তিক হলো প্রতিটি পদের জন্য আলাদা ট্রে যাতে ঐ পদের সব কিছু একসাথে।',
        en: 'Type-based is all spoons in one drawer, all plates in another — cooking one dish means roaming the whole kitchen. Feature-based is a separate tray per dish holding everything for that dish together.',
      },
      syntax: [
        '// feature-ভিত্তিক উদাহরণ:',
        'src/',
        '  features/',
        '    auth/',
        '      LoginForm.tsx',
        '      useAuth.ts',
        '      auth.api.ts',
        '    profile/',
        '      ProfileCard.tsx',
        '      useProfile.ts',
        '  shared/      // সবখানে ব্যবহৃত Button, Card ইত্যাদি',
        '    ui/',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'ছোট অ্যাপেও দিনের শুরুতেই অতিরিক্ত জটিল ফোল্ডার কাঠামো বানানো। অ্যাপের আকার অনুযায়ী কাঠামো বাড়তে দিন (সাধারণ থেকে feature-ভিত্তিক)।',
          en: 'Building an over-complex folder structure on day one even for a small app. Let the structure grow with the app (from simple toward feature-based).',
        },
        {
          bn: 'সবকিছু "shared"/"utils"-এ ফেলা যতক্ষণ না তা আবর্জনার স্তূপ হয়। কেবল সত্যিকারের বহু-feature-এ ব্যবহৃত জিনিস shared-এ রাখুন।',
          en: 'Dumping everything into "shared"/"utils" until it becomes a junk drawer. Keep only genuinely cross-feature things in shared.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'arch.structure.quiz',
  },
  {
    id: 'arch.errors',
    moduleId: MODULE,
    slug: 'error-boundaries',
    title: { bn: 'Error Boundary', en: 'Error Boundaries' },
    order: 5,
    difficulty: 'hard',
    estimatedMinutes: 20,
    content: {
      definition: {
        bn: 'error boundary হলো একটি বিশেষ component যা তার নিচের গাছে render চলাকালীন ঘটে যাওয়া JavaScript error "ধরে" ফেলে এবং পুরো অ্যাপ সাদা পর্দা হয়ে crash করার বদলে একটি fallback UI দেখায়। React-এ এটি এখনো একটি class component দিয়ে (componentDidCatch / getDerivedStateFromError) বানানো হয় বা react-error-boundary-র মতো library দিয়ে।',
        en: 'An error boundary is a special component that "catches" JavaScript errors thrown during rendering in the tree below it, and instead of the whole app crashing to a blank screen, it shows a fallback UI. In React this is still built with a class component (componentDidCatch / getDerivedStateFromError) or a library like react-error-boundary.',
      },
      motivation: {
        bn: 'error boundary ছাড়া একটি ছোট component-এর অপ্রত্যাশিত error পুরো অ্যাপকে সাদা পর্দায় নামিয়ে আনে — user-এর জন্য ভয়ানক অভিজ্ঞতা। কৌশলগত জায়গায় boundary বসালে একটি অংশ ভাঙলেও বাকি অ্যাপ চালু থাকে এবং user একটি বোধগম্য বার্তা দেখে।',
        en: 'Without an error boundary, an unexpected error in one small component takes the whole app down to a blank screen — a terrible experience for the user. Placing boundaries at strategic spots means one part can break while the rest of the app keeps working and the user sees an understandable message.',
      },
      analogy: {
        bn: 'error boundary হলো বাড়ির সার্কিট ব্রেকার: একটি ঘরে শর্ট সার্কিট হলে পুরো বাড়ির বিদ্যুৎ না গিয়ে শুধু ঐ লাইনটি বন্ধ হয়। বাকি ঘরে আলো জ্বলতেই থাকে।',
        en: 'An error boundary is like a home’s circuit breaker: a short circuit in one room cuts only that line rather than the whole house. The other rooms keep their lights on.',
      },
      syntax: [
        '// react-error-boundary (সহজ উপায়):',
        '<ErrorBoundary fallback={<p>কিছু ভুল হয়েছে / Something went wrong</p>}>',
        '  <Dashboard />',
        '</ErrorBoundary>',
        '',
        '// boundary কৌশলগত জায়গায় বসান, যাতে একটি অংশ',
        '// ভাঙলেও বাকি অ্যাপ টিকে থাকে।',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'error boundary দিয়ে event handler বা async কোডের error ধরার আশা করা। boundary শুধু render-কালীন error ধরে; event/async error try/catch দিয়ে সামলান।',
          en: 'Expecting error boundaries to catch errors in event handlers or async code. Boundaries only catch render-time errors; handle event/async errors with try/catch.',
        },
        {
          bn: 'পুরো অ্যাপে মাত্র একটি boundary রাখা, ফলে যেকোনো error পুরো অ্যাপ fallback-এ নামায়। গুরুত্বপূর্ণ অংশগুলো আলাদা boundary দিয়ে মুড়ুন।',
          en: 'Having just one boundary around the whole app, so any error drops the entire app to the fallback. Wrap important sections in their own boundaries.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'arch.errors.quiz',
  },
];

export const reactArchitectureExercises: Exercise[] = [
  {
    id: 'arch.lifting.ex1',
    lessonId: 'arch.lifting',
    type: 'fix_the_bug',
    prompt: {
      bn: 'এখানে query দুটি জায়গায় থাকার কথা ছিল এক উৎসে, কিন্তু SearchBox নিজের আলাদা state রাখছে, তাই Results কখনো আপডেট পায় না। state-কে Parent-এ তুলে props দিয়ে নিচে পাঠিয়ে ঠিক করুন (SearchBox-কে value ও onChange prop নেওয়ান)।',
      en: 'Here query should be a single source, but SearchBox keeps its own separate state, so Results never gets updates. Fix it by lifting the state to Parent and passing it down via props (make SearchBox take value and onChange props).',
    },
    starterCode: [
      'function SearchBox() {',
      '  const [query, setQuery] = useState("");',
      '  return <input value={query} onChange={(e) => setQuery(e.target.value)} />;',
      '}',
      '',
      'function Parent() {',
      '  return (',
      '    <>',
      '      <SearchBox />',
      '      <Results query={""} />',
      '    </>',
      '  );',
      '}',
    ].join('\n'),
    solution: [
      'function SearchBox({ value, onChange }) {',
      '  return <input value={value} onChange={(e) => onChange(e.target.value)} />;',
      '}',
      '',
      'function Parent() {',
      '  const [query, setQuery] = useState("");',
      '  return (',
      '    <>',
      '      <SearchBox value={query} onChange={setQuery} />',
      '      <Results query={query} />',
      '    </>',
      '  );',
      '}',
    ].join('\n'),
    hints: [
      { bn: 'state-কে নিকটতম সাধারণ parent (Parent)-এ তুলুন।', en: 'Lift the state to the nearest common parent (Parent).' },
      { bn: 'SearchBox-কে value ও onChange prop নেওয়ান; Parent setQuery পাঠাক।', en: 'Make SearchBox take value and onChange props; Parent passes setQuery.' },
    ],
    difficulty: 'medium',
  },
  {
    id: 'arch.context.ex1',
    lessonId: 'arch.context',
    type: 'fill_in_the_blank',
    prompt: {
      bn: 'ThemeContext নামে একটি context থেকে একটি child component-এর ভেতরে বর্তমান theme value পড়ার লাইনটি লিখুন (hook ব্যবহার করে)।',
      en: 'Write the line that reads the current theme value from a context named ThemeContext inside a child component (using the hook).',
    },
    starterCode: '// child-এর ভেতরে theme value পড়ুন / read the theme value inside the child',
    solution: 'const theme = useContext(ThemeContext);',
    hints: [
      { bn: 'context-এর value পড়তে useContext hook ব্যবহার করুন।', en: 'Use the useContext hook to read a context’s value.' },
      { bn: 'useContext-এ context object (ThemeContext) পাস করুন।', en: 'Pass the context object (ThemeContext) to useContext.' },
    ],
    difficulty: 'hard',
  },
];

export const reactArchitectureQuizzes: Quiz[] = [
  {
    id: 'arch.lifting.quiz',
    lessonId: 'arch.lifting',
    questions: [
      {
        id: 'arch.lifting.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'দুটি sibling component-কে একই data ভাগ করতে হলে সাধারণত কী করা হয়?', en: 'When two sibling components need to share the same data, what is typically done?' },
        options: [
          { bn: 'প্রতিটিতে আলাদা করে state রাখা', en: 'Keep separate state in each' },
          { bn: 'state তাদের নিকটতম সাধারণ parent-এ তোলা', en: 'Lift the state to their nearest common parent' },
          { bn: 'একটি global variable ব্যবহার করা', en: 'Use a global variable' },
          { bn: 'data ভাগ না করা', en: 'Not share the data at all' },
        ],
        answer: 1,
        explanation: {
          bn: 'নিকটতম সাধারণ parent-এ state তুললে একটিই source of truth হয় এবং দুটিই sync থাকে।',
          en: 'Lifting state to the nearest common parent gives a single source of truth and keeps both in sync.',
        },
        difficulty: 'medium',
      },
      {
        id: 'arch.lifting.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'state সবসময় অ্যাপের একদম root-এ রাখাই সেরা অভ্যাস।', en: 'Keeping state at the very root of the app is always the best practice.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: false,
        explanation: {
          bn: 'state যতটা দরকার ঠিক ততটুকু উপরে রাখুন (নিকটতম সাধারণ parent); অকারণে root-এ নয়।',
          en: 'Keep state only as high as needed (the nearest common parent); not needlessly at the root.',
        },
        difficulty: 'medium',
      },
    ],
  },
  {
    id: 'arch.composition.quiz',
    lessonId: 'arch.composition',
    questions: [
      {
        id: 'arch.composition.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: '"prop drilling" বলতে কী বোঝায়?', en: 'What does "prop drilling" mean?' },
        options: [
          { bn: 'একটি prop-কে অনেক মধ্যবর্তী স্তরের ভেতর দিয়ে কেবল পাস করে নিচে পৌঁছানো', en: 'Passing a prop through many intermediate layers just to reach the bottom' },
          { bn: 'props মুছে ফেলা', en: 'Deleting props' },
          { bn: 'props-কে state-এ রূপান্তর', en: 'Converting props to state' },
          { bn: 'একটি নতুন hook তৈরি', en: 'Creating a new hook' },
        ],
        answer: 0,
        explanation: {
          bn: 'মাঝের component prop ব্যবহার না করেও কেবল নিচে পাস করে — এটাই prop drilling।',
          en: 'Middle components just pass the prop down without using it — that is prop drilling.',
        },
        difficulty: 'hard',
      },
      {
        id: 'arch.composition.quiz.q2',
        type: 'multiple_choice',
        prompt: { bn: 'অল্প স্তরের prop drilling এড়াতে Context-এর আগে কী চেষ্টা করা ভালো?', en: 'To avoid a few levels of prop drilling, what is good to try before Context?' },
        options: [
          { bn: 'সব state মুছে ফেলা', en: 'Deleting all state' },
          { bn: 'composition (children/slot হিসেবে JSX পাঠানো)', en: 'Composition (passing JSX as children/slots)' },
          { bn: 'একটি global variable', en: 'A global variable' },
          { bn: 'আরও গভীর prop drilling', en: 'Even deeper prop drilling' },
        ],
        answer: 1,
        explanation: {
          bn: 'children/slot দিয়ে data সরাসরি যেখানে দরকার সেখানে বসিয়ে মাঝের স্তর এড়ানো যায়।',
          en: 'With children/slots you land data directly where needed, skipping the middle layers.',
        },
        difficulty: 'hard',
      },
    ],
  },
  {
    id: 'arch.context.quiz',
    lessonId: 'arch.context',
    questions: [
      {
        id: 'arch.context.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'একটি context-এর value কোন hook দিয়ে পড়া হয়?', en: 'Which hook reads a context’s value?' },
        options: [
          { bn: 'useState', en: 'useState' },
          { bn: 'useContext', en: 'useContext' },
          { bn: 'useEffect', en: 'useEffect' },
          { bn: 'useRef', en: 'useRef' },
        ],
        answer: 1,
        explanation: {
          bn: 'useContext(SomeContext) নিকটতম Provider-এর value ফেরত দেয়।',
          en: 'useContext(SomeContext) returns the value from the nearest Provider.',
        },
        difficulty: 'hard',
      },
      {
        id: 'arch.context.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'একটি Context-এর value বদলালে তার সব consumer re-render হয়, তাই দ্রুত-বদলানো data এতে রাখা সতর্কতার সাথে বিবেচনা করা উচিত।', en: 'Changing a Context value re-renders all its consumers, so putting rapidly changing data in it should be considered carefully.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: true,
        explanation: {
          bn: 'Context "স্থিতিশীল, প্রায়-global" data-র জন্য উপযুক্ত; দ্রুত-বদলানো value অনেক re-render ঘটায়।',
          en: 'Context suits "stable, mostly-global" data; rapidly changing values cause many re-renders.',
        },
        difficulty: 'hard',
      },
    ],
  },
  {
    id: 'arch.container.quiz',
    lessonId: 'arch.container',
    questions: [
      {
        id: 'arch.container.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'একটি presentational component-এর মূল দায়িত্ব কী?', en: 'What is the main responsibility of a presentational component?' },
        options: [
          { bn: 'data fetch ও logic রাখা', en: 'Holding data fetching and logic' },
          { bn: 'props নিয়ে শুধু "কেমন দেখাবে" সামলানো', en: 'Taking props and handling only "how it looks"' },
          { bn: 'database আপডেট করা', en: 'Updating the database' },
          { bn: 'routing নির্ধারণ করা', en: 'Deciding routing' },
        ],
        answer: 1,
        explanation: {
          bn: 'presentational component props নিয়ে UI দেয়; logic/fetch container বা hook-এ থাকে।',
          en: 'A presentational component renders UI from props; logic/fetch live in a container or hook.',
        },
        difficulty: 'hard',
      },
      {
        id: 'arch.container.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'logic ও UI আলাদা করলে presentational component সাধারণত সহজে পুনর্ব্যবহারযোগ্য ও পরীক্ষাযোগ্য হয়।', en: 'Separating logic and UI generally makes a presentational component easier to reuse and test.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: true,
        explanation: {
          bn: 'শুধু props নির্ভর হওয়ায় presentational component পরীক্ষা ও পুনর্ব্যবহার সহজ।',
          en: 'Depending only on props makes a presentational component easy to test and reuse.',
        },
        difficulty: 'medium',
      },
    ],
  },
  {
    id: 'arch.structure.quiz',
    lessonId: 'arch.structure',
    questions: [
      {
        id: 'arch.structure.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'বড় অ্যাপে প্রায়ই কোন folder structure সুবিধাজনক?', en: 'For a large app, which folder structure is often advantageous?' },
        options: [
          { bn: 'feature-ভিত্তিক (প্রতিটি feature-এর কোড একসাথে)', en: 'Feature-based (each feature’s code together)' },
          { bn: 'সব ফাইল একটি ফোল্ডারে', en: 'All files in one folder' },
          { bn: 'ফাইল নাম অনুযায়ী বর্ণানুক্রমে', en: 'Alphabetically by file name' },
          { bn: 'তারিখ অনুযায়ী', en: 'By date' },
        ],
        answer: 0,
        explanation: {
          bn: 'feature-ভিত্তিক কাঠামোয় সম্পর্কিত সব কোড পাশাপাশি থাকে — বোঝা ও বদলানো সহজ।',
          en: 'A feature-based structure keeps related code together — easier to understand and change.',
        },
        difficulty: 'medium',
      },
      {
        id: 'arch.structure.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'ছোট অ্যাপের প্রথম দিনেই সবচেয়ে জটিল folder structure বানানো সবসময় ভালো।', en: 'Building the most complex folder structure on a small app’s first day is always good.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: false,
        explanation: {
          bn: 'কাঠামো অ্যাপের আকারের সাথে বাড়তে দিন; অকালে অতিরিক্ত জটিলতা ক্ষতিকর।',
          en: 'Let structure grow with the app; premature over-complexity is harmful.',
        },
        difficulty: 'medium',
      },
    ],
  },
  {
    id: 'arch.errors.quiz',
    lessonId: 'arch.errors',
    questions: [
      {
        id: 'arch.errors.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'error boundary মূলত কী করে?', en: 'What does an error boundary mainly do?' },
        options: [
          { bn: 'event handler-এর সব error ধরে', en: 'Catches all event handler errors' },
          { bn: 'নিচের গাছে render-কালীন error ধরে fallback UI দেখায়', en: 'Catches render-time errors in the tree below and shows a fallback UI' },
          { bn: 'network request দ্রুত করে', en: 'Speeds up network requests' },
          { bn: 'CSS ঠিক করে', en: 'Fixes CSS' },
        ],
        answer: 1,
        explanation: {
          bn: 'boundary render-কালীন error ধরে পুরো অ্যাপ crash না করে fallback দেখায়।',
          en: 'A boundary catches render-time errors and shows a fallback instead of crashing the whole app.',
        },
        difficulty: 'hard',
      },
      {
        id: 'arch.errors.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'error boundary event handler ও async কোডের error নিজে থেকে ধরে ফেলে।', en: 'An error boundary automatically catches errors in event handlers and async code.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: false,
        explanation: {
          bn: 'boundary শুধু render-কালীন error ধরে; event/async error try/catch দিয়ে সামলাতে হয়।',
          en: 'Boundaries only catch render-time errors; event/async errors need try/catch.',
        },
        difficulty: 'hard',
      },
    ],
  },
];
