import type { Exercise, Lesson, Quiz } from '@devora/shared';

const MODULE = 'security';

/**
 * Level 25 — Security (skill: quality).
 *
 * Prerequisites: Levels 19 (Authentication), 20-22 (Backend, Database,
 * Full-Stack Architecture). Covers the security mindset / threat modeling,
 * input validation + injection, output encoding + XSS, access control + least
 * privilege (incl. mass assignment), secrets management, dependency hygiene,
 * transport/data protection, and secure defaults.
 *
 * Accuracy notes: examples reflect real attacks and defenses — parameterized
 * SQL, React's automatic escaping (and the danger of dangerouslySetInnerHTML on
 * web), field whitelisting against mass assignment, HTTPS-only transport,
 * server-side secrets. Security is taught as principles; no claim of a verified
 * production penetration test.
 *
 * Natural Bangla; technical terms (threat model, injection, XSS, least
 * privilege, mass assignment, secret, dependency, HTTPS, secure default) stay in
 * English.
 */
export const securityLessons: Lesson[] = [
  {
    id: 'sec.mindset',
    moduleId: MODULE,
    slug: 'the-security-mindset-and-threat-modeling',
    title: { bn: 'Security Mindset ও Threat Modeling', en: 'The Security Mindset and Threat Modeling' },
    order: 0,
    difficulty: 'medium',
    estimatedMinutes: 20,
    content: {
      definition: {
        bn: 'security mindset মানে একজন আক্রমণকারীর মতো ভাবা: "এই feature-কে কীভাবে অপব্যবহার করা যায়?" threat modeling হলো সেই প্রশ্নের কাঠামোবদ্ধ রূপ — কী রক্ষা করছি (asset), কে/কীভাবে আক্রমণ করতে পারে (threat), কোথায় দুর্বলতা (trust boundary), এবং কী প্রতিরক্ষা দরকার। নিরাপত্তা আলাদা feature নয়; এটি প্রতিটি সিদ্ধান্তের অংশ।',
        en: 'The security mindset means thinking like an attacker: "how could this feature be abused?" Threat modeling is the structured form of that question — what we protect (assets), who/how they might attack (threats), where the weaknesses are (trust boundaries), and what defenses are needed. Security is not a separate feature; it is part of every decision.',
      },
      motivation: {
        bn: 'ডেভেলপাররা সাধারণত "সঠিক ব্যবহার" ভাবে, আক্রমণকারীরা "ভুল ব্যবহার" খোঁজে। শুধু happy path ভাবলে দুর্বলতা অদৃশ্য থাকে। আগে থেকে threat চিন্তা করলে ঝুঁকি চিহ্নিত ও প্রতিরোধ করা যায়, বিপর্যয়ের পরে নয়।',
        en: 'Developers usually think about "correct use"; attackers look for "misuse". Thinking only of the happy path leaves weaknesses invisible. Reasoning about threats in advance lets you identify and prevent risks, rather than after a disaster.',
      },
      analogy: {
        bn: 'threat modeling হলো একটি বাড়ি বানানোর সময় চোরের চোখে দেখা: কোন জানালা দুর্বল, কোন দরজা অরক্ষিত, কোথায় মূল্যবান জিনিস। আগে ভাবলে তবেই সঠিক তালা ও অ্যালার্ম বসানো যায়।',
        en: 'Threat modeling is like looking at a house you are building through a burglar’s eyes: which window is weak, which door unguarded, where the valuables are. Only by thinking first can you install the right locks and alarms.',
      },
      syntax: [
        '// প্রতিটি feature-এ চারটি প্রশ্ন (threat modeling):',
        '// 1. কী রক্ষা করছি?        (asset: user data, টাকা, token)',
        '// 2. কে আক্রমণ করতে পারে?   (threat: বহিরাগত, অন্য user)',
        '// 3. কোথায় সীমানা?         (trust boundary: API, input)',
        '// 4. কী প্রতিরক্ষা দরকার?   (validation, auth, encryption)',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'শুধু "সঠিক ব্যবহার" ভেবে ডিজাইন করা, অপব্যবহার/আক্রমণ কল্পনা না করা। প্রতিটি feature-এ "এটি কীভাবে ভাঙা যায়?" জিজ্ঞেস করুন।',
          en: 'Designing with only "correct use" in mind, never imagining misuse/attack. Ask of every feature, "how could this be broken?"',
        },
        {
          bn: 'নিরাপত্তাকে শেষ মুহূর্তের add-on ভাবা। নিরাপত্তা শুরু থেকে প্রতিটি সিদ্ধান্তে ভাবা উচিত।',
          en: 'Treating security as a last-minute add-on. Security should be considered from the start in every decision.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'sec.mindset.quiz',
  },
  {
    id: 'sec.input',
    moduleId: MODULE,
    slug: 'input-validation-and-injection',
    title: { bn: 'Input Validation ও Injection', en: 'Input Validation and Injection' },
    order: 1,
    difficulty: 'hard',
    estimatedMinutes: 26,
    content: {
      definition: {
        bn: 'injection আক্রমণ ঘটে যখন অবিশ্বস্ত input-কে কোড/কমান্ড হিসেবে ব্যাখ্যা করা হয় — যেমন SQL injection (user input সরাসরি SQL-এ জুড়ে দিলে আক্রমণকারী query পাল্টে ফেলে)। দুটি মূল প্রতিরক্ষা: সীমানায় সব input কঠোরভাবে validate করা, এবং input-কে কখনো কোডের অংশ না বানিয়ে parameter হিসেবে পাঠানো (parameterized query)।',
        en: 'An injection attack happens when untrusted input is interpreted as code/commands — for example SQL injection (concatenating user input into SQL lets an attacker rewrite the query). Two key defenses: strictly validate all input at the boundary, and never make input part of the code but pass it as a parameter (a parameterized query).',
      },
      motivation: {
        bn: 'injection ওয়েব নিরাপত্তার সবচেয়ে পুরোনো ও বিপজ্জনক শ্রেণির একটি — একটি ভুল concatenation পুরো ডেটাবেজ ফাঁস/মুছে দিতে পারে। "client তো যাচাই করেছে" যথেষ্ট নয়; আক্রমণকারী সরাসরি API-তে ক্ষতিকর payload পাঠায়। server-এ validation + parameterization অপরিহার্য।',
        en: 'Injection is one of the oldest and most dangerous classes of web security — a single bad concatenation can leak/wipe an entire database. "The client validated it" is not enough; an attacker sends a malicious payload straight to the API. Server-side validation + parameterization are essential.',
      },
      analogy: {
        bn: 'SQL injection হলো একটি ফর্মের "নাম" ঘরে গোপন নির্দেশ লিখে দেওয়ার মতো, যা ক্লার্ক নির্দেশ ভেবে পালন করে ফেলে। parameterized query হলো ক্লার্ককে বলা: "এই ঘরে যা-ই থাকুক, তা নিছক নাম, নির্দেশ নয়" — তাই লুকানো আদেশ আর কাজ করে না।',
        en: 'SQL injection is like writing a hidden instruction in a form’s "name" field, which the clerk mistakes for an order and obeys. A parameterized query tells the clerk: "whatever is in this field, it is merely a name, not an instruction" — so the hidden command no longer works.',
      },
      syntax: [
        '// ❌ SQL injection: input সরাসরি query-তে',
        '// `SELECT * FROM users WHERE email = \'${email}\'`',
        '//   email = "\' OR 1=1 --"  → পুরো table ফাঁস',
        '',
        '// ✅ parameterized: input মান হিসেবে, কোড নয়',
        'db.query("SELECT * FROM users WHERE email = $1", [email]);',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'user input সরাসরi SQL/command string-এ concatenate করা। সবসময় parameterized query/placeholder ব্যবহার করুন।',
          en: 'Concatenating user input directly into a SQL/command string. Always use parameterized queries/placeholders.',
        },
        {
          bn: 'শুধু client-side validation-এর উপর নির্ভর করা। আক্রমণকারী client বাইপাস করে; server সীমানায় সবসময় আবার validate করুন।',
          en: 'Relying only on client-side validation. An attacker bypasses the client; always re-validate at the server boundary.',
        },
      ],
    },
    exerciseIds: ['sec.input.ex1'],
    quizId: 'sec.input.quiz',
  },
  {
    id: 'sec.output',
    moduleId: MODULE,
    slug: 'output-encoding-and-xss',
    title: { bn: 'Output Encoding ও XSS', en: 'Output Encoding and XSS' },
    order: 2,
    difficulty: 'hard',
    estimatedMinutes: 24,
    content: {
      definition: {
        bn: 'Cross-Site Scripting (XSS) ঘটে যখন অবিশ্বস্ত ডেটা (যেমন user-এর লেখা মন্তব্য) পৃষ্ঠায় কোড হিসেবে রান হয়। প্রতিরক্ষা output encoding/escaping: ডেটাকে text হিসেবে দেখানো, কখনো executable markup হিসেবে নয়। React/React Native ডিফল্টে text escape করে; বিপদ আসে web-এ dangerouslySetInnerHTML-এর মতো raw HTML বসানোর সময়।',
        en: 'Cross-Site Scripting (XSS) happens when untrusted data (such as a user’s comment) runs as code on the page. The defense is output encoding/escaping: render data as text, never as executable markup. React/React Native escape text by default; the danger comes when injecting raw HTML on web, such as with dangerouslySetInnerHTML.',
      },
      motivation: {
        bn: 'XSS দিয়ে আক্রমণকারী অন্য user-এর session/token চুরি, পাতা বদলানো বা তার হয়ে কাজ করতে পারে। যেহেতু অনেক অ্যাপ user-এর দেওয়া লেখা দেখায়, output সঠিকভাবে escape না করলে এই ঝুঁকি সর্বত্র। ডিফল্ট escaping ভাঙবেন না; raw HTML বসানো এড়ান।',
        en: 'With XSS an attacker can steal another user’s session/token, alter the page, or act on their behalf. Since many apps display user-provided text, failing to escape output correctly puts this risk everywhere. Do not break the default escaping; avoid injecting raw HTML.',
      },
      analogy: {
        bn: 'output encoding হলো একটি চিঠি হুবহু উদ্ধৃতি-চিহ্নে ছাপানো: পাঠক বোঝে এটি কারও বলা কথা, নিজের জন্য আদেশ নয়। escape না করা মানে user-এর লেখাকে সিস্টেমের নিজের নির্দেশ ভেবে পালন করা।',
        en: 'Output encoding is like printing a letter exactly within quotation marks: the reader understands it is someone’s words, not an order for themselves. Not escaping means treating the user’s text as the system’s own instruction and obeying it.',
      },
      syntax: [
        '// ✅ React/React Native: text ডিফল্টে escaped (নিরাপদ)',
        '<Text>{userComment}</Text>  // <script> হিসেবে রান হবে না',
        '',
        '// ❌ web-এ raw HTML বসানো = XSS ঝুঁকি',
        '// <div dangerouslySetInnerHTML={{ __html: userComment }} />',
        '//   → অবিশ্বস্ত হলে কখনো করবেন না (বা আগে sanitize করুন)',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'অবিশ্বস্ত user ডেটা raw HTML হিসেবে বসানো (যেমন dangerouslySetInnerHTML) sanitize ছাড়া। এটি XSS খুলে দেয়; text হিসেবে দেখান বা আগে sanitize করুন।',
          en: 'Injecting untrusted user data as raw HTML (e.g. dangerouslySetInnerHTML) without sanitizing. This opens XSS; render as text or sanitize first.',
        },
        {
          bn: 'ধরে নেওয়া input-এ validation থাকলেই output নিরাপদ। input validation ও output encoding ভিন্ন প্রতিরক্ষা — দুটিই দরকার।',
          en: 'Assuming that input validation alone makes output safe. Input validation and output encoding are different defenses — you need both.',
        },
      ],
    },
    exerciseIds: ['sec.output.ex1'],
    quizId: 'sec.output.quiz',
  },
  {
    id: 'sec.authz',
    moduleId: MODULE,
    slug: 'access-control-and-least-privilege',
    title: { bn: 'Access Control ও Least Privilege', en: 'Access Control and Least Privilege' },
    order: 3,
    difficulty: 'hard',
    estimatedMinutes: 26,
    content: {
      definition: {
        bn: 'least privilege নীতি: প্রতিটি user/component/token-কে ঠিক ততটুকুই অনুমতি দিন যতটুকু তার কাজের জন্য দরকার, এর বেশি নয়। এর সঙ্গে জড়িত mass assignment ঝুঁকি: client-এর পাঠানো পুরো object অন্ধভাবে গ্রহণ করলে user নিষিদ্ধ field (যেমন role: "admin") সেট করে ফেলতে পারে। প্রতিরক্ষা: শুধু অনুমোদিত field গ্রহণ করা (whitelist)।',
        en: 'The least-privilege principle: give each user/component/token exactly the permissions needed for its job, and no more. Related is the mass-assignment risk: blindly accepting a whole object sent by the client lets a user set forbidden fields (e.g. role: "admin"). The defense: accept only allowed fields (whitelist).',
      },
      motivation: {
        bn: 'অতিরিক্ত অনুমতি মানে একটি compromise-এর ক্ষতি অনেক বড় — একটি ফাঁস-হওয়া token যদি সব কিছু করতে পারে, বিপর্যয়। আর req.body অন্ধভাবে গ্রহণ করা একটি সাধারণ, মারাত্মক বাগ (privilege escalation)। least privilege ক্ষতির পরিধি ছোট রাখে।',
        en: 'Excess permission means the damage of one compromise is far larger — a leaked token that can do everything is a disaster. And blindly accepting req.body is a common, severe bug (privilege escalation). Least privilege keeps the blast radius small.',
      },
      analogy: {
        bn: 'least privilege হলো হোটেলের key-card: আপনার card শুধু আপনার ঘর ও লবি খোলে, অন্যের ঘর বা ম্যানেজারের অফিস নয়। mass assignment হলো অতিথিকে নিজের card-এ নিজেই "master key" লেখার সুযোগ দেওয়া — যা কখনো দেওয়া উচিত নয়।',
        en: 'Least privilege is like a hotel key-card: yours opens only your room and the lobby, not others’ rooms or the manager’s office. Mass assignment is like letting a guest write "master key" onto their own card — which must never be allowed.',
      },
      syntax: [
        '// ❌ mass assignment: পুরো body অন্ধভাবে গ্রহণ',
        '// user.update(req.body) → user role="admin" পাঠিয়ে দিতে পারে!',
        '',
        '// ✅ whitelist: শুধু অনুমোদিত field',
        'const { name, bio } = req.body;      // role বাদ',
        'await user.update({ name, bio });',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'req.body সরাসরি update/create-এ পাস করা (mass assignment)। user সংবেদনশীল field (role, isAdmin, ownerId) সেট করে ফেলতে পারে; শুধু অনুমোদিত field whitelist করুন।',
          en: 'Passing req.body straight into an update/create (mass assignment). A user can set sensitive fields (role, isAdmin, ownerId); whitelist only allowed fields.',
        },
        {
          bn: 'সবাইকে/সব token-কে প্রয়োজনের বেশি অনুমতি দেওয়া। least privilege মেনে ঠিক ততটুকুই দিন যতটুকু দরকার।',
          en: 'Granting everyone/every token more permission than needed. Follow least privilege and give exactly what is required.',
        },
      ],
    },
    exerciseIds: ['sec.authz.ex1'],
    quizId: 'sec.authz.quiz',
  },
  {
    id: 'sec.secrets',
    moduleId: MODULE,
    slug: 'managing-secrets-safely',
    title: { bn: 'Secret নিরাপদে সামলানো', en: 'Managing Secrets Safely' },
    order: 4,
    difficulty: 'hard',
    estimatedMinutes: 24,
    content: {
      definition: {
        bn: 'secret (API key, signing secret, database password) এমন তথ্য যা ফাঁস হলে সিস্টেম compromise হয়। নিরাপদ ব্যবস্থাপনা: secret শুধু server-side environment-এ রাখা, কখনো source control বা client bundle-এ নয়; .env গোপন (gitignore); এবং ফাঁস হলে দ্রুত rotate (বদলানো)। এই প্রজেক্টের কঠোর নিয়ম: AI provider key একান্ত server-side, client-এ কখনো নয়।',
        en: 'A secret (API key, signing secret, database password) is information that, if leaked, compromises the system. Safe management: keep secrets only in the server-side environment, never in source control or the client bundle; keep .env private (gitignore); and rotate (replace) fast if leaked. This project’s strict rule: the AI provider key is server-side only, never on the client.',
      },
      motivation: {
        bn: 'একটি ফাঁস-হওয়া key দিয়ে আক্রমণকারী আপনার হয়ে billing চালাতে, ডেটা পড়তে, বা token জাল করতে পারে। client bundle বা git history-তে secret একবার গেলে তা স্থায়ীভাবে উন্মুক্ত ধরতে হয়। তাই secret আলাদা, নিয়ন্ত্রিত ও কখনো কোডে-নয় রাখা মৌলিক।',
        en: 'With a leaked key an attacker can run up your billing, read data, or forge tokens on your behalf. Once a secret reaches the client bundle or git history, it must be considered permanently exposed. So keeping secrets separate, controlled and never-in-code is fundamental.',
      },
      analogy: {
        bn: 'secret হলো ব্যাংকের ভল্টের চাবি: আপনি সেটি ব্যাংকের দেয়ালে ঝুলিয়ে রাখেন না (client/repo), একটি নিরাপদ, নিয়ন্ত্রিত জায়গায় রাখেন (server env)। হারিয়ে গেলে সঙ্গে সঙ্গে তালা বদলান (rotate)।',
        en: 'A secret is like a bank vault key: you do not hang it on the bank’s wall (client/repo); you keep it in a safe, controlled place (server env). If it is lost, you change the lock immediately (rotate).',
      },
      syntax: [
        '// ✅ server-side env থেকে; কোডে/ client-এ নয়',
        'const key = process.env.AI_API_KEY; // SERVER-SIDE ONLY',
        '',
        '// ❌ কখনো নয়:',
        '// - client bundle-এ key পাঠানো',
        '// - repo/.env commit করা  → ফাঁস হলে rotate করুন',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'AI provider/API key client code বা repo-তে রাখা। provider secret একান্ত server-side; ফাঁস হলে অপব্যবহার ও billing-ক্ষতি হয়।',
          en: 'Putting an AI provider/API key in client code or the repo. Provider secrets are server-side only; a leak means abuse and billing damage.',
        },
        {
          bn: 'secret ফাঁস হলেও rotate না করা। একবার উন্মুক্ত secret চিরকাল ঝুঁকিপূর্ণ; দ্রুত বদলান।',
          en: 'Not rotating a secret after a leak. An exposed secret is risky forever; replace it quickly.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'sec.secrets.quiz',
  },
  {
    id: 'sec.dependencies',
    moduleId: MODULE,
    slug: 'dependency-hygiene-and-supply-chain',
    title: { bn: 'Dependency Hygiene ও Supply Chain', en: 'Dependency Hygiene and Supply Chain' },
    order: 5,
    difficulty: 'hard',
    estimatedMinutes: 22,
    content: {
      definition: {
        bn: 'আধুনিক অ্যাপ বহু third-party package-এর উপর নির্ভর করে — এগুলোর দুর্বলতা আপনার অ্যাপেরও দুর্বলতা (supply chain risk)। dependency hygiene: শুধু প্রয়োজনীয় ও বিশ্বস্ত package নেওয়া, নিয়মিত audit করে পরিচিত দুর্বলতা খোঁজা ও আপডেট করা, এবং lockfile দিয়ে ঠিক কোন সংস্করণ চলছে তা স্থির রাখা।',
        en: 'A modern app depends on many third-party packages — their vulnerabilities become your app’s vulnerabilities (supply-chain risk). Dependency hygiene: take only necessary and trusted packages, regularly audit for known vulnerabilities and update, and use a lockfile to pin exactly which versions run.',
      },
      motivation: {
        bn: 'আপনার নিজের কোড নিখুঁত হলেও একটি দুর্বল dependency পুরো অ্যাপ compromise করতে পারে। অনেক বড় breach এসেছে পুরোনো/দূষিত package থেকে। নিয়মিত audit ও সংযমী dependency নীতি এই বিশাল, প্রায়-অদৃশ্য আক্রমণ-তল ছোট রাখে।',
        en: 'Even if your own code is flawless, one vulnerable dependency can compromise the whole app. Many major breaches came from outdated/malicious packages. Regular audits and a restrained dependency policy keep this huge, nearly-invisible attack surface small.',
      },
      analogy: {
        bn: 'dependency হলো খাবারের উপকরণ: একটিও দূষিত উপকরণ পুরো রান্না নষ্ট করে। তাই বিশ্বস্ত সরবরাহকারী বাছুন, মেয়াদ (vulnerability) পরীক্ষা করুন, আর অপ্রয়োজনীয় উপকরণে রান্নাঘর ভরবেন না।',
        en: 'A dependency is like a food ingredient: a single tainted ingredient spoils the whole dish. So choose trusted suppliers, check expiry (vulnerabilities), and do not fill the kitchen with unnecessary ingredients.',
      },
      syntax: [
        '// পরিচিত দুর্বলতা খুঁজুন ও আপডেট করুন',
        'pnpm audit            // known vulnerabilities',
        'pnpm outdated         // পুরোনো package',
        '',
        '// lockfile ঠিক সংস্করণ স্থির রাখে (reproducible build)',
        '// নতুন dependency যোগের আগে: সত্যিই দরকার? বিশ্বস্ত?',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'dependency কখনো audit/আপডেট না করা, ফলে পরিচিত দুর্বলতা বছরের পর বছর থেকে যায়। নিয়মিত audit ও আপডেট করুন।',
          en: 'Never auditing/updating dependencies, so known vulnerabilities linger for years. Audit and update regularly.',
        },
        {
          bn: 'সামান্য কাজের জন্য অসংখ্য অপরিচিত package যোগ করা। প্রতিটি dependency একটি ঝুঁকি; সংযমী ও বিশ্বস্ত থাকুন।',
          en: 'Adding countless unfamiliar packages for trivial tasks. Every dependency is a risk; stay restrained and trusted.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'sec.dependencies.quiz',
  },
  {
    id: 'sec.transport',
    moduleId: MODULE,
    slug: 'transport-and-data-protection',
    title: { bn: 'Transport ও Data Protection', en: 'Transport and Data Protection' },
    order: 6,
    difficulty: 'hard',
    estimatedMinutes: 22,
    content: {
      definition: {
        bn: 'ডেটা রক্ষা করতে হয় দুই অবস্থায়: চলার পথে (in transit) এবং সংরক্ষণে (at rest)। transit-এ সবসময় HTTPS/TLS ব্যবহার করুন, যাতে token/ডেটা পথে কেউ পড়তে বা বদলাতে না পারে। at rest-এ সংবেদনশীল ডেটা উপযুক্তভাবে সুরক্ষিত রাখুন (password → hash, credential → secure store/encryption) এবং যতটা সম্ভব কম সংবেদনশীল ডেটা সংরক্ষণ করুন।',
        en: 'Data must be protected in two states: in transit and at rest. In transit, always use HTTPS/TLS so no one can read or alter tokens/data on the way. At rest, protect sensitive data appropriately (passwords → hash, credentials → secure store/encryption) and store as little sensitive data as possible.',
      },
      motivation: {
        bn: 'HTTP-তে পাঠানো token/password open Wi-Fi-তে যে কেউ পড়ে ফেলতে পারে (man-in-the-middle)। আর অপ্রয়োজনীয় সংবেদনশীল ডেটা সংরক্ষণ করলে ফাঁসের ক্ষতি বড় হয়। transit ও rest উভয় রক্ষা করাই সম্পূর্ণ ডেটা-সুরক্ষা।',
        en: 'A token/password sent over HTTP can be read by anyone on open Wi-Fi (man-in-the-middle). And storing unnecessary sensitive data makes a leak more damaging. Protecting both transit and rest is complete data protection.',
      },
      analogy: {
        bn: 'HTTPS হলো টাকা পাঠানোর জন্য সিল-করা সাঁজোয়া গাড়ি, HTTP হলো খোলা হাতে রাস্তায় নিয়ে যাওয়া। at-rest সুরক্ষা হলো টাকা ভল্টে রাখা, টেবিলের উপর নয় — আর যা না-রাখলেও চলে তা একেবারেই না রাখা।',
        en: 'HTTPS is a sealed armoured van for sending money; HTTP is carrying it in your open hands on the street. At-rest protection is keeping money in a vault, not on the table — and not keeping what you do not need at all.',
      },
      syntax: [
        '// in transit: সবসময় HTTPS (HTTP নয়)',
        'const API = "https://api.devora.app"; // ✅',
        '// const API = "http://...";          // ❌ পথে চুরি/পরিবর্তন সম্ভব',
        '',
        '// at rest: password→hash, token→secure store, কম ডেটা রাখুন',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'production-এ HTTP ব্যবহার করে token/সংবেদনশীল ডেটা পাঠানো। সবসময় HTTPS/TLS ব্যবহার করুন।',
          en: 'Using HTTP in production to send tokens/sensitive data. Always use HTTPS/TLS.',
        },
        {
          bn: 'প্রয়োজনের চেয়ে বেশি সংবেদনশীল ডেটা সংরক্ষণ করা। যা দরকার নেই তা রাখবেন না; রাখলে উপযুক্তভাবে সুরক্ষিত রাখুন।',
          en: 'Storing more sensitive data than needed. Do not keep what you do not need; if you do, protect it appropriately.',
        },
      ],
    },
    exerciseIds: ['sec.transport.ex1'],
    quizId: 'sec.transport.quiz',
  },
  {
    id: 'sec.defaults',
    moduleId: MODULE,
    slug: 'secure-defaults-and-defense-in-depth',
    title: { bn: 'Secure Defaults ও Defense in Depth', en: 'Secure Defaults and Defense in Depth' },
    order: 7,
    difficulty: 'expert',
    estimatedMinutes: 24,
    content: {
      definition: {
        bn: 'secure by default মানে সিস্টেমের ডিফল্ট অবস্থাই নিরাপদ — নিরাপত্তা পেতে বাড়তি কিছু করতে হয় না, বরং খোলা রাখতে সচেতন সিদ্ধান্ত লাগে (যেমন ডিফল্টে সব access বন্ধ, প্রয়োজনে খোলা)। defense in depth মানে একাধিক স্তরে প্রতিরক্ষা — একটি স্তর ব্যর্থ হলেও পরেরটি রক্ষা করে (validation + auth + least privilege + HTTPS একসাথে)।',
        en: 'Secure by default means the system’s default state is already safe — you do not need extra work to be secure; rather, opening things up requires a conscious decision (e.g. deny all access by default, allow when needed). Defense in depth means layered protection — if one layer fails, the next still protects (validation + auth + least privilege + HTTPS together).',
      },
      motivation: {
        bn: 'ডিফল্ট অনিরাপদ হলে কেউ-না-কেউ সুরক্ষা "চালু করতে" ভুলবেই — এবং সেটিই breach। secure default সেই মানবিক ভুলকে নিরাপদ করে। আর কোনো একক প্রতিরক্ষা নিখুঁত নয়; স্তরে স্তরে প্রতিরক্ষা একটি স্তরের ব্যর্থতাকে বিপর্যয় হতে দেয় না।',
        en: 'If the default is insecure, someone will inevitably forget to "turn on" protection — and that is the breach. Secure defaults make that human error safe. And no single defense is perfect; layered defense keeps one layer’s failure from becoming a disaster.',
      },
      analogy: {
        bn: 'secure default হলো এমন দরজা যা ছেড়ে দিলে নিজে থেকেই তালাবদ্ধ হয় (খোলা রাখতে ইচ্ছাকৃত চেষ্টা লাগে)। defense in depth হলো একটি দুর্গ: পরিখা, প্রাচীর, ফটক, প্রহরী — একটি ভাঙলেও পরেরটি ঠেকায়।',
        en: 'A secure default is a door that locks itself when let go (keeping it open takes deliberate effort). Defense in depth is a castle: moat, wall, gate, guards — if one is breached the next still holds.',
      },
      syntax: [
        '// secure default: ডিফল্টে deny, ইচ্ছাকৃতভাবে allow',
        'if (!isExplicitlyAllowed(user, action)) throw new Forbidden();',
        '',
        '// defense in depth: একাধিক স্তর একসাথে',
        '// HTTPS + input validation + auth + authz + least privilege',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'ডিফল্টে সব খোলা রাখা এবং সুরক্ষা "পরে যোগ করব" ভাবা। ডিফল্ট deny রাখুন; প্রয়োজনে ইচ্ছাকৃতভাবে allow করুন।',
          en: 'Leaving everything open by default and planning to "add security later". Default to deny; allow deliberately when needed.',
        },
        {
          bn: 'একটিমাত্র প্রতিরক্ষার উপর সব নির্ভর করা। কোনো স্তর নিখুঁত নয়; একাধিক স্তরে প্রতিরক্ষা (defense in depth) রাখুন।',
          en: 'Relying entirely on a single defense. No layer is perfect; keep protection in multiple layers (defense in depth).',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'sec.defaults.quiz',
  },
];

export const securityExercises: Exercise[] = [
  {
    id: 'sec.input.ex1',
    lessonId: 'sec.input',
    type: 'fix_the_bug',
    prompt: {
      bn: 'এই query user-এর email সরাসরি SQL string-এ জুড়ে দিচ্ছে — একটি ক্লাসিক SQL injection ছিদ্র (email = "\' OR 1=1 --" পুরো table ফাঁস করতে পারে)। parameterized query/placeholder দিয়ে ঠিক করুন।',
      en: 'This query concatenates the user’s email straight into the SQL string — a classic SQL injection hole (email = "\' OR 1=1 --" could leak the whole table). Fix it with a parameterized query/placeholder.',
    },
    starterCode: [
      'function findByEmail(email) {',
      '  return db.query(',
      '    `SELECT * FROM users WHERE email = \'${email}\'`',
      '  );',
      '}',
    ].join('\n'),
    solution: [
      'function findByEmail(email) {',
      '  return db.query(',
      '    "SELECT * FROM users WHERE email = $1",',
      '    [email],',
      '  );',
      '}',
    ].join('\n'),
    hints: [
      { bn: 'input কখনো SQL string-এ concatenate করবেন না; তা কোড নয়, মান হওয়া উচিত।', en: 'Never concatenate input into the SQL string; it should be a value, not code.' },
      { bn: 'placeholder ($1) ও আলাদা values array ব্যবহার করুন।', en: 'Use a placeholder ($1) and a separate values array.' },
    ],
    difficulty: 'hard',
  },
  {
    id: 'sec.output.ex1',
    lessonId: 'sec.output',
    type: 'fix_the_bug',
    prompt: {
      bn: 'এই (web) component user-এর মন্তব্য dangerouslySetInnerHTML দিয়ে raw HTML হিসেবে বসাচ্ছে — একটি XSS ছিদ্র (মন্তব্যে <script> থাকলে তা রান হবে)। মন্তব্যটি নিরাপদ escaped text হিসেবে render করে ঠিক করুন।',
      en: 'This (web) component injects the user’s comment as raw HTML via dangerouslySetInnerHTML — an XSS hole (a <script> in the comment would run). Fix it by rendering the comment as safe, escaped text.',
    },
    starterCode: [
      'function Comment({ text }) {',
      '  return <div dangerouslySetInnerHTML={{ __html: text }} />;',
      '}',
    ].join('\n'),
    solution: [
      'function Comment({ text }) {',
      '  // React text ডিফল্টে escape করে — <script> রান হবে না',
      '  return <div>{text}</div>;',
      '}',
    ].join('\n'),
    hints: [
      { bn: 'অবিশ্বস্ত ডেটা raw HTML হিসেবে বসাবেন না; text হিসেবে দেখান।', en: 'Do not inject untrusted data as raw HTML; render it as text.' },
      { bn: '{text}-কে সরাসরি JSX-এ রাখুন; React স্বয়ংক্রিয়ভাবে escape করবে।', en: 'Put {text} directly in JSX; React escapes it automatically.' },
    ],
    difficulty: 'hard',
  },
  {
    id: 'sec.authz.ex1',
    lessonId: 'sec.authz',
    type: 'fix_the_bug',
    prompt: {
      bn: 'এই update handler পুরো req.body সরাসরি update-এ পাস করছে (mass assignment) — তাই user "role": "admin" পাঠিয়ে নিজেকে admin বানিয়ে ফেলতে পারে। শুধু অনুমোদিত field whitelist করে ঠিক করুন।',
      en: 'This update handler passes the whole req.body straight into update (mass assignment) — so a user could send "role": "admin" and make themselves admin. Fix it by whitelisting only the allowed fields.',
    },
    starterCode: [
      'async function updateProfile(req, userId) {',
      '  return users.update(userId, req.body);',
      '}',
    ].join('\n'),
    solution: [
      'async function updateProfile(req, userId) {',
      '  const { name, bio } = req.body; // role/isAdmin ইত্যাদি বাদ',
      '  return users.update(userId, { name, bio });',
      '}',
    ].join('\n'),
    hints: [
      { bn: 'req.body অন্ধভাবে পাস করবেন না; user সংবেদনশীল field (role) সেট করতে পারে।', en: 'Do not pass req.body blindly; a user can set sensitive fields (role).' },
      { bn: 'শুধু অনুমোদিত field (name, bio) বের করে update করুন।', en: 'Extract only the allowed fields (name, bio) and update with those.' },
    ],
    difficulty: 'hard',
  },
  {
    id: 'sec.transport.ex1',
    lessonId: 'sec.transport',
    type: 'fix_the_bug',
    prompt: {
      bn: 'এই client token সহ request একটি http:// URL-এ পাঠাচ্ছে — token পথে (যেমন open Wi-Fi-তে) চুরি হতে পারে। URL-টি https:// করে ঠিক করুন।',
      en: 'This client sends a request with a token to an http:// URL — the token can be stolen in transit (e.g. on open Wi-Fi). Fix it by using an https:// URL.',
    },
    starterCode: [
      'const API_BASE = "http://api.devora.app";',
      '',
      'fetch(`${API_BASE}/me`, {',
      '  headers: { Authorization: `Bearer ${token}` },',
      '});',
    ].join('\n'),
    solution: [
      'const API_BASE = "https://api.devora.app";',
      '',
      'fetch(`${API_BASE}/me`, {',
      '  headers: { Authorization: `Bearer ${token}` },',
      '});',
    ].join('\n'),
    hints: [
      { bn: 'HTTP-তে token পথে পড়া/বদলানো যায়; এনক্রিপ্টেড transport দরকার।', en: 'Over HTTP a token can be read/altered in transit; you need encrypted transport.' },
      { bn: 'URL-টি https:// করুন।', en: 'Change the URL to https://.' },
    ],
    difficulty: 'hard',
  },
];

export const securityQuizzes: Quiz[] = [
  {
    id: 'sec.mindset.quiz',
    lessonId: 'sec.mindset',
    questions: [
      {
        id: 'sec.mindset.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'threat modeling মূলত কী?', en: 'What is threat modeling essentially?' },
        options: [
          { bn: 'অ্যাপের রঙ বাছাই', en: 'Choosing the app’s colours' },
          { bn: 'আক্রমণকারীর দৃষ্টিতে ভেবে asset/threat/সীমানা/প্রতিরক্ষা চিহ্নিত করা', en: 'Thinking like an attacker to identify assets/threats/boundaries/defenses' },
          { bn: 'test লেখা', en: 'Writing tests' },
          { bn: 'ডেটাবেজ index তৈরি', en: 'Creating database indexes' },
        ],
        answer: 1,
        explanation: {
          bn: 'threat modeling আগেভাগে ঝুঁকি চিহ্নিত করে সঠিক প্রতিরক্ষা বেছে নিতে সাহায্য করে।',
          en: 'Threat modeling identifies risks up front and helps choose the right defenses.',
        },
        difficulty: 'medium',
      },
      {
        id: 'sec.mindset.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'নিরাপত্তা একটি আলাদা feature যা সবকিছু শেষ হওয়ার পর যোগ করা উচিত।', en: 'Security is a separate feature best added after everything else is done.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: false,
        explanation: {
          bn: 'নিরাপত্তা শুরু থেকে প্রতিটি সিদ্ধান্তের অংশ; শেষের add-on নয়।',
          en: 'Security is part of every decision from the start, not a last add-on.',
        },
        difficulty: 'medium',
      },
    ],
  },
  {
    id: 'sec.input.quiz',
    lessonId: 'sec.input',
    questions: [
      {
        id: 'sec.input.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'SQL injection ঠেকানোর মূল উপায় কী?', en: 'What is the key way to prevent SQL injection?' },
        options: [
          { bn: 'input বড় হাতের করা', en: 'Uppercasing the input' },
          { bn: 'parameterized query/placeholder ব্যবহার করা (input কোড নয়, মান)', en: 'Using parameterized queries/placeholders (input as a value, not code)' },
          { bn: 'query দ্রুত করা', en: 'Making the query faster' },
          { bn: 'শুধু client-এ validate করা', en: 'Validating only on the client' },
        ],
        answer: 1,
        explanation: {
          bn: 'parameterized query input-কে মান হিসেবে পাঠায়, তাই লুকানো SQL আর কোড হিসেবে চলে না।',
          en: 'A parameterized query sends input as a value, so hidden SQL no longer runs as code.',
        },
        difficulty: 'hard',
      },
      {
        id: 'sec.input.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'client-side validation থাকলে server-এ আবার validate করার দরকার নেই।', en: 'If there is client-side validation, there is no need to validate again on the server.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: false,
        explanation: {
          bn: 'আক্রমণকারী client বাইপাস করে সরাসরি API-তে payload পাঠায়; server-এ validation আবশ্যক।',
          en: 'An attacker bypasses the client and sends payloads straight to the API; server validation is essential.',
        },
        difficulty: 'hard',
      },
    ],
  },
  {
    id: 'sec.output.quiz',
    lessonId: 'sec.output',
    questions: [
      {
        id: 'sec.output.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'XSS ঠেকাতে অবিশ্বস্ত user ডেটা কীভাবে দেখানো উচিত?', en: 'To prevent XSS, how should untrusted user data be displayed?' },
        options: [
          { bn: 'raw HTML হিসেবে (dangerouslySetInnerHTML)', en: 'As raw HTML (dangerouslySetInnerHTML)' },
          { bn: 'escaped text হিসেবে (React ডিফল্টে যা করে)', en: 'As escaped text (as React does by default)' },
          { bn: 'executable script হিসেবে', en: 'As an executable script' },
          { bn: 'কোনোভাবেই নয়', en: 'Not at all' },
        ],
        answer: 1,
        explanation: {
          bn: 'escaped text হিসেবে দেখালে <script>-এর মতো payload কোড নয়, নিছক লেখা হিসেবে থাকে।',
          en: 'Rendered as escaped text, a payload like <script> stays mere text, not code.',
        },
        difficulty: 'hard',
      },
      {
        id: 'sec.output.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'input validation থাকলেই output encoding/escaping আর দরকার নেই।', en: 'If there is input validation, output encoding/escaping is no longer needed.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: false,
        explanation: {
          bn: 'input validation ও output encoding ভিন্ন প্রতিরক্ষা; XSS ঠেকাতে output-ও escape করতে হয়।',
          en: 'Input validation and output encoding are different defenses; output must also be escaped to prevent XSS.',
        },
        difficulty: 'hard',
      },
    ],
  },
  {
    id: 'sec.authz.quiz',
    lessonId: 'sec.authz',
    questions: [
      {
        id: 'sec.authz.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: '"mass assignment" দুর্বলতা কী?', en: 'What is the "mass assignment" vulnerability?' },
        options: [
          { bn: 'একসাথে অনেক user তৈরি করা', en: 'Creating many users at once' },
          { bn: 'client-এর পুরো object অন্ধভাবে গ্রহণ করা, ফলে user নিষিদ্ধ field (role) সেট করতে পারে', en: 'Blindly accepting the client’s whole object, letting a user set forbidden fields (role)' },
          { bn: 'অনেক ডেটা cache করা', en: 'Caching a lot of data' },
          { bn: 'অনেক index তৈরি', en: 'Creating many indexes' },
        ],
        answer: 1,
        explanation: {
          bn: 'req.body অন্ধভাবে নিলে user role/isAdmin-এর মতো field সেট করে privilege escalation করতে পারে।',
          en: 'Accepting req.body blindly lets a user set fields like role/isAdmin for privilege escalation.',
        },
        difficulty: 'hard',
      },
      {
        id: 'sec.authz.quiz.q2',
        type: 'multiple_choice',
        prompt: { bn: 'least privilege নীতি কী বলে?', en: 'What does the least-privilege principle say?' },
        options: [
          { bn: 'সবাইকে সর্বোচ্চ অনুমতি দাও', en: 'Give everyone maximum permission' },
          { bn: 'প্রতিটিকে ঠিক ততটুকুই অনুমতি দাও যতটুকু দরকার, এর বেশি নয়', en: 'Give each exactly the permission needed, and no more' },
          { bn: 'কাউকে কোনো অনুমতি দিও না', en: 'Give no one any permission' },
          { bn: 'অনুমতি এলোমেলোভাবে দাও', en: 'Assign permissions at random' },
        ],
        answer: 1,
        explanation: {
          bn: 'least privilege compromise-এর ক্ষতির পরিধি ছোট রাখে।',
          en: 'Least privilege keeps the blast radius of a compromise small.',
        },
        difficulty: 'hard',
      },
    ],
  },
  {
    id: 'sec.secrets.quiz',
    lessonId: 'sec.secrets',
    questions: [
      {
        id: 'sec.secrets.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'একটি AI provider API key কোথায় থাকা উচিত?', en: 'Where should an AI provider API key live?' },
        options: [
          { bn: 'client bundle-এ', en: 'In the client bundle' },
          { bn: 'repo-তে committed', en: 'Committed in the repo' },
          { bn: 'শুধু server-side environment-এ', en: 'Only in the server-side environment' },
          { bn: 'একটি public URL-এ', en: 'At a public URL' },
        ],
        answer: 2,
        explanation: {
          bn: 'provider secret একান্ত server-side; client/repo-তে গেলে ফাঁস ও অপব্যবহার হয়।',
          en: 'A provider secret is server-side only; in the client/repo it leaks and gets abused.',
        },
        difficulty: 'hard',
      },
      {
        id: 'sec.secrets.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'একটি secret ফাঁস হলে সেটি দ্রুত rotate (বদলানো) উচিত।', en: 'If a secret leaks, it should be rotated (replaced) quickly.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: true,
        explanation: {
          bn: 'একবার উন্মুক্ত secret চিরকাল ঝুঁকিপূর্ণ; দ্রুত rotate করলে অপব্যবহার বন্ধ হয়।',
          en: 'An exposed secret is risky forever; rotating fast stops the abuse.',
        },
        difficulty: 'hard',
      },
    ],
  },
  {
    id: 'sec.dependencies.quiz',
    lessonId: 'sec.dependencies',
    questions: [
      {
        id: 'sec.dependencies.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'dependency-র কারণে নিরাপত্তা ঝুঁকি কমাতে একটি ভালো অভ্যাস কোনটি?', en: 'Which is a good practice to reduce security risk from dependencies?' },
        options: [
          { bn: 'কখনো আপডেট না করা', en: 'Never updating' },
          { bn: 'নিয়মিত audit করে পরিচিত দুর্বলতা খোঁজা ও প্রয়োজনীয় আপডেট করা', en: 'Regularly auditing for known vulnerabilities and updating as needed' },
          { bn: 'যত বেশি package তত ভালো', en: 'The more packages the better' },
          { bn: 'lockfile মুছে ফেলা', en: 'Deleting the lockfile' },
        ],
        answer: 1,
        explanation: {
          bn: 'audit + সংযমী, বিশ্বস্ত dependency নীতি supply-chain আক্রমণ-তল ছোট রাখে।',
          en: 'Auditing + a restrained, trusted dependency policy keeps the supply-chain attack surface small.',
        },
        difficulty: 'hard',
      },
      {
        id: 'sec.dependencies.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'আপনার নিজের কোড নিখুঁত হলে একটি দুর্বল third-party dependency অ্যাপ compromise করতে পারে না।', en: 'If your own code is flawless, a vulnerable third-party dependency cannot compromise the app.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: false,
        explanation: {
          bn: 'dependency-র দুর্বলতা আপনার অ্যাপেরও দুর্বলতা; তাই dependency hygiene জরুরি।',
          en: 'A dependency’s vulnerability is your app’s vulnerability too; hence dependency hygiene matters.',
        },
        difficulty: 'hard',
      },
    ],
  },
  {
    id: 'sec.transport.quiz',
    lessonId: 'sec.transport',
    questions: [
      {
        id: 'sec.transport.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'token/সংবেদনশীল ডেটা network-এ পাঠানোর নিরাপদ উপায় কী?', en: 'What is the safe way to send tokens/sensitive data over the network?' },
        options: [
          { bn: 'HTTP', en: 'HTTP' },
          { bn: 'HTTPS/TLS', en: 'HTTPS/TLS' },
          { bn: 'plain text ইমেইল', en: 'Plain-text email' },
          { bn: 'public URL query-তে', en: 'In a public URL query' },
        ],
        answer: 1,
        explanation: {
          bn: 'HTTPS/TLS transit-এ ডেটা এনক্রিপ্ট করে, পথে চুরি/পরিবর্তন ঠেকায়।',
          en: 'HTTPS/TLS encrypts data in transit, preventing in-transit theft/alteration.',
        },
        difficulty: 'hard',
      },
      {
        id: 'sec.transport.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'প্রয়োজনের চেয়ে বেশি সংবেদনশীল ডেটা সংরক্ষণ করলে ফাঁসের সম্ভাব্য ক্ষতি বাড়ে।', en: 'Storing more sensitive data than needed increases the potential damage of a leak.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: true,
        explanation: {
          bn: 'যত কম সংবেদনশীল ডেটা রাখবেন, ফাঁস হলে ক্ষতি তত কম — তাই অপ্রয়োজনীয় ডেটা রাখবেন না।',
          en: 'The less sensitive data you keep, the smaller the damage of a leak — so do not keep unnecessary data.',
        },
        difficulty: 'hard',
      },
    ],
  },
  {
    id: 'sec.defaults.quiz',
    lessonId: 'sec.defaults',
    questions: [
      {
        id: 'sec.defaults.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: '"secure by default" মানে কী?', en: 'What does "secure by default" mean?' },
        options: [
          { bn: 'ডিফল্টে সব খোলা, সুরক্ষা পরে যোগ করা', en: 'Everything open by default, security added later' },
          { bn: 'ডিফল্ট অবস্থাই নিরাপদ; খোলা রাখতে ইচ্ছাকৃত সিদ্ধান্ত লাগে', en: 'The default state is already safe; opening up requires a deliberate decision' },
          { bn: 'নিরাপত্তা কখনো দরকার নেই', en: 'Security is never needed' },
          { bn: 'শুধু UI সুন্দর রাখা', en: 'Just keeping the UI pretty' },
        ],
        answer: 1,
        explanation: {
          bn: 'ডিফল্টে deny রাখলে সুরক্ষা "চালু করতে ভুলে যাওয়া"-র মানবিক ভুল নিরাপদ হয়।',
          en: 'Defaulting to deny makes the human error of "forgetting to turn on" protection safe.',
        },
        difficulty: 'expert',
      },
      {
        id: 'sec.defaults.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'defense in depth মানে একাধিক স্তরে প্রতিরক্ষা, যাতে একটি স্তর ব্যর্থ হলেও পরেরটি রক্ষা করে।', en: 'Defense in depth means layered protection so that if one layer fails, the next still protects.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: true,
        explanation: {
          bn: 'কোনো একক প্রতিরক্ষা নিখুঁত নয়; স্তরে স্তরে প্রতিরক্ষা একক ব্যর্থতাকে বিপর্যয় হতে দেয় না।',
          en: 'No single defense is perfect; layered defense keeps a single failure from becoming a disaster.',
        },
        difficulty: 'expert',
      },
    ],
  },
];
