import type { Exercise, Lesson, Quiz } from '@devora/shared';

const MODULE = 'dom';

/**
 * Level 6 — DOM (Document Object Model).
 *
 * Authored to the same verified pattern as Levels 0–5: each lesson carries a
 * bilingual definition/motivation/analogy plus syntax and worked examples, and
 * links to a quiz (and, where it helps, a hands-on exercise). Bangla is written
 * naturally; established technical terms stay in English on purpose.
 */
export const domLessons: Lesson[] = [
  {
    id: 'dom.what-is-dom',
    moduleId: MODULE,
    slug: 'what-is-the-dom',
    title: { bn: 'DOM কী?', en: 'What is the DOM?' },
    order: 0,
    difficulty: 'easy',
    estimatedMinutes: 15,
    content: {
      definition: {
        bn: 'DOM (Document Object Model) হলো browser-এ load হওয়া HTML পেজের একটি live, গাছের মতো (tree) উপস্থাপনা। প্রতিটি tag, text ও attribute এখানে একেকটি "node" — আর JavaScript এই tree-কে পড়তে ও বদলাতে পারে, ফলে পেজ interactive হয়।',
        en: 'The DOM (Document Object Model) is a live, tree-shaped representation of the HTML page the browser has loaded. Every tag, text and attribute is a "node", and JavaScript can read and change this tree — which is what makes a page interactive.',
      },
      motivation: {
        bn: 'HTML শুধু পেজের প্রথম চেহারা তৈরি করে। কিন্তু button চাপলে কিছু ঘটা, নতুন কনটেন্ট দেখানো বা লুকানো — এসব হয় DOM পরিবর্তন করে। DOM না বুঝলে React-এর মতো library-ও কেন দরকার তা পরিষ্কার হবে না।',
        en: 'HTML only builds the first picture of a page. Making a button do something, or showing/hiding content, happens by changing the DOM. Without understanding the DOM, even why libraries like React exist stays unclear.',
      },
      analogy: {
        bn: 'HTML হলো বাড়ির নকশা (blueprint), আর DOM হলো সেই নকশা থেকে বানানো আসল বাড়ি — যেখানে আপনি দেয়াল রং করতে বা নতুন ঘর যোগ করতে পারেন। JavaScript হলো সেই মিস্ত্রি।',
        en: 'HTML is the blueprint of a house; the DOM is the actual house built from it — one where you can repaint walls or add rooms. JavaScript is the builder.',
      },
      syntax: [
        'document                 // পুরো পেজের entry point / the whole page',
        'document.documentElement // <html>',
        'document.body            // <body>',
        'document.title           // পেজের শিরোনাম / the page title',
      ].join('\n'),
      basicExample: [
        '// Console-এ পুরো document object দেখুন:',
        'console.log(document);',
        '',
        '// পেজের শিরোনাম পড়া ও বদলানো:',
        'console.log(document.title);',
        'document.title = "নতুন শিরোনাম";',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'HTML আর DOM-কে এক ভাবা। HTML হলো লেখা source; DOM হলো browser-এর তৈরি করা live object — JavaScript দিয়ে বদলালে DOM বদলায়, মূল .html ফাইল নয়।',
          en: 'Confusing HTML with the DOM. HTML is the written source; the DOM is the live object the browser builds — changing it with JavaScript updates the DOM, not the original .html file.',
        },
        {
          bn: 'পেজ render হওয়ার আগেই DOM access করার চেষ্টা করা — তখন element গুলো এখনো তৈরি হয়নি বলে null পাওয়া যায়।',
          en: 'Trying to access the DOM before the page has rendered — the elements do not exist yet, so you get null.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'dom.what-is-dom.quiz',
  },
  {
    id: 'dom.selecting',
    moduleId: MODULE,
    slug: 'selecting-elements',
    title: { bn: 'Element নির্বাচন করা', en: 'Selecting Elements' },
    order: 1,
    difficulty: 'easy',
    estimatedMinutes: 18,
    content: {
      definition: {
        bn: 'কোনো element বদলানোর আগে JavaScript-কে সেটি "খুঁজে" নিতে হয়। আধুনিক উপায় হলো querySelector (প্রথম মিল) ও querySelectorAll (সব মিল), যেখানে CSS selector-এর নিয়মেই element খোঁজা যায়।',
        en: 'Before you can change an element, JavaScript has to "find" it. The modern way is querySelector (first match) and querySelectorAll (all matches), where you locate elements using the same rules as CSS selectors.',
      },
      motivation: {
        bn: 'নির্বাচন (selection) হলো DOM কাজের প্রথম ধাপ — ভুল selector দিলে পরের সব কোড ব্যর্থ হয়। CSS selector জানা থাকলে এখানে আলাদা কিছু শিখতে হয় না, একই জ্ঞান কাজে লাগে।',
        en: 'Selection is the first step of any DOM work — a wrong selector makes all the following code fail. If you know CSS selectors, there is nothing new to learn here; the same knowledge carries over.',
      },
      analogy: {
        bn: 'বড় একটা লাইব্রেরিতে বই খোঁজার মতো: id দিয়ে খোঁজা মানে বইয়ের ইউনিক barcode জানা, class দিয়ে খোঁজা মানে "সব বিজ্ঞান বই" চাওয়া।',
        en: 'Like finding books in a big library: searching by id is like knowing a book’s unique barcode, while searching by class is like asking for "all science books".',
      },
      syntax: [
        'document.querySelector("#id")       // প্রথম মিল / first match',
        'document.querySelector(".class")    // প্রথম মিল / first match',
        'document.querySelectorAll(".item")  // NodeList (সব মিল / all matches)',
        'document.getElementById("id")       // শুধু id দিয়ে / by id only',
      ].join('\n'),
      basicExample: [
        '<button class="btn" id="save">Save</button>',
        '<p class="note">Hello</p>',
        '',
        '<script>',
        '  const saveBtn = document.querySelector("#save");',
        '  const notes = document.querySelectorAll(".note");',
        '  console.log(saveBtn.textContent); // "Save"',
        '  console.log(notes.length);        // 1',
        '</script>',
      ].join('\n'),
      practicalExample: [
        '// querySelectorAll একটি NodeList দেয় — forEach দিয়ে ঘোরানো যায়:',
        'const items = document.querySelectorAll(".item");',
        'items.forEach((el, index) => {',
        '  console.log(index, el.textContent);',
        '});',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'querySelector-এ "#" বা "." দিতে ভুলে যাওয়া: querySelector("save") id "save" খুঁজবে না, বরং <save> tag খুঁজবে।',
          en: 'Forgetting the "#" or "." in querySelector: querySelector("save") looks for a <save> tag, not the id "save".',
        },
        {
          bn: 'querySelectorAll-এর NodeList-এ সরাসরি array method (map, filter) চালানো — আগে [...nodeList] বা Array.from() দিয়ে array বানাতে হয়।',
          en: 'Calling array methods (map, filter) directly on the NodeList from querySelectorAll — convert it first with [...nodeList] or Array.from().',
        },
      ],
    },
    exerciseIds: ['dom.selecting.ex1'],
    quizId: 'dom.selecting.quiz',
  },
  {
    id: 'dom.manipulating',
    moduleId: MODULE,
    slug: 'changing-content-and-style',
    title: { bn: 'কনটেন্ট ও স্টাইল বদলানো', en: 'Changing Content & Style' },
    order: 2,
    difficulty: 'medium',
    estimatedMinutes: 20,
    content: {
      definition: {
        bn: 'Element খুঁজে পাওয়ার পর তার text (textContent), ভেতরের HTML (innerHTML), inline style (style), class (classList) ও attribute (setAttribute) বদলানো যায়। এভাবেই পেজের চেহারা runtime-এ পরিবর্তন হয়।',
        en: 'Once you have found an element, you can change its text (textContent), inner HTML (innerHTML), inline style (style), classes (classList) and attributes (setAttribute). This is how a page changes its appearance at runtime.',
      },
      motivation: {
        bn: 'কাউন্টার বাড়ানো, error message দেখানো, dark mode toggle — সব বাস্তব feature এই manipulation-এর উপর দাঁড়িয়ে। classList দিয়ে style পরিবর্তন করা সবচেয়ে পরিষ্কার উপায়, কারণ design CSS-এই থাকে।',
        en: 'Incrementing a counter, showing an error, toggling dark mode — every real feature rests on this manipulation. Using classList to change styling is the cleanest approach, because the design stays in CSS.',
      },
      analogy: {
        bn: 'textContent হলো দেয়ালে নতুন লেখা লেখা, আর classList.toggle হলো সুইচ টিপে ঘরের আলো জ্বালানো-নেভানো — আলো (CSS) আগেই বসানো আছে, আপনি শুধু on/off করছেন।',
        en: 'textContent is like writing new words on a wall, while classList.toggle is like flipping a switch to turn a room’s light on and off — the light (CSS) is already installed; you just toggle it.',
      },
      syntax: [
        'el.textContent = "নতুন লেখা";      // নিরাপদ text / safe text',
        'el.innerHTML = "<b>bold</b>";       // HTML (সাবধানে / careful)',
        'el.classList.add("active");',
        'el.classList.remove("hidden");',
        'el.classList.toggle("dark");',
        'el.setAttribute("disabled", "true");',
      ].join('\n'),
      basicExample: [
        '<p id="status">অপেক্ষা করছি...</p>',
        '',
        '<script>',
        '  const status = document.querySelector("#status");',
        '  status.textContent = "সফল হয়েছে!";',
        '  status.classList.add("success");',
        '</script>',
      ].join('\n'),
      practicalExample: [
        '// একটি সাধারণ dark-mode toggle:',
        'const btn = document.querySelector("#theme");',
        'btn.addEventListener("click", () => {',
        '  document.body.classList.toggle("dark");',
        '});',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'ব্যবহারকারীর input innerHTML দিয়ে বসানো — এতে XSS নিরাপত্তা ঝুঁকি তৈরি হয়। শুধু text দেখাতে হলে সবসময় textContent ব্যবহার করুন।',
          en: 'Injecting user input with innerHTML — this creates an XSS security risk. For plain text, always use textContent.',
        },
        {
          bn: 'JavaScript থেকে সরাসরি el.style দিয়ে অনেক style দেওয়া, অথচ classList.add দিয়ে CSS class লাগানো অনেক পরিষ্কার ও maintainable।',
          en: 'Setting many styles directly via el.style, when adding a CSS class with classList.add is far cleaner and more maintainable.',
        },
      ],
    },
    exerciseIds: ['dom.manipulating.ex1'],
    quizId: 'dom.manipulating.quiz',
  },
  {
    id: 'dom.creating',
    moduleId: MODULE,
    slug: 'creating-and-removing-nodes',
    title: { bn: 'Element তৈরি ও মুছে ফেলা', en: 'Creating & Removing Nodes' },
    order: 3,
    difficulty: 'medium',
    estimatedMinutes: 20,
    content: {
      definition: {
        bn: 'document.createElement() দিয়ে নতুন element বানানো যায়, append()/prepend() দিয়ে পেজে যোগ করা যায়, আর remove() দিয়ে মুছে ফেলা যায়। এভাবে data থেকে গতিশীলভাবে (dynamically) list, card বা row তৈরি হয়।',
        en: 'document.createElement() builds a new element, append()/prepend() add it to the page, and remove() deletes it. This is how you dynamically build lists, cards or rows from data.',
      },
      motivation: {
        bn: 'API থেকে আসা data দিয়ে UI বানানোর মূল কৌশল এটাই। পরে React এই কাজটাই আপনার হয়ে করে দেয় — কিন্তু ভেতরে কী ঘটছে তা জানলে React অনেক সহজ মনে হবে।',
        en: 'This is the core technique for building UI from data that comes from an API. Later, React does exactly this for you — but knowing what happens underneath makes React much easier.',
      },
      analogy: {
        bn: 'createElement হলো কারখানায় নতুন একটা ইট বানানো, append হলো সেই ইট দেয়ালে বসানো। শুধু বানালেই চলবে না, বসাতেও হবে — নইলে পেজে দেখা যাবে না।',
        en: 'createElement is making a new brick in a factory; append is placing that brick in the wall. Making it is not enough — you must place it, otherwise it never shows on the page.',
      },
      syntax: [
        'const li = document.createElement("li");',
        'li.textContent = "নতুন আইটেম";',
        'list.append(li);     // শেষে যোগ / add at the end',
        'list.prepend(li);    // শুরুতে যোগ / add at the start',
        'li.remove();         // মুছে ফেলা / remove',
      ].join('\n'),
      basicExample: [
        '<ul id="list"></ul>',
        '',
        '<script>',
        '  const list = document.querySelector("#list");',
        '  const fruits = ["আম", "জাম", "কাঁঠাল"];',
        '  fruits.forEach((name) => {',
        '    const li = document.createElement("li");',
        '    li.textContent = name;',
        '    list.append(li);',
        '  });',
        '</script>',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'createElement করে element-টি কোথাও append করতে ভুলে যাওয়া — তখন element মেমরিতে তৈরি হয় কিন্তু পেজে দেখা যায় না।',
          en: 'Creating an element but forgetting to append it anywhere — it exists in memory but never appears on the page.',
        },
        {
          bn: 'বড় list-এ প্রতি iteration-এ একবার করে append করা — অনেক item হলে DocumentFragment ব্যবহার করলে performance ভালো হয়।',
          en: 'Appending once per iteration for a large list — with many items, using a DocumentFragment is better for performance.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'dom.creating.quiz',
  },
  {
    id: 'dom.events',
    moduleId: MODULE,
    slug: 'handling-events',
    title: { bn: 'Event হ্যান্ডল করা', en: 'Handling Events' },
    order: 4,
    difficulty: 'medium',
    estimatedMinutes: 22,
    content: {
      definition: {
        bn: 'Event হলো পেজে ঘটা কোনো ঘটনা — click, input, submit, keydown ইত্যাদি। addEventListener() দিয়ে আপনি একটি element-এ "এই ঘটনা ঘটলে এই function চালাও" বলে দেন। ওই function-কে event handler বলে।',
        en: 'An event is something that happens on the page — click, input, submit, keydown and so on. With addEventListener() you tell an element "when this happens, run this function". That function is called an event handler.',
      },
      motivation: {
        bn: 'Event ছাড়া পেজ সম্পূর্ণ নিষ্ক্রিয়। ব্যবহারকারীর প্রতিটি interaction — form জমা, search box-এ টাইপ, menu খোলা — event দিয়েই শোনা হয়। এটাই "interactive web"-এর হৃদয়।',
        en: 'Without events a page is completely passive. Every user interaction — submitting a form, typing in a search box, opening a menu — is heard through events. This is the heart of the "interactive web".',
      },
      analogy: {
        bn: 'addEventListener হলো দরজায় একটা কলিং বেল লাগানো: কেউ বেল চাপলে (event) আপনি দরজা খোলেন (handler)। বেল না লাগালে কেউ এলেও আপনি জানবেন না।',
        en: 'addEventListener is like installing a doorbell: when someone presses it (the event) you open the door (the handler). Without the bell, you never know anyone arrived.',
      },
      syntax: [
        'el.addEventListener("click", (event) => {',
        '  console.log("clicked", event.target);',
        '});',
        '',
        'form.addEventListener("submit", (event) => {',
        '  event.preventDefault(); // পেজ reload আটকানো / stop page reload',
        '});',
      ].join('\n'),
      basicExample: [
        '<button id="counter">চাপুন: 0</button>',
        '',
        '<script>',
        '  const btn = document.querySelector("#counter");',
        '  let count = 0;',
        '  btn.addEventListener("click", () => {',
        '    count++;',
        '    btn.textContent = `চাপুন: ${count}`;',
        '  });',
        '</script>',
      ].join('\n'),
      practicalExample: [
        '// event object থেকে input-এর বর্তমান মান পড়া:',
        'const search = document.querySelector("#search");',
        'search.addEventListener("input", (event) => {',
        '  console.log(event.target.value);',
        '});',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'handler-এ function call করে বসানো: addEventListener("click", handleClick()) ভুল — এটি সাথে সাথে চলে যায়। সঠিক: addEventListener("click", handleClick) (বন্ধনী ছাড়া)।',
          en: 'Calling the function when attaching: addEventListener("click", handleClick()) is wrong — it runs immediately. Correct: addEventListener("click", handleClick) (no parentheses).',
        },
        {
          bn: 'form submit-এ event.preventDefault() না দেওয়া — তখন পেজ reload হয়ে JavaScript-এর কাজ হারিয়ে যায়।',
          en: 'Forgetting event.preventDefault() on form submit — the page reloads and your JavaScript work is lost.',
        },
      ],
    },
    exerciseIds: ['dom.events.ex1'],
    quizId: 'dom.events.quiz',
  },
  {
    id: 'dom.delegation',
    moduleId: MODULE,
    slug: 'event-delegation-and-bubbling',
    title: { bn: 'Event Delegation ও Bubbling', en: 'Event Delegation & Bubbling' },
    order: 5,
    difficulty: 'hard',
    estimatedMinutes: 20,
    content: {
      definition: {
        bn: 'Event bubbling মানে কোনো element-এ event ঘটলে সেটি উপরের parent-দের দিকে ধাপে ধাপে ছড়িয়ে যায়। এই আচরণ কাজে লাগিয়ে একটিমাত্র parent-এ listener বসিয়ে অনেক child-এর event সামলানোকে event delegation বলে।',
        en: 'Event bubbling means that when an event happens on an element, it propagates step by step up to its parents. Event delegation uses this behavior to handle many children’s events with a single listener placed on a parent.',
      },
      motivation: {
        bn: 'ধরুন ১০০টি list item — প্রতিটায় আলাদা listener বসানো অপচয়, আর নতুন item যোগ হলে আবার listener লাগাতে হয়। Delegation দিয়ে একটিমাত্র listener দিয়েই সব, এমনকি ভবিষ্যতে যোগ হওয়া item-ও, সামলানো যায়।',
        en: 'Imagine 100 list items — attaching a separate listener to each is wasteful, and newly added items need listeners again. With delegation a single listener handles them all, even items added in the future.',
      },
      analogy: {
        bn: 'একটি অফিসে প্রতিটি কর্মীর আলাদা রিসেপশনিস্ট না রেখে একটিমাত্র সামনের ডেস্ক রাখা — যে-ই আসুক, সামনের ডেস্কই জিজ্ঞেস করে "কার কাছে এসেছেন?" (event.target) এবং সঠিক জায়গায় পাঠায়।',
        en: 'Instead of one receptionist per employee, an office keeps a single front desk — whoever arrives, the front desk asks "who are you here for?" (event.target) and routes them correctly.',
      },
      syntax: [
        'list.addEventListener("click", (event) => {',
        '  // শুধু li-তে click হলে কাজ করো / act only when an li was clicked',
        '  if (event.target.matches("li")) {',
        '    console.log("clicked item:", event.target.textContent);',
        '  }',
        '});',
      ].join('\n'),
      basicExample: [
        '<ul id="todos">',
        '  <li>পড়া</li>',
        '  <li>কোড</li>',
        '</ul>',
        '',
        '<script>',
        '  const todos = document.querySelector("#todos");',
        '  todos.addEventListener("click", (event) => {',
        '    if (event.target.tagName === "LI") {',
        '      event.target.classList.toggle("done");',
        '    }',
        '  });',
        '</script>',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'event.target আর event.currentTarget গুলিয়ে ফেলা: target হলো যেখানে আসলে click হয়েছে, currentTarget হলো যেখানে listener বসানো (parent)।',
          en: 'Confusing event.target with event.currentTarget: target is where the click actually happened, currentTarget is where the listener is attached (the parent).',
        },
        {
          bn: 'delegation-এ child চেক না করা — তখন parent-এর ফাঁকা জায়গায় click করলেও handler চলে যায়। তাই event.target.matches()/tagName দিয়ে যাচাই করুন।',
          en: 'Not checking the child in delegation — then clicking empty parent space also fires the handler. Verify with event.target.matches()/tagName.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'dom.delegation.quiz',
  },
];

export const domExercises: Exercise[] = [
  {
    id: 'dom.selecting.ex1',
    lessonId: 'dom.selecting',
    type: 'fix_the_bug',
    prompt: {
      bn: 'নিচের selector-টি id "title" খুঁজে পাচ্ছে না, null ফেরত দিচ্ছে। ঠিক করুন।',
      en: 'The selector below cannot find the id "title" and returns null. Fix it.',
    },
    starterCode: 'const heading = document.querySelector("title");',
    solution: 'const heading = document.querySelector("#title");',
    hints: [
      { bn: 'id দিয়ে খুঁজতে selector-এ একটি বিশেষ চিহ্ন দরকার।', en: 'Selecting by id needs a special character in the selector.' },
      { bn: 'id-র আগে "#" বসান।', en: 'Put a "#" before the id.' },
    ],
    difficulty: 'easy',
  },
  {
    id: 'dom.manipulating.ex1',
    lessonId: 'dom.manipulating',
    type: 'fix_the_bug',
    prompt: {
      bn: 'এই কোড paragraph-এর লেখা বদলানোর কথা, কিন্তু ভুল property ব্যবহার করছে। সঠিক property দিন।',
      en: 'This code should change the paragraph’s text, but it uses the wrong property. Use the correct one.',
    },
    starterCode: ['const p = document.querySelector("#msg");', 'p.text = "সম্পন্ন";'].join('\n'),
    solution: ['const p = document.querySelector("#msg");', 'p.textContent = "সম্পন্ন";'].join('\n'),
    hints: [
      { bn: 'element-এর ভেতরের লেখা পড়তে/লিখতে একটি নির্দিষ্ট property আছে।', en: 'There is a specific property to read/write an element’s text.' },
      { bn: 'নিরাপদ উপায় হলো textContent।', en: 'The safe option is textContent.' },
    ],
    difficulty: 'easy',
  },
  {
    id: 'dom.events.ex1',
    lessonId: 'dom.events',
    type: 'fix_the_bug',
    prompt: {
      bn: 'button-এ click listener বসানো হয়েছে, কিন্তু handler সাথে সাথেই চলে যাচ্ছে, click-এ নয়। ঠিক করুন।',
      en: 'A click listener is attached to the button, but the handler runs immediately instead of on click. Fix it.',
    },
    starterCode: [
      'function greet() { alert("Hi"); }',
      'btn.addEventListener("click", greet());',
    ].join('\n'),
    solution: [
      'function greet() { alert("Hi"); }',
      'btn.addEventListener("click", greet);',
    ].join('\n'),
    hints: [
      { bn: 'function-এর নামের পরে () দিলে সেটি তখনই চলে যায়।', en: 'Adding () after a function name calls it right away.' },
      { bn: 'শুধু reference পাঠান — বন্ধনী বাদ দিন।', en: 'Pass just the reference — drop the parentheses.' },
    ],
    difficulty: 'medium',
  },
];

export const domQuizzes: Quiz[] = [
  {
    id: 'dom.what-is-dom.quiz',
    lessonId: 'dom.what-is-dom',
    questions: [
      {
        id: 'dom.what-is-dom.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'DOM আসলে কী?', en: 'What is the DOM, really?' },
        options: [
          { bn: 'একটি CSS framework', en: 'A CSS framework' },
          { bn: 'HTML পেজের live, tree-আকৃতির object উপস্থাপনা', en: 'A live, tree-shaped object representation of the HTML page' },
          { bn: 'একটি database', en: 'A database' },
          { bn: 'একটি JavaScript library', en: 'A JavaScript library' },
        ],
        answer: 1,
        explanation: {
          bn: 'DOM হলো browser-এর তৈরি করা live object tree, যা JavaScript পড়তে ও বদলাতে পারে।',
          en: 'The DOM is the live object tree the browser builds, which JavaScript can read and change.',
        },
        difficulty: 'easy',
      },
      {
        id: 'dom.what-is-dom.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'JavaScript দিয়ে DOM বদলালে মূল .html ফাইলটিও বদলে যায়।', en: 'Changing the DOM with JavaScript also edits the original .html file.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: false,
        explanation: {
          bn: 'শুধু browser-এর live DOM বদলায়; মূল source ফাইল অপরিবর্তিত থাকে।',
          en: 'Only the browser’s live DOM changes; the original source file stays untouched.',
        },
        difficulty: 'easy',
      },
    ],
  },
  {
    id: 'dom.selecting.quiz',
    lessonId: 'dom.selecting',
    questions: [
      {
        id: 'dom.selecting.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'class "card"-এর সব element পেতে কোনটি ব্যবহার করবেন?', en: 'Which do you use to get all elements with class "card"?' },
        options: [
          { bn: 'document.querySelector(".card")', en: 'document.querySelector(".card")' },
          { bn: 'document.querySelectorAll(".card")', en: 'document.querySelectorAll(".card")' },
          { bn: 'document.getElementById(".card")', en: 'document.getElementById(".card")' },
          { bn: 'document.querySelector("#card")', en: 'document.querySelector("#card")' },
        ],
        answer: 1,
        explanation: {
          bn: 'querySelectorAll সব মিলে যাওয়া element-এর একটি NodeList ফেরত দেয়; querySelector শুধু প্রথমটি দেয়।',
          en: 'querySelectorAll returns a NodeList of all matches; querySelector returns only the first.',
        },
        difficulty: 'easy',
      },
      {
        id: 'dom.selecting.quiz.q2',
        type: 'fill_in_the_blank',
        prompt: { bn: 'id "menu" খুঁজতে querySelector-এ কোন চিহ্ন id-র আগে দিতে হবে? (শুধু চিহ্নটি লিখুন)', en: 'Which symbol goes before an id in querySelector to find id "menu"? (symbol only)' },
        options: [],
        answer: '#',
        explanation: {
          bn: 'CSS-এর মতোই id-র আগে "#" দিতে হয়: querySelector("#menu")।',
          en: 'Just like CSS, an id is prefixed with "#": querySelector("#menu").',
        },
        difficulty: 'easy',
      },
    ],
  },
  {
    id: 'dom.manipulating.quiz',
    lessonId: 'dom.manipulating',
    questions: [
      {
        id: 'dom.manipulating.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'ব্যবহারকারীর টাইপ করা লেখা নিরাপদভাবে দেখাতে কোনটি সবচেয়ে ভালো?', en: 'What is best for safely displaying text a user typed?' },
        options: [
          { bn: 'innerHTML', en: 'innerHTML' },
          { bn: 'textContent', en: 'textContent' },
          { bn: 'outerHTML', en: 'outerHTML' },
          { bn: 'document.write', en: 'document.write' },
        ],
        answer: 1,
        explanation: {
          bn: 'textContent লেখাকে plain text হিসেবে বসায়, তাই XSS-এর ঝুঁকি থাকে না।',
          en: 'textContent inserts the value as plain text, so there is no XSS risk.',
        },
        difficulty: 'medium',
      },
      {
        id: 'dom.manipulating.quiz.q2',
        type: 'multiple_choice',
        prompt: { bn: 'একটি class থাকলে সরাও, না থাকলে যোগ করো — কোন method?', en: 'Add a class if absent, remove it if present — which method?' },
        options: [
          { bn: 'classList.add', en: 'classList.add' },
          { bn: 'classList.remove', en: 'classList.remove' },
          { bn: 'classList.toggle', en: 'classList.toggle' },
          { bn: 'classList.contains', en: 'classList.contains' },
        ],
        answer: 2,
        explanation: {
          bn: 'classList.toggle থাকলে সরায়, না থাকলে যোগ করে — toggle feature-এর জন্য আদর্শ।',
          en: 'classList.toggle removes the class if present and adds it if absent — ideal for toggle features.',
        },
        difficulty: 'medium',
      },
    ],
  },
  {
    id: 'dom.creating.quiz',
    lessonId: 'dom.creating',
    questions: [
      {
        id: 'dom.creating.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'createElement দিয়ে বানানো element পেজে দেখাতে এরপর কী করতে হয়?', en: 'After createElement, what must you do to show the element on the page?' },
        options: [
          { bn: 'কিছুই না, এটি নিজে থেকেই দেখা যায়', en: 'Nothing, it appears on its own' },
          { bn: 'একটি parent-এ append/prepend করতে হয়', en: 'append/prepend it to a parent' },
          { bn: 'পেজ reload করতে হয়', en: 'Reload the page' },
          { bn: 'console.log করতে হয়', en: 'console.log it' },
        ],
        answer: 1,
        explanation: {
          bn: 'createElement শুধু element বানায়; দেখাতে হলে append/prepend দিয়ে DOM tree-তে যোগ করতে হয়।',
          en: 'createElement only builds the element; to display it you must add it to the DOM tree with append/prepend.',
        },
        difficulty: 'medium',
      },
    ],
  },
  {
    id: 'dom.events.quiz',
    lessonId: 'dom.events',
    questions: [
      {
        id: 'dom.events.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'click-এ handleClick চালাতে কোনটি সঠিক?', en: 'Which correctly runs handleClick on click?' },
        options: [
          { bn: 'el.addEventListener("click", handleClick())', en: 'el.addEventListener("click", handleClick())' },
          { bn: 'el.addEventListener("click", handleClick)', en: 'el.addEventListener("click", handleClick)' },
          { bn: 'el.addEventListener(handleClick, "click")', en: 'el.addEventListener(handleClick, "click")' },
          { bn: 'el.onclick = handleClick()', en: 'el.onclick = handleClick()' },
        ],
        answer: 1,
        explanation: {
          bn: 'function-এর reference পাঠাতে হয় (বন্ধনী ছাড়া); বন্ধনী দিলে এটি তখনই চলে যায়।',
          en: 'You pass the function reference (no parentheses); with parentheses it runs immediately.',
        },
        difficulty: 'medium',
      },
      {
        id: 'dom.events.quiz.q2',
        type: 'fill_in_the_blank',
        prompt: { bn: 'form submit-এ পেজ reload আটকাতে event-এর কোন method ডাকবেন? (শুধু নাম)', en: 'Which event method stops a form submit from reloading the page? (name only)' },
        options: [],
        answer: 'preventDefault',
        explanation: {
          bn: 'event.preventDefault() browser-এর ডিফল্ট আচরণ (reload) বন্ধ করে।',
          en: 'event.preventDefault() stops the browser’s default behavior (the reload).',
        },
        difficulty: 'medium',
      },
    ],
  },
  {
    id: 'dom.delegation.quiz',
    lessonId: 'dom.delegation',
    questions: [
      {
        id: 'dom.delegation.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'Event delegation-এর মূল সুবিধা কী?', en: 'What is the main benefit of event delegation?' },
        options: [
          { bn: 'প্রতিটি child-এ আলাদা listener লাগে', en: 'It needs a separate listener on every child' },
          { bn: 'একটি parent listener দিয়ে অনেক (ও ভবিষ্যতের) child সামলানো যায়', en: 'One parent listener handles many (and future) children' },
          { bn: 'এটি CSS দ্রুত করে', en: 'It makes CSS faster' },
          { bn: 'এটি event বন্ধ করে দেয়', en: 'It disables events' },
        ],
        answer: 1,
        explanation: {
          bn: 'bubbling-এর কারণে parent-এ বসানো একটি listener সব child, এমনকি পরে যোগ হওয়া child-ও সামলায়।',
          en: 'Thanks to bubbling, a single listener on the parent handles all children, even ones added later.',
        },
        difficulty: 'hard',
      },
      {
        id: 'dom.delegation.quiz.q2',
        type: 'multiple_choice',
        prompt: { bn: 'event.target আসলে কোনটি নির্দেশ করে?', en: 'What does event.target actually refer to?' },
        options: [
          { bn: 'যে element-এ listener বসানো হয়েছে', en: 'The element the listener is attached to' },
          { bn: 'যে element-এ আসলে ঘটনাটি ঘটেছে', en: 'The element where the event actually happened' },
          { bn: 'সবসময় document', en: 'Always the document' },
          { bn: 'parent element', en: 'The parent element' },
        ],
        answer: 1,
        explanation: {
          bn: 'event.target হলো প্রকৃত উৎস element; listener যেখানে বসানো সেটি event.currentTarget।',
          en: 'event.target is the actual source element; where the listener sits is event.currentTarget.',
        },
        difficulty: 'hard',
      },
    ],
  },
];
