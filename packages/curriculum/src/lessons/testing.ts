import type { Exercise, Lesson, Quiz } from '@devora/shared';

const MODULE = 'testing';

/**
 * Level 23 — Testing (skill: quality).
 *
 * Prerequisites: Levels 20-22 (Backend, Database, Full-Stack Architecture).
 * Covers why we test, the test pyramid (unit/integration/e2e), the anatomy of a
 * test (arrange-act-assert), what to test (behaviour over implementation),
 * testing async code and mocking dependencies, testing UI components, and
 * testing pitfalls (flaky tests, coverage obsession, testing internals).
 *
 * Accuracy notes: examples use Vitest (describe/it/expect/vi) for logic and
 * React Native Testing Library (render/screen/fireEvent/waitFor) for component
 * tests — the exact tools this project uses (vitest for workspace logic,
 * jest-expo + RNTL for mobile screens). Framework APIs are labelled.
 *
 * Natural Bangla; technical terms (test, unit test, integration, e2e, assert,
 * mock, coverage, flaky, arrange-act-assert) stay in English.
 */
export const testingLessons: Lesson[] = [
  {
    id: 'test.whatis',
    moduleId: MODULE,
    slug: 'why-we-write-tests',
    title: { bn: 'কেন আমরা Test লিখি', en: 'Why We Write Tests' },
    order: 0,
    difficulty: 'medium',
    estimatedMinutes: 18,
    content: {
      definition: {
        bn: 'automated test হলো এমন কোড যা আপনার অন্য কোড সঠিকভাবে কাজ করছে কি না তা স্বয়ংক্রিয়ভাবে যাচাই করে। test একটি নির্দিষ্ট input দিয়ে কোড চালায় এবং প্রত্যাশিত ফলাফলের সঙ্গে মেলায় (assert) — মিললে pass, না মিললে fail। এটি নিয়মিত চালিয়ে দ্রুত নিশ্চিত হওয়া যায় যে পরিবর্তন কিছু ভাঙেনি।',
        en: 'An automated test is code that automatically checks whether your other code works correctly. A test runs the code with a specific input and compares the result to what is expected (asserts) — pass if it matches, fail if not. Running them regularly quickly confirms that a change did not break anything.',
      },
      motivation: {
        bn: 'হাতে হাতে প্রতিবার সব feature পরীক্ষা করা ধীর, ক্লান্তিকর ও অনির্ভরযোগ্য — বড় অ্যাপে অসম্ভব। test একবার লিখলে তা বারবার সেকেন্ডে চলে, regression (আগের কাজ করা জিনিস ভেঙে যাওয়া) ধরে, এবং নির্ভয়ে refactor/পরিবর্তন করতে দেয়। এই প্রজেক্টের verify gate-এ test বাধ্যতামূলক।',
        en: 'Manually checking every feature each time is slow, tedious and unreliable — impossible in a big app. A test written once runs repeatedly in seconds, catches regressions (previously working things breaking), and lets you refactor/change fearlessly. In this project’s verify gate, tests are mandatory.',
      },
      analogy: {
        bn: 'test হলো বাড়ি তৈরির সময় প্রতিটি ধাপে করা পরিদর্শন: ভিত, দেয়াল, বিদ্যুৎ — প্রতিটি আলাদাভাবে যাচাই করা হয়। পরে কোনো দেয়াল সরালে পরিদর্শন আবার চালিয়ে দ্রুত জানা যায় কিছু দুর্বল হয়ে গেল কি না।',
        en: 'A test is like the inspections done at each stage of building a house: foundation, walls, wiring — each is checked separately. Later, if you move a wall, re-running the inspections quickly tells you whether something became weak.',
      },
      syntax: [
        '// একটি test: চালাও (act) → প্রত্যাশা মেলাও (assert)',
        'import { describe, it, expect } from "vitest";',
        '',
        'it("adds two numbers", () => {',
        '  expect(add(2, 3)).toBe(5);  // না মিললে test fail',
        '});',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'test-কে "সময় নষ্ট" ভাবা এবং শুধু হাতে যাচাইয়ের উপর নির্ভর করা। হাতে যাচাই regression ধরতে পারে না; automated test বারবার, নির্ভরযোগ্যভাবে করে।',
          en: 'Treating tests as "wasted time" and relying only on manual checking. Manual checks miss regressions; automated tests do it repeatedly and reliably.',
        },
        {
          bn: 'ধরে নেওয়া test থাকা মানেই কোড নিখুঁত। test শুধু যা আপনি যাচাই করেছেন তা নিশ্চিত করে; ভালো test কী যাচাই করা হচ্ছে তার উপর নির্ভর করে।',
          en: 'Assuming having tests means the code is flawless. Tests only confirm what you checked; good testing depends on what is being verified.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'test.whatis.quiz',
  },
  {
    id: 'test.types',
    moduleId: MODULE,
    slug: 'unit-integration-and-e2e',
    title: { bn: 'Unit, Integration ও E2E', en: 'Unit, Integration and E2E' },
    order: 1,
    difficulty: 'hard',
    estimatedMinutes: 24,
    content: {
      definition: {
        bn: 'test-এর কয়েকটি স্তর আছে: unit test একটিমাত্র ছোট অংশ (function/component) আলাদাভাবে পরীক্ষা করে — দ্রুত ও অনেক; integration test একাধিক অংশ একসাথে কাজ করছে কি না দেখে (যেমন service + database); end-to-end (e2e) test পুরো অ্যাপকে user-এর মতো চালিয়ে দেখে — ধীর ও কম। সাধারণ নিয়ম: অনেক unit, কিছু integration, অল্প e2e (test pyramid)।',
        en: 'Tests come in layers: a unit test checks one small piece (a function/component) in isolation — fast and many; an integration test checks several pieces working together (e.g. a service + database); an end-to-end (e2e) test drives the whole app like a user — slow and few. The rule of thumb: many unit, some integration, few e2e (the test pyramid).',
      },
      motivation: {
        bn: 'সব test e2e বানালে test-suite ধীর, ভঙ্গুর ও ব্যয়বহুল হয়; সব unit হলে অংশগুলোর একসঙ্গে কাজ করা যাচাই হয় না। সঠিক ভারসাম্য দ্রুত feedback (unit) ও বাস্তব আস্থা (integration/e2e) দুটোই দেয়।',
        en: 'Making all tests e2e makes the suite slow, brittle and expensive; making all of them unit never verifies the pieces working together. The right balance gives both fast feedback (unit) and real confidence (integration/e2e).',
      },
      analogy: {
        bn: 'এটি গাড়ি পরীক্ষার মতো: আলাদা করে প্রতিটি যন্ত্রাংশ যাচাই (unit), এরপর ইঞ্জিন+গিয়ার একসাথে (integration), শেষে পুরো গাড়ি রাস্তায় চালিয়ে (e2e)। প্রতিটি স্তরের আলাদা মূল্য আছে, কিন্তু রাস্তায় চালানো সবচেয়ে ধীর ও ব্যয়বহুল।',
        en: 'It is like testing a car: checking each part separately (unit), then the engine + gearbox together (integration), and finally driving the whole car on the road (e2e). Each level has its own value, but the road test is the slowest and most expensive.',
      },
      syntax: [
        '// unit: একটি pure function আলাদাভাবে',
        'expect(formatPrice(1000)).toBe("1,000");',
        '',
        '// integration: service + (in-memory) repository একসাথে',
        'const created = await usersService.create(validInput);',
        'expect(await repo.findById(created.id)).toBeTruthy();',
        '',
        '// e2e: পুরো অ্যাপ user-এর মতো (ধীর, কম)',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'সব কিছু e2e test দিয়ে ঢাকার চেষ্টা। এগুলো ধীর ও flaky হয়; বেশিরভাগ যুক্তি দ্রুত unit test-এ যাচাই করুন।',
          en: 'Trying to cover everything with e2e tests. They are slow and flaky; verify most logic with fast unit tests.',
        },
        {
          bn: 'শুধু unit test লিখে অংশগুলোর মধ্যে সংযোগ (integration) কখনো যাচাই না করা, ফলে "প্রতিটি অংশ ঠিক কিন্তু একসাথে ভাঙা" থেকে যায়।',
          en: 'Writing only unit tests and never checking the connections between parts (integration), leaving "each part fine but broken together".',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'test.types.quiz',
  },
  {
    id: 'test.anatomy',
    moduleId: MODULE,
    slug: 'anatomy-of-a-test',
    title: { bn: 'একটি Test-এর গঠন', en: 'Anatomy of a Test' },
    order: 2,
    difficulty: 'hard',
    estimatedMinutes: 22,
    content: {
      definition: {
        bn: 'একটি সুগঠিত test তিন ধাপে চলে — Arrange (প্রয়োজনীয় ডেটা/অবস্থা প্রস্তুত), Act (পরীক্ষাধীন কোডটি চালানো), Assert (ফলাফল প্রত্যাশার সঙ্গে মেলানো)। describe দিয়ে সম্পর্কিত test দল করা হয়, it/test দিয়ে একটি একক আচরণ বর্ণনা করা হয়, আর expect(...) দিয়ে assertion লেখা হয়। প্রতিটি test-এ অন্তত একটি assert থাকতেই হবে।',
        en: 'A well-structured test runs in three steps — Arrange (prepare the needed data/state), Act (run the code under test), Assert (compare the result to expectation). describe groups related tests, it/test describes a single behaviour, and expect(...) writes the assertion. Every test must have at least one assert.',
      },
      motivation: {
        bn: 'Arrange-Act-Assert কাঠামো test-কে পাঠযোগ্য ও উদ্দেশ্য-স্পষ্ট করে — পরে যে কেউ দেখে বুঝবে কী যাচাই হচ্ছে। assertion ছাড়া test সবসময় "pass" দেখায় কিন্তু আসলে কিছুই যাচাই করে না — এটি একটি বিপজ্জনক মিথ্যা আস্থা।',
        en: 'The Arrange-Act-Assert structure makes a test readable and purpose-clear — anyone reading it later understands what is being checked. A test without an assertion always shows "pass" but actually verifies nothing — a dangerous false confidence.',
      },
      analogy: {
        bn: 'এটি একটি রান্নার রেসিপি-পরীক্ষার মতো: উপকরণ জোগাড় (Arrange), রান্না করা (Act), তারপর স্বাদ চেখে ঠিক হয়েছে কি না বলা (Assert)। স্বাদ না চাখলে আপনি রান্না করেছেন ঠিকই, কিন্তু যাচাই করেননি কিছুই।',
        en: 'It is like testing a recipe: gather ingredients (Arrange), cook (Act), then taste to judge if it is right (Assert). If you never taste, you did cook — but verified nothing.',
      },
      syntax: [
        'import { describe, it, expect } from "vitest";',
        '',
        'describe("cart", () => {',
        '  it("sums item prices", () => {',
        '    const cart = new Cart();          // Arrange',
        '    cart.add({ price: 100 });',
        '    const total = cart.total();       // Act',
        '    expect(total).toBe(100);          // Assert',
        '  });',
        '});',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'assertion ছাড়া test লেখা (শুধু কোড চালানো)। এটি সবসময় pass করে কিন্তু কিছুই যাচাই করে না; প্রতিটি test-এ expect(...) রাখুন।',
          en: 'Writing a test with no assertion (just running the code). It always passes but verifies nothing; put an expect(...) in every test.',
        },
        {
          bn: 'একটি test-এ বহু অসম্পর্কিত জিনিস যাচাই করা। fail হলে কোনটি ভাঙল বোঝা কঠিন; প্রতিটি test একটি স্পষ্ট আচরণে কেন্দ্রীভূত রাখুন।',
          en: 'Checking many unrelated things in one test. On failure it is hard to tell what broke; keep each test focused on one clear behaviour.',
        },
      ],
    },
    exerciseIds: ['test.anatomy.ex1'],
    quizId: 'test.anatomy.quiz',
  },
  {
    id: 'test.whattotest',
    moduleId: MODULE,
    slug: 'test-behaviour-not-implementation',
    title: { bn: 'Behaviour যাচাই করুন, Implementation নয়', en: 'Test Behaviour, Not Implementation' },
    order: 3,
    difficulty: 'hard',
    estimatedMinutes: 24,
    content: {
      definition: {
        bn: 'ভালো test যাচাই করে কোড কী করে (behaviour / বাইরের ফলাফল), কীভাবে করে (implementation / অভ্যন্তরীণ বিবরণ) তা নয়। অর্থাৎ ইনপুট দিলে প্রত্যাশিত আউটপুট/প্রভাব আসে কি না দেখুন — কোন private variable কীভাবে বদলায় তা নয়। পাশাপাশি edge case (খালি, শূন্য, negative, সীমা, ভুল input) যাচাই করাই আসল মান।',
        en: 'A good test verifies what the code does (behaviour / the external result), not how it does it (implementation / internal details). That is, check that a given input produces the expected output/effect — not how some private variable changes. Equally valuable is testing edge cases (empty, zero, negative, limits, bad input).',
      },
      motivation: {
        bn: 'implementation-এর সাথে বাঁধা test প্রতিবার refactor-এ ভেঙে পড়ে, যদিও আচরণ ঠিকই আছে — ফলে test বিরক্তিকর ও অকার্যকর হয়ে যায়। behaviour-কেন্দ্রিক test refactor-এ টিকে থাকে এবং আসল bug ধরে। আর বেশিরভাগ bug happy-path নয়, edge case-এ লুকিয়ে থাকে।',
        en: 'Tests tied to implementation break on every refactor even though the behaviour is unchanged — making tests annoying and useless. Behaviour-focused tests survive refactors and catch real bugs. And most bugs hide not in the happy path but in edge cases.',
      },
      analogy: {
        bn: 'এটি একজন রাঁধুনিকে পরীক্ষার মতো: আপনি দেখবেন শেষ খাবারটি সুস্বাদু হলো কি না (behaviour), তিনি বাঁ হাতে না ডান হাতে নাড়লেন তা নয় (implementation)। তিনি কৌশল বদলালেও খাবার ভালো থাকলে পরীক্ষা পাস।',
        en: 'It is like testing a cook: you judge whether the final dish is delicious (behaviour), not whether they stirred with the left or right hand (implementation). If they change technique but the dish stays good, the test passes.',
      },
      syntax: [
        '// ✅ behaviour: input → প্রত্যাশিত output, + edge cases',
        'expect(discount(100, 0.2)).toBe(80);',
        'expect(discount(0, 0.2)).toBe(0);     // edge: শূন্য',
        'expect(() => discount(100, 2)).toThrow(); // edge: অবৈধ হার',
        '',
        '// ❌ implementation: private field কীভাবে বদলাল তা যাচাই',
        '// expect(obj._internalCounter).toBe(3);  // refactor-এ ভাঙবে',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'অভ্যন্তরীণ (private) বিবরণ যাচাই করা — যেমন কোন function কতবার ডাকা হলো বা private state। এরা refactor-এ ভাঙে; বাইরের আচরণ/ফলাফল যাচাই করুন।',
          en: 'Testing internal (private) details — like how many times a function was called or private state. These break on refactor; test the external behaviour/result.',
        },
        {
          bn: 'শুধু happy path যাচাই করা, edge case (খালি/শূন্য/negative/সীমা/ভুল input) উপেক্ষা করা — যেখানে বেশিরভাগ bug থাকে।',
          en: 'Testing only the happy path and ignoring edge cases (empty/zero/negative/limits/bad input) — where most bugs live.',
        },
      ],
    },
    exerciseIds: ['test.whattotest.ex1'],
    quizId: 'test.whattotest.quiz',
  },
  {
    id: 'test.async',
    moduleId: MODULE,
    slug: 'testing-async-and-mocking',
    title: { bn: 'Async Test ও Mocking', en: 'Testing Async and Mocking' },
    order: 4,
    difficulty: 'hard',
    estimatedMinutes: 26,
    content: {
      definition: {
        bn: 'async কোড (Promise/await) test করতে test function-কে async করে ফলাফল await করতে হয় — না হলে test assertion-এর আগেই শেষ হয়ে ভুলভাবে pass করে। বাইরের নির্ভরতা (network, database, time) mock করা হয়: একটি নকল, নিয়ন্ত্রিত সংস্করণ দিয়ে প্রতিস্থাপন (vi.fn / vi.mock) — যাতে test দ্রুত, নির্ধারক (deterministic) ও বিচ্ছিন্ন থাকে।',
        en: 'To test async code (Promise/await), the test function must be async and must await the result — otherwise the test finishes before the assertion and wrongly passes. External dependencies (network, database, time) are mocked: replaced with a fake, controlled version (vi.fn / vi.mock) — so the test stays fast, deterministic and isolated.',
      },
      motivation: {
        bn: 'await ভুলে গেলে test আসলে কিছু যাচাই না করেই সবুজ দেখায় — একটি নীরব, বিপজ্জনক ত্রুটি। আর সত্যিকারের network/database-এর উপর test চালালে তা ধীর, অনির্ভরযোগ্য (flaky) ও বাইরের অবস্থার উপর নির্ভরশীল হয়। mock এই নির্ভরতা নিয়ন্ত্রণে এনে test নির্ভরযোগ্য করে।',
        en: 'Forgetting await makes a test show green without actually verifying anything — a silent, dangerous defect. And running tests against a real network/database makes them slow, unreliable (flaky) and dependent on external state. Mocking brings these dependencies under control to make tests reliable.',
      },
      analogy: {
        bn: 'async test await ছাড়া হলো কেক বানানোর মতো কিন্তু ওভেন থেকে বের হওয়ার আগেই "দারুণ হয়েছে" বলে ফেলা। আর mock হলো ফ্লাইট সিমুলেটর: আসল আকাশে ঝুঁকি না নিয়ে নিয়ন্ত্রিত পরিবেশে পাইলটকে যাচাই করা।',
        en: 'An async test without await is like baking a cake but declaring "it’s great" before it even leaves the oven. And a mock is like a flight simulator: verifying the pilot in a controlled setting without risking the real sky.',
      },
      syntax: [
        'import { it, expect, vi } from "vitest";',
        '',
        'it("fetches the user", async () => {',
        '  // mock: network-এর বদলে নিয়ন্ত্রিত নকল',
        '  const api = { getUser: vi.fn().mockResolvedValue({ id: "1" }) };',
        '  const user = await loadUser(api, "1"); // await আবশ্যক!',
        '  expect(user.id).toBe("1");',
        '  expect(api.getUser).toHaveBeenCalledWith("1");',
        '});',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'async test-এ await/return ভুলে যাওয়া। Promise নিষ্পন্ন হওয়ার আগেই test শেষ হয়ে ভুলভাবে pass করে; সবসময় async ফলাফল await করুন।',
          en: 'Forgetting await/return in an async test. The test ends before the Promise settles and wrongly passes; always await the async result.',
        },
        {
          bn: 'সত্যিকারের network/database/time-এর উপর নির্ভর করে test চালানো। এরা flaky ও ধীর; এই নির্ভরতা mock করুন।',
          en: 'Running tests that depend on the real network/database/time. These are flaky and slow; mock those dependencies.',
        },
      ],
    },
    exerciseIds: ['test.async.ex1'],
    quizId: 'test.async.quiz',
  },
  {
    id: 'test.components',
    moduleId: MODULE,
    slug: 'testing-ui-components',
    title: { bn: 'UI Component Test করা', en: 'Testing UI Components' },
    order: 5,
    difficulty: 'hard',
    estimatedMinutes: 26,
    content: {
      definition: {
        bn: 'UI component test করা হয় user-এর দৃষ্টিকোণ থেকে: component render করে, user যা দেখে/করে তা দিয়ে খোঁজা (text, accessibility role দিয়ে — class/internal state নয়), interaction ঘটানো (চাপা, টাইপ), এবং দৃশ্যমান ফলাফল assert করা। React Native-এ এটি React Native Testing Library (RNTL) দিয়ে করা হয়; async পরিবর্তনের জন্য findBy*/waitFor ব্যবহার হয়।',
        en: 'A UI component is tested from the user’s point of view: render the component, query the way a user sees/does things (by text, by accessibility role — not class/internal state), trigger interactions (press, type), and assert the visible result. In React Native this is done with React Native Testing Library (RNTL); async changes use findBy*/waitFor.',
      },
      motivation: {
        bn: 'user internal state দেখে না, তারা স্ক্রিনে কী আছে ও কী ঘটে তা দেখে। তাই accessibility role/text দিয়ে query করলে test একই সঙ্গে আচরণ যাচাই করে এবং accessibility-কেও উৎসাহিত করে। internal detail-এ বাঁধা test refactor-এ ভাঙে ও কম মূল্য দেয়।',
        en: 'Users do not see internal state; they see what is on the screen and what happens. Querying by accessibility role/text makes the test verify behaviour and encourage accessibility at once. Tests tied to internal details break on refactor and give little value.',
      },
      analogy: {
        bn: 'component test হলো একজন নতুন user-কে অ্যাপ হাতে দেওয়ার মতো: তিনি লেবেল দেখে বোতাম খোঁজেন, চাপেন, ফলাফল দেখেন। তিনি কোডের ভেতরের variable জানেন না — আর ভালো test-ও তাই, বাইরের অভিজ্ঞতাই যাচাই করে।',
        en: 'A component test is like handing the app to a fresh user: they find a button by its label, press it, and see the result. They do not know the internal variables — and a good test is the same, verifying the external experience.',
      },
      syntax: [
        'import { render, screen, fireEvent, waitFor } from "@testing-library/react-native";',
        '',
        'it("shows result after submit", async () => {',
        '  render(<LoginForm />);',
        '  fireEvent.changeText(screen.getByLabelText("Email"), "a@b.com");',
        '  fireEvent.press(screen.getByRole("button", { name: "Login" }));',
        '  // async আপডেটের জন্য findBy/waitFor',
        '  expect(await screen.findByText("Welcome")).toBeTruthy();',
        '});',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'component-এর internal state/props সরাসরি যাচাই করা, স্ক্রিনে দৃশ্যমান ফলাফল নয়। user যা দেখে (text/role) তা দিয়ে query ও assert করুন।',
          en: 'Checking the component’s internal state/props directly instead of the visible result on screen. Query and assert by what the user sees (text/role).',
        },
        {
          bn: 'async UI পরিবর্তনের জন্য waitFor/findBy না ব্যবহার করে সঙ্গে সঙ্গে assert করা — fail বা flaky হয়। পরিবর্তন প্রদর্শিত হওয়া পর্যন্ত অপেক্ষা করুন।',
          en: 'Asserting immediately for an async UI change instead of using waitFor/findBy — it fails or is flaky. Wait until the change appears.',
        },
      ],
    },
    exerciseIds: ['test.components.ex1'],
    quizId: 'test.components.quiz',
  },
  {
    id: 'test.pitfalls',
    moduleId: MODULE,
    slug: 'testing-pitfalls',
    title: { bn: 'Testing-এর ফাঁদ', en: 'Testing Pitfalls' },
    order: 6,
    difficulty: 'expert',
    estimatedMinutes: 22,
    content: {
      definition: {
        bn: 'test লেখার কিছু সাধারণ ফাঁদ: flaky test (কখনো pass, কখনো fail — সাধারণত timing/শেয়ারড state/বাইরের নির্ভরতার কারণে), coverage-obsession (১০০% coverage-কে লক্ষ্য ধরা যদিও তা মানের নিশ্চয়তা নয়), এবং অর্থহীন test (যা শুধু mock বা implementation পুনরাবৃত্তি করে)। লক্ষ্য হলো কম কিন্তু অর্থপূর্ণ, নির্ভরযোগ্য test।',
        en: 'Some common pitfalls: flaky tests (sometimes pass, sometimes fail — usually due to timing/shared state/external dependencies), coverage obsession (treating 100% coverage as the goal even though it is not a guarantee of quality), and meaningless tests (that merely re-state a mock or the implementation). The goal is fewer but meaningful, reliable tests.',
      },
      motivation: {
        bn: 'flaky test দলের বিশ্বাস নষ্ট করে — মানুষ fail উপেক্ষা করতে শেখে, ফলে আসল bug-ও চাপা পড়ে। আর শুধু coverage সংখ্যা তাড়া করলে অর্থহীন test জন্মায় যা আত্মবিশ্বাস দেয় কিন্তু কিছু ধরে না। মান = কী ও কীভাবে যাচাই করছেন, নিছক কতটুকু নয়।',
        en: 'Flaky tests destroy a team’s trust — people learn to ignore failures, so real bugs get buried too. And chasing the coverage number alone breeds meaningless tests that give confidence but catch nothing. Quality = what and how you verify, not merely how much.',
      },
      analogy: {
        bn: 'flaky test হলো এমন একটি ফায়ার-অ্যালার্ম যা যখন-তখন অকারণে বাজে: কিছুদিন পর সবাই তা উপেক্ষা করে, আর সত্যিকারের আগুনেও কেউ নড়ে না। coverage-obsession হলো কত পৃষ্ঠা পড়লেন তা গোনা, কিন্তু কিছু বুঝলেন কি না তা না দেখা।',
        en: 'A flaky test is like a fire alarm that goes off randomly for no reason: soon everyone ignores it, and nobody reacts even to a real fire. Coverage obsession is like counting how many pages you read, without checking whether you understood anything.',
      },
      syntax: [
        '// flaky-র উৎস ও সমাধান:',
        '// - সময়ের উপর নির্ভরতা → fake timers / waitFor',
        '// - test-গুলোর মধ্যে শেয়ারড state → প্রতিটির আগে reset',
        '// - বাইরের network/DB → mock',
        '',
        '// coverage একটি ইঙ্গিত, লক্ষ্য নয় — অর্থপূর্ণ assert-ই আসল',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'flaky test সহ্য করে "আবার চালাও, পাস হয়ে যাবে" মানসিকতা নেওয়া। flaky-র মূল কারণ (timing/শেয়ারড state/বাইরের নির্ভরতা) খুঁজে ঠিক করুন।',
          en: 'Tolerating flaky tests with a "just re-run it, it’ll pass" mindset. Find and fix the root cause of flakiness (timing/shared state/external dependencies).',
        },
        {
          bn: '১০০% coverage-কে চূড়ান্ত লক্ষ্য বানানো এবং সংখ্যা বাড়াতে অর্থহীন test লেখা। coverage ইঙ্গিত মাত্র; অর্থপূর্ণ assertion-এ মন দিন।',
          en: 'Making 100% coverage the ultimate goal and writing meaningless tests to inflate the number. Coverage is just a hint; focus on meaningful assertions.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'test.pitfalls.quiz',
  },
];

export const testingExercises: Exercise[] = [
  {
    id: 'test.anatomy.ex1',
    lessonId: 'test.anatomy',
    type: 'fix_the_bug',
    prompt: {
      bn: 'এই test কোডটি চালায় কিন্তু কোনো assertion নেই — তাই এটি সবসময় pass করে, আসলে কিছুই যাচাই করে না। প্রত্যাশিত ফলাফল যাচাই করতে একটি expect(...) assertion যোগ করে ঠিক করুন।',
      en: 'This test runs the code but has no assertion — so it always passes and actually verifies nothing. Fix it by adding an expect(...) assertion that checks the expected result.',
    },
    starterCode: [
      'import { it } from "vitest";',
      '',
      'it("adds two numbers", () => {',
      '  const result = add(2, 3);',
      '});',
    ].join('\n'),
    solution: [
      'import { it, expect } from "vitest";',
      '',
      'it("adds two numbers", () => {',
      '  const result = add(2, 3);',
      '  expect(result).toBe(5);',
      '});',
    ].join('\n'),
    hints: [
      { bn: 'assertion ছাড়া test কিছু যাচাই করে না — একটি expect(...) যোগ করুন।', en: 'A test with no assertion verifies nothing — add an expect(...).' },
      { bn: 'result-এর প্রত্যাশিত মান 5-এর সঙ্গে মেলান: expect(result).toBe(5)।', en: 'Compare result to the expected value 5: expect(result).toBe(5).' },
    ],
    difficulty: 'hard',
  },
  {
    id: 'test.whattotest.ex1',
    lessonId: 'test.whattotest',
    type: 'fix_the_bug',
    prompt: {
      bn: 'এই test একটি private internal field যাচাই করছে (implementation detail), তাই refactor-এ ভেঙে পড়বে এবং আসল আচরণ যাচাই করে না। বাইরের আচরণ (public ফলাফল) যাচাই করে, এবং একটি edge case যোগ করে ঠিক করুন।',
      en: 'This test checks a private internal field (an implementation detail), so it breaks on refactor and does not verify real behaviour. Fix it by asserting the external behaviour (the public result) and adding an edge case.',
    },
    starterCode: [
      'it("applies a discount", () => {',
      '  const cart = new Cart();',
      '  cart.applyDiscount(0.2);',
      '  expect(cart._discountRate).toBe(0.2); // private detail',
      '});',
    ].join('\n'),
    solution: [
      'it("applies a discount to the total", () => {',
      '  const cart = new Cart();',
      '  cart.add({ price: 100 });',
      '  cart.applyDiscount(0.2);',
      '  expect(cart.total()).toBe(80);     // behaviour (public result)',
      '});',
      '',
      'it("ignores a discount on an empty cart", () => {',
      '  const cart = new Cart();',
      '  cart.applyDiscount(0.2);',
      '  expect(cart.total()).toBe(0);      // edge case',
      '});',
    ].join('\n'),
    hints: [
      { bn: 'private field নয়, public ফলাফল (cart.total()) যাচাই করুন — তা refactor-এ টিকবে।', en: 'Assert the public result (cart.total()), not a private field — it survives refactors.' },
      { bn: 'একটি edge case যোগ করুন, যেমন খালি cart-এ discount।', en: 'Add an edge case, such as a discount on an empty cart.' },
    ],
    difficulty: 'hard',
  },
  {
    id: 'test.async.ex1',
    lessonId: 'test.async',
    type: 'fix_the_bug',
    prompt: {
      bn: 'এই async test-এ await নেই — Promise নিষ্পন্ন হওয়ার আগেই test শেষ হয়ে ভুলভাবে pass করে (assertion আসলে চলে না)। test function-কে async করে ফলাফল await করে ঠিক করুন।',
      en: 'This async test has no await — it finishes before the Promise settles and wrongly passes (the assertion never really runs). Fix it by making the test function async and awaiting the result.',
    },
    starterCode: [
      'it("loads the user", () => {',
      '  const user = loadUser("1"); // Promise, await করা হয়নি',
      '  expect(user.id).toBe("1");',
      '});',
    ].join('\n'),
    solution: [
      'it("loads the user", async () => {',
      '  const user = await loadUser("1");',
      '  expect(user.id).toBe("1");',
      '});',
    ].join('\n'),
    hints: [
      { bn: 'loadUser একটি Promise ফেরায়; মান পেতে await করতে হবে।', en: 'loadUser returns a Promise; you must await it to get the value.' },
      { bn: 'test callback-কে async করুন এবং await loadUser("1") ব্যবহার করুন।', en: 'Make the test callback async and use await loadUser("1").' },
    ],
    difficulty: 'hard',
  },
  {
    id: 'test.components.ex1',
    lessonId: 'test.components',
    type: 'fix_the_bug',
    prompt: {
      bn: 'এই RNTL test বোতাম চাপার পর সঙ্গে সঙ্গে ফলাফল খুঁজছে, কিন্তু ফলাফলটি async-এ আসে — তাই test flaky/ব্যর্থ হয়। findBy/waitFor দিয়ে পরিবর্তন প্রদর্শিত হওয়া পর্যন্ত অপেক্ষা করে ঠিক করুন।',
      en: 'This RNTL test looks for the result immediately after pressing the button, but the result arrives asynchronously — so the test is flaky/fails. Fix it by using findBy/waitFor to wait until the change appears.',
    },
    starterCode: [
      'it("shows the greeting after submit", () => {',
      '  render(<Greeter />);',
      '  fireEvent.press(screen.getByRole("button", { name: "Greet" }));',
      '  expect(screen.getByText("Hello")).toBeTruthy(); // async আসার আগেই',
      '});',
    ].join('\n'),
    solution: [
      'it("shows the greeting after submit", async () => {',
      '  render(<Greeter />);',
      '  fireEvent.press(screen.getByRole("button", { name: "Greet" }));',
      '  expect(await screen.findByText("Hello")).toBeTruthy(); // প্রদর্শিত হওয়া পর্যন্ত অপেক্ষা',
      '});',
    ].join('\n'),
    hints: [
      { bn: 'async UI পরিবর্তনের জন্য getByText সঙ্গে সঙ্গে নয়; findByText/waitFor ব্যবহার করুন।', en: 'For an async UI change do not use getByText immediately; use findByText/waitFor.' },
      { bn: 'test-কে async করে await screen.findByText("Hello") ব্যবহার করুন।', en: 'Make the test async and use await screen.findByText("Hello").' },
    ],
    difficulty: 'hard',
  },
];

export const testingQuizzes: Quiz[] = [
  {
    id: 'test.whatis.quiz',
    lessonId: 'test.whatis',
    questions: [
      {
        id: 'test.whatis.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'automated test-এর মূল সুবিধা কী?', en: 'What is the core benefit of automated tests?' },
        options: [
          { bn: 'অ্যাপ দেখতে সুন্দর হয়', en: 'The app looks prettier' },
          { bn: 'দ্রুত, বারবার regression ধরে এবং নির্ভয়ে পরিবর্তন/refactor করতে দেয়', en: 'They quickly, repeatedly catch regressions and let you change/refactor fearlessly' },
          { bn: 'কোড স্বয়ংক্রিয়ভাবে লেখা হয়', en: 'The code gets written automatically' },
          { bn: 'ডেটাবেজ দ্রুত হয়', en: 'The database gets faster' },
        ],
        answer: 1,
        explanation: {
          bn: 'test একবার লিখলে বারবার চলে, regression ধরে এবং নিরাপদে পরিবর্তন করতে দেয়।',
          en: 'Written once, tests run repeatedly, catch regressions and make changes safe.',
        },
        difficulty: 'medium',
      },
      {
        id: 'test.whatis.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'test থাকা মানেই কোডে কোনো bug থাকতে পারে না।', en: 'Having tests means the code can have no bugs at all.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: false,
        explanation: {
          bn: 'test শুধু যা যাচাই করা হয়েছে তা নিশ্চিত করে; অযাচাইকৃত পথে bug থাকতে পারে।',
          en: 'Tests only confirm what was checked; bugs can still live in untested paths.',
        },
        difficulty: 'medium',
      },
    ],
  },
  {
    id: 'test.types.quiz',
    lessonId: 'test.types',
    questions: [
      {
        id: 'test.types.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'test pyramid অনুযায়ী কোন ধরনের test সবচেয়ে বেশি থাকা উচিত?', en: 'According to the test pyramid, which type of test should there be most of?' },
        options: [
          { bn: 'e2e test', en: 'e2e tests' },
          { bn: 'unit test', en: 'unit tests' },
          { bn: 'manual test', en: 'manual tests' },
          { bn: 'কোনো test নয়', en: 'no tests' },
        ],
        answer: 1,
        explanation: {
          bn: 'pyramid-এ অনেক দ্রুত unit test, কিছু integration, অল্প ধীর e2e।',
          en: 'The pyramid has many fast unit tests, some integration, and few slow e2e.',
        },
        difficulty: 'hard',
      },
      {
        id: 'test.types.quiz.q2',
        type: 'multiple_choice',
        prompt: { bn: 'একটি service এবং তার repository একসাথে সঠিকভাবে কাজ করছে কি না যাচাই করা কোন ধরনের test?', en: 'Checking that a service and its repository work correctly together is which type of test?' },
        options: [
          { bn: 'unit test', en: 'unit test' },
          { bn: 'integration test', en: 'integration test' },
          { bn: 'CSS test', en: 'CSS test' },
          { bn: 'কোনোটিই নয়', en: 'none of these' },
        ],
        answer: 1,
        explanation: {
          bn: 'একাধিক অংশ একসাথে কাজ করা যাচাই করা integration test।',
          en: 'Verifying several parts working together is an integration test.',
        },
        difficulty: 'hard',
      },
    ],
  },
  {
    id: 'test.anatomy.quiz',
    lessonId: 'test.anatomy',
    questions: [
      {
        id: 'test.anatomy.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'Arrange-Act-Assert কাঠামোর তিনটি ধাপ কী?', en: 'What are the three steps of the Arrange-Act-Assert structure?' },
        options: [
          { bn: 'প্রস্তুত করা → কোড চালানো → ফলাফল যাচাই', en: 'Prepare → run the code → verify the result' },
          { bn: 'লেখা → মোছা → আবার লেখা', en: 'Write → delete → rewrite' },
          { bn: 'build → deploy → monitor', en: 'build → deploy → monitor' },
          { bn: 'render → style → animate', en: 'render → style → animate' },
        ],
        answer: 0,
        explanation: {
          bn: 'Arrange (প্রস্তুত), Act (চালানো), Assert (যাচাই) — একটি test-এর স্পষ্ট তিন ধাপ।',
          en: 'Arrange (prepare), Act (run), Assert (verify) — the three clear steps of a test.',
        },
        difficulty: 'hard',
      },
      {
        id: 'test.anatomy.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'assertion (expect) ছাড়া একটি test সবসময় pass করে, যদিও তা কিছুই যাচাই করে না।', en: 'A test without an assertion (expect) always passes, even though it verifies nothing.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: true,
        explanation: {
          bn: 'assert না থাকলে কিছু ব্যর্থ হওয়ার উপায় নেই — এটি মিথ্যা আস্থা দেয়; প্রতিটি test-এ expect রাখুন।',
          en: 'With no assert there is no way to fail — a false confidence; put an expect in every test.',
        },
        difficulty: 'hard',
      },
    ],
  },
  {
    id: 'test.whattotest.quiz',
    lessonId: 'test.whattotest',
    questions: [
      {
        id: 'test.whattotest.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'ভালো test মূলত কী যাচাই করা উচিত?', en: 'What should a good test primarily verify?' },
        options: [
          { bn: 'অভ্যন্তরীণ private বিবরণ ও কোন function কতবার ডাকা হলো', en: 'Internal private details and how many times a function was called' },
          { bn: 'বাইরের আচরণ — input দিলে প্রত্যাশিত output/প্রভাব আসে কি না', en: 'External behaviour — whether a given input produces the expected output/effect' },
          { bn: 'ফাইলের নাম', en: 'The file name' },
          { bn: 'কোডের রঙ', en: 'The colour of the code' },
        ],
        answer: 1,
        explanation: {
          bn: 'behaviour যাচাই করা test refactor-এ টিকে থাকে ও আসল bug ধরে; implementation-নির্ভর test ভঙ্গুর।',
          en: 'Behaviour tests survive refactors and catch real bugs; implementation-bound tests are brittle.',
        },
        difficulty: 'hard',
      },
      {
        id: 'test.whattotest.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'শুধু happy path যাচাই করাই যথেষ্ট; edge case (খালি/শূন্য/negative/ভুল input) বাদ দেওয়া নিরাপদ।', en: 'Testing only the happy path is enough; skipping edge cases (empty/zero/negative/bad input) is safe.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: false,
        explanation: {
          bn: 'বেশিরভাগ bug edge case-এ থাকে; সেগুলো অবশ্যই যাচাই করতে হবে।',
          en: 'Most bugs live in edge cases; they must be tested.',
        },
        difficulty: 'hard',
      },
    ],
  },
  {
    id: 'test.async.quiz',
    lessonId: 'test.async',
    questions: [
      {
        id: 'test.async.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'একটি async test-এ await ভুলে গেলে সাধারণত কী ঘটে?', en: 'What usually happens if you forget await in an async test?' },
        options: [
          { bn: 'test crash করে', en: 'The test crashes' },
          { bn: 'Promise নিষ্পন্ন হওয়ার আগেই test শেষ হয়ে ভুলভাবে pass করে', en: 'The test finishes before the Promise settles and wrongly passes' },
          { bn: 'test চিরকাল চলতে থাকে', en: 'The test runs forever' },
          { bn: 'কিছুই বদলায় না', en: 'Nothing changes' },
        ],
        answer: 1,
        explanation: {
          bn: 'await ছাড়া assertion চলার আগেই test শেষ হয়ে যায় — নীরবে মিথ্যা pass।',
          en: 'Without await the test ends before the assertion runs — a silent false pass.',
        },
        difficulty: 'hard',
      },
      {
        id: 'test.async.quiz.q2',
        type: 'multiple_choice',
        prompt: { bn: 'test-এ বাইরের নির্ভরতা (network/database) mock করার মূল কারণ কী?', en: 'Why is the main reason to mock external dependencies (network/database) in tests?' },
        options: [
          { bn: 'test ধীর ও flaky বানাতে', en: 'To make tests slow and flaky' },
          { bn: 'test দ্রুত, নির্ধারক (deterministic) ও বিচ্ছিন্ন রাখতে', en: 'To keep tests fast, deterministic and isolated' },
          { bn: 'ডেটাবেজ মুছে ফেলতে', en: 'To delete the database' },
          { bn: 'কোনো কারণ নেই', en: 'No reason' },
        ],
        answer: 1,
        explanation: {
          bn: 'mock নির্ভরতা নিয়ন্ত্রণে আনে, ফলে test দ্রুত ও নির্ভরযোগ্য হয়।',
          en: 'Mocking brings dependencies under control, making tests fast and reliable.',
        },
        difficulty: 'hard',
      },
    ],
  },
  {
    id: 'test.components.quiz',
    lessonId: 'test.components',
    questions: [
      {
        id: 'test.components.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'React Native Testing Library-তে একটি element কীভাবে খোঁজা উত্তম?', en: 'In React Native Testing Library, how is it best to find an element?' },
        options: [
          { bn: 'internal state/props দিয়ে', en: 'By internal state/props' },
          { bn: 'user যা দেখে তা দিয়ে — text বা accessibility role', en: 'By what the user sees — text or accessibility role' },
          { bn: 'ফাইলের লাইন নম্বর দিয়ে', en: 'By the file line number' },
          { bn: 'random index দিয়ে', en: 'By a random index' },
        ],
        answer: 1,
        explanation: {
          bn: 'text/role দিয়ে query user-এর দৃষ্টিকোণ যাচাই করে এবং accessibility-কেও উৎসাহিত করে।',
          en: 'Querying by text/role verifies the user’s perspective and encourages accessibility too.',
        },
        difficulty: 'hard',
      },
      {
        id: 'test.components.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'একটি interaction-এর পর async-এ আসা UI পরিবর্তনের জন্য findBy/waitFor ব্যবহার করা উচিত।', en: 'For a UI change that arrives asynchronously after an interaction, you should use findBy/waitFor.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: true,
        explanation: {
          bn: 'findBy/waitFor পরিবর্তন প্রদর্শিত হওয়া পর্যন্ত অপেক্ষা করে, ফলে test flaky হয় না।',
          en: 'findBy/waitFor wait until the change appears, so the test does not become flaky.',
        },
        difficulty: 'hard',
      },
    ],
  },
  {
    id: 'test.pitfalls.quiz',
    lessonId: 'test.pitfalls',
    questions: [
      {
        id: 'test.pitfalls.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'একটি "flaky" test মানে কী?', en: 'What does a "flaky" test mean?' },
        options: [
          { bn: 'একটি test যা কোড না বদলেও কখনো pass কখনো fail করে', en: 'A test that sometimes passes and sometimes fails without the code changing' },
          { bn: 'একটি test যা খুব দ্রুত', en: 'A test that is very fast' },
          { bn: 'একটি test যা কখনো চলে না', en: 'A test that never runs' },
          { bn: 'একটি সম্পূর্ণ নির্ভরযোগ্য test', en: 'A perfectly reliable test' },
        ],
        answer: 0,
        explanation: {
          bn: 'flaky test অনির্ভরযোগ্য (সাধারণত timing/শেয়ারড state/বাইরের নির্ভরতা); মূল কারণ ঠিক করুন।',
          en: 'A flaky test is unreliable (usually timing/shared state/external dependencies); fix the root cause.',
        },
        difficulty: 'expert',
      },
      {
        id: 'test.pitfalls.quiz.q2',
        type: 'true_false',
        prompt: { bn: '১০০% code coverage নিশ্চিত করে যে অ্যাপে কোনো bug নেই।', en: '100% code coverage guarantees the app has no bugs.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: false,
        explanation: {
          bn: 'coverage শুধু কোন লাইন চলেছে বলে; assertion অর্থপূর্ণ না হলে bug ধরা পড়ে না। coverage ইঙ্গিত, গ্যারান্টি নয়।',
          en: 'Coverage only says which lines ran; without meaningful assertions bugs go uncaught. Coverage is a hint, not a guarantee.',
        },
        difficulty: 'expert',
      },
    ],
  },
];
