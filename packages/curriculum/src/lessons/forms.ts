import type { Exercise, Lesson, Quiz } from '@devora/shared';

const MODULE = 'forms';

/**
 * Level 16 — Forms (skill: react).
 *
 * Prerequisites: Levels 12-15 (React, Hooks, Architecture, Routing). Covers
 * controlled inputs, multi-field form state, submission states, validation and
 * error UX, React Hook Form, Zod schema validation, and accessible + safe input
 * handling. Natural Bangla; technical terms (form, controlled, input, state,
 * validation, submit, schema, accessibility) stay in English.
 */
export const formsLessons: Lesson[] = [
  {
    id: 'forms.controlled',
    moduleId: MODULE,
    slug: 'controlled-inputs',
    title: { bn: 'Controlled Input', en: 'Controlled Inputs' },
    order: 0,
    difficulty: 'easy',
    estimatedMinutes: 18,
    content: {
      definition: {
        bn: 'controlled input হলো এমন একটি form element যার মান React state দিয়ে নিয়ন্ত্রিত: input-এ value={state} দেওয়া হয় এবং onChange-এ setState করা হয়। ফলে state-ই হয় একমাত্র "source of truth" — পর্দায় যা দেখা যায় তা সবসময় state-এর সমান।',
        en: 'A controlled input is a form element whose value is driven by React state: you set value={state} on the input and setState in onChange. This makes state the single "source of truth" — what is shown on screen always equals the state.',
      },
      motivation: {
        bn: 'input-এর মান state-এ থাকলে আপনি সহজেই তা যাচাই, রূপান্তর (যেমন বড় হাতের অক্ষর), শর্তসাপেক্ষে বোতাম নিষ্ক্রিয়, বা একাধিক জায়গায় দেখাতে পারেন। uncontrolled input-এ মান DOM-এ লুকিয়ে থাকে, React তা জানে না।',
        en: 'With the input’s value in state you can easily validate it, transform it (e.g. uppercase), conditionally disable a button, or display it in several places. With an uncontrolled input the value hides in the DOM and React does not know it.',
      },
      analogy: {
        bn: 'controlled input হলো রিমোট-নিয়ন্ত্রিত খেলনা গাড়ি: গাড়ি (input) ঠিক ততটুকুই নড়ে যতটা রিমোট (state) বলে। uncontrolled হলো দম দেওয়া গাড়ি — ছেড়ে দিলে নিজের মতো চলে, আপনি সরাসরি নিয়ন্ত্রণে নেই।',
        en: 'A controlled input is like a remote-controlled toy car: the car (input) moves exactly as the remote (state) says. Uncontrolled is a wind-up car — once released it goes on its own, not under your direct control.',
      },
      syntax: [
        'function NameField() {',
        '  const [name, setName] = useState("");',
        '  return (',
        '    <input',
        '      value={name}',
        '      onChange={(e) => setName(e.target.value)}',
        '    />',
        '  );',
        '}',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'value দিলেও onChange না দেওয়া, ফলে input "read-only" হয়ে যায় (টাইপ করা যায় না)। controlled input-এ দুটিই দরকার।',
          en: 'Providing value but no onChange, making the input effectively "read-only" (you cannot type). A controlled input needs both.',
        },
        {
          bn: 'useState(undefined) দিয়ে শুরু করা, ফলে "uncontrolled to controlled" warning আসে। সবসময় একটি নির্দিষ্ট initial value দিন (যেমন "")।',
          en: 'Starting with useState(undefined), which triggers an "uncontrolled to controlled" warning. Always give a defined initial value (like "").',
        },
      ],
    },
    exerciseIds: ['forms.controlled.ex1'],
    quizId: 'forms.controlled.quiz',
  },
  {
    id: 'forms.multiple',
    moduleId: MODULE,
    slug: 'managing-multiple-fields',
    title: { bn: 'একাধিক Field সামলানো', en: 'Managing Multiple Fields' },
    order: 1,
    difficulty: 'medium',
    estimatedMinutes: 20,
    content: {
      definition: {
        bn: 'অনেক field-এর জন্য প্রতিটিতে আলাদা useState না রেখে একটি object state রাখা সুবিধাজনক: const [form, setForm] = useState({ email: "", password: "" })। প্রতিটি input-এ name attribute দিয়ে একটি সাধারণ onChange দিয়ে আপডেট করা যায় — setForm(prev => ({ ...prev, [name]: value }))।',
        en: 'For many fields, instead of a separate useState per field it is convenient to keep one object state: const [form, setForm] = useState({ email: "", password: "" }). With a name attribute on each input, a single onChange can update them — setForm(prev => ({ ...prev, [name]: value })).',
      },
      motivation: {
        bn: 'একটি বড় form-এ ১০টি field-এর জন্য ১০টি useState ও ১০টি handler লেখা ক্লান্তিকর ও ভুলপ্রবণ। একটি object + একটি generic handler কোড DRY রাখে এবং পুরো form-এর data এক জায়গায় থাকে (submit-এ পাঠানো সহজ)।',
        en: 'In a large form, writing 10 useState and 10 handlers for 10 fields is tedious and error-prone. One object + one generic handler keeps code DRY and keeps the whole form’s data in one place (easy to send on submit).',
      },
      analogy: {
        bn: 'আলাদা useState হলো প্রতিটি জিনিসের জন্য আলাদা প্যাকেট; object state হলো একটি ট্রে যাতে সব জিনিস গোছানো — একসাথে বহন ও হস্তান্তর সহজ।',
        en: 'Separate useState is a separate parcel for each item; object state is one tray holding everything neatly — easy to carry and hand over together.',
      },
      syntax: [
        'const [form, setForm] = useState({ email: "", password: "" });',
        '',
        'function handleChange(e) {',
        '  const { name, value } = e.target;',
        '  setForm((prev) => ({ ...prev, [name]: value }));',
        '}',
        '',
        '<input name="email" value={form.email} onChange={handleChange} />',
        '<input name="password" value={form.password} onChange={handleChange} />',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'object state আপডেটে spread ভুলে যাওয়া (setForm({ [name]: value }))। এতে বাকি field মুছে যায়; সবসময় { ...prev, [name]: value }।',
          en: 'Forgetting the spread when updating object state (setForm({ [name]: value })). This wipes the other fields; always { ...prev, [name]: value }.',
        },
        {
          bn: 'input-এ name attribute দিতে ভুলে যাওয়া, ফলে generic handler কোন field বদলাবে বুঝতে পারে না।',
          en: 'Forgetting the name attribute on an input, so the generic handler cannot tell which field to update.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'forms.multiple.quiz',
  },
  {
    id: 'forms.submission',
    moduleId: MODULE,
    slug: 'submission-and-loading-states',
    title: { bn: 'Submission ও Loading State', en: 'Submission & Loading States' },
    order: 2,
    difficulty: 'medium',
    estimatedMinutes: 20,
    content: {
      definition: {
        bn: 'form submit সামলাতে <form onSubmit={...}> ব্যবহার করা হয়; handler-এ প্রথমেই e.preventDefault() দিয়ে browser-এর ডিফল্ট পেজ reload আটকাতে হয়। ভালো UX-এ একটি isSubmitting state রাখা হয় — request চলাকালীন বোতাম disabled ও "Saving..." দেখানো হয়, যাতে একই form দুবার submit না হয়।',
        en: 'To handle form submit you use <form onSubmit={...}>; in the handler you first call e.preventDefault() to stop the browser’s default page reload. Good UX keeps an isSubmitting state — while the request is in flight the button is disabled and shows "Saving...", preventing a double submit.',
      },
      motivation: {
        bn: 'preventDefault না দিলে form submit-এ পুরো পেজ reload হয়ে React state হারায়। আর submitting-state না থাকলে user অধৈর্য হয়ে বারবার ক্লিক করে একাধিক request পাঠায় (duplicate order!)। এই দুটি হ্যান্ডেল করা পেশাদার form-এর মৌলিক শর্ত।',
        en: 'Without preventDefault, submitting reloads the whole page and loses React state. And without a submitting state, an impatient user clicks repeatedly and fires multiple requests (duplicate orders!). Handling both is a basic requirement of a professional form.',
      },
      analogy: {
        bn: 'isSubmitting দিয়ে বোতাম disable করা হলো লিফটের বোতাম একবার চাপার পর তা জ্বলে থাকা — বারবার চাপলেও নতুন করে কিছু হয় না, লিফট আসছে।',
        en: 'Disabling the button with isSubmitting is like a lift button lighting up after one press — pressing again does nothing new, the lift is already coming.',
      },
      syntax: [
        'const [isSubmitting, setSubmitting] = useState(false);',
        '',
        'async function handleSubmit(e) {',
        '  e.preventDefault();          // reload আটকান',
        '  setSubmitting(true);',
        '  try {',
        '    await save(form);',
        '  } finally {',
        '    setSubmitting(false);      // সফল বা ব্যর্থ — reset',
        '  }',
        '}',
        '',
        '<button disabled={isSubmitting}>{isSubmitting ? "Saving..." : "Save"}</button>',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'onSubmit handler-এ e.preventDefault() দিতে ভুলে যাওয়া, ফলে পেজ reload হয়ে যায়।',
          en: 'Forgetting e.preventDefault() in the onSubmit handler, causing a page reload.',
        },
        {
          bn: 'error হলে isSubmitting reset না করা, ফলে বোতাম চিরতরে disabled থেকে যায়। finally ব্লকে reset করুন।',
          en: 'Not resetting isSubmitting on error, leaving the button disabled forever. Reset it in a finally block.',
        },
      ],
    },
    exerciseIds: ['forms.submission.ex1'],
    quizId: 'forms.submission.quiz',
  },
  {
    id: 'forms.validation',
    moduleId: MODULE,
    slug: 'validation-and-error-ux',
    title: { bn: 'Validation ও Error UX', en: 'Validation & Error UX' },
    order: 3,
    difficulty: 'medium',
    estimatedMinutes: 22,
    content: {
      definition: {
        bn: 'validation হলো user-এর দেওয়া data সঠিক কিনা যাচাই করা (যেমন email-এ @ আছে কিনা, password যথেষ্ট লম্বা কিনা)। ভালো error UX: ভুল field-এর পাশে পরিষ্কার বার্তা দেখানো, সাধারণত user field ছাড়ার পর (onBlur) বা submit-এ; প্রতিটি কি-স্ট্রোকে আগ্রাসীভাবে লাল করা নয়।',
        en: 'Validation is checking whether the user’s data is correct (e.g. does the email contain an @, is the password long enough). Good error UX: show a clear message next to the wrong field, usually after the user leaves the field (onBlur) or on submit; not aggressively turning it red on every keystroke.',
      },
      motivation: {
        bn: 'validation ছাড়া ভুল বা ক্ষতিকর data সার্ভারে চলে যায় এবং user বুঝতেই পারে না কোথায় ভুল করল। ভালো, সময়োপযোগী error বার্তা user-কে দ্রুত ঠিক করতে সাহায্য করে — এটি form-এর সবচেয়ে গুরুত্বপূর্ণ UX অংশ। (মনে রাখুন: client validation শুধু UX; সার্ভারেও সবসময় যাচাই করতে হবে।)',
        en: 'Without validation, wrong or harmful data reaches the server and the user cannot tell what they got wrong. Good, well-timed error messages help the user fix things fast — it is the most important UX part of a form. (Remember: client validation is only UX; the server must always validate too.)',
      },
      analogy: {
        bn: 'validation হলো পরীক্ষার হলে invigilator: ভুল থাকলে সঙ্গে সঙ্গে না চেঁচিয়ে, ভদ্রভাবে দেখিয়ে দেয় কোথায় ঠিক করতে হবে — যাতে ছাত্র শান্তভাবে শুধরে নিতে পারে।',
        en: 'Validation is like an exam invigilator: rather than shouting at every mistake, it politely points out what to fix so the student can calmly correct it.',
      },
      syntax: [
        'const [errors, setErrors] = useState({});',
        '',
        'function validate(form) {',
        '  const next = {};',
        '  if (!form.email.includes("@")) next.email = "সঠিক email দিন / enter a valid email";',
        '  if (form.password.length < 8) next.password = "কমপক্ষে ৮ অক্ষর / at least 8 chars";',
        '  return next;',
        '}',
        '',
        '{errors.email && <p className="error">{errors.email}</p>}',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'শুধু client-side validation-এর উপর নির্ভর করা। এটি bypass করা যায়; সার্ভারেও একই নিয়ম প্রয়োগ করা বাধ্যতামূলক।',
          en: 'Relying only on client-side validation. It can be bypassed; the same rules must be enforced on the server too.',
        },
        {
          bn: 'প্রথম কি-স্ট্রোক থেকেই আগ্রাসীভাবে error দেখানো, যা বিরক্তিকর। onBlur বা submit-এ error দেখানো সাধারণত ভালো।',
          en: 'Aggressively showing errors from the very first keystroke, which is annoying. Showing errors on blur or submit is usually better.',
        },
      ],
    },
    exerciseIds: ['forms.validation.ex1'],
    quizId: 'forms.validation.quiz',
  },
  {
    id: 'forms.rhf',
    moduleId: MODULE,
    slug: 'react-hook-form',
    title: { bn: 'React Hook Form', en: 'React Hook Form' },
    order: 4,
    difficulty: 'hard',
    estimatedMinutes: 24,
    content: {
      definition: {
        bn: 'React Hook Form (RHF) একটি জনপ্রিয় library যা form-এর boilerplate কমায় এবং অপ্রয়োজনীয় re-render এড়ায়। মূল API: useForm() থেকে register (প্রতিটি input-কে form-এর সাথে যুক্ত করে), handleSubmit (validation চালিয়ে তারপর আপনার submit function ডাকে), এবং formState.errors (validation error)। RHF বেশিরভাগ ক্ষেত্রে uncontrolled input + ref ব্যবহার করে, তাই দ্রুত।',
        en: 'React Hook Form (RHF) is a popular library that reduces form boilerplate and avoids needless re-renders. Core API: from useForm() you get register (connects each input to the form), handleSubmit (runs validation then calls your submit function), and formState.errors (validation errors). RHF mostly uses uncontrolled inputs + refs, so it is fast.',
      },
      motivation: {
        bn: 'হাতে লেখা controlled form প্রতিটি কি-স্ট্রোকে পুরো form re-render করে এবং অনেক কোড লাগে। বড় form-এ RHF কম কোডে, ভালো performance-এ, এবং সুসংগঠিত validation সহ কাজ করে — তাই এটি industry-তে বহুল ব্যবহৃত।',
        en: 'A hand-written controlled form re-renders the whole form on every keystroke and needs a lot of code. For large forms RHF works with less code, better performance, and organised validation — which is why it is widely used in industry.',
      },
      analogy: {
        bn: 'হাতে form সামলানো হলো প্রতিটি অতিথির নাম নিজে খাতায় টোকা; RHF হলো একটি রিসেপশন সিস্টেম যেখানে register করলেই সব স্বয়ংক্রিয়ভাবে লিপিবদ্ধ ও যাচাই হয় — আপনি শুধু ফলাফল পান।',
        en: 'Handling a form by hand is like personally noting every guest’s name; RHF is a reception system where registering logs and validates everything automatically — you just receive the result.',
      },
      syntax: [
        'import { useForm } from "react-hook-form";',
        '',
        'function LoginForm() {',
        '  const { register, handleSubmit, formState: { errors } } = useForm();',
        '  const onSubmit = (data) => console.log(data);',
        '  return (',
        '    <form onSubmit={handleSubmit(onSubmit)}>',
        '      <input {...register("email", { required: true })} />',
        '      {errors.email && <span>Email required</span>}',
        '      <button>Login</button>',
        '    </form>',
        '  );',
        '}',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'handleSubmit ছাড়া সরাসরি নিজের onSubmit দেওয়া (onSubmit={onSubmit})। তাহলে RHF-এর validation চলে না; সবসময় handleSubmit(onSubmit) দিয়ে মোড়ান।',
          en: 'Passing your onSubmit directly without handleSubmit (onSubmit={onSubmit}). Then RHF’s validation never runs; always wrap it as handleSubmit(onSubmit).',
        },
        {
          bn: 'input-এ register(...) spread করতে ভুলে যাওয়া ({...register("name")})। register ছাড়া RHF ঐ field চেনে না।',
          en: 'Forgetting to spread register(...) on the input ({...register("name")}). Without register, RHF does not know that field.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'forms.rhf.quiz',
  },
  {
    id: 'forms.zod',
    moduleId: MODULE,
    slug: 'schema-validation-with-zod',
    title: { bn: 'Zod দিয়ে Schema Validation', en: 'Schema Validation with Zod' },
    order: 5,
    difficulty: 'hard',
    estimatedMinutes: 22,
    content: {
      definition: {
        bn: 'Zod একটি TypeScript-first schema library: আপনি একটি schema দিয়ে data-র আকার ও নিয়ম বর্ণনা করেন (z.object({ email: z.string().email() })), তারপর schema.parse/safeParse দিয়ে যাচাই করেন। RHF-এর সাথে zodResolver দিয়ে যুক্ত করলে একই schema form validation-এ ব্যবহার হয়, এবং schema থেকে TypeScript type-ও (z.infer) পাওয়া যায়।',
        en: 'Zod is a TypeScript-first schema library: you describe the shape and rules of data with a schema (z.object({ email: z.string().email() })), then validate with schema.parse/safeParse. Wired to RHF with zodResolver, the same schema drives form validation, and you also get a TypeScript type from the schema (z.infer).',
      },
      motivation: {
        bn: 'validation নিয়ম হাতে ছড়িয়ে রাখলে client ও server-এ তা আলাদা হয়ে যায় এবং type-ও আলাদা লিখতে হয়। Zod schema হলো একটিই উৎস — একই schema দিয়ে form validate করা যায়, সার্ভারে request body যাচাই করা যায়, এবং type বানানো যায়। (এই প্রজেক্টেও shared Zod schema ব্যবহৃত হয়।)',
        en: 'Spreading validation rules by hand makes them drift between client and server, and you also write types separately. A Zod schema is a single source — the same schema validates the form, validates the request body on the server, and produces the type. (This project itself uses shared Zod schemas.)',
      },
      analogy: {
        bn: 'Zod schema হলো একটি অফিসিয়াল ফর্মের ছক ও নিয়মাবলী একসাথে: কে কোন ঘরে কী লিখবে এবং তা বৈধ কিনা — সব এক নথিতে। সেই এক নথি client ও server দুজনেই মেনে চলে।',
        en: 'A Zod schema is like an official form’s template and its rules in one: who writes what in which box and whether it is valid — all in one document. Both client and server follow that same document.',
      },
      syntax: [
        'import { z } from "zod";',
        '',
        'const LoginSchema = z.object({',
        '  email: z.string().email("সঠিক email দিন"),',
        '  password: z.string().min(8, "কমপক্ষে ৮ অক্ষর"),',
        '});',
        'type LoginInput = z.infer<typeof LoginSchema>; // type পাওয়া গেল',
        '',
        '// RHF-এর সাথে:',
        'useForm({ resolver: zodResolver(LoginSchema) });',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'client-এ Zod দিয়ে যাচাই করে ভাবা server-এও নিরাপদ। server-এ আলাদা করে (অথবা shared schema দিয়ে) আবার যাচাই করতেই হবে।',
          en: 'Validating with Zod on the client and assuming the server is safe too. The server must validate again (ideally with the shared schema).',
        },
        {
          bn: 'parse ব্যবহার করে ব্যর্থতায় throw হওয়া সামলানো না। user-input যাচাইয়ে safeParse ভালো — এটি throw না করে { success, error } দেয়।',
          en: 'Using parse and not handling the throw on failure. For user input, safeParse is better — it returns { success, error } instead of throwing.',
        },
      ],
    },
    exerciseIds: ['forms.zod.ex1'],
    quizId: 'forms.zod.quiz',
  },
  {
    id: 'forms.a11y',
    moduleId: MODULE,
    slug: 'accessible-and-safe-forms',
    title: { bn: 'Accessible ও নিরাপদ Form', en: 'Accessible & Safe Forms' },
    order: 6,
    difficulty: 'hard',
    estimatedMinutes: 20,
    content: {
      definition: {
        bn: 'accessible form-এ প্রতিটি input-এর সাথে একটি <label> যুক্ত থাকে (htmlFor/id দিয়ে), error বার্তা input-এর সাথে aria-describedby দিয়ে যুক্ত থাকে, আর ভুল field-এ aria-invalid দেওয়া হয় — যাতে screen reader ব্যবহারকারীও বুঝতে পারেন। নিরাপদ handling মানে user-input-কে কখনো অন্ধভাবে বিশ্বাস না করা।',
        en: 'An accessible form associates a <label> with every input (via htmlFor/id), ties error messages to the input with aria-describedby, and sets aria-invalid on the wrong field — so screen-reader users understand too. Safe handling means never blindly trusting user input.',
      },
      motivation: {
        bn: 'label ছাড়া form screen reader ব্যবহারকারীর কাছে দুর্বোধ্য, আর ভুল placeholder-কে label ভাবা accessibility ভাঙে। নিরাপত্তার দিক থেকে, user-input সরাসরি dangerouslySetInnerHTML-এ বসালে XSS ঝুঁকি তৈরি হয়। accessible ও নিরাপদ form সবার জন্য ও সবার বিরুদ্ধে রক্ষা করে।',
        en: 'Without labels a form is unintelligible to screen-reader users, and mistaking a placeholder for a label breaks accessibility. On the security side, putting user input straight into dangerouslySetInnerHTML creates an XSS risk. Accessible and safe forms protect everyone, and against everyone.',
      },
      analogy: {
        bn: 'label হলো ঘরের দরজার নামফলক: ছাড়া থাকলে অন্ধ অতিথি বুঝবেন না কোন ঘর। placeholder হলো ক্ষীণ পেন্সিলের দাগ যা লেখা শুরু করলেই মুছে যায় — তাই তা স্থায়ী নামফলকের বিকল্প নয়।',
        en: 'A label is like the nameplate on a room’s door: without it a blind guest cannot tell which room. A placeholder is a faint pencil mark that vanishes as you start writing — so it is no substitute for a permanent nameplate.',
      },
      syntax: [
        '<label htmlFor="email">Email</label>',
        '<input',
        '  id="email"',
        '  aria-invalid={!!errors.email}',
        '  aria-describedby={errors.email ? "email-err" : undefined}',
        '/>',
        '{errors.email && <p id="email-err" role="alert">{errors.email}</p>}',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'label-এর বদলে শুধু placeholder ব্যবহার করা। placeholder টাইপ শুরু করলেই অদৃশ্য হয় ও screen reader-এর কাছে নির্ভরযোগ্য নয় — আসল <label> দিন।',
          en: 'Using only a placeholder instead of a label. A placeholder disappears once typing starts and is unreliable for screen readers — provide a real <label>.',
        },
        {
          bn: 'user-এর লেখা সরাসরি dangerouslySetInnerHTML দিয়ে render করা, যা XSS ঝুঁকি। সাধারণ text হিসেবে render করুন বা স্যানিটাইজ করুন।',
          en: 'Rendering user text straight via dangerouslySetInnerHTML, an XSS risk. Render it as plain text or sanitise it.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'forms.a11y.quiz',
  },
];

export const formsExercises: Exercise[] = [
  {
    id: 'forms.controlled.ex1',
    lessonId: 'forms.controlled',
    type: 'fix_the_bug',
    prompt: {
      bn: 'এই input controlled করার চেষ্টা করছে কিন্তু onChange নেই, তাই টাইপ করা যায় না। state বদলানোর জন্য onChange যোগ করে ঠিক করুন।',
      en: 'This input tries to be controlled but has no onChange, so you cannot type. Fix it by adding an onChange that updates state.',
    },
    starterCode: [
      'function Field() {',
      '  const [text, setText] = useState("");',
      '  return <input value={text} />;',
      '}',
    ].join('\n'),
    solution: [
      'function Field() {',
      '  const [text, setText] = useState("");',
      '  return <input value={text} onChange={(e) => setText(e.target.value)} />;',
      '}',
    ].join('\n'),
    hints: [
      { bn: 'controlled input-এ value ও onChange দুটিই লাগে।', en: 'A controlled input needs both value and onChange.' },
      { bn: 'onChange-এ setText(e.target.value) দিন।', en: 'In onChange call setText(e.target.value).' },
    ],
    difficulty: 'easy',
  },
  {
    id: 'forms.submission.ex1',
    lessonId: 'forms.submission',
    type: 'fix_the_bug',
    prompt: {
      bn: 'এই submit handler-এ e.preventDefault() নেই, তাই submit করলে পুরো পেজ reload হয়ে যায়। হ্যান্ডলারের শুরুতে এটি যোগ করে ঠিক করুন।',
      en: 'This submit handler is missing e.preventDefault(), so submitting reloads the whole page. Fix it by adding it at the start of the handler.',
    },
    starterCode: ['function handleSubmit(e) {', '  save(form);', '}'].join('\n'),
    solution: ['function handleSubmit(e) {', '  e.preventDefault();', '  save(form);', '}'].join('\n'),
    hints: [
      { bn: 'browser-এর ডিফল্ট reload আটকাতে একটি method আছে।', en: 'There is a method to stop the browser’s default reload.' },
      { bn: 'handler-এর প্রথম লাইনে e.preventDefault() দিন।', en: 'Put e.preventDefault() as the first line of the handler.' },
    ],
    difficulty: 'medium',
  },
  {
    id: 'forms.validation.ex1',
    lessonId: 'forms.validation',
    type: 'fix_the_bug',
    prompt: {
      bn: 'এই validation ভুল: password কমপক্ষে ৮ অক্ষর হওয়ার কথা, কিন্তু শর্তটি উল্টো (> 8 এবং ভুল বার্তা)। কমপক্ষে ৮ অক্ষর নিশ্চিত করতে শর্তটি ঠিক করুন।',
      en: 'This validation is wrong: the password should be at least 8 characters, but the condition is inverted (> 8 and wrong behaviour). Fix the condition to require at least 8 characters.',
    },
    starterCode: [
      'function validate(form) {',
      '  const errors = {};',
      '  if (form.password.length > 8) {',
      '    errors.password = "Password too short";',
      '  }',
      '  return errors;',
      '}',
    ].join('\n'),
    solution: [
      'function validate(form) {',
      '  const errors = {};',
      '  if (form.password.length < 8) {',
      '    errors.password = "Password too short";',
      '  }',
      '  return errors;',
      '}',
    ].join('\n'),
    hints: [
      { bn: '"too short" error তখনই দেখানো উচিত যখন দৈর্ঘ্য ৮-এর কম।', en: 'A "too short" error should show when the length is less than 8.' },
      { bn: '> এর বদলে < ব্যবহার করুন।', en: 'Use < instead of >.' },
    ],
    difficulty: 'medium',
  },
  {
    id: 'forms.zod.ex1',
    lessonId: 'forms.zod',
    type: 'fill_in_the_blank',
    prompt: {
      bn: 'Zod দিয়ে একটি schema লিখুন যার email একটি বৈধ email string এবং age একটি number হতে হবে। z ইতিমধ্যে import করা আছে।',
      en: 'Write a Zod schema where email must be a valid email string and age must be a number. z is already imported.',
    },
    starterCode: 'const UserSchema = // এখানে schema লিখুন / write the schema here',
    solution: 'const UserSchema = z.object({ email: z.string().email(), age: z.number() });',
    hints: [
      { bn: 'object schema-র জন্য z.object({ ... }) ব্যবহার করুন।', en: 'Use z.object({ ... }) for an object schema.' },
      { bn: 'বৈধ email-এর জন্য z.string().email(); সংখ্যার জন্য z.number()।', en: 'For a valid email use z.string().email(); for a number z.number().' },
    ],
    difficulty: 'hard',
  },
];

export const formsQuizzes: Quiz[] = [
  {
    id: 'forms.controlled.quiz',
    lessonId: 'forms.controlled',
    questions: [
      {
        id: 'forms.controlled.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'একটি controlled input-এ কোন দুটি জিনিস থাকা দরকার?', en: 'What two things does a controlled input need?' },
        options: [
          { bn: 'শুধু value', en: 'Only value' },
          { bn: 'value এবং onChange', en: 'value and onChange' },
          { bn: 'শুধু onChange', en: 'Only onChange' },
          { bn: 'placeholder এবং id', en: 'placeholder and id' },
        ],
        answer: 1,
        explanation: {
          bn: 'value state দেখায় আর onChange state আপডেট করে — দুটি মিলেই controlled।',
          en: 'value shows the state and onChange updates it — together they make it controlled.',
        },
        difficulty: 'easy',
      },
      {
        id: 'forms.controlled.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'controlled input-এ state-ই হলো input-এর single source of truth।', en: 'In a controlled input, state is the single source of truth for the input.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: true,
        explanation: {
          bn: 'পর্দায় যা দেখা যায় তা সবসময় state-এর সমান।',
          en: 'What is shown on screen always equals the state.',
        },
        difficulty: 'easy',
      },
    ],
  },
  {
    id: 'forms.multiple.quiz',
    lessonId: 'forms.multiple',
    questions: [
      {
        id: 'forms.multiple.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'object state-এ একটি field আপডেটের সঠিক উপায় কোনটি?', en: 'What is the correct way to update one field in object state?' },
        options: [
          { bn: 'setForm({ [name]: value })', en: 'setForm({ [name]: value })' },
          { bn: 'setForm((prev) => ({ ...prev, [name]: value }))', en: 'setForm((prev) => ({ ...prev, [name]: value }))' },
          { bn: 'form[name] = value', en: 'form[name] = value' },
          { bn: 'setForm(value)', en: 'setForm(value)' },
        ],
        answer: 1,
        explanation: {
          bn: 'spread (...prev) দিয়ে বাকি field রক্ষা করে শুধু একটি field বদলান।',
          en: 'Spread (...prev) to preserve the other fields while changing just one.',
        },
        difficulty: 'medium',
      },
      {
        id: 'forms.multiple.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'একটি generic onChange handler কাজ করতে প্রতিটি input-এ একটি name attribute দরকার।', en: 'A generic onChange handler needs a name attribute on each input to work.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: true,
        explanation: {
          bn: 'handler e.target.name দেখে বোঝে কোন field বদলাতে হবে।',
          en: 'The handler reads e.target.name to know which field to update.',
        },
        difficulty: 'medium',
      },
    ],
  },
  {
    id: 'forms.submission.quiz',
    lessonId: 'forms.submission',
    questions: [
      {
        id: 'forms.submission.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'onSubmit handler-এ e.preventDefault() কেন দরকার?', en: 'Why is e.preventDefault() needed in an onSubmit handler?' },
        options: [
          { bn: 'form সুন্দর দেখাতে', en: 'To make the form look nice' },
          { bn: 'browser-এর ডিফল্ট পেজ reload আটকাতে', en: 'To stop the browser’s default page reload' },
          { bn: 'validation দ্রুত করতে', en: 'To make validation faster' },
          { bn: 'state মুছতে', en: 'To clear state' },
        ],
        answer: 1,
        explanation: {
          bn: 'এটি ছাড়া form submit পুরো পেজ reload করে React state হারায়।',
          en: 'Without it, submitting reloads the whole page and loses React state.',
        },
        difficulty: 'medium',
      },
      {
        id: 'forms.submission.quiz.q2',
        type: 'multiple_choice',
        prompt: { bn: 'double-submit এড়াতে request চলাকালীন সাধারণত কী করা হয়?', en: 'To avoid a double submit, what is usually done while a request is in flight?' },
        options: [
          { bn: 'বোতাম disabled রাখা (isSubmitting)', en: 'Keep the button disabled (isSubmitting)' },
          { bn: 'পেজ reload করা', en: 'Reload the page' },
          { bn: 'form মুছে ফেলা', en: 'Delete the form' },
          { bn: 'console.log করা', en: 'console.log something' },
        ],
        answer: 0,
        explanation: {
          bn: 'isSubmitting দিয়ে বোতাম disable করলে user বারবার ক্লিক করেও একাধিক request পাঠাতে পারে না।',
          en: 'Disabling the button with isSubmitting prevents repeated clicks from firing multiple requests.',
        },
        difficulty: 'medium',
      },
    ],
  },
  {
    id: 'forms.validation.quiz',
    lessonId: 'forms.validation',
    questions: [
      {
        id: 'forms.validation.quiz.q1',
        type: 'true_false',
        prompt: { bn: 'client-side validation ছাড়াও সার্ভারে আবার validate করা বাধ্যতামূলক।', en: 'Even with client-side validation, validating again on the server is mandatory.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: true,
        explanation: {
          bn: 'client validation bypass করা যায়; আসল সুরক্ষা সার্ভার-validation।',
          en: 'Client validation can be bypassed; the real safeguard is server validation.',
        },
        difficulty: 'medium',
      },
      {
        id: 'forms.validation.quiz.q2',
        type: 'multiple_choice',
        prompt: { bn: 'সাধারণত কখন field-এর error দেখানো ভালো UX?', en: 'When is it usually good UX to show a field’s error?' },
        options: [
          { bn: 'প্রথম কি-স্ট্রোক থেকেই আগ্রাসীভাবে', en: 'Aggressively from the very first keystroke' },
          { bn: 'field ছাড়ার পর (onBlur) বা submit-এ', en: 'After leaving the field (onBlur) or on submit' },
          { bn: 'কখনোই না', en: 'Never' },
          { bn: 'পেজ reload-এ', en: 'On page reload' },
        ],
        answer: 1,
        explanation: {
          bn: 'onBlur/submit-এ error দেখালে user বিরক্ত না হয়ে স্পষ্ট নির্দেশনা পায়।',
          en: 'Showing errors on blur/submit gives clear guidance without annoying the user.',
        },
        difficulty: 'medium',
      },
    ],
  },
  {
    id: 'forms.rhf.quiz',
    lessonId: 'forms.rhf',
    questions: [
      {
        id: 'forms.rhf.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'React Hook Form-এ validation চালিয়ে তারপর আপনার submit function ডাকতে কোনটি ব্যবহার হয়?', en: 'In React Hook Form, which runs validation and then calls your submit function?' },
        options: [
          { bn: 'register', en: 'register' },
          { bn: 'handleSubmit(onSubmit)', en: 'handleSubmit(onSubmit)' },
          { bn: 'useState', en: 'useState' },
          { bn: 'formState', en: 'formState' },
        ],
        answer: 1,
        explanation: {
          bn: 'handleSubmit আগে validation চালায়, সফল হলে তবেই আপনার onSubmit ডাকে।',
          en: 'handleSubmit runs validation first and only calls your onSubmit on success.',
        },
        difficulty: 'hard',
      },
      {
        id: 'forms.rhf.quiz.q2',
        type: 'multiple_choice',
        prompt: { bn: 'RHF-এ একটি input-কে form-এর সাথে যুক্ত করতে কোনটি?', en: 'In RHF, which connects an input to the form?' },
        options: [
          { bn: '{...register("email")}', en: '{...register("email")}' },
          { bn: 'value={email}', en: 'value={email}' },
          { bn: 'useEffect', en: 'useEffect' },
          { bn: 'onChange={setEmail}', en: 'onChange={setEmail}' },
        ],
        answer: 0,
        explanation: {
          bn: 'register(name) input-কে form-এ নিবন্ধন করে; এটি input-এ spread করতে হয়।',
          en: 'register(name) registers the input with the form; you spread it onto the input.',
        },
        difficulty: 'hard',
      },
    ],
  },
  {
    id: 'forms.zod.quiz',
    lessonId: 'forms.zod',
    questions: [
      {
        id: 'forms.zod.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'user-input যাচাইয়ে throw না করে ফল পেতে Zod-এর কোনটি ভালো?', en: 'To validate user input without throwing, which Zod method is better?' },
        options: [
          { bn: 'parse', en: 'parse' },
          { bn: 'safeParse', en: 'safeParse' },
          { bn: 'infer', en: 'infer' },
          { bn: 'object', en: 'object' },
        ],
        answer: 1,
        explanation: {
          bn: 'safeParse throw না করে { success, data|error } দেয়, তাই user-input-এ নিরাপদ।',
          en: 'safeParse returns { success, data|error } instead of throwing, so it is safe for user input.',
        },
        difficulty: 'hard',
      },
      {
        id: 'forms.zod.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'একই Zod schema client form validation ও server request validation — দুই জায়গায় পুনর্ব্যবহার করা যায়।', en: 'The same Zod schema can be reused for both client form validation and server request validation.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: true,
        explanation: {
          bn: 'একটিই schema client ও server-এ ভাগ করলে নিয়ম ও type সামঞ্জস্যপূর্ণ থাকে।',
          en: 'Sharing one schema across client and server keeps the rules and types consistent.',
        },
        difficulty: 'hard',
      },
    ],
  },
  {
    id: 'forms.a11y.quiz',
    lessonId: 'forms.a11y',
    questions: [
      {
        id: 'forms.a11y.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'accessibility-র জন্য প্রতিটি input-এর সাথে কী থাকা উচিত?', en: 'For accessibility, what should accompany every input?' },
        options: [
          { bn: 'শুধু একটি placeholder', en: 'Only a placeholder' },
          { bn: 'htmlFor/id দিয়ে যুক্ত একটি <label>', en: 'A <label> associated via htmlFor/id' },
          { bn: 'একটি console.log', en: 'A console.log' },
          { bn: 'একটি inline style', en: 'An inline style' },
        ],
        answer: 1,
        explanation: {
          bn: 'সঠিকভাবে যুক্ত <label> screen reader ব্যবহারকারীর কাছে input-কে বোধগম্য করে।',
          en: 'A properly associated <label> makes the input intelligible to screen-reader users.',
        },
        difficulty: 'hard',
      },
      {
        id: 'forms.a11y.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'user-input সরাসরি dangerouslySetInnerHTML দিয়ে render করা একটি XSS ঝুঁকি।', en: 'Rendering user input directly via dangerouslySetInnerHTML is an XSS risk.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: true,
        explanation: {
          bn: 'স্যানিটাইজ ছাড়া HTML হিসেবে user-input বসালে ক্ষতিকর script চলতে পারে — সাধারণ text হিসেবে render করুন।',
          en: 'Injecting user input as HTML without sanitising can run malicious scripts — render it as plain text.',
        },
        difficulty: 'hard',
      },
    ],
  },
];
