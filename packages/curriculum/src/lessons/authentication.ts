import type { Exercise, Lesson, Quiz } from '@devora/shared';

const MODULE = 'authentication';

/**
 * Level 19 — Authentication (skill: backend).
 *
 * Prerequisites: Levels 8 (REST), 18 (Server State). Authentication proves WHO
 * a user is; authorization decides WHAT they may do. Covers authn vs authz,
 * password hashing (never plaintext), the session/token lifecycle, token
 * signing + expiry + refresh, secure token storage on the client, role-based
 * authorization that is ALWAYS enforced on the server, and common auth security
 * pitfalls (enumeration, brute force, timing, transport).
 *
 * Accuracy notes: examples match this project's real architecture — the API
 * hashes passwords with Node's scrypt + per-user salt and signs tokens with an
 * HMAC secret (node:crypto, server-side only); the mobile app stores the token
 * in expo-secure-store, never AsyncStorage. Security claims are taught as
 * principles, not as verified production penetration results.
 *
 * Natural Bangla; technical terms (authentication, authorization, hash, salt,
 * token, HMAC, session, refresh, SecureStore, role, middleware) stay in English.
 */
export const authenticationLessons: Lesson[] = [
  {
    id: 'auth.identity',
    moduleId: MODULE,
    slug: 'authentication-vs-authorization',
    title: { bn: 'Authentication বনাম Authorization', en: 'Authentication vs Authorization' },
    order: 0,
    difficulty: 'medium',
    estimatedMinutes: 18,
    content: {
      definition: {
        bn: 'authentication (authn) প্রমাণ করে আপনি "কে" — অর্থাৎ পরিচয় যাচাই (login, password)। authorization (authz) ঠিক করে প্রমাণিত সেই ব্যক্তি "কী করতে পারবে" — অর্থাৎ অনুমতি (এই user কি অন্যের order মুছতে পারবে?)। দুটি ভিন্ন ধাপ: আগে authn, তারপর প্রতিটি সংরক্ষিত কাজে authz।',
        en: 'Authentication (authn) proves "who" you are — verifying identity (login, password). Authorization (authz) decides "what" that proven person may do — permissions (can this user delete someone else’s order?). They are two distinct steps: authn first, then authz on every protected action.',
      },
      motivation: {
        bn: 'এই দুটিকে গুলিয়ে ফেললে মারাত্মক নিরাপত্তা-ছিদ্র তৈরি হয়: কেউ login করেছে মানেই সে সব কিছু করতে পারবে না। "login করা আছে" (authn) আর "এই কাজের অনুমতি আছে" (authz) আলাদাভাবে যাচাই করতেই হবে।',
        en: 'Confusing the two creates serious security holes: being logged in does not mean a user may do anything. "Is logged in" (authn) and "is allowed to do this action" (authz) must be checked separately.',
      },
      analogy: {
        bn: 'authentication হলো বিমানবন্দরে passport দেখিয়ে নিজের পরিচয় প্রমাণ; authorization হলো boarding pass — সেটি ঠিক করে আপনি কোন ফ্লাইটে, কোন আসনে উঠতে পারবেন। পরিচয় প্রমাণ মানেই যেকোনো ফ্লাইটে ওঠার অধিকার নয়।',
        en: 'Authentication is showing your passport at the airport to prove who you are; authorization is the boarding pass — it decides which flight and which seat you may board. Proving identity does not grant the right to board any flight.',
      },
      syntax: [
        '// authn: পরিচয় যাচাই',
        'const user = await login(email, password); // তুমি কে?',
        '',
        '// authz: অনুমতি যাচাই (প্রতিটি সংরক্ষিত কাজে)',
        'if (order.ownerId !== user.id) throw new ForbiddenError();',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'authn আর authz-কে একই জিনিস ভাবা — শুধু "login করা আছে" দেখে কাজ করতে দেওয়া, কিন্তু "এই নির্দিষ্ট কাজের অনুমতি আছে কি না" না দেখা।',
          en: 'Treating authn and authz as the same thing — allowing an action just because the user "is logged in", without checking whether they are permitted to perform that specific action.',
        },
        {
          bn: '401 (Unauthorized = কে তা জানা নেই) আর 403 (Forbidden = কে তা জানা, কিন্তু অনুমতি নেই) গুলিয়ে ফেলা।',
          en: 'Mixing up 401 (Unauthorized = we do not know who you are) with 403 (Forbidden = we know who you are, but you are not allowed).',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'auth.identity.quiz',
  },
  {
    id: 'auth.passwords',
    moduleId: MODULE,
    slug: 'hashing-passwords-safely',
    title: { bn: 'Password নিরাপদে Hash করা', en: 'Hashing Passwords Safely' },
    order: 1,
    difficulty: 'medium',
    estimatedMinutes: 24,
    content: {
      definition: {
        bn: 'password কখনো plaintext-এ সংরক্ষণ করা যাবে না। এর বদলে একটি ধীর, একমুখী password-hash (যেমন scrypt, bcrypt বা argon2) ব্যবহার করুন, প্রতিটি user-এর জন্য একটি অনন্য random salt সহ। login-এর সময় একই পদ্ধতিতে hash করে সংরক্ষিত hash-এর সঙ্গে মেলানো হয় — আসল password কখনো জানার দরকার নেই।',
        en: 'Passwords must never be stored in plaintext. Instead use a slow, one-way password hash (such as scrypt, bcrypt or argon2) with a unique random salt per user. At login you hash the input the same way and compare it to the stored hash — you never need to know the original password.',
      },
      motivation: {
        bn: 'ডেটাবেজ ফাঁস হলে plaintext password মানে প্রতিটি অ্যাকাউন্ট তাৎক্ষণিক compromised, এবং user অন্য সাইটেও একই password ব্যবহার করলে সেগুলোও। salt সহ ধীর hash রাখলে ফাঁস হলেও আক্রমণকারীর পক্ষে password উদ্ধার করা কার্যত অসম্ভব/ব্যয়বহুল হয়।',
        en: 'If the database leaks, plaintext passwords mean every account is instantly compromised — and any other site where users reused that password too. A salted, slow hash makes recovering passwords practically infeasible/expensive for an attacker even after a leak.',
      },
      analogy: {
        bn: 'password hash হলো খাবার রান্নার মতো — ডিম ভেজে omelette বানানো সহজ, কিন্তু omelette থেকে আবার আস্ত ডিম ফেরানো যায় না (একমুখী)। salt হলো প্রতিটি রান্নায় আলাদা মশলা, যাতে দুই user-এর একই password-ও ভিন্ন hash দেয়।',
        en: 'A password hash is like cooking — frying an egg into an omelette is easy, but you cannot turn the omelette back into the whole egg (one-way). The salt is a different seasoning per dish, so two users with the same password still get different hashes.',
      },
      syntax: [
        '// এই প্রজেক্টের API scrypt + per-user salt ব্যবহার করে (node:crypto)',
        'import { randomBytes, scryptSync, timingSafeEqual } from "node:crypto";',
        '',
        '// signup: salt তৈরি + hash সংরক্ষণ',
        'const salt = randomBytes(16).toString("hex");',
        'const hash = scryptSync(password, salt, 64).toString("hex");',
        'await users.save({ email, salt, hash }); // password নয়, hash রাখুন',
      ].join('\n'),
      basicExample: [
        'import { scryptSync, timingSafeEqual } from "node:crypto";',
        '',
        '// login: একই salt দিয়ে hash করে constant-time তুলনা',
        'function verify(password: string, salt: string, storedHash: string) {',
        '  const candidate = scryptSync(password, salt, 64);',
        '  const expected = Buffer.from(storedHash, "hex");',
        '  // === নয়; timingSafeEqual timing-attack ঠেকায়',
        '  return candidate.length === expected.length &&',
        '    timingSafeEqual(candidate, expected);',
        '}',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'password plaintext-এ বা reversible encryption দিয়ে সংরক্ষণ করা। password সবসময় একমুখী hash করতে হয়, encrypt নয়।',
          en: 'Storing passwords in plaintext or with reversible encryption. Passwords must be one-way hashed, not encrypted.',
        },
        {
          bn: 'MD5/SHA-256-এর মতো দ্রুত general-purpose hash salt ছাড়া ব্যবহার করা। এগুলো দ্রুত বলেই brute-force সহজ; scrypt/bcrypt/argon2-র মতো ইচ্ছাকৃত ধীর, salted password-hash দরকার।',
          en: 'Using a fast general-purpose hash like MD5/SHA-256 without salt. Their speed makes brute-forcing easy; use a deliberately slow, salted password hash like scrypt/bcrypt/argon2.',
        },
      ],
    },
    exerciseIds: ['auth.passwords.ex1'],
    quizId: 'auth.passwords.quiz',
  },
  {
    id: 'auth.sessions',
    moduleId: MODULE,
    slug: 'login-and-session-lifecycle',
    title: { bn: 'Login ও Session Lifecycle', en: 'Login and Session Lifecycle' },
    order: 2,
    difficulty: 'hard',
    estimatedMinutes: 24,
    content: {
      definition: {
        bn: 'session lifecycle হলো একটি user-এর "logged in" থাকার সম্পূর্ণ যাত্রা: login (credential যাচাই → একটি credential/token ইস্যু) → প্রতিটি পরবর্তী request-এ সেই token পাঠানো → server-এ যাচাই → মেয়াদ শেষ বা logout-এ শেষ। server প্রতিটি সংরক্ষিত request-এ পরিচয় পুনরায় যাচাই করে — একবার login মানে অনন্তকাল বিশ্বাস নয়।',
        en: 'The session lifecycle is the full journey of a user being "logged in": login (verify credentials → issue a credential/token) → send that token on every subsequent request → verify it on the server → end at expiry or logout. The server re-verifies identity on every protected request — one login does not mean eternal trust.',
      },
      motivation: {
        bn: 'HTTP stateless — server পরপর দুটি request-কে নিজে থেকে একই user বলে চেনে না। তাই login-এর পর একটি token দিয়ে প্রতিটি request-এ "আমি সেই প্রমাণিত user" বলা হয়। lifecycle স্পষ্ট বুঝলে logout, মেয়াদ, এবং চুরি-যাওয়া token বাতিলের নকশা সঠিক হয়।',
        en: 'HTTP is stateless — the server does not, by itself, recognise two consecutive requests as the same user. So after login a token is used to say "I am that proven user" on every request. Understanding the lifecycle clearly leads to correct design for logout, expiry, and revoking stolen tokens.',
      },
      analogy: {
        bn: 'এটি একটি কনসার্টের মতো: গেটে টিকিট দেখিয়ে ঢোকেন (login), হাতে একটি stamp পান (token), ভেতরে প্রতিবার কোনো জোনে ঢুকতে stamp দেখান (যাচাই), আর অনুষ্ঠান শেষ হলে stamp অকার্যকর (expiry/logout)।',
        en: 'It is like a concert: you show a ticket at the gate to enter (login), get a hand stamp (token), show the stamp each time you enter a zone inside (verification), and when the event ends the stamp is void (expiry/logout).',
      },
      syntax: [
        '// 1) login: credential যাচাই → token ইস্যু',
        'POST /auth/login  { email, password }  → { token }',
        '',
        '// 2) পরবর্তী প্রতিটি request-এ token পাঠান',
        'GET /me   Authorization: Bearer <token>',
        '',
        '// 3) server প্রতিবার token যাচাই করে, তারপরই উত্তর দেয়',
        '// 4) logout / expiry → token আর গ্রহণযোগ্য নয়',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'login-এর পর ধরে নেওয়া user "চিরকাল logged in" — প্রতিটি সংরক্ষিত request-এ token পুনরায় যাচাই না করা।',
          en: 'Assuming after login the user is "logged in forever" — not re-verifying the token on every protected request.',
        },
        {
          bn: 'logout-কে শুধু client-এ token মুছে ফেলা ভাবা, কিন্তু token-এর মেয়াদ/বাতিল কৌশল না রাখা — চুরি হলে token তখনো বৈধ থাকে।',
          en: 'Treating logout as merely deleting the token on the client, with no token expiry/revocation strategy — a stolen token stays valid.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'auth.sessions.quiz',
  },
  {
    id: 'auth.tokens',
    moduleId: MODULE,
    slug: 'signed-tokens-expiry-refresh',
    title: { bn: 'Signed Token, Expiry ও Refresh', en: 'Signed Tokens, Expiry and Refresh' },
    order: 3,
    difficulty: 'hard',
    estimatedMinutes: 26,
    content: {
      definition: {
        bn: 'একটি signed token-এ থাকে payload (যেমন userId, role, মেয়াদ exp) এবং একটি signature যা server-এর গোপন secret দিয়ে তৈরি (HMAC বা JWT)। server signature যাচাই করে নিশ্চিত হয় token আসল ও বদলানো হয়নি। short-lived access token নিরাপদ; refresh token দিয়ে user-কে বারবার login না করিয়ে নতুন access token দেওয়া হয়।',
        en: 'A signed token contains a payload (such as userId, role, and an expiry exp) plus a signature created with the server’s secret (HMAC or JWT). The server verifies the signature to be sure the token is genuine and untampered. A short-lived access token is safer; a refresh token lets you issue new access tokens without forcing the user to log in again.',
      },
      motivation: {
        bn: 'signature ছাড়া token-এ user নিজের role "admin" লিখে দিতে পারত। secret দিয়ে signing নিশ্চিত করে payload বদলালে signature মেলে না, তাই server জাল token ধরে ফেলে। expiry চুরি-যাওয়া token-এর ক্ষতি সীমিত রাখে; refresh token ভারসাম্য রাখে নিরাপত্তা ও সুবিধার মধ্যে।',
        en: 'Without a signature a user could edit the token and set their own role to "admin". Signing with a secret ensures that if the payload is changed the signature no longer matches, so the server detects the forgery. Expiry limits the damage of a stolen token; refresh tokens balance security with convenience.',
      },
      analogy: {
        bn: 'signed token হলো wax-seal দেওয়া রাজকীয় চিঠি: যে কেউ লেখা পড়তে পারে, কিন্তু রাজার seal (secret) নকল না করে বিষয়বস্তু বদলানো যায় না — seal ভাঙা থাকলেই জালিয়াতি ধরা পড়ে। expiry হলো চিঠির "এই তারিখ পর্যন্ত বৈধ" ছাপ।',
        en: 'A signed token is like a wax-sealed royal letter: anyone can read it, but you cannot alter the contents without forging the king’s seal (the secret) — a broken seal reveals tampering. Expiry is the "valid until this date" stamp on the letter.',
      },
      syntax: [
        '// এই প্রজেক্টের API HMAC দিয়ে token sign করে (secret শুধু server-side)',
        'import { createHmac } from "node:crypto";',
        '',
        'const payload = { sub: user.id, role: user.role, exp: Date.now() + 15 * 60_000 };',
        'const body = Buffer.from(JSON.stringify(payload)).toString("base64url");',
        'const sig = createHmac("sha256", process.env.AUTH_SECRET!) // secret: server only',
        '  .update(body).digest("base64url");',
        'const token = `${body}.${sig}`;',
      ].join('\n'),
      basicExample: [
        'import { createHmac, timingSafeEqual } from "node:crypto";',
        '',
        'function verifyToken(token: string) {',
        '  const [body, sig] = token.split(".");',
        '  const expected = createHmac("sha256", process.env.AUTH_SECRET!)',
        '    .update(body).digest("base64url");',
        '  // signature মেলে কি না (constant-time)',
        '  if (!timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) return null;',
        '  const payload = JSON.parse(Buffer.from(body, "base64url").toString());',
        '  if (payload.exp < Date.now()) return null; // মেয়াদ শেষ',
        '  return payload;',
        '}',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'token-কে শুধু base64-encoded ভাবা আর signature যাচাই না করা — তাহলে user payload বদলে role "admin" বানিয়ে দিতে পারে। signature সবসময় server-এ যাচাই করুন।',
          en: 'Treating a token as merely base64-encoded and not verifying the signature — then a user can edit the payload and make their role "admin". Always verify the signature on the server.',
        },
        {
          bn: 'signing secret বা AUTH_SECRET client bundle-এ বা repo-তে রাখা। secret একান্ত server-side; ফাঁস হলে যে কেউ বৈধ token বানাতে পারবে।',
          en: 'Putting the signing secret or AUTH_SECRET in the client bundle or the repo. The secret is strictly server-side; if it leaks, anyone can mint valid tokens.',
        },
        {
          bn: 'token-এ expiry না রাখা। মেয়াদহীন token একবার চুরি হলে চিরকাল বৈধ থাকে।',
          en: 'Issuing tokens with no expiry. A token with no expiry stays valid forever once stolen.',
        },
      ],
    },
    exerciseIds: ['auth.tokens.ex1'],
    quizId: 'auth.tokens.quiz',
  },
  {
    id: 'auth.storage',
    moduleId: MODULE,
    slug: 'storing-tokens-securely-on-client',
    title: { bn: 'Client-এ Token নিরাপদে রাখা', en: 'Storing Tokens Securely on the Client' },
    order: 4,
    difficulty: 'hard',
    estimatedMinutes: 22,
    content: {
      definition: {
        bn: 'auth token একটি সংবেদনশীল credential — সাধারণ preference/cache storage থেকে আলাদাভাবে রাখতে হয়। mobile-এ token রাখুন ডিভাইসের নিরাপদ, encrypted store-এ (iOS Keychain / Android Keystore, যা expo-secure-store ব্যবহার করে), সাধারণ AsyncStorage-এ নয়। web-এ localStorage JS দিয়ে পড়া যায় (XSS ঝুঁকি), তাই প্রায়ই httpOnly cookie ব্যবহার হয়।',
        en: 'An auth token is a sensitive credential — it must be kept apart from ordinary preference/cache storage. On mobile, store the token in the device’s secure, encrypted store (iOS Keychain / Android Keystore, which expo-secure-store uses), not plain AsyncStorage. On web, localStorage is readable by JS (an XSS risk), so an httpOnly cookie is often used instead.',
      },
      motivation: {
        bn: 'token যিনি ধরতে পারেন তিনি কার্যত সেই user — তাই token ফাঁস = অ্যাকাউন্ট দখল। theme বা শেষ-দেখা tab-এর মতো সাধারণ পছন্দ AsyncStorage-এ ঠিক আছে, কিন্তু credential নয়। secure storage ও ordinary storage-এর পার্থক্য না জানলে বড় ছিদ্র তৈরি হয়।',
        en: 'Whoever holds the token is effectively that user — so a leaked token means account takeover. Ordinary preferences like theme or the last-open tab are fine in AsyncStorage, but a credential is not. Not knowing the difference between secure storage and ordinary storage creates a major hole.',
      },
      analogy: {
        bn: 'AsyncStorage হলো ফ্রিজে লাগানো নোটবোর্ড — সুবিধাজনক, কিন্তু যে কেউ পড়তে পারে; তাই grocery list রাখুন, পাসপোর্ট নয়। secure store হলো বাড়ির locked safe — token-এর মতো মূল্যবান credential সেখানেই রাখুন।',
        en: 'AsyncStorage is like a note board on the fridge — convenient, but anyone can read it; keep the grocery list there, not your passport. The secure store is a locked safe at home — keep valuable credentials like tokens there.',
      },
      syntax: [
        '// এই প্রজেক্টের mobile app token expo-secure-store-এ রাখে',
        'import * as SecureStore from "expo-secure-store";',
        '',
        '// ভালো: credential → secure, encrypted store',
        'await SecureStore.setItemAsync("auth_token", token);',
        'const token = await SecureStore.getItemAsync("auth_token");',
        '',
        '// AsyncStorage শুধু অ-সংবেদনশীল পছন্দের জন্য (theme, language)',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'auth token AsyncStorage (বা web-এ localStorage)-এ রাখা। এগুলো encrypted/সুরক্ষিত নয়; credential-এর জন্য secure store/httpOnly cookie দরকার।',
          en: 'Keeping the auth token in AsyncStorage (or localStorage on web). These are not encrypted/protected; credentials need a secure store/httpOnly cookie.',
        },
        {
          bn: 'logout-এ secure store থেকে token মুছতে ভুলে যাওয়া — পরের ব্যক্তি একই ডিভাইসে আগের session-এ ঢুকে পড়তে পারে।',
          en: 'Forgetting to delete the token from the secure store on logout — the next person on the same device can resume the previous session.',
        },
      ],
    },
    exerciseIds: ['auth.storage.ex1'],
    quizId: 'auth.storage.quiz',
  },
  {
    id: 'auth.authz',
    moduleId: MODULE,
    slug: 'server-enforced-authorization',
    title: { bn: 'Server-এ জোরদার করা Authorization', en: 'Server-Enforced Authorization' },
    order: 5,
    difficulty: 'hard',
    estimatedMinutes: 26,
    content: {
      definition: {
        bn: 'authorization — কে কী করতে পারবে — সবসময় server-এ জোরদার (enforce) করতে হয়, প্রতিটি সংরক্ষিত request-এ। সাধারণ মডেল role-based access control (RBAC): user-এর role (user/admin) আর ownership (এই resource কি তার?) দেখে সিদ্ধান্ত। frontend-এ লুকানো বোতাম বা route guard শুধু UX; তা নিরাপত্তা নয়, কারণ client সহজে বাইপাস করা যায়।',
        en: 'Authorization — who may do what — must always be enforced on the server, on every protected request. A common model is role-based access control (RBAC): decide from the user’s role (user/admin) and ownership (is this resource theirs?). Hidden buttons or route guards on the frontend are only UX; they are not security, because the client can be trivially bypassed.',
      },
      motivation: {
        bn: 'frontend কোড user-এর ব্রাউজার/ডিভাইসে চলে — যে কেউ DevTools খুলে, JS বদলে, বা সরাসরি API-তে request পাঠিয়ে client-side check এড়াতে পারে। তাই একমাত্র client-side guard দিয়ে সুরক্ষা দিলে যে কেউ admin endpoint-এ পৌঁছে যাবে। সত্যিকারের নিয়ন্ত্রণ server-এ।',
        en: 'Frontend code runs on the user’s browser/device — anyone can open DevTools, edit the JS, or send requests straight to the API to bypass client-side checks. So relying on a client-side guard alone lets anyone reach admin endpoints. Real control lives on the server.',
      },
      analogy: {
        bn: 'client-side guard হলো দরজায় শুধু "কর্মী ছাড়া প্রবেশ নিষেধ" লেখা একটি সাইনবোর্ড — ভদ্রলোক মানেন, কিন্তু অনুপ্রবেশকারীকে থামায় না। server-side check হলো দরজায় আসল তালা ও নিরাপত্তারক্ষী, যা প্রতিবার পরিচয় ও অনুমতি যাচাই করে।',
        en: 'A client-side guard is like a sign on a door that just says "staff only" — polite people obey it, but it does not stop an intruder. A server-side check is the actual lock and guard at the door, verifying identity and permission every time.',
      },
      syntax: [
        '// FRONTEND: শুধু UX — বোতাম লুকানো ঠিক আছে, কিন্তু এটি নিরাপত্তা নয়',
        '{user.role === "admin" && <DeleteButton />}',
        '',
        '// BACKEND: আসল enforcement — প্রতিটি সংরক্ষিত কাজে',
        'function deleteOrder(req) {',
        '  const user = verifyToken(req);                 // authn',
        '  if (user.role !== "admin") throw new Forbidden(); // authz: role',
        '  // অথবা ownership: if (order.ownerId !== user.id) throw new Forbidden();',
        '}',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'client-side route guard বা লুকানো বোতামকে যথেষ্ট নিরাপত্তা ভাবা। এগুলো শুধু UX; সুরক্ষা সবসময় server-এ জোরদার করতে হবে।',
          en: 'Treating a client-side route guard or hidden button as sufficient security. These are only UX; protection must always be enforced on the server.',
        },
        {
          bn: 'শুধু role দেখা, কিন্তু ownership না দেখা — ফলে একজন সাধারণ user অন্য user-এর resource (id পাল্টে) পড়তে/মুছতে পারে (IDOR)।',
          en: 'Checking only the role but not ownership — letting an ordinary user read/delete another user’s resource by changing the id (IDOR).',
        },
      ],
    },
    exerciseIds: ['auth.authz.ex1'],
    quizId: 'auth.authz.quiz',
  },
  {
    id: 'auth.security',
    moduleId: MODULE,
    slug: 'auth-security-pitfalls',
    title: { bn: 'Auth-এর নিরাপত্তা-ফাঁদ', en: 'Auth Security Pitfalls' },
    order: 6,
    difficulty: 'expert',
    estimatedMinutes: 26,
    content: {
      definition: {
        bn: 'auth বানানোর সময় কিছু সাধারণ আক্রমণ ঠেকাতে হয়: brute-force (rate limiting + account lockout), user enumeration (ভুল email ও ভুল password-এ একই রকম বার্তা দিন), timing attack (hash/token তুলনায় timingSafeEqual), এবং transport (সবসময় HTTPS, যাতে token পথে চুরি না হয়)। নিরাপদ default নিন, এবং নিজে crypto না বানিয়ে পরীক্ষিত লাইব্রেরি ব্যবহার করুন।',
        en: 'When building auth you must defend against common attacks: brute-force (rate limiting + account lockout), user enumeration (give the same message for a wrong email and a wrong password), timing attacks (use timingSafeEqual for hash/token comparison), and transport (always HTTPS so tokens are not stolen in transit). Choose secure defaults, and use vetted libraries rather than rolling your own crypto.',
      },
      motivation: {
        bn: 'auth সঠিক "কাজ করলেই" নিরাপদ নয় — আক্রমণকারীরা প্রান্ত-কেস খোঁজে। যেমন login-এ "এই email নেই" বলে দিলে আক্রমণকারী কোন অ্যাকাউন্ট আছে তা জেনে যায়; HTTPS না থাকলে token পথেই চুরি হয়। এই ফাঁদগুলো আগে থেকে জানলেই কেবল সত্যিকারের নিরাপদ auth বানানো যায়।',
        en: 'Auth is not safe just because it "works" — attackers probe the edge cases. For example, saying "this email does not exist" at login tells an attacker which accounts exist; without HTTPS the token is stolen in transit. Only by knowing these pitfalls up front can you build auth that is genuinely secure.',
      },
      analogy: {
        bn: 'এটি ঘর তালাবদ্ধ করার মতো — শুধু সামনের দরজায় তালা দিলেই হয় না; জানালা (HTTPS), ডুপ্লিকেট চাবি (secret), আর "কেউ বারবার তালা ঘোরাচ্ছে কি না" (rate limiting) — সব দিক দেখতে হয়। একটি দুর্বল বিন্দুই পুরো নিরাপত্তা ভেঙে দেয়।',
        en: 'It is like securing a house — locking only the front door is not enough; you must watch the windows (HTTPS), duplicate keys (the secret), and whether "someone keeps jiggling the lock" (rate limiting). A single weak point breaks the whole security.',
      },
      syntax: [
        '// enumeration ঠেকান: ভুল email ও ভুল password → একই বার্তা',
        'if (!user || !verify(password, user.salt, user.hash)) {',
        '  throw new Unauthorized("Invalid email or password"); // নির্দিষ্ট করে বলবেন না কোনটি',
        '}',
        '',
        '// brute-force ঠেকান: প্রতি IP/account rate limit + ব্যর্থ চেষ্টা গোনা',
        '// transport: production-এ শুধুই HTTPS',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'login error-এ "email পাওয়া যায়নি" বনাম "password ভুল" আলাদা করে বলা — এতে user enumeration সহজ হয়। সবসময় একটিই জেনেরিক বার্তা দিন।',
          en: 'Distinguishing "email not found" from "wrong password" in the login error — this enables user enumeration. Always give a single generic message.',
        },
        {
          bn: 'rate limiting ছাড়া অসীম login চেষ্টা করতে দেওয়া, ফলে brute-force সহজ হয়ে যায়।',
          en: 'Allowing unlimited login attempts with no rate limiting, making brute-force easy.',
        },
        {
          bn: 'নিজের crypto/token ফরম্যাট আবিষ্কার করা বা hash তুলনায় === ব্যবহার করা। পরীক্ষিত লাইব্রেরি ও timingSafeEqual ব্যবহার করুন।',
          en: 'Inventing your own crypto/token format or comparing hashes with ===. Use vetted libraries and timingSafeEqual.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'auth.security.quiz',
  },
];

export const authenticationExercises: Exercise[] = [
  {
    id: 'auth.passwords.ex1',
    lessonId: 'auth.passwords',
    type: 'fix_the_bug',
    prompt: {
      bn: 'এই signup কোড password plaintext-এ সংরক্ষণ করছে — ডেটাবেজ ফাঁস হলে বিপর্যয়। random salt দিয়ে scrypt-hash করে শুধু salt ও hash সংরক্ষণ করে ঠিক করুন (plaintext password নয়)।',
      en: 'This signup code stores the password in plaintext — a disaster if the database leaks. Fix it by scrypt-hashing with a random salt and storing only the salt and hash (never the plaintext password).',
    },
    starterCode: [
      'import { scryptSync, randomBytes } from "node:crypto";',
      '',
      'async function signup(email, password) {',
      '  await users.save({ email, password });',
      '}',
    ].join('\n'),
    solution: [
      'import { scryptSync, randomBytes } from "node:crypto";',
      '',
      'async function signup(email, password) {',
      '  const salt = randomBytes(16).toString("hex");',
      '  const hash = scryptSync(password, salt, 64).toString("hex");',
      '  await users.save({ email, salt, hash });',
      '}',
    ].join('\n'),
    hints: [
      { bn: 'প্রতিটি user-এর জন্য randomBytes দিয়ে একটি অনন্য salt তৈরি করুন।', en: 'Create a unique salt per user with randomBytes.' },
      { bn: 'scryptSync(password, salt, 64) দিয়ে hash করে password-এর বদলে { salt, hash } সংরক্ষণ করুন।', en: 'Hash with scryptSync(password, salt, 64) and store { salt, hash } instead of the password.' },
    ],
    difficulty: 'medium',
  },
  {
    id: 'auth.tokens.ex1',
    lessonId: 'auth.tokens',
    type: 'fix_the_bug',
    prompt: {
      bn: 'এই token যাচাই payload decode করছে কিন্তু signature ও expiry পরীক্ষা করছে না — তাই user নিজের role "admin" বানিয়ে দিতে পারে, আর মেয়াদোত্তীর্ণ token-ও গৃহীত হয়। signature যাচাই ও exp পরীক্ষা যোগ করে ঠিক করুন।',
      en: 'This token check decodes the payload but verifies neither the signature nor expiry — so a user could set their own role to "admin" and expired tokens are accepted. Fix it by verifying the signature and checking exp.',
    },
    starterCode: [
      'import { createHmac } from "node:crypto";',
      '',
      'function verifyToken(token) {',
      '  const [body] = token.split(".");',
      '  return JSON.parse(Buffer.from(body, "base64url").toString());',
      '}',
    ].join('\n'),
    solution: [
      'import { createHmac, timingSafeEqual } from "node:crypto";',
      '',
      'function verifyToken(token) {',
      '  const [body, sig] = token.split(".");',
      '  const expected = createHmac("sha256", process.env.AUTH_SECRET)',
      '    .update(body).digest("base64url");',
      '  if (!timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) return null;',
      '  const payload = JSON.parse(Buffer.from(body, "base64url").toString());',
      '  if (payload.exp < Date.now()) return null;',
      '  return payload;',
      '}',
    ].join('\n'),
    hints: [
      { bn: 'server-এর secret দিয়ে body-র expected signature তৈরি করে token-এর signature-এর সঙ্গে মেলান (timingSafeEqual)।', en: 'Recompute the expected signature of body with the server secret and compare it to the token’s signature (timingSafeEqual).' },
      { bn: 'payload.exp < Date.now() হলে token মেয়াদোত্তীর্ণ — null ফেরত দিন।', en: 'If payload.exp < Date.now() the token is expired — return null.' },
    ],
    difficulty: 'hard',
  },
  {
    id: 'auth.storage.ex1',
    lessonId: 'auth.storage',
    type: 'fix_the_bug',
    prompt: {
      bn: 'এই কোড auth token AsyncStorage-এ রাখছে, যা encrypted নয় — credential-এর জন্য অনিরাপদ। expo-secure-store ব্যবহার করে token নিরাপদে সংরক্ষণ করে ঠিক করুন।',
      en: 'This code stores the auth token in AsyncStorage, which is not encrypted — unsafe for a credential. Fix it by using expo-secure-store to store the token securely.',
    },
    starterCode: [
      'import AsyncStorage from "@react-native-async-storage/async-storage";',
      '',
      'async function saveToken(token) {',
      '  await AsyncStorage.setItem("auth_token", token);',
      '}',
    ].join('\n'),
    solution: [
      'import * as SecureStore from "expo-secure-store";',
      '',
      'async function saveToken(token) {',
      '  await SecureStore.setItemAsync("auth_token", token);',
      '}',
    ].join('\n'),
    hints: [
      { bn: 'token একটি সংবেদনশীল credential — secure, encrypted store-এ রাখতে হয়, সাধারণ AsyncStorage-এ নয়।', en: 'A token is a sensitive credential — keep it in a secure, encrypted store, not plain AsyncStorage.' },
      { bn: 'SecureStore.setItemAsync("auth_token", token) ব্যবহার করুন।', en: 'Use SecureStore.setItemAsync("auth_token", token).' },
    ],
    difficulty: 'hard',
  },
  {
    id: 'auth.authz.ex1',
    lessonId: 'auth.authz',
    type: 'fix_the_bug',
    prompt: {
      bn: 'এই delete endpoint শুধু ধরে নিচ্ছে caller অনুমোদিত — কোনো authz নেই, তাই যে কেউ যেকোনো order মুছতে পারে। token থেকে user নিয়ে role এবং ownership যাচাই করে server-এ enforcement যোগ করুন।',
      en: 'This delete endpoint simply assumes the caller is allowed — there is no authz, so anyone can delete any order. Add server-side enforcement by taking the user from the token and checking role/ownership.',
    },
    starterCode: [
      'async function deleteOrder(req, orderId) {',
      '  await orders.delete(orderId);',
      '}',
    ].join('\n'),
    solution: [
      'async function deleteOrder(req, orderId) {',
      '  const user = verifyToken(req);',
      '  if (!user) throw new Unauthorized();',
      '  const order = await orders.findById(orderId);',
      '  if (user.role !== "admin" && order.ownerId !== user.id) {',
      '    throw new Forbidden();',
      '  }',
      '  await orders.delete(orderId);',
      '}',
    ].join('\n'),
    hints: [
      { bn: 'প্রথমে token যাচাই করে user বের করুন (authn), তারপর অনুমতি দেখুন (authz)।', en: 'First verify the token to get the user (authn), then check permission (authz).' },
      { bn: 'admin না হলে এবং order owner না হলে Forbidden ছুড়ুন — client-side লুকানোর উপর নির্ভর করবেন না।', en: 'Throw Forbidden unless the user is admin or owns the order — never rely on client-side hiding.' },
    ],
    difficulty: 'hard',
  },
];

export const authenticationQuizzes: Quiz[] = [
  {
    id: 'auth.identity.quiz',
    lessonId: 'auth.identity',
    questions: [
      {
        id: 'auth.identity.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'authentication আর authorization-এর মূল পার্থক্য কী?', en: 'What is the core difference between authentication and authorization?' },
        options: [
          { bn: 'দুটি একই জিনিস', en: 'They are the same thing' },
          { bn: 'authentication = তুমি কে (পরিচয়); authorization = কী করতে পারবে (অনুমতি)', en: 'authentication = who you are (identity); authorization = what you may do (permission)' },
          { bn: 'authentication = রঙ; authorization = আকার', en: 'authentication = colour; authorization = shape' },
          { bn: 'authorization সবসময় authentication-এর আগে ঘটে', en: 'Authorization always happens before authentication' },
        ],
        answer: 1,
        explanation: {
          bn: 'আগে পরিচয় প্রমাণ (authn), তারপর সেই ব্যক্তির অনুমতি যাচাই (authz)।',
          en: 'First prove identity (authn), then check that person’s permission (authz).',
        },
        difficulty: 'medium',
      },
      {
        id: 'auth.identity.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'user login করা থাকলেই সে সব কাজ (যেমন অন্যের data মোছা) করার অনুমতি পেয়ে যায়।', en: 'Being logged in automatically grants a user permission to do anything, such as deleting others’ data.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: false,
        explanation: {
          bn: 'login (authn) আর অনুমতি (authz) আলাদা; প্রতিটি সংরক্ষিত কাজে authz আলাদা করে যাচাই করতে হয়।',
          en: 'Login (authn) and permission (authz) are separate; authz must be checked on each protected action.',
        },
        difficulty: 'medium',
      },
    ],
  },
  {
    id: 'auth.passwords.quiz',
    lessonId: 'auth.passwords',
    questions: [
      {
        id: 'auth.passwords.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'password কীভাবে সংরক্ষণ করা উচিত?', en: 'How should a password be stored?' },
        options: [
          { bn: 'plaintext-এ, সহজে মেলানোর জন্য', en: 'In plaintext, for easy matching' },
          { bn: 'per-user random salt সহ একটি ধীর, একমুখী hash (scrypt/bcrypt/argon2)', en: 'As a slow, one-way hash (scrypt/bcrypt/argon2) with a per-user random salt' },
          { bn: 'reversible encryption দিয়ে, যাতে পরে decrypt করা যায়', en: 'With reversible encryption, so it can be decrypted later' },
          { bn: 'একটি cookie-তে', en: 'In a cookie' },
        ],
        answer: 1,
        explanation: {
          bn: 'salt সহ ধীর, একমুখী hash ফাঁস হলেও password উদ্ধার কার্যত অসম্ভব করে।',
          en: 'A salted, slow one-way hash makes recovering passwords practically infeasible even after a leak.',
        },
        difficulty: 'medium',
      },
      {
        id: 'auth.passwords.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'MD5/SHA-256-এর মতো দ্রুত hash salt ছাড়া password সংরক্ষণের জন্য নিরাপদ।', en: 'A fast hash like MD5/SHA-256 without salt is safe for storing passwords.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: false,
        explanation: {
          bn: 'দ্রুত বলেই brute-force সহজ; salt ছাড়া একই password একই hash দেয়। ইচ্ছাকৃত ধীর, salted hash দরকার।',
          en: 'Their speed makes brute-force easy, and without salt identical passwords share a hash. Use a deliberately slow, salted hash.',
        },
        difficulty: 'medium',
      },
    ],
  },
  {
    id: 'auth.sessions.quiz',
    lessonId: 'auth.sessions',
    questions: [
      {
        id: 'auth.sessions.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'HTTP stateless হওয়ায় login-এর পর প্রতিটি request-এ user কীভাবে নিজেকে চেনায়?', en: 'Since HTTP is stateless, how does a user identify themselves on each request after login?' },
        options: [
          { bn: 'প্রতিবার আবার full password পাঠিয়ে', en: 'By resending the full password each time' },
          { bn: 'login-এ ইস্যু হওয়া token প্রতিটি request-এ পাঠিয়ে, যা server যাচাই করে', en: 'By sending the token issued at login on each request, which the server verifies' },
          { bn: 'কিছুই পাঠানোর দরকার নেই; server মনে রাখে', en: 'Nothing needs to be sent; the server remembers' },
          { bn: 'IP address দিয়ে', en: 'By IP address alone' },
        ],
        answer: 1,
        explanation: {
          bn: 'server প্রতিটি সংরক্ষিত request-এ token পুনরায় যাচাই করে পরিচয় নিশ্চিত করে।',
          en: 'The server re-verifies the token on each protected request to confirm identity.',
        },
        difficulty: 'hard',
      },
      {
        id: 'auth.sessions.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'একবার login করলে server আর কখনো পরিচয় যাচাই না করলেও চলে।', en: 'Once a user logs in, the server never needs to verify identity again.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: false,
        explanation: {
          bn: 'প্রতিটি সংরক্ষিত request-এ token যাচাই করতে হয়; একবার login মানে অনন্ত বিশ্বাস নয়।',
          en: 'The token must be verified on every protected request; one login is not eternal trust.',
        },
        difficulty: 'hard',
      },
    ],
  },
  {
    id: 'auth.tokens.quiz',
    lessonId: 'auth.tokens',
    questions: [
      {
        id: 'auth.tokens.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'token-এর signature যাচাই না করলে প্রধান ঝুঁকি কী?', en: 'What is the main risk of not verifying a token’s signature?' },
        options: [
          { bn: 'token একটু বড় হয়ে যায়', en: 'The token becomes slightly larger' },
          { bn: 'user payload বদলে নিজের role "admin" বানাতে পারে, server তা ধরতে পারে না', en: 'A user can edit the payload to make their role "admin" and the server cannot detect it' },
          { bn: 'token দ্রুত load হয়', en: 'The token loads faster' },
          { bn: 'কোনো ঝুঁকি নেই', en: 'There is no risk' },
        ],
        answer: 1,
        explanation: {
          bn: 'signature যাচাই না করলে বদলানো (tampered) token ধরা পড়ে না; তাই server-এ সবসময় signature যাচাই করুন।',
          en: 'Without verifying the signature, a tampered token goes undetected; always verify the signature on the server.',
        },
        difficulty: 'hard',
      },
      {
        id: 'auth.tokens.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'token-এ expiry (exp) রাখলে চুরি-যাওয়া token-এর ক্ষতি সীমিত থাকে।', en: 'Putting an expiry (exp) in the token limits the damage of a stolen token.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: true,
        explanation: {
          bn: 'মেয়াদ থাকলে চুরি-যাওয়া token কিছু সময় পরে অকার্যকর হয়; refresh token দিয়ে সুবিধা বজায় থাকে।',
          en: 'With expiry a stolen token stops working after a while; refresh tokens preserve convenience.',
        },
        difficulty: 'hard',
      },
    ],
  },
  {
    id: 'auth.storage.quiz',
    lessonId: 'auth.storage',
    questions: [
      {
        id: 'auth.storage.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'mobile app-এ auth token কোথায় রাখা উচিত?', en: 'Where should an auth token be stored in a mobile app?' },
        options: [
          { bn: 'সাধারণ AsyncStorage-এ, theme-এর মতো', en: 'In plain AsyncStorage, like the theme' },
          { bn: 'ডিভাইসের secure, encrypted store-এ (expo-secure-store / Keychain / Keystore)', en: 'In the device’s secure, encrypted store (expo-secure-store / Keychain / Keystore)' },
          { bn: 'একটি সাধারণ JS variable-এ', en: 'In an ordinary JS variable' },
          { bn: 'console.log করে', en: 'By console.log-ing it' },
        ],
        answer: 1,
        explanation: {
          bn: 'token একটি credential; secure, encrypted store দরকার। AsyncStorage শুধু অ-সংবেদনশীল পছন্দের জন্য।',
          en: 'A token is a credential; it needs a secure, encrypted store. AsyncStorage is only for non-sensitive preferences.',
        },
        difficulty: 'hard',
      },
      {
        id: 'auth.storage.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'theme বা language-এর মতো অ-সংবেদনশীল পছন্দ AsyncStorage-এ রাখা গ্রহণযোগ্য।', en: 'Non-sensitive preferences like theme or language are acceptable to keep in AsyncStorage.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: true,
        explanation: {
          bn: 'AsyncStorage অ-সংবেদনশীল data-র জন্য ঠিক; কিন্তু credential (token) secure store-এ রাখুন।',
          en: 'AsyncStorage is fine for non-sensitive data; keep credentials (tokens) in a secure store.',
        },
        difficulty: 'hard',
      },
    ],
  },
  {
    id: 'auth.authz.quiz',
    lessonId: 'auth.authz',
    questions: [
      {
        id: 'auth.authz.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'authorization সঠিকভাবে কোথায় জোরদার (enforce) করতে হয়?', en: 'Where must authorization properly be enforced?' },
        options: [
          { bn: 'শুধু frontend-এ, বোতাম লুকিয়ে', en: 'Only on the frontend, by hiding buttons' },
          { bn: 'শুধু client-side route guard দিয়ে', en: 'Only with a client-side route guard' },
          { bn: 'server-এ, প্রতিটি সংরক্ষিত request-এ', en: 'On the server, on every protected request' },
          { bn: 'CSS দিয়ে', en: 'With CSS' },
        ],
        answer: 2,
        explanation: {
          bn: 'client বাইপাস করা যায়; আসল enforcement server-এ। frontend guard শুধু UX।',
          en: 'The client can be bypassed; real enforcement is on the server. Frontend guards are only UX.',
        },
        difficulty: 'hard',
      },
      {
        id: 'auth.authz.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'একটি client-side route guard (যেমন লুকানো admin পেজ) একাই যথেষ্ট নিরাপত্তা দেয়।', en: 'A client-side route guard (e.g. a hidden admin page) alone provides sufficient security.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: false,
        explanation: {
          bn: 'client-side guard শুধু UX; যে কেউ সরাসরি API-তে request পাঠিয়ে বাইপাস করতে পারে। সুরক্ষা server-এ দিতে হয়।',
          en: 'A client-side guard is only UX; anyone can bypass it by calling the API directly. Protection must live on the server.',
        },
        difficulty: 'hard',
      },
    ],
  },
  {
    id: 'auth.security.quiz',
    lessonId: 'auth.security',
    questions: [
      {
        id: 'auth.security.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'login-এ user enumeration ঠেকাতে কী করা উচিত?', en: 'What should you do to prevent user enumeration at login?' },
        options: [
          { bn: '"email পাওয়া যায়নি" ও "password ভুল" আলাদা করে বলা', en: 'Distinguish "email not found" from "wrong password"' },
          { bn: 'ভুল email ও ভুল password উভয়ের জন্য একই জেনেরিক বার্তা দেওয়া', en: 'Give the same generic message for both a wrong email and a wrong password' },
          { bn: 'কোনো error না দেখানো', en: 'Show no error at all' },
          { bn: 'ইমেইলটি স্ক্রিনে দেখানো', en: 'Display the email on screen' },
        ],
        answer: 1,
        explanation: {
          bn: 'একই বার্তা দিলে আক্রমণকারী কোন অ্যাকাউন্ট আছে তা আলাদা করতে পারে না।',
          en: 'A single message stops an attacker from telling which accounts exist.',
        },
        difficulty: 'expert',
      },
      {
        id: 'auth.security.quiz.q2',
        type: 'multiple_choice',
        prompt: { bn: 'নিচের কোনটি auth-এর একটি নিরাপদ default অভ্যাস?', en: 'Which of the following is a secure default practice for auth?' },
        options: [
          { bn: 'production-এ HTTP ব্যবহার করা', en: 'Using HTTP in production' },
          { bn: 'অসীম login চেষ্টা allow করা', en: 'Allowing unlimited login attempts' },
          { bn: 'নিজের crypto আবিষ্কার করা', en: 'Inventing your own crypto' },
          { bn: 'HTTPS, rate limiting, এবং hash/token তুলনায় timingSafeEqual', en: 'HTTPS, rate limiting, and timingSafeEqual for hash/token comparison' },
        ],
        answer: 3,
        explanation: {
          bn: 'HTTPS token পথে চুরি ঠেকায়, rate limiting brute-force ঠেকায়, timingSafeEqual timing attack ঠেকায়।',
          en: 'HTTPS stops in-transit theft, rate limiting stops brute-force, and timingSafeEqual stops timing attacks.',
        },
        difficulty: 'expert',
      },
    ],
  },
];
