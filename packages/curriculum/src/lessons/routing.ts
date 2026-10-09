import type { Exercise, Lesson, Quiz } from '@devora/shared';

const MODULE = 'routing';

/**
 * Level 15 — Routing (skill: react).
 *
 * Prerequisites: Levels 12-14 (React, Hooks, Architecture). Covers client-side
 * routing concepts that transfer across React Router and file-based routers:
 * what client-side routing is, routes + links, dynamic params, nested routes +
 * layouts, programmatic navigation, protected routes, and lazy loading / code
 * splitting. Natural Bangla; technical terms (route, router, link, param,
 * nested, navigate, lazy loading, code splitting) stay in English.
 */
export const routingLessons: Lesson[] = [
  {
    id: 'route.spa',
    moduleId: MODULE,
    slug: 'client-side-routing',
    title: { bn: 'Client-Side Routing', en: 'Client-Side Routing' },
    order: 0,
    difficulty: 'easy',
    estimatedMinutes: 16,
    content: {
      definition: {
        bn: 'client-side routing মানে একটি single-page app-এ পেজ বদলানোর সময় সার্ভার থেকে নতুন HTML না এনে, JavaScript নিজেই URL বদলে ঠিক সেই অংশটুকু render করে। router (যেমন React Router) URL দেখে সিদ্ধান্ত নেয় কোন component দেখাবে, আর পুরো পেজ reload হয় না।',
        en: 'Client-side routing means that in a single-page app, changing pages does not fetch new HTML from the server — JavaScript itself changes the URL and renders just that part. A router (like React Router) looks at the URL and decides which component to show, without a full page reload.',
      },
      motivation: {
        bn: 'পুরো পেজ reload ধীর ও ঝাঁকুনিপূর্ণ; প্রতিবার সব CSS/JS আবার লোড হয়, state হারায়। client-side routing দ্রুত, মসৃণ অ্যাপ-সদৃশ অভিজ্ঞতা দেয় — ঠিক যেমন মোবাইল অ্যাপে স্ক্রিন বদলায়।',
        en: 'A full page reload is slow and jarring; all CSS/JS reload each time and state is lost. Client-side routing gives a fast, smooth, app-like experience — just like switching screens in a mobile app.',
      },
      analogy: {
        bn: 'traditional routing হলো প্রতিটি পেজের জন্য দোকানে গিয়ে নতুন ক্যাটালগ আনা। client-side routing হলো হাতে একটি ট্যাবলেট, যেখানে আঙুলের টোকায় পাতা বদলায় — নতুন করে কিছু আনতে হয় না, শুধু যা দরকার তা দেখায়।',
        en: 'Traditional routing is like going to the shop for a new catalogue for every page. Client-side routing is a tablet in hand where a tap flips the page — nothing new is fetched, it just shows what is needed.',
      },
      syntax: [
        '// React Router — মূল setup:',
        'import { BrowserRouter, Routes, Route } from "react-router-dom";',
        '',
        '<BrowserRouter>',
        '  <Routes>',
        '    <Route path="/" element={<Home />} />',
        '    <Route path="/about" element={<About />} />',
        '  </Routes>',
        '</BrowserRouter>',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'navigation-এ সাধারণ <a href> ব্যবহার করা, যা পুরো পেজ reload করে ও SPA-র সুবিধা নষ্ট করে। router-এর Link/navigate ব্যবহার করুন।',
          en: 'Using a plain <a href> for navigation, which triggers a full page reload and defeats the SPA benefit. Use the router’s Link/navigate instead.',
        },
        {
          bn: 'client-side routing-এ ভাবা যে সার্ভার কনফিগ লাগে না। refresh/deep-link ঠিকমতো কাজ করতে সার্ভারকে সব path-এ index.html ফেরত দিতে হয়।',
          en: 'Assuming client-side routing needs no server config. For refresh/deep-links to work, the server must return index.html for all paths.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'route.spa.quiz',
  },
  {
    id: 'route.links',
    moduleId: MODULE,
    slug: 'routes-and-links',
    title: { bn: 'Route ও Link', en: 'Routes & Links' },
    order: 1,
    difficulty: 'easy',
    estimatedMinutes: 18,
    content: {
      definition: {
        bn: 'একটি route একটি URL path-কে একটি component-এর সাথে মেলায় (path="/about" → <About />)। পেজের মধ্যে navigate করতে <Link to="/about"> ব্যবহার করা হয় — এটি reload ছাড়াই URL বদলায়। বর্তমান route কোনটি তা বোঝাতে NavLink active স্টাইল দেয়।',
        en: 'A route maps a URL path to a component (path="/about" → <About />). To navigate within the page you use <Link to="/about"> — it changes the URL without a reload. NavLink gives an active style to indicate which route is current.',
      },
      motivation: {
        bn: 'Link ছাড়া user এক পেজ থেকে আরেক পেজে যেতে পারবে না। সঠিক Link ব্যবহার করলে navigation দ্রুত হয়, browser-এর back/forward বোতাম কাজ করে, এবং URL bookmark/share করা যায় — ভালো অ্যাপের মৌলিক বৈশিষ্ট্য।',
        en: 'Without Link the user cannot move from one page to another. Proper Link use makes navigation fast, keeps the browser’s back/forward buttons working, and lets URLs be bookmarked/shared — fundamentals of a good app.',
      },
      analogy: {
        bn: 'route হলো ঠিকানার তালিকা (কোন ঠিকানায় কোন ঘর), আর Link হলো দরজার মধ্যে বসানো দিকনির্দেশক সাইন যা সরাসরি সেই ঘরে নিয়ে যায় — বাইরে বেরিয়ে আবার ঢুকতে হয় না।',
        en: 'A route is the address directory (which address is which room), and a Link is a signpost inside the door that takes you straight to that room — no need to step outside and re-enter.',
      },
      syntax: [
        'import { Link, NavLink } from "react-router-dom";',
        '',
        '<nav>',
        '  <Link to="/">Home</Link>',
        '  <Link to="/about">About</Link>',
        '  <NavLink to="/profile" className={({ isActive }) =>',
        '    isActive ? "active" : ""}>Profile</NavLink>',
        '</nav>',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'Link-এর to-তে ভুল/আপেক্ষিক path দিয়ে অপ্রত্যাশিত জায়গায় পৌঁছানো। absolute path (/about) স্পষ্ট রাখুন যদি না ইচ্ছাকৃত relative চান।',
          en: 'Giving a wrong/relative path to Link’s to and landing somewhere unexpected. Keep absolute paths (/about) explicit unless relative is intentional.',
        },
        {
          bn: 'active-state দেখাতে হাতে হাতে logic লেখা, যখন NavLink এটি তৈরি করেই দেয়। NavLink-এর isActive ব্যবহার করুন।',
          en: 'Hand-writing logic to show active state when NavLink provides it out of the box. Use NavLink’s isActive.',
        },
      ],
    },
    exerciseIds: ['route.links.ex1'],
    quizId: 'route.links.quiz',
  },
  {
    id: 'route.params',
    moduleId: MODULE,
    slug: 'dynamic-route-params',
    title: { bn: 'Dynamic Route Param', en: 'Dynamic Route Params' },
    order: 2,
    difficulty: 'medium',
    estimatedMinutes: 20,
    content: {
      definition: {
        bn: 'dynamic route-এ path-এর একটি অংশ পরিবর্তনশীল হয়, যেমন /users/:id — এখানে :id একটি param। এমন URL (/users/42) খুললে router 42-কে param হিসেবে দেয়, যা useParams() hook দিয়ে পড়া যায় (const { id } = useParams())। query string (?sort=asc) পড়া হয় useSearchParams দিয়ে।',
        en: 'In a dynamic route, part of the path is variable, like /users/:id — here :id is a param. Opening such a URL (/users/42) gives the router 42 as a param, read with the useParams() hook (const { id } = useParams()). A query string (?sort=asc) is read with useSearchParams.',
      },
      motivation: {
        bn: 'প্রতিটি user, product বা post-এর জন্য আলাদা route হাতে লেখা অসম্ভব। একটি dynamic route (/products/:id) দিয়ে অসংখ্য item-এর পেজ একটিই component দিয়ে সামলানো যায় — id দেখে সঠিক data আনা হয়।',
        en: 'Hand-writing a separate route for every user, product or post is impossible. One dynamic route (/products/:id) handles countless item pages with a single component — the id decides which data to fetch.',
      },
      analogy: {
        bn: 'dynamic route হলো একটি হোটেলের ঘরের ফর্মুলা "room-:number": একটিই নিয়ম সব ঘরের জন্য (room-101, room-102...)। :number বদলালে একই ধরনের ঘর, কিন্তু ভেতরের অতিথি (data) আলাদা।',
        en: 'A dynamic route is like a hotel’s room formula "room-:number": one rule for all rooms (room-101, room-102…). Change :number and it is the same kind of room, but the guest inside (the data) differs.',
      },
      syntax: [
        '<Route path="/users/:id" element={<UserPage />} />',
        '',
        'import { useParams } from "react-router-dom";',
        'function UserPage() {',
        '  const { id } = useParams();     // URL থেকে :id',
        '  // এখন id দিয়ে ঐ user-এর data fetch করুন',
        '  return <h1>User #{id}</h1>;',
        '}',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'useParams থেকে পাওয়া param-কে সবসময় সঠিক ধরে নেওয়া। এটি string এবং URL-এ যা-ই থাকুক তা-ই — সংখ্যা লাগলে parse ও যাচাই করুন।',
          en: 'Assuming a param from useParams is always valid. It is a string and whatever the URL holds — parse and validate it if you need a number.',
        },
        {
          bn: 'param বদলালে data আবার fetch না করা। id একটি dependency; useEffect-এ [id] দিন যাতে নতুন id-তে নতুন data আসে।',
          en: 'Not refetching data when the param changes. id is a dependency; include [id] in useEffect so a new id loads new data.',
        },
      ],
    },
    exerciseIds: ['route.params.ex1'],
    quizId: 'route.params.quiz',
  },
  {
    id: 'route.nested',
    moduleId: MODULE,
    slug: 'nested-routes-and-layouts',
    title: { bn: 'Nested Route ও Layout', en: 'Nested Routes & Layouts' },
    order: 3,
    difficulty: 'medium',
    estimatedMinutes: 22,
    content: {
      definition: {
        bn: 'nested route মানে একটি route-এর ভেতরে আরও route থাকা, যা ভাগ-করা layout তৈরি করতে দেয়। parent route একটি layout component দেখায় যেখানে একটি <Outlet /> থাকে — child route-এর UI ঠিক সেই Outlet-এর জায়গায় বসে। ফলে common অংশ (navbar, sidebar) একবার লিখলেই সব child পেজে থাকে।',
        en: 'A nested route means routes inside a route, enabling shared layouts. The parent route shows a layout component containing an <Outlet /> — the child route’s UI renders exactly at that Outlet. So common parts (navbar, sidebar) are written once and appear on every child page.',
      },
      motivation: {
        bn: 'একটি dashboard-এর প্রতিটি পেজে একই sidebar দরকার। nested route + Outlet ছাড়া প্রতিটি পেজে sidebar কপি করতে হতো। এতে common UI DRY থাকে এবং URL-এর কাঠামো (/dashboard/settings) UI-র কাঠামোর সাথে মেলে।',
        en: 'Every page of a dashboard needs the same sidebar. Without nested routes + Outlet you would copy the sidebar into every page. This keeps common UI DRY and makes the URL structure (/dashboard/settings) match the UI structure.',
      },
      analogy: {
        bn: 'layout হলো একটি ছবির ফ্রেম (navbar/sidebar) যা স্থির থাকে; Outlet হলো ফ্রেমের ভেতরের ফাঁকা জায়গা যেখানে বিভিন্ন ছবি (child পেজ) পাল্টে পাল্টে বসে।',
        en: 'A layout is like a picture frame (navbar/sidebar) that stays fixed; the Outlet is the empty space inside the frame where different pictures (child pages) swap in and out.',
      },
      syntax: [
        '<Route path="/dashboard" element={<DashboardLayout />}>',
        '  <Route index element={<Overview />} />',
        '  <Route path="settings" element={<Settings />} />',
        '</Route>',
        '',
        'function DashboardLayout() {',
        '  return (<div><Sidebar /><Outlet /></div>);',
        '}',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'layout component-এ <Outlet /> বসাতে ভুলে যাওয়া। Outlet ছাড়া child route-এর UI কোথাও দেখা যায় না।',
          en: 'Forgetting to place <Outlet /> in the layout component. Without Outlet the child route’s UI appears nowhere.',
        },
        {
          bn: 'child route-এর path-এ অকারণে / দিয়ে শুরু করা, যা nested-এর বদলে absolute হয়ে যায়। nested child-এ relative path (settings) দিন।',
          en: 'Needlessly starting a child route path with /, making it absolute instead of nested. Use a relative path (settings) for nested children.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'route.nested.quiz',
  },
  {
    id: 'route.navigate',
    moduleId: MODULE,
    slug: 'programmatic-navigation',
    title: { bn: 'Programmatic Navigation', en: 'Programmatic Navigation' },
    order: 4,
    difficulty: 'medium',
    estimatedMinutes: 18,
    content: {
      definition: {
        bn: 'কখনো কখনো click ছাড়াই কোডের ভেতর থেকে navigate করতে হয় — যেমন form submit সফল হলে অন্য পেজে পাঠানো। useNavigate() hook একটি navigate function দেয়: navigate("/dashboard")। navigate(-1) আগের পেজে ফেরায় (back-এর মতো)।',
        en: 'Sometimes you must navigate from within code without a click — like sending the user to another page after a successful form submit. The useNavigate() hook gives a navigate function: navigate("/dashboard"). navigate(-1) goes to the previous page (like back).',
      },
      motivation: {
        bn: 'Link user-এর click-এ কাজ করে, কিন্তু "login সফল → dashboard-এ পাঠাও" এর মতো ঘটনা কোড থেকেই ঘটাতে হয়। useNavigate ছাড়া এই ধরনের প্রবাহ (redirect after action) বানানো যায় না।',
        en: 'Link works on a user’s click, but events like "login succeeded → send to dashboard" must happen from code. Without useNavigate you cannot build such flows (redirect after an action).',
      },
      analogy: {
        bn: 'Link হলো অতিথির নিজে হেঁটে ঘরে যাওয়া; useNavigate হলো রিসেপশন থেকে কাউকে স্বয়ংক্রিয়ভাবে সঠিক ঘরে পৌঁছে দেওয়া — কাজ শেষ হলেই পাঠিয়ে দেওয়া হয়।',
        en: 'Link is the guest walking to the room themselves; useNavigate is reception automatically escorting someone to the right room — sending them off as soon as a task completes.',
      },
      syntax: [
        'import { useNavigate } from "react-router-dom";',
        '',
        'function LoginForm() {',
        '  const navigate = useNavigate();',
        '  async function onSubmit() {',
        '    await login();',
        '    navigate("/dashboard");  // সফল হলে redirect',
        '  }',
        '}',
        '',
        'navigate(-1); // আগের পেজে / go back',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'render চলাকালীন সরাসরি navigate() কল করা, যা warning/অসীম লুপ ঘটায়। navigate event handler বা useEffect-এর ভেতরে কল করুন।',
          en: 'Calling navigate() directly during render, causing warnings/infinite loops. Call navigate inside an event handler or useEffect.',
        },
        {
          bn: 'যেখানে একটি সাধারণ Link-ই যথেষ্ট সেখানেও useNavigate ব্যবহার করা। সাধারণ navigation-এ Link রাখুন; useNavigate কেবল কোড-চালিত প্রবাহে।',
          en: 'Using useNavigate where a simple Link suffices. Keep Link for ordinary navigation; use useNavigate only for code-driven flows.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'route.navigate.quiz',
  },
  {
    id: 'route.protected',
    moduleId: MODULE,
    slug: 'protected-routes',
    title: { bn: 'Protected Route', en: 'Protected Routes' },
    order: 5,
    difficulty: 'hard',
    estimatedMinutes: 22,
    content: {
      definition: {
        bn: 'protected route হলো এমন route যা কেবল অনুমোদিত (যেমন logged-in) user-ই দেখতে পারে। সাধারণ প্যাটার্ন: একটি guard component যা auth-state পরীক্ষা করে — অনুমোদিত হলে child UI (<Outlet /> বা children) দেখায়, নাহলে <Navigate to="/login" /> দিয়ে redirect করে।',
        en: 'A protected route is one only an authorised (e.g. logged-in) user can view. A common pattern: a guard component that checks auth state — if authorised it shows the child UI (<Outlet /> or children), otherwise it redirects with <Navigate to="/login" />.',
      },
      motivation: {
        bn: 'dashboard বা settings-এর মতো পেজ অননুমোদিত user দেখলে নিরাপত্তা ও UX দুটোই ভাঙে। protected route একটি পরিষ্কার দ্বাররক্ষী দেয়। তবে মনে রাখুন: এটি শুধু UI-স্তরের গেট; আসল নিরাপত্তা সবসময় সার্ভারে প্রয়োগ করতে হয়।',
        en: 'If an unauthorised user sees pages like dashboard or settings, both security and UX break. A protected route provides a clear gatekeeper. But remember: this is only a UI-level gate; real security must always be enforced on the server.',
      },
      analogy: {
        bn: 'protected route হলো ক্লাবের দরজায় দাঁড়ানো গার্ড: সদস্য কার্ড (auth) থাকলে ঢুকতে দেয়, নাহলে বাইরে (login পেজে) ফেরত পাঠায়।',
        en: 'A protected route is like a guard at a club door: with a membership card (auth) you may enter, otherwise you are sent back outside (to the login page).',
      },
      syntax: [
        'import { Navigate, Outlet } from "react-router-dom";',
        '',
        'function RequireAuth() {',
        '  const { user } = useAuth();',
        '  if (!user) return <Navigate to="/login" replace />;',
        '  return <Outlet />;',
        '}',
        '',
        '<Route element={<RequireAuth />}>',
        '  <Route path="/dashboard" element={<Dashboard />} />',
        '</Route>',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'ভাবা যে client-side protected route-ই যথেষ্ট নিরাপত্তা। এটি কেবল UI লুকায়; API/সার্ভারেও auth যাচাই না থাকলে data অরক্ষিত থাকে।',
          en: 'Thinking a client-side protected route is enough security. It only hides UI; without auth checks on the API/server too, data remains exposed.',
        },
        {
          bn: 'redirect-এ replace না দেওয়া, ফলে user back চাপলে আবার protected পেজে ফিরে লুপে পড়ে। <Navigate ... replace /> ব্যবহার করুন।',
          en: 'Omitting replace on the redirect, so pressing back returns to the protected page in a loop. Use <Navigate ... replace />.',
        },
      ],
    },
    exerciseIds: ['route.protected.ex1'],
    quizId: 'route.protected.quiz',
  },
  {
    id: 'route.lazy',
    moduleId: MODULE,
    slug: 'lazy-loading-and-code-splitting',
    title: { bn: 'Lazy Loading ও Code Splitting', en: 'Lazy Loading & Code Splitting' },
    order: 6,
    difficulty: 'hard',
    estimatedMinutes: 20,
    content: {
      definition: {
        bn: 'code splitting মানে পুরো অ্যাপের JavaScript একসাথে না পাঠিয়ে ছোট ছোট টুকরোয় ভাগ করা, আর lazy loading মানে একটি route/component-এর কোড কেবল তখনই লোড করা যখন সত্যিই দরকার। React-এ React.lazy() ও <Suspense fallback={...}> দিয়ে এটি করা হয় — route-ভিত্তিক splitting সবচেয়ে সাধারণ।',
        en: 'Code splitting means not shipping the whole app’s JavaScript at once but breaking it into small chunks, and lazy loading means loading a route/component’s code only when it is actually needed. In React this is done with React.lazy() and <Suspense fallback={...}> — route-based splitting is the most common.',
      },
      motivation: {
        bn: 'অ্যাপ বড় হলে একটিই বিশাল JS bundle প্রথম লোডকে ধীর করে — user হয়তো admin পেজ কখনো খুলবেই না, তবু তার কোড নামছে। route-ভিত্তিক lazy loading প্রথম পেজ দ্রুত আনে এবং বাকি অংশ প্রয়োজনমতো লোড করে।',
        en: 'As an app grows, one huge JS bundle slows the first load — a user may never open the admin page, yet its code downloads anyway. Route-based lazy loading makes the first page fast and loads the rest on demand.',
      },
      analogy: {
        bn: 'lazy loading হলো বইয়ের সব অধ্যায় একসাথে না ছাপিয়ে, পাঠক যে অধ্যায়ে যাচ্ছেন কেবল সেটিই ছাপানো। প্রথম পাতা দ্রুত হাতে আসে, বাকিটা দরকারমতো।',
        en: 'Lazy loading is like not printing every chapter of a book at once, but printing only the chapter the reader is turning to. The first page arrives fast, the rest as needed.',
      },
      syntax: [
        'import { lazy, Suspense } from "react";',
        'const Dashboard = lazy(() => import("./Dashboard"));',
        '',
        '<Suspense fallback={<Spinner />}>',
        '  <Routes>',
        '    <Route path="/dashboard" element={<Dashboard />} />',
        '  </Routes>',
        '</Suspense>',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'lazy component-কে <Suspense> দিয়ে না মোড়ানো, ফলে লোড হওয়ার সময় error/ফাঁকা পর্দা। সবসময় একটি fallback সহ Suspense দিন।',
          en: 'Not wrapping a lazy component in <Suspense>, causing an error/blank screen while it loads. Always provide a Suspense with a fallback.',
        },
        {
          bn: 'ছোট, সবসময়-দরকারি component-ও lazy করা। এতে অকারণে অতিরিক্ত request হয়; route-স্তরে বা সত্যিই ভারী অংশে lazy ব্যবহার করুন।',
          en: 'Lazy-loading small, always-needed components. It adds needless extra requests; apply lazy at the route level or to genuinely heavy parts.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'route.lazy.quiz',
  },
];

export const routingExercises: Exercise[] = [
  {
    id: 'route.links.ex1',
    lessonId: 'route.links',
    type: 'fix_the_bug',
    prompt: {
      bn: 'এই navigation একটি সাধারণ <a href> ব্যবহার করছে, যা পুরো পেজ reload করে ও SPA-র সুবিধা নষ্ট করে। React Router-এর <Link to="..."> দিয়ে ঠিক করুন।',
      en: 'This navigation uses a plain <a href>, which reloads the whole page and defeats the SPA benefit. Fix it using React Router’s <Link to="...">.',
    },
    starterCode: ['function Nav() {', '  return <a href="/about">About</a>;', '}'].join('\n'),
    solution: ['function Nav() {', '  return <Link to="/about">About</Link>;', '}'].join('\n'),
    hints: [
      { bn: '<a href> এর বদলে React Router-এর <Link> ব্যবহার করুন।', en: 'Use React Router’s <Link> instead of <a href>.' },
      { bn: 'Link-এ href নয়, to prop দিন: to="/about"।', en: 'Link uses to, not href: to="/about".' },
    ],
    difficulty: 'easy',
  },
  {
    id: 'route.params.ex1',
    lessonId: 'route.params',
    type: 'fill_in_the_blank',
    prompt: {
      bn: 'একটি component-এর ভেতরে /users/:id route থেকে id param পড়ার লাইনটি লিখুন (React Router hook ব্যবহার করে, destructure সহ)।',
      en: 'Write the line to read the id param from a /users/:id route inside a component (using the React Router hook, with destructuring).',
    },
    starterCode: '// route param থেকে id পড়ুন / read id from the route param',
    solution: 'const { id } = useParams();',
    hints: [
      { bn: 'route param পড়তে useParams() hook ব্যবহার করুন।', en: 'Use the useParams() hook to read a route param.' },
      { bn: 'ফেরত object থেকে id destructure করুন: const { id } = ...।', en: 'Destructure id from the returned object: const { id } = ...' },
    ],
    difficulty: 'medium',
  },
  {
    id: 'route.protected.ex1',
    lessonId: 'route.protected',
    type: 'fix_the_bug',
    prompt: {
      bn: 'এই guard component user না থাকলেও child দেখিয়ে দিচ্ছে (কোনো redirect নেই)। user না থাকলে <Navigate to="/login" replace /> দিয়ে redirect করে ঠিক করুন।',
      en: 'This guard component shows the child even when there is no user (no redirect). Fix it so that when there is no user it redirects with <Navigate to="/login" replace />.',
    },
    starterCode: [
      'function RequireAuth() {',
      '  const { user } = useAuth();',
      '  return <Outlet />;',
      '}',
    ].join('\n'),
    solution: [
      'function RequireAuth() {',
      '  const { user } = useAuth();',
      '  if (!user) return <Navigate to="/login" replace />;',
      '  return <Outlet />;',
      '}',
    ].join('\n'),
    hints: [
      { bn: 'Outlet দেখানোর আগে user আছে কিনা পরীক্ষা করুন।', en: 'Check whether there is a user before showing the Outlet.' },
      { bn: 'না থাকলে <Navigate to="/login" replace /> return করুন।', en: 'If not, return <Navigate to="/login" replace />.' },
    ],
    difficulty: 'hard',
  },
];

export const routingQuizzes: Quiz[] = [
  {
    id: 'route.spa.quiz',
    lessonId: 'route.spa',
    questions: [
      {
        id: 'route.spa.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'client-side routing-এ পেজ বদলালে সাধারণত কী হয়?', en: 'In client-side routing, what usually happens when the page changes?' },
        options: [
          { bn: 'সার্ভার থেকে নতুন HTML আসে, পুরো পেজ reload হয়', en: 'New HTML comes from the server and the whole page reloads' },
          { bn: 'JavaScript URL বদলে শুধু প্রয়োজনীয় অংশ render করে, reload ছাড়াই', en: 'JavaScript changes the URL and renders only the needed part, without reload' },
          { bn: 'অ্যাপ বন্ধ হয়ে যায়', en: 'The app shuts down' },
          { bn: 'সব state মুছে যায়', en: 'All state is cleared' },
        ],
        answer: 1,
        explanation: {
          bn: 'router URL দেখে সিদ্ধান্ত নেয় কোন component দেখাবে; পুরো পেজ reload হয় না।',
          en: 'The router looks at the URL to decide which component to show; the whole page does not reload.',
        },
        difficulty: 'easy',
      },
      {
        id: 'route.spa.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'SPA navigation-এ সাধারণ <a href> ব্যবহার করলে পুরো পেজ reload হয় এবং SPA-র সুবিধা নষ্ট হয়।', en: 'Using a plain <a href> for SPA navigation reloads the whole page and defeats the SPA benefit.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: true,
        explanation: {
          bn: 'reload এড়াতে router-এর Link/navigate ব্যবহার করতে হয়।',
          en: 'To avoid a reload you must use the router’s Link/navigate.',
        },
        difficulty: 'easy',
      },
    ],
  },
  {
    id: 'route.links.quiz',
    lessonId: 'route.links',
    questions: [
      {
        id: 'route.links.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'reload ছাড়াই অন্য route-এ যেতে কোনটি ব্যবহার করবেন?', en: 'Which do you use to go to another route without a reload?' },
        options: [
          { bn: '<a href="...">', en: '<a href="...">' },
          { bn: '<Link to="...">', en: '<Link to="...">' },
          { bn: 'window.location', en: 'window.location' },
          { bn: 'একটি <form>', en: 'A <form>' },
        ],
        answer: 1,
        explanation: {
          bn: '<Link to="..."> reload ছাড়াই URL বদলায় — এটিই SPA navigation-এর উপায়।',
          en: '<Link to="..."> changes the URL without a reload — the way to do SPA navigation.',
        },
        difficulty: 'easy',
      },
      {
        id: 'route.links.quiz.q2',
        type: 'multiple_choice',
        prompt: { bn: 'বর্তমান route-এর জন্য active স্টাইল দিতে কোনটি সুবিধাজনক?', en: 'Which is convenient for giving an active style to the current route?' },
        options: [
          { bn: 'NavLink', en: 'NavLink' },
          { bn: 'একটি সাধারণ <a>', en: 'A plain <a>' },
          { bn: 'useState', en: 'useState' },
          { bn: 'useEffect', en: 'useEffect' },
        ],
        answer: 0,
        explanation: {
          bn: 'NavLink তার isActive দিয়ে বর্তমান route-এ স্বয়ংক্রিয় active স্টাইল দেয়।',
          en: 'NavLink gives an automatic active style on the current route via its isActive.',
        },
        difficulty: 'medium',
      },
    ],
  },
  {
    id: 'route.params.quiz',
    lessonId: 'route.params',
    questions: [
      {
        id: 'route.params.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: '/users/:id route-এ :id-এর মান পড়তে কোন hook?', en: 'Which hook reads the value of :id in a /users/:id route?' },
        options: [
          { bn: 'useState', en: 'useState' },
          { bn: 'useParams', en: 'useParams' },
          { bn: 'useNavigate', en: 'useNavigate' },
          { bn: 'useEffect', en: 'useEffect' },
        ],
        answer: 1,
        explanation: {
          bn: 'useParams() URL-এর dynamic অংশগুলো একটি object হিসেবে দেয়: const { id } = useParams()।',
          en: 'useParams() returns the URL’s dynamic parts as an object: const { id } = useParams().',
        },
        difficulty: 'medium',
      },
      {
        id: 'route.params.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'useParams থেকে পাওয়া param একটি string, তাই সংখ্যা দরকার হলে parse/যাচাই করা উচিত।', en: 'A param from useParams is a string, so if you need a number you should parse/validate it.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: true,
        explanation: {
          bn: 'URL-এর অংশ সবসময় string; প্রয়োজনে Number()/যাচাই ব্যবহার করুন।',
          en: 'URL parts are always strings; use Number()/validation when needed.',
        },
        difficulty: 'medium',
      },
    ],
  },
  {
    id: 'route.nested.quiz',
    lessonId: 'route.nested',
    questions: [
      {
        id: 'route.nested.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'nested route-এ child-এর UI parent layout-এর কোথায় render হয়?', en: 'In a nested route, where does the child’s UI render inside the parent layout?' },
        options: [
          { bn: 'একটি <Outlet /> এর জায়গায়', en: 'At an <Outlet />' },
          { bn: 'সবসময় পেজের নিচে', en: 'Always at the bottom of the page' },
          { bn: 'একটি নতুন tab-এ', en: 'In a new tab' },
          { bn: 'কোথাও না', en: 'Nowhere' },
        ],
        answer: 0,
        explanation: {
          bn: 'parent layout-এর <Outlet /> যেখানে থাকে, child route-এর UI ঠিক সেখানে বসে।',
          en: 'The child route’s UI renders exactly where the parent layout’s <Outlet /> is.',
        },
        difficulty: 'medium',
      },
      {
        id: 'route.nested.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'nested route common UI (যেমন sidebar) একবার লিখে সব child পেজে পুনর্ব্যবহার করতে সাহায্য করে।', en: 'Nested routes help reuse common UI (like a sidebar) written once across all child pages.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: true,
        explanation: {
          bn: 'parent layout + Outlet দিয়ে common অংশ DRY থাকে এবং URL কাঠামো UI কাঠামোর সাথে মেলে।',
          en: 'A parent layout + Outlet keeps common parts DRY and matches URL structure to UI structure.',
        },
        difficulty: 'medium',
      },
    ],
  },
  {
    id: 'route.navigate.quiz',
    lessonId: 'route.navigate',
    questions: [
      {
        id: 'route.navigate.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'form submit সফল হওয়ার পর কোড থেকে অন্য পেজে পাঠাতে কোনটি উপযুক্ত?', en: 'To send the user to another page from code after a successful form submit, which fits?' },
        options: [
          { bn: '<Link>', en: '<Link>' },
          { bn: 'useNavigate() থেকে পাওয়া navigate()', en: 'navigate() from useNavigate()' },
          { bn: 'useParams()', en: 'useParams()' },
          { bn: 'useState()', en: 'useState()' },
        ],
        answer: 1,
        explanation: {
          bn: 'useNavigate() একটি navigate function দেয় যা কোড থেকে redirect করতে পারে।',
          en: 'useNavigate() gives a navigate function that can redirect from code.',
        },
        difficulty: 'medium',
      },
      {
        id: 'route.navigate.quiz.q2',
        type: 'multiple_choice',
        prompt: { bn: 'navigate(-1) কী করে?', en: 'What does navigate(-1) do?' },
        options: [
          { bn: 'অ্যাপ বন্ধ করে', en: 'Closes the app' },
          { bn: 'আগের পেজে ফিরে যায় (back-এর মতো)', en: 'Goes to the previous page (like back)' },
          { bn: 'home পেজে যায়', en: 'Goes to the home page' },
          { bn: 'পেজ reload করে', en: 'Reloads the page' },
        ],
        answer: 1,
        explanation: {
          bn: 'negative সংখ্যা history-তে পেছনে নিয়ে যায়; -1 মানে এক ধাপ back।',
          en: 'A negative number moves back in history; -1 means one step back.',
        },
        difficulty: 'medium',
      },
    ],
  },
  {
    id: 'route.protected.quiz',
    lessonId: 'route.protected',
    questions: [
      {
        id: 'route.protected.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'একটি protected route-এ user অননুমোদিত হলে সাধারণত কী করা হয়?', en: 'On a protected route, what is typically done when the user is unauthorised?' },
        options: [
          { bn: 'তবু protected UI দেখানো', en: 'Show the protected UI anyway' },
          { bn: '<Navigate to="/login" /> দিয়ে redirect করা', en: 'Redirect with <Navigate to="/login" />' },
          { bn: 'অ্যাপ crash করা', en: 'Crash the app' },
          { bn: 'পেজ reload করা', en: 'Reload the page' },
        ],
        answer: 1,
        explanation: {
          bn: 'auth না থাকলে guard login পেজে redirect করে; থাকলে child UI দেখায়।',
          en: 'Without auth the guard redirects to login; with it the child UI shows.',
        },
        difficulty: 'hard',
      },
      {
        id: 'route.protected.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'client-side protected route একাই যথেষ্ট নিরাপত্তা; সার্ভারে আলাদা করে auth যাচাই না করলেও চলে।', en: 'A client-side protected route alone is enough security; you need not also verify auth on the server.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: false,
        explanation: {
          bn: 'client-side গেট শুধু UI লুকায়; আসল নিরাপত্তা সবসময় সার্ভার/API-তে প্রয়োগ করতে হয়।',
          en: 'A client-side gate only hides UI; real security must always be enforced on the server/API.',
        },
        difficulty: 'hard',
      },
    ],
  },
  {
    id: 'route.lazy.quiz',
    lessonId: 'route.lazy',
    questions: [
      {
        id: 'route.lazy.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'route-ভিত্তিক lazy loading-এর মূল সুবিধা কী?', en: 'What is the main benefit of route-based lazy loading?' },
        options: [
          { bn: 'প্রথম load দ্রুত হয়, বাকি কোড প্রয়োজনমতো আসে', en: 'The first load is faster, with the rest of the code loaded on demand' },
          { bn: 'সব কোড একসাথে আসে', en: 'All code comes at once' },
          { bn: 'CSS ছোট হয়', en: 'CSS gets smaller' },
          { bn: 'routing বন্ধ হয়', en: 'Routing is disabled' },
        ],
        answer: 0,
        explanation: {
          bn: 'bundle ছোট টুকরোয় ভাগ হওয়ায় শুধু দরকারি অংশ লোড হয়, প্রথম পেজ দ্রুত আসে।',
          en: 'Splitting the bundle into chunks loads only what is needed, making the first page fast.',
        },
        difficulty: 'hard',
      },
      {
        id: 'route.lazy.quiz.q2',
        type: 'multiple_choice',
        prompt: { bn: 'React.lazy দিয়ে লোড হওয়া component কী দিয়ে মোড়ানো দরকার?', en: 'A component loaded with React.lazy needs to be wrapped in what?' },
        options: [
          { bn: '<Suspense fallback={...}>', en: '<Suspense fallback={...}>' },
          { bn: '<Routes>', en: '<Routes>' },
          { bn: 'useEffect', en: 'useEffect' },
          { bn: 'একটি সাধারণ div', en: 'A plain div' },
        ],
        answer: 0,
        explanation: {
          bn: 'লোড হওয়ার সময় fallback দেখাতে lazy component-কে <Suspense> দিয়ে মুড়তে হয়।',
          en: 'To show a fallback while it loads, a lazy component must be wrapped in <Suspense>.',
        },
        difficulty: 'hard',
      },
    ],
  },
];
