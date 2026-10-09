import type { Exercise, Lesson, Quiz } from '@devora/shared';

const MODULE = 'react';

/**
 * Level 12 — React (skill: react).
 *
 * Prerequisites: Levels 5 (JavaScript), 6 (DOM), 11 (TypeScript). Introduces
 * the React mental model: describe UI as components, pass data down with props,
 * hold changing data in state, and compose small pieces into pages. The deep
 * hooks rules (useEffect, useMemo, rules-of-hooks) belong to Level 13; here
 * useState is introduced only as "how a component holds state". Natural Bangla;
 * technical terms (React, component, props, state, JSX, render, event, key)
 * stay in English.
 */
export const reactLessons: Lesson[] = [
  {
    id: 'react.whatis',
    moduleId: MODULE,
    slug: 'what-is-react',
    title: { bn: 'React কী ও কেন', en: 'What React Is & Why' },
    order: 0,
    difficulty: 'easy',
    estimatedMinutes: 16,
    content: {
      definition: {
        bn: 'React হলো UI তৈরির একটি JavaScript library যেখানে পুরো interface ছোট ছোট পুনঃব্যবহারযোগ্য টুকরো — component দিয়ে বানানো হয়। React "declarative": আপনি শুধু বর্ণনা করেন "এই state-এ UI দেখতে কেমন হবে", আর React নিজে DOM হালনাগাদ করে। data বদলালে React কেবল যতটুকু দরকার ততটুকুই পুনরায় আঁকে (re-render)।',
        en: 'React is a JavaScript library for building UIs where the whole interface is made from small, reusable pieces — components. React is "declarative": you just describe "what the UI should look like for this state", and React updates the DOM for you. When data changes, React re-renders only as much as needed.',
      },
      motivation: {
        bn: 'Level 6-এ হাতে হাতে DOM বদলানো (createElement, appendChild) বড় অ্যাপে দ্রুত জটিল ও বাগপ্রবণ হয়ে যায়। React সেই manual কাজ নিজের হাতে নেয় — আপনি state নিয়ে ভাবেন, DOM আপডেট React সামলায়। তাই বড় interactive অ্যাপ অনেক সহজে ও নির্ভরযোগ্যভাবে বানানো যায়।',
        en: 'Manually changing the DOM (createElement, appendChild) from Level 6 quickly becomes complex and bug-prone in a large app. React takes that manual work off your hands — you think about state, and React handles the DOM updates. So large interactive apps become much easier and more reliable to build.',
      },
      analogy: {
        bn: 'React-কে ভাবুন একটি স্মার্ট whiteboard হিসেবে: আপনি শুধু বলেন "বোর্ডে এখন এই তথ্যটা থাকা উচিত", আর বোর্ড নিজেই বুঝে নেয় কোন অংশটুকু মোছা আর নতুন করে লেখা দরকার — পুরো বোর্ড প্রতিবার নতুন করে লিখতে হয় না।',
        en: 'Think of React as a smart whiteboard: you just say "this information should be on the board now", and the board itself figures out which part to erase and rewrite — you never rewrite the whole board each time.',
      },
      syntax: [
        '// একটি সরল component — একটি function যা UI ফেরত দেয়:',
        'function Welcome() {',
        '  return <h1>Hello, React!</h1>;',
        '}',
        '',
        '// অ্যাপে ব্যবহার:',
        '<Welcome />',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'React-এর মধ্যেও document.getElementById দিয়ে হাতে হাতে DOM বদলানোর চেষ্টা। React-এ UI বদলাতে হয় state বদলে — React নিজে DOM আপডেট করবে।',
          en: 'Trying to change the DOM by hand with document.getElementById inside React. In React you change the UI by changing state — React updates the DOM itself.',
        },
        {
          bn: 'React একটি সম্পূর্ণ "framework" ভেবে সব সমাধান এর ভেতরে খোঁজা। React মূলত UI library; routing, data fetching ইত্যাদির জন্য আলাদা টুল লাগে।',
          en: 'Thinking React is a full "framework" and expecting every solution inside it. React is mainly a UI library; routing, data fetching, etc. need separate tools.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'react.whatis.quiz',
  },
  {
    id: 'react.jsx',
    moduleId: MODULE,
    slug: 'jsx-markup-in-javascript',
    title: { bn: 'JSX: JavaScript-এর ভেতরে Markup', en: 'JSX: Markup Inside JavaScript' },
    order: 1,
    difficulty: 'easy',
    estimatedMinutes: 18,
    content: {
      definition: {
        bn: 'JSX হলো একটি সিনট্যাক্স যা JavaScript-এর ভেতরে HTML-এর মতো markup লিখতে দেয়। কার্লি ব্রেস { } দিয়ে JSX-এর ভেতরে যেকোনো JavaScript expression বসানো যায় (যেমন {name})। কয়েকটি নিয়ম: class-এর বদলে className, প্রতিটি component একটি root element ফেরত দেয় (দরকারে খালি <>...</> fragment), আর tag ঠিকভাবে বন্ধ করতে হয়।',
        en: 'JSX is a syntax that lets you write HTML-like markup inside JavaScript. With curly braces { } you can drop any JavaScript expression into JSX (e.g. {name}). A few rules: use className instead of class, each component returns a single root element (use an empty <>...</> fragment if needed), and tags must be properly closed.',
      },
      motivation: {
        bn: 'JSX markup আর logic-কে একসাথে রাখে, তাই "এই data থেকে এই UI" সম্পর্ক এক নজরে পড়া যায় — আলাদা template ফাইল আর JS ফাইলে চোখ ঘোরাতে হয় না। এটি React কোডকে পড়তে ও লিখতে স্বাভাবিক করে তোলে।',
        en: 'JSX keeps markup and logic together, so the "this data → this UI" relationship is readable at a glance — no jumping between a separate template file and a JS file. It makes React code natural to read and write.',
      },
      analogy: {
        bn: 'JSX হলো চিঠির মধ্যে ফাঁকা ঘর রেখে দেওয়া যেখানে পরে আসল নাম বসবে: "প্রিয় {name}," — ছাপা অংশ (markup) স্থির, আর { } ঘরগুলোতে চলতি data বসে।',
        en: 'JSX is like a letter with blank slots to fill in real values later: "Dear {name}," — the printed part (markup) is fixed, and the { } slots hold the live data.',
      },
      syntax: [
        'function Greeting() {',
        '  const name = "Rahim";',
        '  const isNight = true;',
        '  return (',
        '    <div className="card">',
        '      <h2>Hello, {name}</h2>',
        '      <p>{isNight ? "Good night" : "Good day"}</p>',
        '    </div>',
        '  );',
        '}',
      ].join('\n'),
      basicExample: [
        '// একাধিক element ফেরত দিতে fragment <> </>:',
        'function List() {',
        '  return (',
        '    <>',
        '      <li>One</li>',
        '      <li>Two</li>',
        '    </>',
        '  );',
        '}',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'JSX-এ class লেখা। HTML-এ class হলেও JSX-এ className ব্যবহার করতে হয় (কারণ class একটি JavaScript reserved word)।',
          en: 'Writing class in JSX. Even though HTML uses class, JSX needs className (because class is a reserved JavaScript word).',
        },
        {
          bn: 'একটি component থেকে পাশাপাশি দুটি element ফেরত দেওয়া কোনো মোড়ক ছাড়া। একটি root element বা fragment <>...</> দিয়ে মুড়ে দিন।',
          en: 'Returning two sibling elements from a component without a wrapper. Wrap them in one root element or a fragment <>...</>.',
        },
      ],
    },
    exerciseIds: ['react.jsx.ex1'],
    quizId: 'react.jsx.quiz',
  },
  {
    id: 'react.components',
    moduleId: MODULE,
    slug: 'components-and-composition',
    title: { bn: 'Component ও Composition', en: 'Components & Composition' },
    order: 2,
    difficulty: 'medium',
    estimatedMinutes: 20,
    content: {
      definition: {
        bn: 'component হলো একটি function যা UI-র একটি টুকরো (JSX) ফেরত দেয়; নাম সবসময় বড় হাতের অক্ষরে শুরু হয় (Header, Card)। composition মানে ছোট component-গুলোকে একটির ভেতরে আরেকটি বসিয়ে বড় UI বানানো — যেমন একটি Page-এর ভেতরে Header, Content ও Footer।',
        en: 'A component is a function that returns a piece of UI (JSX); its name always starts with a capital letter (Header, Card). Composition means building a larger UI by placing small components inside one another — like a Page containing a Header, Content and Footer.',
      },
      motivation: {
        bn: 'একই বোতাম বা কার্ড বারবার কপি-পেস্ট না করে একটি component বানিয়ে বহুবার ব্যবহার করা যায়। এতে কোড DRY থাকে, একটি জায়গায় বদল করলে সব জায়গায় প্রতিফলিত হয়, আর বড় UI ছোট বোধগম্য অংশে ভাগ হয়ে যায়।',
        en: 'Instead of copy-pasting the same button or card repeatedly, you build one component and reuse it many times. The code stays DRY, a change in one place reflects everywhere, and a large UI breaks into small, understandable pieces.',
      },
      analogy: {
        bn: 'component হলো Lego ব্লক: প্রতিটি ব্লক ছোট ও নির্দিষ্ট কাজের, কিন্তু অনেক ব্লক একসাথে জুড়ে (composition) বিশাল কাঠামো বানানো যায়। একই ব্লক বারবার ব্যবহার করা যায়।',
        en: 'A component is like a Lego brick: each brick is small and purpose-built, yet joining many bricks together (composition) builds a huge structure. The same brick can be reused again and again.',
      },
      syntax: [
        'function Avatar() { return <img src="/me.png" alt="me" />; }',
        'function UserName() { return <span>Rahim</span>; }',
        '',
        '// composition: ছোট component দিয়ে বড়টি তৈরি',
        'function UserBadge() {',
        '  return (',
        '    <div className="badge">',
        '      <Avatar />',
        '      <UserName />',
        '    </div>',
        '  );',
        '}',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'component-এর নাম ছোট হাতের অক্ষরে শুরু করা (userbadge)। React তখন সেটিকে সাধারণ HTML tag ভেবে ভুল করে; নাম বড় হাতের অক্ষরে শুরু করুন।',
          en: 'Starting a component name with a lowercase letter (userbadge). React then mistakes it for a plain HTML tag; start component names with a capital letter.',
        },
        {
          bn: 'একটি বিশাল component-এ সব কিছু ঠেসে দেওয়া। বড় UI-কে ছোট, একক-দায়িত্বের component-এ ভাগ করুন — পড়া ও পুনর্ব্যবহার সহজ হয়।',
          en: 'Cramming everything into one giant component. Split a large UI into small, single-responsibility components — easier to read and reuse.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'react.components.quiz',
  },
  {
    id: 'react.props',
    moduleId: MODULE,
    slug: 'props-passing-data-down',
    title: { bn: 'Props: নিচে data পাঠানো', en: 'Props: Passing Data Down' },
    order: 3,
    difficulty: 'medium',
    estimatedMinutes: 22,
    content: {
      definition: {
        bn: 'props হলো parent component থেকে child component-এ পাঠানো data, ঠিক HTML attribute-এর মতো দেখতে (<Card title="Hello" />)। child এগুলো একটি object হিসেবে পায়। গুরুত্বপূর্ণ নিয়ম: props read-only — child কখনো নিজের props বদলায় না। children নামের একটি বিশেষ prop দিয়ে tag-এর ভেতরে বসানো যেকোনো JSX পাওয়া যায়।',
        en: 'Props are data passed from a parent component to a child component, looking just like HTML attributes (<Card title="Hello" />). The child receives them as an object. An important rule: props are read-only — a child never changes its own props. A special prop named children gives whatever JSX is placed inside the tag.',
      },
      motivation: {
        bn: 'props-ই একটি component-কে পুনর্ব্যবহারযোগ্য করে তোলে: একই Card component ভিন্ন ভিন্ন title ও content নিয়ে বহুবার ব্যবহার করা যায়। data উপর থেকে নিচে একমুখীভাবে প্রবাহিত হওয়ায় (one-way data flow) অ্যাপের আচরণ অনুমানযোগ্য থাকে।',
        en: 'Props are what make a component reusable: the same Card component can be used many times with different titles and content. Because data flows one way from top to bottom (one-way data flow), the app’s behaviour stays predictable.',
      },
      analogy: {
        bn: 'props হলো একটি function-এর argument, কিন্তু UI-র জন্য: Card({ title }) ঠিক function(args) এর মতো। আর read-only হওয়া মানে — child পাওয়া প্যাকেটটি ব্যবহার করতে পারে, কিন্তু প্যাকেটের ভেতরের জিনিস বদলে parent-কে ফেরত পাঠাতে পারে না।',
        en: 'Props are like a function’s arguments, but for UI: Card({ title }) is just like function(args). And being read-only means the child can use the parcel it received, but cannot change what is inside and send it back to the parent.',
      },
      syntax: [
        'function Card(props) {',
        '  return <h3>{props.title}</h3>;',
        '}',
        '',
        '// সাধারণত destructure করা হয়:',
        'function Card({ title, subtitle }) {',
        '  return (',
        '    <div>',
        '      <h3>{title}</h3>',
        '      <p>{subtitle}</p>',
        '    </div>',
        '  );',
        '}',
        '',
        '<Card title="Welcome" subtitle="to React" />',
      ].join('\n'),
      basicExample: [
        '// children prop: tag-এর ভেতরের JSX:',
        'function Panel({ children }) {',
        '  return <div className="panel">{children}</div>;',
        '}',
        '',
        '<Panel>',
        '  <p>ভেতরের যেকোনো content এখানে আসবে</p>',
        '</Panel>',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'child-এ props সরাসরি বদলানোর চেষ্টা (props.title = "x")। props read-only; পরিবর্তন করতে হলে parent-এর state বদলে নতুন props পাঠাতে হয়।',
          en: 'Trying to mutate props directly in a child (props.title = "x"). Props are read-only; to change them, update the parent’s state and pass new props down.',
        },
        {
          bn: 'prop পাঠাতে ভুলে গিয়ে child-এ undefined ব্যবহার করা। দরকারি prop পাঠানো হয়েছে কিনা নিশ্চিত হন, নাহলে default value দিন।',
          en: 'Forgetting to pass a prop and then using undefined in the child. Make sure required props are passed, or provide a default value.',
        },
      ],
    },
    exerciseIds: ['react.props.ex1'],
    quizId: 'react.props.quiz',
  },
  {
    id: 'react.events',
    moduleId: MODULE,
    slug: 'handling-events-in-react',
    title: { bn: 'Event সামলানো', en: 'Handling Events' },
    order: 4,
    difficulty: 'medium',
    estimatedMinutes: 18,
    content: {
      definition: {
        bn: 'React-এ user interaction (click, input, submit) সামলাতে element-এ event handler prop দেওয়া হয়: onClick, onChange, onSubmit। মান হিসেবে একটি function দেওয়া হয় — function-কে কল নয়, রেফারেন্স দেওয়া হয় (onClick={handleClick}, onClick={handleClick()} নয়)।',
        en: 'In React you handle user interaction (click, input, submit) by giving an element an event handler prop: onClick, onChange, onSubmit. The value is a function — you pass the function reference, not call it (onClick={handleClick}, not onClick={handleClick()}).',
      },
      motivation: {
        bn: 'event handler-ই UI-কে interactive করে — click করলে কিছু ঘটবে, টাইপ করলে state বদলাবে। সঠিকভাবে handler দেওয়া (কল না করে রেফারেন্স) না শিখলে বোতাম কাজ করবে না বা অসীম লুপে পড়বে।',
        en: 'Event handlers are what make a UI interactive — a click makes something happen, typing changes state. Without learning to attach handlers correctly (reference, not call), a button will not work or will spin into an infinite loop.',
      },
      analogy: {
        bn: 'onClick={handleClick} হলো দরজায় একটি কলিং-বেল লাগানো: কেউ চাপলে তবেই বাজবে। onClick={handleClick()} হলো বেল লাগানোর সময়ই নিজে বাজিয়ে ফেলা — ভুল।',
        en: 'onClick={handleClick} is like fitting a doorbell: it only rings when someone presses it. onClick={handleClick()} is ringing it yourself while installing it — wrong.',
      },
      syntax: [
        'function Button() {',
        '  function handleClick() {',
        '    alert("clicked!");',
        '  }',
        '  return <button onClick={handleClick}>Click me</button>;',
        '}',
        '',
        '// inline arrow function (argument পাঠাতে):',
        '<button onClick={() => remove(item.id)}>Delete</button>',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'onClick={handleClick()} লেখা — এতে render-এর সময়ই function চলে যায়, click-এ নয়। রেফারেন্স দিন: onClick={handleClick}।',
          en: 'Writing onClick={handleClick()} — this runs the function during render, not on click. Pass the reference: onClick={handleClick}.',
        },
        {
          bn: 'argument পাঠাতে চাইলে সরাসরি kল না করে arrow function মোড়ানো: onClick={() => remove(id)}।',
          en: 'To pass an argument, wrap it in an arrow function instead of calling directly: onClick={() => remove(id)}.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'react.events.quiz',
  },
  {
    id: 'react.state',
    moduleId: MODULE,
    slug: 'state-with-usestate',
    title: { bn: 'useState দিয়ে State', en: 'State with useState' },
    order: 5,
    difficulty: 'hard',
    estimatedMinutes: 24,
    content: {
      definition: {
        bn: 'state হলো একটি component-এর নিজস্ব, সময়ের সাথে বদলানো data (যেমন একটি counter-এর মান বা input-এর লেখা)। useState hook দিয়ে state বানানো হয়: const [count, setCount] = useState(0)। count হলো বর্তমান মান, setCount হলো তা বদলানোর function। setCount কল করলে React component-কে নতুন মান দিয়ে re-render করে।',
        en: 'State is a component’s own data that changes over time (like a counter’s value or an input’s text). You create state with the useState hook: const [count, setCount] = useState(0). count is the current value, setCount is the function to change it. Calling setCount makes React re-render the component with the new value.',
      },
      motivation: {
        bn: 'props নিচে আসা অপরিবর্তনীয় data; কিন্তু interactive UI-তে কিছু data বদলাতেই হয় — এটাই state। state ছাড়া বোতাম চাপলে counter বাড়বে না। useState হলো সেই মৌলিক টুল যা component-কে "জীবন্ত" করে। (এর গভীর নিয়ম Level 13-এ।)',
        en: 'Props are unchanging data coming down; but an interactive UI must have some data that changes — that is state. Without state, pressing a button would not increase a counter. useState is the fundamental tool that brings a component to life. (Its deeper rules come in Level 13.)',
      },
      analogy: {
        bn: 'state হলো একটি স্কোরবোর্ড: বর্তমান স্কোর (count) দেখা যায়, আর স্কোর বদলাতে নির্দিষ্ট বোতাম (setCount) চাপতে হয়। বোর্ডের সংখ্যা সরাসরি হাত দিয়ে মোছা যায় না — বোতামের মাধ্যমেই বদলাতে হয়।',
        en: 'State is like a scoreboard: you can see the current score (count), and to change it you press a specific button (setCount). You cannot erase the number by hand — it must be changed through the button.',
      },
      syntax: [
        'import { useState } from "react";',
        '',
        'function Counter() {',
        '  const [count, setCount] = useState(0);',
        '  return (',
        '    <button onClick={() => setCount(count + 1)}>',
        '      Count: {count}',
        '    </button>',
        '  );',
        '}',
      ].join('\n'),
      practicalExample: [
        '// একটি input-এর লেখা state-এ রাখা (controlled input):',
        'function NameField() {',
        '  const [name, setName] = useState("");',
        '  return (',
        '    <input value={name} onChange={(e) => setName(e.target.value)} />',
        '  );',
        '}',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'state সরাসরি বদলানো (count++ বা count = 5)। এতে React re-render করে না। সবসময় setCount(...) ব্যবহার করুন।',
          en: 'Mutating state directly (count++ or count = 5). React will not re-render. Always use setCount(...).',
        },
        {
          bn: 'setCount-এর পর সঙ্গে সঙ্গে count-এ নতুন মান পাওয়ার আশা করা। state update পরবর্তী render-এ প্রতিফলিত হয়, একই লাইনে সাথে সাথে নয়।',
          en: 'Expecting count to hold the new value immediately after setCount. State updates show up on the next render, not instantly on the same line.',
        },
      ],
    },
    exerciseIds: ['react.state.ex1'],
    quizId: 'react.state.quiz',
  },
  {
    id: 'react.conditional',
    moduleId: MODULE,
    slug: 'conditional-rendering',
    title: { bn: 'Conditional Rendering', en: 'Conditional Rendering' },
    order: 6,
    difficulty: 'medium',
    estimatedMinutes: 18,
    content: {
      definition: {
        bn: 'conditional rendering মানে শর্ত অনুযায়ী ভিন্ন UI দেখানো। JSX-এর ভেতরে সাধারণত ব্যবহার হয়: ternary (condition ? <A /> : <B />) দুটি বিকল্পের জন্য, আর && (condition && <A />) কেবল "সত্য হলে দেখাও" ক্ষেত্রে। if-statement JSX-এর বাইরে, return-এর আগে ব্যবহার করা যায়।',
        en: 'Conditional rendering means showing different UI depending on a condition. Inside JSX you typically use: a ternary (condition ? <A /> : <B />) for two alternatives, and && (condition && <A />) for a "show only if true" case. An if-statement can be used outside JSX, before the return.',
      },
      motivation: {
        bn: 'বাস্তব UI সবসময় একরকম থাকে না: login করা থাকলে "Logout", না থাকলে "Login"; data লোড হচ্ছে কিনা তার উপর spinner বা content। conditional rendering ছাড়া state-নির্ভর interface বানানো যায় না।',
        en: 'Real UIs are not always the same: show "Logout" when logged in, "Login" otherwise; a spinner or content depending on whether data is loading. Without conditional rendering you cannot build a state-driven interface.',
      },
      analogy: {
        bn: 'conditional rendering হলো আবহাওয়া অনুযায়ী পোশাক বাছা: বৃষ্টি হলে ছাতা দেখাও, নাহলে রোদচশমা। শর্তই ঠিক করে কোন UI পর্দায় আসবে।',
        en: 'Conditional rendering is like choosing clothes by the weather: show an umbrella if it rains, otherwise sunglasses. The condition decides which UI appears on screen.',
      },
      syntax: [
        'function Nav({ isLoggedIn }) {',
        '  return (',
        '    <nav>',
        '      {isLoggedIn ? <span>Logout</span> : <span>Login</span>}',
        '      {isLoggedIn && <span>My profile</span>}',
        '    </nav>',
        '  );',
        '}',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'count && <X /> এ count যদি 0 হয়, তাহলে পর্দায় "0" দেখা যায় (কারণ 0 একটি মান)। boolean-এ রূপান্তর করুন: count > 0 && <X />।',
          en: 'With count && <X />, if count is 0 the screen shows "0" (because 0 is a value). Convert to a boolean: count > 0 && <X />.',
        },
        {
          bn: 'JSX-এর ভেতরে পুরো if/else statement লেখার চেষ্টা। JSX-এ expression চলে; জটিল শর্ত return-এর আগে if দিয়ে সামলান বা ternary ব্যবহার করুন।',
          en: 'Trying to write a full if/else statement inside JSX. JSX allows expressions; handle complex conditions with an if before the return, or use a ternary.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'react.conditional.quiz',
  },
  {
    id: 'react.lists',
    moduleId: MODULE,
    slug: 'rendering-lists-and-keys',
    title: { bn: 'List Render ও Key', en: 'Rendering Lists & Keys' },
    order: 7,
    difficulty: 'hard',
    estimatedMinutes: 22,
    content: {
      definition: {
        bn: 'একটি array থেকে অনেকগুলো element দেখাতে .map() ব্যবহার করা হয়, যা প্রতিটি item-কে একটি JSX element-এ রূপান্তর করে। map-এ তৈরি প্রতিটি element-এ একটি অনন্য key prop দিতে হয় (key={item.id}) — এটি React-কে বলে কোন item কোনটি, যাতে list বদলালে React দক্ষভাবে ও সঠিকভাবে আপডেট করতে পারে।',
        en: 'To show many elements from an array you use .map(), which turns each item into a JSX element. Each element created in a map needs a unique key prop (key={item.id}) — it tells React which item is which, so when the list changes React can update efficiently and correctly.',
      },
      motivation: {
        bn: 'প্রায় প্রতিটি অ্যাপে তালিকা থাকে: todo, product, message। key সঠিকভাবে না দিলে list reorder/মুছে ফেলার সময় React ভুল element আপডেট করে অদ্ভুত বাগ হয় (যেমন ভুল input-এ লেখা থেকে যায়)। তাই key শুধু warning চাপা দেওয়ার জিনিস নয়, correctness-এর ব্যাপার।',
        en: 'Almost every app has lists: todos, products, messages. Without a correct key, when a list is reordered or items are removed React updates the wrong element, causing strange bugs (like text staying in the wrong input). So a key is not just about silencing a warning — it is about correctness.',
      },
      analogy: {
        bn: 'key হলো ছাত্রদের roll number: নাম এক হলেও roll আলাদা, তাই শিক্ষক নিশ্চিতভাবে জানেন কে কে। roll ছাড়া (key ছাড়া) সারি এলোমেলো হলে কে কোথায় তা গুলিয়ে যায়।',
        en: 'A key is like students’ roll numbers: even with the same name, the roll is unique, so the teacher knows exactly who is who. Without roll numbers (without keys), when the row shuffles it gets confusing who is where.',
      },
      syntax: [
        'function TodoList({ todos }) {',
        '  return (',
        '    <ul>',
        '      {todos.map((todo) => (',
        '        <li key={todo.id}>{todo.text}</li>',
        '      ))}',
        '    </ul>',
        '  );',
        '}',
      ].join('\n'),
      basicExample: [
        'const fruits = ["apple", "banana", "mango"];',
        '',
        '<ul>',
        '  {fruits.map((fruit, index) => (',
        '    <li key={fruit}>{fruit}</li>   // স্থিতিশীল অনন্য মান ভালো key',
        '  ))}',
        '</ul>',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'key হিসেবে array index ব্যবহার করা যখন list reorder বা মুছে ফেলা হয়। index বদলে গেলে React element গুলিয়ে ফেলে; সম্ভব হলে স্থিতিশীল অনন্য id ব্যবহার করুন।',
          en: 'Using the array index as a key when the list is reordered or items are removed. Indexes shift and React mixes up elements; use a stable unique id when possible.',
        },
        {
          bn: 'key একেবারে না দেওয়া। React warning দেয় এবং list আপডেট ভুল হতে পারে — প্রতিটি mapped element-এ key দিন।',
          en: 'Omitting the key entirely. React warns and list updates can be wrong — put a key on every mapped element.',
        },
      ],
    },
    exerciseIds: ['react.lists.ex1'],
    quizId: 'react.lists.quiz',
  },
];

export const reactExercises: Exercise[] = [
  {
    id: 'react.jsx.ex1',
    lessonId: 'react.jsx',
    type: 'fix_the_bug',
    prompt: {
      bn: 'এই component দুটি সমস্যায় ভুগছে: JSX-এ class ব্যবহার হয়েছে (className হওয়া উচিত), এবং দুটি পাশাপাশি element কোনো root ছাড়া ফেরত দেওয়া হচ্ছে। একটি fragment <>...</> দিয়ে মুড়ে এবং className ব্যবহার করে ঠিক করুন।',
      en: 'This component has two problems: it uses class in JSX (should be className), and it returns two sibling elements with no root. Fix it by wrapping in a fragment <>...</> and using className.',
    },
    starterCode: [
      'function Header() {',
      '  return (',
      '    <h1 class="title">Devora</h1>',
      '    <p>Learn to code</p>',
      '  );',
      '}',
    ].join('\n'),
    solution: [
      'function Header() {',
      '  return (',
      '    <>',
      '      <h1 className="title">Devora</h1>',
      '      <p>Learn to code</p>',
      '    </>',
      '  );',
      '}',
    ].join('\n'),
    hints: [
      { bn: 'JSX-এ class নয়, className ব্যবহার করুন।', en: 'In JSX use className, not class.' },
      { bn: 'পাশাপাশি দুই element-কে <> ও </> দিয়ে মুড়ে দিন।', en: 'Wrap the two sibling elements with <> and </>.' },
    ],
    difficulty: 'easy',
  },
  {
    id: 'react.props.ex1',
    lessonId: 'react.props',
    type: 'fill_in_the_blank',
    prompt: {
      bn: 'একটি Greeting component লিখুন যা একটি name prop (string) নেয় এবং <h2>Hello, {name}</h2> ফেরত দেয়। prop destructure করে ব্যবহার করুন।',
      en: 'Write a Greeting component that takes a name prop (string) and returns <h2>Hello, {name}</h2>. Destructure the prop.',
    },
    starterCode: '// Greeting component লিখুন যা { name } prop নেয়',
    solution: ['function Greeting({ name }) {', '  return <h2>Hello, {name}</h2>;', '}'].join('\n'),
    hints: [
      { bn: 'parameter-এ object destructure করুন: function Greeting({ name }) {}।', en: 'Destructure the object in the parameter: function Greeting({ name }) {}.' },
      { bn: 'JSX-এর ভেতরে { name } বসান।', en: 'Place { name } inside the JSX.' },
    ],
    difficulty: 'medium',
  },
  {
    id: 'react.state.ex1',
    lessonId: 'react.state',
    type: 'fix_the_bug',
    prompt: {
      bn: 'এই counter কাজ করছে না কারণ state সরাসরি বদলানো হচ্ছে (count++), যা React-কে re-render করায় না। setCount ব্যবহার করে ঠিক করুন।',
      en: 'This counter does not work because state is mutated directly (count++), which does not make React re-render. Fix it using setCount.',
    },
    starterCode: [
      'function Counter() {',
      '  const [count, setCount] = useState(0);',
      '  return <button onClick={() => count++}>Count: {count}</button>;',
      '}',
    ].join('\n'),
    solution: [
      'function Counter() {',
      '  const [count, setCount] = useState(0);',
      '  return <button onClick={() => setCount(count + 1)}>Count: {count}</button>;',
      '}',
    ].join('\n'),
    hints: [
      { bn: 'state বদলাতে setCount(...) ব্যবহার করতে হয়, সরাসরি count++ নয়।', en: 'Change state with setCount(...), not a direct count++.' },
      { bn: 'নতুন মান count + 1।', en: 'The new value is count + 1.' },
    ],
    difficulty: 'hard',
  },
  {
    id: 'react.lists.ex1',
    lessonId: 'react.lists',
    type: 'fix_the_bug',
    prompt: {
      bn: 'এই list render-এ key prop নেই, তাই React warning দেয় এবং আপডেট ভুল হতে পারে। প্রতিটি <li>-তে key={user.id} যোগ করুন।',
      en: 'This list render is missing the key prop, so React warns and updates can be wrong. Add key={user.id} to each <li>.',
    },
    starterCode: [
      'function UserList({ users }) {',
      '  return (',
      '    <ul>',
      '      {users.map((user) => (',
      '        <li>{user.name}</li>',
      '      ))}',
      '    </ul>',
      '  );',
      '}',
    ].join('\n'),
    solution: [
      'function UserList({ users }) {',
      '  return (',
      '    <ul>',
      '      {users.map((user) => (',
      '        <li key={user.id}>{user.name}</li>',
      '      ))}',
      '    </ul>',
      '  );',
      '}',
    ].join('\n'),
    hints: [
      { bn: 'mapped প্রতিটি element-এ একটি অনন্য key দরকার।', en: 'Each mapped element needs a unique key.' },
      { bn: 'user.id একটি স্থিতিশীল অনন্য মান: key={user.id}।', en: 'user.id is a stable unique value: key={user.id}.' },
    ],
    difficulty: 'medium',
  },
];

export const reactQuizzes: Quiz[] = [
  {
    id: 'react.whatis.quiz',
    lessonId: 'react.whatis',
    questions: [
      {
        id: 'react.whatis.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'React-এ UI-র মূল নির্মাণ-একক কী?', en: 'What is the core building block of a UI in React?' },
        options: [
          { bn: 'class', en: 'class' },
          { bn: 'component', en: 'component' },
          { bn: 'module', en: 'module' },
          { bn: 'package', en: 'package' },
        ],
        answer: 1,
        explanation: {
          bn: 'React UI ছোট ছোট পুনঃব্যবহারযোগ্য component দিয়ে তৈরি হয়।',
          en: 'A React UI is built from small, reusable components.',
        },
        difficulty: 'easy',
      },
      {
        id: 'react.whatis.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'React declarative: আপনি state অনুযায়ী UI বর্ণনা করেন, DOM আপডেট React নিজে করে।', en: 'React is declarative: you describe the UI for a given state, and React updates the DOM itself.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: true,
        explanation: {
          bn: 'আপনি "কী দেখাতে চান" বলেন; "কীভাবে DOM বদলাবে" তা React সামলায়।',
          en: 'You state "what to show"; React handles "how to change the DOM".',
        },
        difficulty: 'easy',
      },
    ],
  },
  {
    id: 'react.jsx.quiz',
    lessonId: 'react.jsx',
    questions: [
      {
        id: 'react.jsx.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'JSX-এ একটি CSS class দিতে কোন attribute ব্যবহার করবেন?', en: 'Which attribute do you use to give a CSS class in JSX?' },
        options: [
          { bn: 'class', en: 'class' },
          { bn: 'className', en: 'className' },
          { bn: 'cssClass', en: 'cssClass' },
          { bn: 'classList', en: 'classList' },
        ],
        answer: 1,
        explanation: {
          bn: 'JSX-এ className ব্যবহার হয়, কারণ class একটি JavaScript reserved word।',
          en: 'JSX uses className because class is a reserved JavaScript word.',
        },
        difficulty: 'easy',
      },
      {
        id: 'react.jsx.quiz.q2',
        type: 'multiple_choice',
        prompt: { bn: 'JSX-এর ভেতরে একটি JavaScript value বসাতে কী ব্যবহার করবেন?', en: 'What do you use to embed a JavaScript value inside JSX?' },
        options: [
          { bn: 'দুই ডলার $$...$$', en: 'Double dollars $$...$$' },
          { bn: 'curly braces { }', en: 'Curly braces { }' },
          { bn: 'square brackets [ ]', en: 'Square brackets [ ]' },
          { bn: 'ডাবল কোট "..."', en: 'Double quotes "..."' },
        ],
        answer: 1,
        explanation: {
          bn: '{ } এর ভেতরে যেকোনো JavaScript expression বসানো যায়, যেমন {name}।',
          en: 'Any JavaScript expression goes inside { }, such as {name}.',
        },
        difficulty: 'easy',
      },
    ],
  },
  {
    id: 'react.components.quiz',
    lessonId: 'react.components',
    questions: [
      {
        id: 'react.components.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'একটি React component-এর নাম কীভাবে শুরু হওয়া উচিত?', en: 'How should a React component’s name start?' },
        options: [
          { bn: 'ছোট হাতের অক্ষরে', en: 'With a lowercase letter' },
          { bn: 'বড় হাতের অক্ষরে', en: 'With a capital letter' },
          { bn: 'একটি সংখ্যা দিয়ে', en: 'With a number' },
          { bn: 'একটি আন্ডারস্কোর দিয়ে', en: 'With an underscore' },
        ],
        answer: 1,
        explanation: {
          bn: 'component-এর নাম বড় হাতের অক্ষরে শুরু হয়; নাহলে React তাকে HTML tag ভাবে।',
          en: 'A component name starts with a capital letter; otherwise React treats it as an HTML tag.',
        },
        difficulty: 'medium',
      },
      {
        id: 'react.components.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'composition মানে ছোট component-গুলোকে একটির ভেতরে আরেকটি বসিয়ে বড় UI বানানো।', en: 'Composition means building a larger UI by nesting small components inside one another.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: true,
        explanation: {
          bn: 'ছোট component একত্র করে (compose) বড় ও পঠনযোগ্য UI তৈরি হয়।',
          en: 'Small components are composed together into a larger, readable UI.',
        },
        difficulty: 'medium',
      },
    ],
  },
  {
    id: 'react.props.quiz',
    lessonId: 'react.props',
    questions: [
      {
        id: 'react.props.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'props সম্পর্কে কোন কথাটি সঠিক?', en: 'Which statement about props is correct?' },
        options: [
          { bn: 'child নিজের props অবাধে বদলাতে পারে', en: 'A child can freely change its own props' },
          { bn: 'props read-only; child এগুলো বদলায় না', en: 'Props are read-only; a child does not change them' },
          { bn: 'props শুধু number হতে পারে', en: 'Props can only be numbers' },
          { bn: 'props উপরে parent-এ ডেটা পাঠায়', en: 'Props send data up to the parent' },
        ],
        answer: 1,
        explanation: {
          bn: 'props read-only এবং parent থেকে child-এ একমুখীভাবে প্রবাহিত হয়।',
          en: 'Props are read-only and flow one way from parent to child.',
        },
        difficulty: 'medium',
      },
      {
        id: 'react.props.quiz.q2',
        type: 'fill_in_the_blank',
        prompt: { bn: 'একটি component-এর tag-এর ভেতরে বসানো JSX কোন বিশেষ prop দিয়ে পাওয়া যায়? (এক শব্দ, ইংরেজিতে)', en: 'Which special prop gives the JSX placed inside a component’s tag? (one word, in English)' },
        options: [],
        answer: 'children',
        explanation: {
          bn: 'children prop দিয়ে component tag-এর ভেতরের content পাওয়া যায়।',
          en: 'The children prop gives the content placed inside a component’s tag.',
        },
        difficulty: 'medium',
      },
    ],
  },
  {
    id: 'react.events.quiz',
    lessonId: 'react.events',
    questions: [
      {
        id: 'react.events.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'click-এ handleClick চালাতে কোনটি সঠিক?', en: 'Which is correct to run handleClick on click?' },
        options: [
          { bn: 'onClick={handleClick()}', en: 'onClick={handleClick()}' },
          { bn: 'onClick={handleClick}', en: 'onClick={handleClick}' },
          { bn: 'onClick="handleClick"', en: 'onClick="handleClick"' },
          { bn: 'onClick=handleClick', en: 'onClick=handleClick' },
        ],
        answer: 1,
        explanation: {
          bn: 'function-এর রেফারেন্স দিন (handleClick); handleClick() render-এর সময়ই চলে যায়।',
          en: 'Pass the function reference (handleClick); handleClick() runs during render instead.',
        },
        difficulty: 'medium',
      },
      {
        id: 'react.events.quiz.q2',
        type: 'multiple_choice',
        prompt: { bn: 'click-এ remove(item.id) চালাতে চাইলে সঠিক উপায় কোনটি?', en: 'To run remove(item.id) on click, which is correct?' },
        options: [
          { bn: 'onClick={remove(item.id)}', en: 'onClick={remove(item.id)}' },
          { bn: 'onClick={() => remove(item.id)}', en: 'onClick={() => remove(item.id)}' },
          { bn: 'onClick={remove, item.id}', en: 'onClick={remove, item.id}' },
          { bn: 'onClick="remove(item.id)"', en: 'onClick="remove(item.id)"' },
        ],
        answer: 1,
        explanation: {
          bn: 'argument পাঠাতে একটি arrow function দিয়ে মোড়ান, যাতে click-এর সময় কল হয়।',
          en: 'Wrap it in an arrow function so it is called at click time, letting you pass an argument.',
        },
        difficulty: 'medium',
      },
    ],
  },
  {
    id: 'react.state.quiz',
    lessonId: 'react.state',
    questions: [
      {
        id: 'react.state.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'useState(0) কী ফেরত দেয়?', en: 'What does useState(0) return?' },
        options: [
          { bn: 'শুধু বর্তমান মান', en: 'Only the current value' },
          { bn: '[বর্তমান মান, সেটি বদলানোর function] একটি array', en: 'An array of [current value, a function to change it]' },
          { bn: 'একটি DOM element', en: 'A DOM element' },
          { bn: 'একটি promise', en: 'A promise' },
        ],
        answer: 1,
        explanation: {
          bn: 'useState একটি জোড়া দেয়: [value, setValue] — তাই const [count, setCount] = useState(0)।',
          en: 'useState returns a pair: [value, setValue] — hence const [count, setCount] = useState(0).',
        },
        difficulty: 'hard',
      },
      {
        id: 'react.state.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'count++ দিয়ে সরাসরি state বদলালে React component পুনরায় render করে।', en: 'Mutating state directly with count++ makes React re-render the component.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: false,
        explanation: {
          bn: 'সরাসরি পরিবর্তন re-render করায় না; setCount(...) ব্যবহার করতে হয়।',
          en: 'Direct mutation does not trigger a re-render; you must use setCount(...).',
        },
        difficulty: 'hard',
      },
    ],
  },
  {
    id: 'react.conditional.quiz',
    lessonId: 'react.conditional',
    questions: [
      {
        id: 'react.conditional.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'JSX-এর ভেতরে দুটি বিকল্পের মধ্যে একটি দেখাতে কোনটি সবচেয়ে উপযুক্ত?', en: 'Inside JSX, which fits best for showing one of two alternatives?' },
        options: [
          { bn: 'একটি for loop', en: 'A for loop' },
          { bn: 'ternary: condition ? <A /> : <B />', en: 'A ternary: condition ? <A /> : <B />' },
          { bn: 'একটি try/catch', en: 'A try/catch' },
          { bn: 'একটি switch statement সরাসরি JSX-এ', en: 'A switch statement directly in JSX' },
        ],
        answer: 1,
        explanation: {
          bn: 'JSX expression নেয়, তাই দুই বিকল্পের জন্য ternary আদর্শ।',
          en: 'JSX takes expressions, so a ternary is ideal for two alternatives.',
        },
        difficulty: 'medium',
      },
      {
        id: 'react.conditional.quiz.q2',
        type: 'multiple_choice',
        prompt: { bn: 'count && <Badge /> এ count যদি 0 হয়, কী সমস্যা হয়?', en: 'With count && <Badge />, if count is 0, what is the problem?' },
        options: [
          { bn: 'কিছুই দেখায় না, ঠিকই আছে', en: 'Nothing shows, which is fine' },
          { bn: 'পর্দায় "0" দেখা যায়, কারণ 0 একটি মান', en: 'The screen shows "0" because 0 is a value' },
          { bn: 'অ্যাপ crash করে', en: 'The app crashes' },
          { bn: 'Badge দুইবার দেখায়', en: 'Badge shows twice' },
        ],
        answer: 1,
        explanation: {
          bn: '0 একটি render-যোগ্য মান; তাই count > 0 && <Badge /> লিখে boolean বানান।',
          en: '0 is a renderable value; write count > 0 && <Badge /> to make it a boolean.',
        },
        difficulty: 'medium',
      },
    ],
  },
  {
    id: 'react.lists.quiz',
    lessonId: 'react.lists',
    questions: [
      {
        id: 'react.lists.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'একটি array থেকে অনেক element render করতে সাধারণত কোন method ব্যবহার হয়?', en: 'Which method is typically used to render many elements from an array?' },
        options: [
          { bn: '.filter()', en: '.filter()' },
          { bn: '.map()', en: '.map()' },
          { bn: '.forEach()', en: '.forEach()' },
          { bn: '.reduce()', en: '.reduce()' },
        ],
        answer: 1,
        explanation: {
          bn: '.map() প্রতিটি item-কে একটি JSX element-এ রূপান্তর করে একটি নতুন array দেয়।',
          en: '.map() transforms each item into a JSX element, returning a new array.',
        },
        difficulty: 'medium',
      },
      {
        id: 'react.lists.quiz.q2',
        type: 'multiple_choice',
        prompt: { bn: 'mapped list-এ key prop-এর মূল উদ্দেশ্য কী?', en: 'What is the main purpose of the key prop in a mapped list?' },
        options: [
          { bn: 'element-কে রঙিন করা', en: 'To colour the element' },
          { bn: 'React-কে বলা কোন item কোনটি, যাতে আপডেট সঠিক ও দক্ষ হয়', en: 'To tell React which item is which, so updates are correct and efficient' },
          { bn: 'CSS style যোগ করা', en: 'To add CSS styling' },
          { bn: 'list-কে sort করা', en: 'To sort the list' },
        ],
        answer: 1,
        explanation: {
          bn: 'key দিয়ে React item শনাক্ত করে; তাই reorder/মুছে ফেলায় সঠিক element আপডেট হয়।',
          en: 'The key lets React identify items, so the right element updates on reorder/removal.',
        },
        difficulty: 'hard',
      },
    ],
  },
];
