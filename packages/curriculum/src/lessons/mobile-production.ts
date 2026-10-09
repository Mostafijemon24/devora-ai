import type { Exercise, Lesson, Quiz } from '@devora/shared';

const MODULE = 'mobile-production';

/**
 * Level 31 — Mobile Production (skill: mobile, expert). FINAL curriculum level.
 *
 * Prerequisites: Levels 27–30 (mobile track), plus Security (25). Covers
 * shipping a React Native/Expo app: dev vs production, build config/versioning,
 * environment & secrets, release builds with EAS, app signing, Play/App Store
 * submission, crash reporting/privacy/store readiness, and deployment
 * limitations/honesty.
 *
 * Accuracy notes (critical):
 *  - Values match this app's real config: app.json version 1.0.0, iOS
 *    bundleIdentifier com.devora.ai (buildNumber 1), Android package
 *    com.devora.ai (versionCode 1), runtimeVersion policy appVersion, scheme
 *    "devora"; eas.json profiles development/preview/production where the
 *    production Android build is an app-bundle (AAB), with a submit.production
 *    scaffold.
 *  - These lessons TEACH the production/deployment process. They do NOT claim
 *    that any EAS build, app-store submission, signing, or production
 *    deployment has actually succeeded — those steps are credential-gated
 *    (require Apple Developer / Google Play accounts and signing credentials)
 *    and are explicitly described as NOT verified here. The final lesson
 *    (mp.limits) states this honesty rule directly.
 *  - The #1 security rule is reinforced: secret keys stay server-side, never
 *    shipped in the client bundle/app config.
 *
 * Natural Bangla; technical terms stay in English.
 */
export const mobileProductionLessons: Lesson[] = [
  {
    id: 'mp.whatis',
    moduleId: MODULE,
    slug: 'from-dev-to-production',
    title: { bn: 'Dev থেকে Production-এ', en: 'From Dev to Production' },
    order: 0,
    difficulty: 'expert',
    estimatedMinutes: 20,
    content: {
      definition: {
        bn: 'production মানে অ্যাপকে এমন একটি রূপে আনা যা সত্যিকারের ব্যবহারকারীদের হাতে, store-এর মাধ্যমে পৌঁছায়। dev build (Expo Go / development client, Fast Refresh, debug টুল) আর release/production build (optimized, minified, কোনো dev টুল নেই, signed, store-উপযোগী) এক নয়। production-এ যাওয়া মানে কেবল "কোড শেষ" নয় — config, version, signing, store-নীতি ও গুণমান সব প্রস্তুত থাকা।',
        en: 'Production means bringing the app to a form that reaches real users through the stores. A dev build (Expo Go / development client, Fast Refresh, debug tools) is not the same as a release/production build (optimized, minified, no dev tooling, signed, store-ready). Going to production is not just "the code is done" — it means config, version, signing, store policy, and quality are all ready.',
      },
      motivation: {
        bn: 'অনেক প্রকল্প "কাজ করছে আমার মেশিনে" পর্যায়ে আটকে যায়। production-এর ভিন্ন দাবিগুলো (signing, version, privacy, store review) আগে থেকে না বুঝলে release-এর সময় বিস্ময়কর বাধা আসে। এই ধাপগুলো জানা থাকলে আপনি আত্মবিশ্বাসে ও নিরাপদে ship করতে পারবেন।',
        en: 'Many projects stall at "works on my machine". Without understanding production’s different demands (signing, versioning, privacy, store review) up front, release time brings surprising blockers. Knowing these steps lets you ship confidently and safely.',
      },
      analogy: {
        bn: 'dev build হলো রান্নাঘরে রাঁধুনির চেখে দেখা থালা; production হলো অতিথির সামনে পরিবেশনযোগ্য, সাজানো, নিরাপদ খাবার। রান্না ভালো হওয়াই যথেষ্ট নয় — পরিবেশনের মান, পরিচ্ছন্নতা ও নিয়ম সবই লাগে।',
        en: 'A dev build is the cook tasting a dish in the kitchen; production is the plated, safe, serveable dish before guests. Good cooking alone is not enough — presentation, hygiene and rules all matter.',
      },
      syntax: [
        '// dev vs production (ধারণাগত)',
        '// dev:        Expo Go / dev client, Fast Refresh, debug',
        '// production:  optimized + signed release build, store-ready',
        '//              (কোনো dev টুল/secret ক্লায়েন্টে নয়)',
      ].join('\n'),
      commonMistakes: [
        {
          bn: '"dev-এ চলছে, তাই production-এ চলবে" ধরে নেওয়া। production build ভিন্ন (optimized/signed, dev টুল নেই); আলাদাভাবে যাচাই করুন।',
          en: 'Assuming "it runs in dev, so it runs in production". A production build is different (optimized/signed, no dev tooling); verify it separately.',
        },
        {
          bn: 'release-এর ঠিক আগে signing/version/privacy ভাবা। এগুলো আগে থেকে পরিকল্পনা করুন, নইলে release আটকে যায়।',
          en: 'Thinking about signing/versioning/privacy right before release. Plan them ahead, or release gets blocked.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'mp.whatis.quiz',
  },
  {
    id: 'mp.config',
    moduleId: MODULE,
    slug: 'build-config-and-versioning',
    title: { bn: 'Build Config ও Versioning', en: 'Build Config and Versioning' },
    order: 1,
    difficulty: 'expert',
    estimatedMinutes: 24,
    content: {
      definition: {
        bn: 'Expo-তে অ্যাপের পরিচয় ও version থাকে app.json-এ: version (মানুষ-পাঠযোগ্য, যেমন "1.0.0"), Android-এ package (com.devora.ai) ও versionCode (পূর্ণসংখ্যা), iOS-এ bundleIdentifier (com.devora.ai) ও buildNumber। প্রতিটি নতুন store-release-এ আগের তুলনায় versionCode/buildNumber বাড়াতে হয়। runtimeVersion (এই অ্যাপে policy "appVersion") নির্ধারণ করে কোন native বিল্ড কোন OTA update-এর সাথে সামঞ্জস্যপূর্ণ।',
        en: 'In Expo the app’s identity and version live in app.json: version (human-readable, e.g. "1.0.0"), on Android a package (com.devora.ai) and versionCode (integer), on iOS a bundleIdentifier (com.devora.ai) and buildNumber. Every new store release must increase versionCode/buildNumber over the previous one. runtimeVersion (policy "appVersion" in this app) determines which native build is compatible with which OTA update.',
      },
      motivation: {
        bn: 'store-গুলো একই versionCode/buildNumber-এ দুবার আপলোড প্রত্যাখ্যান করে, আর ভুল version ব্যবহারকারীদের আপডেট বিভ্রান্ত করে। সঠিক versioning ছাড়া release আটকে যায় বা update ভেঙে যায়। এই অ্যাপের বর্তমান মান: version 1.0.0, versionCode 1, buildNumber 1 — পরবর্তী release-এ এগুলো বাড়বে।',
        en: 'Stores reject re-uploading the same versionCode/buildNumber, and wrong versions confuse users’ updates. Without correct versioning a release is blocked or updates break. This app’s current values: version 1.0.0, versionCode 1, buildNumber 1 — the next release will increment these.',
      },
      analogy: {
        bn: 'versionCode হলো বইয়ের সংস্করণ-নম্বর: প্রতিটি নতুন ছাপায় নম্বর বাড়ে যাতে লাইব্রেরি (store) বুঝতে পারে কোনটি নতুন। একই নম্বরে দুই সংস্করণ জমা দিলে লাইব্রেরি গুলিয়ে ফেলবে — তাই ফিরিয়ে দেয়।',
        en: 'versionCode is like a book’s edition number: each new printing increments it so the library (store) knows which is newer. Submitting two editions with the same number confuses the library — so it rejects it.',
      },
      syntax: [
        '// app.json (এই অ্যাপের বর্তমান মান)',
        '{ "expo": {',
        '  "version": "1.0.0",',
        '  "runtimeVersion": { "policy": "appVersion" },',
        '  "ios": { "bundleIdentifier": "com.devora.ai", "buildNumber": "1" },',
        '  "android": { "package": "com.devora.ai", "versionCode": 1 }',
        '} }',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'নতুন release-এ versionCode/buildNumber না বাড়ানো। store একই নম্বরের আপলোড প্রত্যাখ্যান করবে; প্রতি release-এ বাড়ান।',
          en: 'Not bumping versionCode/buildNumber on a new release. The store rejects the same number; increment on every release.',
        },
        {
          bn: 'release-এর পর package/bundleIdentifier বদলানো। এটি অ্যাপের স্থায়ী পরিচয়; বদলালে সেটি সম্পূর্ণ নতুন অ্যাপ বলে গণ্য হয়।',
          en: 'Changing the package/bundleIdentifier after release. It is the app’s permanent identity; changing it is treated as an entirely new app.',
        },
      ],
    },
    exerciseIds: ['mp.config.ex1'],
    quizId: 'mp.config.quiz',
  },
  {
    id: 'mp.env',
    moduleId: MODULE,
    slug: 'environment-and-secrets-in-production',
    title: { bn: 'Production-এ Environment ও Secret', en: 'Environment and Secrets in Production' },
    order: 2,
    difficulty: 'expert',
    estimatedMinutes: 24,
    content: {
      definition: {
        bn: 'production-এ বিভিন্ন environment (dev/preview/production) আলাদা config চায় — যেমন ভিন্ন API base URL বা channel (এই অ্যাপের eas.json-এ preview/production channel আছে)। কিন্তু মূলনীতি: কোনো secret key (যেমন AI provider-এর গোপন key) কখনোই client bundle বা app config-এ রাখা যাবে না — কারণ শিপ করা অ্যাপের ভেতরের সবকিছু extract করা যায়। secret সবসময় server-এ থাকে; অ্যাপ সেই server-এর মাধ্যমে call করে।',
        en: 'In production, different environments (dev/preview/production) need different config — e.g. a different API base URL or channel (this app’s eas.json has preview/production channels). But the core principle: no secret key (such as an AI provider’s secret key) may ever live in the client bundle or app config — because everything inside a shipped app can be extracted. Secrets always stay on the server; the app calls through that server.',
      },
      motivation: {
        bn: 'frontend-এ রাখা secret = ফাঁস হওয়া secret। যে কেউ বিল্ড ডাউনলোড করে string/জাভাস্ক্রিপ্ট বের করতে পারে। একটি ফাঁস-হওয়া provider key মানে অপব্যবহার, বিল ও নিরাপত্তা দুর্ঘটনা। তাই production আর্কিটেকচারে secret server-side রাখা অপরিহার্য — এই কোর্সের শুরু থেকেই এটি নন-নেগোশিয়েবল নিয়ম।',
        en: 'A secret in the frontend = a leaked secret. Anyone can download the build and extract strings/JavaScript. A leaked provider key means abuse, bills and a security incident. So keeping secrets server-side is essential in a production architecture — a non-negotiable rule from the start of this course.',
      },
      analogy: {
        bn: 'অ্যাপ bundle একটি কাচের বাক্সের মতো — ভেতরের সব দেখা যায়। secret key সেখানে রাখা মানে কাচের বাক্সে চাবি রাখা। সঠিক পথ: চাবি আলাদা তালাবদ্ধ পেছন-অফিসে (server), আর অ্যাপ শুধু দরজায় টোকা দিয়ে অনুরোধ পাঠায়।',
        en: 'An app bundle is like a glass box — everything inside is visible. Putting a secret key there is like leaving the key in the glass box. The right way: the key is in a separate locked back office (server), and the app only knocks on the door to send requests.',
      },
      syntax: [
        '// ❌ client/app config-এ secret — ফাঁস হবে',
        '// extra: { aiApiKey: "sk-secret..." }  // কখনো নয়',
        '',
        '// ✅ client শুধু public base URL জানে; secret server-এ',
        'const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL; // public, non-secret',
        '// অ্যাপ server-এ call করে; server তার গোপন key ব্যবহার করে',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'provider secret key app.json extra বা EXPO_PUBLIC_* ভেরিয়েবলে রাখা। EXPO_PUBLIC_* ক্লায়েন্টে embed হয় — এটি public, secret-এর জন্য নয়।',
          en: 'Putting a provider secret key in app.json extra or an EXPO_PUBLIC_* variable. EXPO_PUBLIC_* is embedded in the client — it is public, not for secrets.',
        },
        {
          bn: 'ভাবা minify/obfuscate secret লুকায়। শিপ-করা কোড extract করা যায়; obfuscation সুরক্ষা নয়। secret server-এ রাখুন।',
          en: 'Thinking minify/obfuscate hides a secret. Shipped code can be extracted; obfuscation is not security. Keep secrets on the server.',
        },
      ],
    },
    exerciseIds: ['mp.env.ex1'],
    quizId: 'mp.env.quiz',
  },
  {
    id: 'mp.builds',
    moduleId: MODULE,
    slug: 'release-builds-with-eas',
    title: { bn: 'EAS দিয়ে Release Build', en: 'Release Builds with EAS' },
    order: 3,
    difficulty: 'expert',
    estimatedMinutes: 26,
    content: {
      definition: {
        bn: 'EAS Build হলো Expo-র ক্লাউড বিল্ড সেবা যা native binary তৈরি করে। eas.json-এ build profile থাকে; এই অ্যাপে তিনটি: development (dev client, internal), preview (internal, channel preview), production (channel production)। Android-এ দুই আউটপুট: APK (সরাসরি ইনস্টলযোগ্য, testing/internal-এ সুবিধাজনক) আর AAB/app-bundle (Google Play-এর জন্য প্রয়োজনীয়)। এই অ্যাপের production profile Android-এ app-bundle (AAB) তৈরি করে।',
        en: 'EAS Build is Expo’s cloud build service that produces native binaries. eas.json holds build profiles; this app has three: development (dev client, internal), preview (internal, channel preview), production (channel production). On Android there are two outputs: APK (directly installable, handy for testing/internal) and AAB/app-bundle (required by Google Play). This app’s production profile produces an app-bundle (AAB) on Android.',
      },
      motivation: {
        bn: 'profile দিয়ে একই কোড থেকে ভিন্ন উদ্দেশ্যে ভিন্ন বিল্ড পাওয়া যায় — internal টেস্টের জন্য APK, store-এর জন্য AAB। ভুল আউটপুট বাছলে (যেমন Play-তে APK) store প্রত্যাখ্যান করে। EAS এই প্রক্রিয়াকে পুনরাবৃত্তিযোগ্য ও স্বয়ংক্রিয় করে।',
        en: 'Profiles let one codebase produce different builds for different purposes — APK for internal testing, AAB for the store. Choosing the wrong output (e.g. an APK for Play) gets rejected by the store. EAS makes this process repeatable and automated.',
      },
      analogy: {
        bn: 'build profile হলো একই পাণ্ডুলিপি থেকে ভিন্ন সংস্করণ ছাপানো: খসড়া-প্রিন্ট (dev), সীমিত পর্যালোচক-কপি (preview/internal), আর দোকানের জন্য চূড়ান্ত বাঁধাই (production/AAB)। প্রকাশকের (Play) নির্দিষ্ট বাঁধাই-ফরম্যাট (AAB) না হলে তারা তাকে তুলবে না।',
        en: 'A build profile is like printing different editions from one manuscript: a draft print (dev), limited reviewer copies (preview/internal), and the final binding for the shop (production/AAB). If it is not the publisher’s (Play’s) required binding format (AAB), they will not shelve it.',
      },
      syntax: [
        '// eas.json (এই অ্যাপের profile, সরলীকৃত)',
        '"build": {',
        '  "preview":    { "distribution": "internal", "android": { "buildType": "apk" } },',
        '  "production": { "android": { "buildType": "app-bundle" } } // Play-এর জন্য AAB',
        '}',
        '// নির্মাণ (credential-gated, এখানে যাচাই করা হয়নি):',
        '//   eas build --profile production --platform android',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'Google Play production-এ APK জমা দেওয়ার চেষ্টা। Play-তে AAB (app-bundle) দরকার; production profile-এ buildType app-bundle রাখুন।',
          en: 'Trying to submit an APK to Google Play production. Play requires an AAB (app-bundle); use buildType app-bundle in the production profile.',
        },
        {
          bn: 'development/preview build store-এ জমা দেওয়া। store-release-এর জন্য production profile ব্যবহার করুন।',
          en: 'Submitting a development/preview build to the store. Use the production profile for store releases.',
        },
      ],
    },
    exerciseIds: ['mp.builds.ex1'],
    quizId: 'mp.builds.quiz',
  },
  {
    id: 'mp.signing',
    moduleId: MODULE,
    slug: 'app-signing',
    title: { bn: 'App Signing', en: 'App Signing' },
    order: 4,
    difficulty: 'expert',
    estimatedMinutes: 24,
    content: {
      definition: {
        bn: 'app signing মানে একটি ক্রিপ্টোগ্রাফিক credential (Android keystore / iOS distribution certificate ও provisioning profile) দিয়ে বিল্ডে স্বাক্ষর করা, যা প্রমাণ করে অ্যাপটি সত্যিই আপনার থেকেই এসেছে। store-গুলো unsigned/ভুল-signed অ্যাপ গ্রহণ করে না, আর update-ও একই signing দিয়ে হতে হয়। EAS এই credential ক্লাউডে পরিচালনা করতে পারে। এই credential অত্যন্ত সংবেদনশীল ও গোপন — হারালে একই পরিচয়ে আর আপডেট দেওয়া যায় না।',
        en: 'App signing means signing the build with a cryptographic credential (an Android keystore / an iOS distribution certificate and provisioning profile) that proves the app truly came from you. Stores do not accept unsigned/wrongly-signed apps, and updates must use the same signing. EAS can manage these credentials in the cloud. These credentials are highly sensitive and secret — losing them means you can no longer ship updates under the same identity.',
      },
      motivation: {
        bn: 'signing-ই store-এ আপনার অ্যাপের পরিচয় ও অখণ্ডতার ভিত্তি: এটি নিশ্চিত করে ব্যবহারকারীরা আসল, অপরিবর্তিত অ্যাপই পাচ্ছেন এবং আপডেটগুলো একই উৎস থেকে। keystore হারালে বা ফাঁস হলে বড় বিপর্যয় — তাই এটি সাবধানে, নিরাপদে সংরক্ষণ করা অপরিহার্য।',
        en: 'Signing is the basis of your app’s identity and integrity in the store: it ensures users get the genuine, unmodified app and that updates come from the same source. Losing or leaking a keystore is a major disaster — so storing it carefully and securely is essential.',
      },
      analogy: {
        bn: 'signing credential হলো একজন লেখকের অনন্য স্বাক্ষর ও সিলমোহর: পাঠক (store/user) জানেন বইটি আসল এবং পরের সংস্করণও একই লেখকের। সিলমোহর (keystore) চুরি/হারালে আর প্রামাণিকভাবে নতুন সংস্করণ দেওয়া যায় না।',
        en: 'A signing credential is like an author’s unique signature and seal: readers (store/users) know the book is genuine and that the next edition is from the same author. If the seal (keystore) is stolen/lost, you can no longer authentically release new editions.',
      },
      syntax: [
        '// signing credential (keystore/certificate) গোপন ও সংবেদনশীল',
        '// EAS ক্লাউডে পরিচালনা করতে পারে; কোডে/গিটে রাখবেন না',
        '//   eas credentials   // credential দেখা/পরিচালনা (credential-gated)',
        '// এই ধাপ Apple/Google অ্যাকাউন্ট ও credential ছাড়া এখানে যাচাই করা যায় না',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'keystore/signing credential গিট বা source control-এ commit করা। এটি গোপন; ফাঁস হলে নিরাপত্তা বিপর্যয়। secret-এর মতো আলাদা ও নিরাপদে রাখুন।',
          en: 'Committing the keystore/signing credential to git or source control. It is secret; a leak is a security disaster. Keep it separate and secure like any secret.',
        },
        {
          bn: 'signing credential-এর ব্যাকআপ না রাখা। হারালে একই পরিচয়ে আর আপডেট সম্ভব নয়; নিরাপদে ব্যাকআপ রাখুন।',
          en: 'Not backing up the signing credential. If lost, you cannot update under the same identity; keep a secure backup.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'mp.signing.quiz',
  },
  {
    id: 'mp.stores',
    moduleId: MODULE,
    slug: 'play-store-and-app-store-submission',
    title: { bn: 'Play Store ও App Store জমা', en: 'Play Store and App Store Submission' },
    order: 5,
    difficulty: 'expert',
    estimatedMinutes: 26,
    content: {
      definition: {
        bn: 'জমা দেওয়া মানে signed production binary store-এ আপলোড করা: Google Play-তে একটি AAB, Apple App Store-এ একটি IPA। সাথে store-তালিকার তথ্য লাগে (নাম, বিবরণ, স্ক্রিনশট, আইকন, privacy তথ্য, বয়স-রেটিং)। তারপর review হয় — Apple ও Google মানবিক/স্বয়ংক্রিয়ভাবে নীতি যাচাই করে, যা সময়সাপেক্ষ ও প্রত্যাখ্যাত হতে পারে। EAS Submit (eas.json-এ submit.production scaffold আছে) আপলোড স্বয়ংক্রিয় করতে পারে।',
        en: 'Submission means uploading the signed production binary to the store: an AAB to Google Play, an IPA to the Apple App Store. It also needs store-listing information (name, description, screenshots, icon, privacy details, age rating). Then comes review — Apple and Google check policy manually/automatically, which takes time and can be rejected. EAS Submit (there is a submit.production scaffold in eas.json) can automate the upload.',
      },
      motivation: {
        bn: 'ভালো অ্যাপও review-তে আটকে বা প্রত্যাখ্যাত হতে পারে অসম্পূর্ণ privacy তথ্য, নীতিভঙ্গ বা ত্রুটিপূর্ণ metadata-র কারণে। জমা-প্রক্রিয়া ও নীতি আগে জানলে প্রত্যাখ্যান কমে এবং launch মসৃণ হয়।',
        en: 'Even a good app can be stuck in review or rejected due to incomplete privacy info, policy violations, or faulty metadata. Knowing the submission process and policies in advance reduces rejections and smooths the launch.',
      },
      analogy: {
        bn: 'store submission হলো একটি পণ্যকে বড় দোকানের তাকে তোলার আবেদন: শুধু পণ্য দিলেই হয় না — লেবেল, উপাদান-তালিকা (privacy), নিরাপত্তা-সনদ সব লাগে, আর দোকান কর্তৃপক্ষ (review) যাচাই করে তবেই তাকে রাখে।',
        en: 'Store submission is like applying to put a product on a big shop’s shelf: the product alone is not enough — label, ingredient list (privacy), and safety certification are needed, and the shop authority (review) checks before shelving it.',
      },
      syntax: [
        '// জমা (credential-gated; এখানে যাচাই/সফলতা দাবি করা হয়নি)',
        '//   eas submit --profile production --platform android  // AAB -> Play',
        '//   eas submit --profile production --platform ios      // IPA -> App Store',
        '// প্রয়োজন: Apple Developer / Google Play অ্যাকাউন্ট ও store-তালিকা',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'privacy/data-usage তথ্য বা প্রয়োজনীয় metadata ছাড়া জমা দেওয়া। store review-এ প্রত্যাখ্যাত হবে; আগে সম্পূর্ণ করুন।',
          en: 'Submitting without privacy/data-usage info or required metadata. The store review will reject it; complete these first.',
        },
        {
          bn: 'ধরে নেওয়া জমা দিলেই তাৎক্ষণিক live। review সময় নেয় ও প্রত্যাখ্যাত হতে পারে; এটি গ্যারান্টিড/তাৎক্ষণিক নয়।',
          en: 'Assuming submission means instantly live. Review takes time and can be rejected; it is not guaranteed/instant.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'mp.stores.quiz',
  },
  {
    id: 'mp.quality',
    moduleId: MODULE,
    slug: 'crash-reporting-privacy-and-store-readiness',
    title: { bn: 'Crash Reporting, Privacy ও Store প্রস্তুতি', en: 'Crash Reporting, Privacy and Store Readiness' },
    order: 6,
    difficulty: 'expert',
    estimatedMinutes: 24,
    content: {
      definition: {
        bn: 'production-এ আপনি আর সরাসরি লগ দেখেন না, তাই crash reporting (যেমn Sentry) দরকার — এটি বাস্তব ডিভাইসের crash/error সংগ্রহ করে। store-readiness-এর আরও অংশ: privacy policy ও সঠিক data-usage ঘোষণা (Apple/Google বাধ্যতামূলক করে), উপযুক্ত permission ব্যাখ্যা, বয়স-রেটিং, এবং ব্যবহারকারীর ডেটা দায়িত্বশীলভাবে সামলানো। crash রিপোর্টে কখনো secret/PII ফাঁস করা যাবে না।',
        en: 'In production you no longer watch logs directly, so you need crash reporting (e.g. Sentry) — it collects crashes/errors from real devices. More of store-readiness: a privacy policy and correct data-usage declarations (Apple/Google require these), proper permission explanations, age rating, and handling user data responsibly. Crash reports must never leak secrets/PII.',
      },
      motivation: {
        bn: 'crash reporting ছাড়া আপনি জানবেনই না কোথায়/কেন অ্যাপ ভাঙছে — user নীরবে চলে যায়। আর অসম্পূর্ণ/ভুল privacy ঘোষণা store-প্রত্যাখ্যান বা আইনি সমস্যা আনে। গুণমান ও privacy প্রস্তুতি launch-কে নিরাপদ, নির্ভরযোগ্য ও নীতি-সম্মত করে।',
        en: 'Without crash reporting you will not know where/why the app breaks — users leave silently. And incomplete/incorrect privacy declarations bring store rejection or legal trouble. Quality and privacy readiness make the launch safe, reliable and policy-compliant.',
      },
      analogy: {
        bn: 'crash reporting হলো বিমানের ব্ল্যাক-বক্স: কিছু ভুল হলে তা রেকর্ড করে যাতে পরে কারণ বোঝা যায়। privacy ঘোষণা হলো পণ্যের উপাদান-তালিকা: ব্যবহারকারীকে সৎভাবে জানানো কোন ডেটা নেওয়া হচ্ছে ও কেন।',
        en: 'Crash reporting is like an aircraft black box: it records when something goes wrong so the cause can be understood later. Privacy declarations are like a product’s ingredient list: honestly telling users what data is taken and why.',
      },
      syntax: [
        '// crash report-এ কখনো secret/PII পাঠাবেন না',
        '// ❌ captureException(err, { token, password })',
        '// ✅ নিরাপদ, বেনামি context পাঠান (secret/PII বাদ দিয়ে)',
        '// store-readiness: privacy policy + সঠিক data-usage ঘোষণা',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'crash/error রিপোর্টে token, পাসওয়ার্ড বা PII পাঠানো। এটি secret/privacy লঙ্ঘন; সংবেদনশীল তথ্য বাদ দিয়ে রিপোর্ট করুন।',
          en: 'Sending tokens, passwords or PII in crash/error reports. That violates secrecy/privacy; strip sensitive data before reporting.',
        },
        {
          bn: 'privacy policy/data-usage ঘোষণা বাদ দেওয়া বা ভুল দেওয়া। Apple/Google এগুলো বাধ্যতামূলক করে; সঠিক ও সৎভাবে পূরণ করুন।',
          en: 'Omitting or misstating the privacy policy/data-usage declarations. Apple/Google require them; fill them out correctly and honestly.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'mp.quality.quiz',
  },
  {
    id: 'mp.limits',
    moduleId: MODULE,
    slug: 'deployment-limitations-and-honesty',
    title: { bn: 'Deployment সীমাবদ্ধতা ও সততা', en: 'Deployment Limitations and Honesty' },
    order: 7,
    difficulty: 'expert',
    estimatedMinutes: 22,
    content: {
      definition: {
        bn: 'production deployment-এর অনেক ধাপ credential-gated: EAS build/submit, signing, এবং store-প্রকাশের জন্য Apple Developer / Google Play অ্যাকাউন্ট, পেমেন্ট, ও signing credential লাগে। এগুলো ছাড়া স্থানীয়ভাবে আপনি কোড, config, typecheck/lint/test, এবং export/bundle যাচাই করতে পারেন — কিন্তু একটি সত্যিকারের store-build বা submission সফল হয়েছে তা দাবি করতে পারেন না যদি না তা আসলেই চালানো ও যাচাই করা হয়।',
        en: 'Many production-deployment steps are credential-gated: EAS build/submit, signing, and store publishing require Apple Developer / Google Play accounts, payment, and signing credentials. Without these you can locally verify code, config, typecheck/lint/test, and export/bundle — but you cannot claim a real store-build or submission succeeded unless it was actually run and verified.',
      },
      motivation: {
        bn: 'সততা একজন পেশাদার ইঞ্জিনিয়ারের মূল গুণ: "যাচাই করা হয়েছে" আর "যাচাই করা যায়নি (credential-gated)" স্পষ্টভাবে আলাদা করে বলা দলকে বাস্তব ঝুঁকি বুঝতে দেয়। মিথ্যা "deployed/verified" দাবি আস্থা নষ্ট করে এবং পরে ব্যয়বহুল বিস্ময় আনে। যা পরীক্ষা করেননি, তা সফল বলবেন না।',
        en: 'Honesty is a core trait of a professional engineer: clearly separating "verified" from "could not be verified (credential-gated)" lets the team understand real risk. A false "deployed/verified" claim destroys trust and brings costly surprises later. Do not claim success for what you did not test.',
      },
      analogy: {
        bn: 'এটা অনেকটা ল্যাব রিপোর্টের মতো: আপনি যা মেপেছেন তা লেখেন, আর যে যন্ত্র ছিল না তাতে "পরিমাপ করা যায়নি" লেখেন — অনুমানকে ফলাফল বলে চালান না। সৎ রিপোর্টই বিশ্বাসযোগ্য রিপোর্ট।',
        en: 'It is like a lab report: you write what you measured, and for the instrument you did not have you write "could not be measured" — you do not pass a guess off as a result. An honest report is a trustworthy report.',
      },
      syntax: [
        '// স্থানীয়ভাবে যাচাইযোগ্য (এই কোর্সে করা হয়):',
        '//   typecheck · lint · test · export/bundle · config পর্যালোচনা',
        '// credential-gated (এখানে যাচাই করা হয়নি, সফলতা দাবি করা হয়নি):',
        '//   eas build · eas submit · signing · live store প্রকাশ',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'চালানো/যাচাই না করেই "অ্যাপ deploy হয়েছে / store-এ live" দাবি করা। credential-gated ধাপকে "untested" হিসেবেই চিহ্নিত করুন।',
          en: 'Claiming "the app is deployed / live on the store" without actually running/verifying it. Mark credential-gated steps as "untested".',
        },
        {
          bn: 'local export সফল হওয়াকে "production deployment সফল" বলে উপস্থাপন করা। দুটি ভিন্ন; শুধু যা সত্যিই যাচাই হয়েছে তা-ই দাবি করুন।',
          en: 'Presenting a successful local export as a "successful production deployment". They are different; claim only what was actually verified.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'mp.limits.quiz',
  },
];

export const mobileProductionExercises: Exercise[] = [
  {
    id: 'mp.config.ex1',
    lessonId: 'mp.config',
    type: 'fix_the_bug',
    prompt: {
      bn: 'এই নতুন release-এর জন্য আগের build-এর সমান versionCode (1) রেখে দেওয়া হয়েছে, তাই Google Play আপলোড প্রত্যাখ্যান করবে। versionCode বাড়িয়ে ঠিক করুন (এই অ্যাপের বর্তমান মান 1)।',
      en: 'This new release keeps the same versionCode (1) as the previous build, so Google Play will reject the upload. Fix it by bumping versionCode (this app’s current value is 1).',
    },
    starterCode: [
      '// app.json (android) — নতুন release, কিন্তু versionCode বাড়েনি',
      '"android": { "package": "com.devora.ai", "versionCode": 1 }',
    ].join('\n'),
    solution: [
      '// নতুন release-এ versionCode বাড়ান (1 -> 2)',
      '"android": { "package": "com.devora.ai", "versionCode": 2 }',
    ].join('\n'),
    hints: [
      { bn: 'store একই versionCode-এ দুবার আপলোড নেয় না।', en: 'The store does not accept uploading the same versionCode twice.' },
      { bn: 'package অপরিবর্তিত রেখে versionCode বাড়ান (1 → 2)।', en: 'Keep package unchanged and increment versionCode (1 → 2).' },
    ],
    difficulty: 'expert',
  },
  {
    id: 'mp.env.ex1',
    lessonId: 'mp.env',
    type: 'fix_the_bug',
    prompt: {
      bn: 'এই কোড AI provider-এর গোপন key সরাসরি client app config-এ (extra) রেখেছে — শিপ করা অ্যাপ থেকে এটি extract করা যায়। secret সরিয়ে server-side রেখে, client-কে শুধু public base URL দিয়ে ঠিক করুন।',
      en: 'This code puts the AI provider’s secret key directly in the client app config (extra) — it can be extracted from the shipped app. Fix it by removing the secret to the server side, giving the client only a public base URL.',
    },
    starterCode: [
      '// app.json — ❌ secret ক্লায়েন্টে',
      '"extra": {',
      '  "aiApiKey": "sk-secret-abc123"',
      '}',
    ].join('\n'),
    solution: [
      '// app.json — ✅ শুধু public, non-secret মান',
      '"extra": {',
      '  "apiBaseUrl": "https://api.devora.example"',
      '}',
      '// AI provider secret key SERVER-এ (env); অ্যাপ server-এর মাধ্যমে call করে',
    ].join('\n'),
    hints: [
      { bn: 'শিপ-করা client bundle থেকে যেকোনো embedded মান extract করা যায়।', en: 'Any embedded value can be extracted from a shipped client bundle.' },
      { bn: 'secret key server-এ রাখুন; client শুধু public base URL জানুক।', en: 'Keep the secret key on the server; the client should know only a public base URL.' },
    ],
    difficulty: 'expert',
  },
  {
    id: 'mp.builds.ex1',
    lessonId: 'mp.builds',
    type: 'fix_the_bug',
    prompt: {
      bn: 'এই production build profile Android-এ APK তৈরি করছে, কিন্তু Google Play-তে AAB (app-bundle) দরকার। buildType ঠিক করে app-bundle করুন (এই অ্যাপের production profile-এর মতো)।',
      en: 'This production build profile produces an APK on Android, but Google Play requires an AAB (app-bundle). Fix the buildType to app-bundle (as in this app’s production profile).',
    },
    starterCode: [
      '"production": {',
      '  "android": { "buildType": "apk" }',
      '}',
    ].join('\n'),
    solution: [
      '"production": {',
      '  "android": { "buildType": "app-bundle" }',
      '}',
    ].join('\n'),
    hints: [
      { bn: 'Google Play production-এ APK নয়, AAB লাগে।', en: 'Google Play production needs an AAB, not an APK.' },
      { bn: 'buildType "apk" থেকে "app-bundle"-এ বদলান।', en: 'Change buildType from "apk" to "app-bundle".' },
    ],
    difficulty: 'expert',
  },
];

export const mobileProductionQuizzes: Quiz[] = [
  {
    id: 'mp.whatis.quiz',
    lessonId: 'mp.whatis',
    questions: [
      {
        id: 'mp.whatis.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'dev build আর production/release build-এর মূল পার্থক্য কী?', en: 'What is the key difference between a dev build and a production/release build?' },
        options: [
          { bn: 'কোনো পার্থক্য নেই', en: 'There is no difference' },
          { bn: 'production build optimized/signed, dev টুল নেই ও store-উপযোগী; dev build-এ Fast Refresh/debug টুল থাকে', en: 'A production build is optimized/signed, has no dev tooling and is store-ready; a dev build has Fast Refresh/debug tools' },
          { bn: 'dev build সবসময় দ্রুততর ও নিরাপদ', en: 'A dev build is always faster and safer' },
          { bn: 'production build-এ বেশি debug টুল থাকে', en: 'A production build has more debug tools' },
        ],
        answer: 1,
        explanation: {
          bn: 'production build optimized/signed/store-উপযোগী; dev build-এ debug/Fast Refresh টুল থাকে — দুটি ভিন্ন।',
          en: 'A production build is optimized/signed/store-ready; a dev build has debug/Fast Refresh tools — they are different.',
        },
        difficulty: 'expert',
      },
      {
        id: 'mp.whatis.quiz.q2',
        type: 'true_false',
        prompt: { bn: '"dev-এ চলছে" মানেই production build-ও নিশ্চিতভাবে ঠিক চলবে, আলাদা যাচাই লাগে না।', en: '"It runs in dev" guarantees the production build also runs fine, with no separate verification needed.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: false,
        explanation: {
          bn: 'production build ভিন্ন (optimized/signed, dev টুল নেই); আলাদাভাবে যাচাই করতে হয়।',
          en: 'A production build is different (optimized/signed, no dev tooling); it must be verified separately.',
        },
        difficulty: 'expert',
      },
    ],
  },
  {
    id: 'mp.config.quiz',
    lessonId: 'mp.config',
    questions: [
      {
        id: 'mp.config.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'একটি নতুন store-release-এ versionCode/buildNumber নিয়ে কী করতে হয়?', en: 'What must you do with versionCode/buildNumber for a new store release?' },
        options: [
          { bn: 'অপরিবর্তিত রাখা', en: 'Keep it unchanged' },
          { bn: 'আগের release-এর চেয়ে বাড়ানো', en: 'Increase it over the previous release' },
          { bn: 'সবসময় 0-তে রিসেট করা', en: 'Always reset it to 0' },
          { bn: 'কমানো', en: 'Decrease it' },
        ],
        answer: 1,
        explanation: {
          bn: 'store একই versionCode/buildNumber-এ পুনরায় আপলোড প্রত্যাখ্যান করে; প্রতি release-এ বাড়াতে হয়।',
          en: 'The store rejects re-uploading the same versionCode/buildNumber; it must increase every release.',
        },
        difficulty: 'expert',
      },
      {
        id: 'mp.config.quiz.q2',
        type: 'multiple_choice',
        prompt: { bn: 'Android package / iOS bundleIdentifier (com.devora.ai) আসলে কী?', en: 'What are the Android package / iOS bundleIdentifier (com.devora.ai) really?' },
        options: [
          { bn: 'শুধু একটি সাময়িক দেখার নাম', en: 'Just a temporary display name' },
          { bn: 'অ্যাপের স্থায়ী পরিচয়; release-এর পর বদলানো উচিত নয়', en: 'The app’s permanent identity; should not change after release' },
          { bn: 'প্রতি বিল্ডে বদলানো উচিত', en: 'Should change on every build' },
          { bn: 'একটি secret key', en: 'A secret key' },
        ],
        answer: 1,
        explanation: {
          bn: 'package/bundleIdentifier অ্যাপের স্থায়ী পরিচয়; বদলালে সম্পূর্ণ নতুন অ্যাপ বলে গণ্য হয়।',
          en: 'The package/bundleIdentifier is the app’s permanent identity; changing it is treated as an entirely new app.',
        },
        difficulty: 'expert',
      },
    ],
  },
  {
    id: 'mp.env.quiz',
    lessonId: 'mp.env',
    questions: [
      {
        id: 'mp.env.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'AI provider-এর গোপন key production-এ কোথায় থাকা উচিত?', en: 'Where should the AI provider’s secret key live in production?' },
        options: [
          { bn: 'app.json extra-তে', en: 'In app.json extra' },
          { bn: 'একটি EXPO_PUBLIC_* ভেরিয়েবলে', en: 'In an EXPO_PUBLIC_* variable' },
          { bn: 'server-এ (env); client শুধু server-এর মাধ্যমে call করে', en: 'On the server (env); the client only calls through the server' },
          { bn: 'client কোডে হার্ডকোড করে', en: 'Hardcoded in client code' },
        ],
        answer: 2,
        explanation: {
          bn: 'শিপ-করা client-এর সবকিছু extract করা যায়; secret key সবসময় server-side রাখতে হয়।',
          en: 'Everything in a shipped client can be extracted; the secret key must always stay server-side.',
        },
        difficulty: 'expert',
      },
      {
        id: 'mp.env.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'EXPO_PUBLIC_* ভেরিয়েবল client bundle-এ embed হয়, তাই এটি secret রাখার জন্য নিরাপদ নয়।', en: 'EXPO_PUBLIC_* variables are embedded in the client bundle, so they are not safe for secrets.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: true,
        explanation: {
          bn: 'EXPO_PUBLIC_* public ও client-এ embed হয়; secret-এর জন্য নয়, শুধু non-secret মানের জন্য।',
          en: 'EXPO_PUBLIC_* is public and embedded in the client; not for secrets, only for non-secret values.',
        },
        difficulty: 'expert',
      },
    ],
  },
  {
    id: 'mp.builds.quiz',
    lessonId: 'mp.builds',
    questions: [
      {
        id: 'mp.builds.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'Google Play production-এ জমা দেওয়ার জন্য Android-এ কোন আউটপুট দরকার?', en: 'Which Android output is required to submit to Google Play production?' },
        options: [
          { bn: 'APK', en: 'APK' },
          { bn: 'AAB (app-bundle)', en: 'AAB (app-bundle)' },
          { bn: 'একটি .zip ফাইল', en: 'A .zip file' },
          { bn: 'একটি source tarball', en: 'A source tarball' },
        ],
        answer: 1,
        explanation: {
          bn: 'Google Play-তে AAB (app-bundle) দরকার; এই অ্যাপের production profile তাই তৈরি করে।',
          en: 'Google Play requires an AAB (app-bundle); this app’s production profile produces exactly that.',
        },
        difficulty: 'expert',
      },
      {
        id: 'mp.builds.quiz.q2',
        type: 'multiple_choice',
        prompt: { bn: 'eas.json-এ build profile কী কাজে লাগে?', en: 'What are build profiles in eas.json for?' },
        options: [
          { bn: 'একই কোড থেকে ভিন্ন উদ্দেশ্যে ভিন্ন বিল্ড (dev/preview/production)', en: 'Different builds for different purposes from one codebase (dev/preview/production)' },
          { bn: 'secret key সংরক্ষণ', en: 'Storing secret keys' },
          { bn: 'ডেটাবেজ migration', en: 'Database migrations' },
          { bn: 'UI থিম বদলানো', en: 'Switching the UI theme' },
        ],
        answer: 0,
        explanation: {
          bn: 'profile দিয়ে একই কোড থেকে dev/preview/production ভিন্ন বিল্ড পাওয়া যায়।',
          en: 'Profiles produce different dev/preview/production builds from the same codebase.',
        },
        difficulty: 'expert',
      },
    ],
  },
  {
    id: 'mp.signing.quiz',
    lessonId: 'mp.signing',
    questions: [
      {
        id: 'mp.signing.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'app signing মূলত কী নিশ্চিত করে?', en: 'What does app signing fundamentally ensure?' },
        options: [
          { bn: 'অ্যাপ দ্রুততর চলে', en: 'The app runs faster' },
          { bn: 'অ্যাপটি সত্যিই আপনার থেকেই এসেছে ও অপরিবর্তিত; update একই উৎস থেকে', en: 'The app genuinely came from you and is unmodified; updates come from the same source' },
          { bn: 'ফাইল সাইজ ছোট হয়', en: 'The file size shrinks' },
          { bn: 'ইন্টারনেট ছাড়াই অ্যাপ চলে', en: 'The app runs without internet' },
        ],
        answer: 1,
        explanation: {
          bn: 'signing অ্যাপের পরিচয় ও অখণ্ডতা প্রমাণ করে; update একই credential দিয়ে হতে হয়।',
          en: 'Signing proves the app’s identity and integrity; updates must use the same credential.',
        },
        difficulty: 'expert',
      },
      {
        id: 'mp.signing.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'Android keystore / signing credential সুবিধার জন্য গিট রিপোতে commit করা ঠিক আছে।', en: 'It is fine to commit the Android keystore / signing credential into the git repo for convenience.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: false,
        explanation: {
          bn: 'signing credential গোপন ও সংবেদনশীল; source control-এ রাখা নিরাপত্তা বিপর্যয়। আলাদা ও নিরাপদে রাখুন।',
          en: 'A signing credential is secret and sensitive; keeping it in source control is a security disaster. Store it separately and securely.',
        },
        difficulty: 'expert',
      },
    ],
  },
  {
    id: 'mp.stores.quiz',
    lessonId: 'mp.stores',
    questions: [
      {
        id: 'mp.stores.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'store-এ জমা দেওয়ার পর অ্যাপ নিয়ে সাধারণত কী হয়?', en: 'What usually happens to an app after submission to a store?' },
        options: [
          { bn: 'তাৎক্ষণিক ও গ্যারান্টিড live হয়', en: 'It goes live instantly and guaranteed' },
          { bn: 'review হয় (সময়সাপেক্ষ, প্রত্যাখ্যাত হতে পারে) তারপর প্রকাশ', en: 'It goes through review (takes time, can be rejected) then publishes' },
          { bn: 'স্বয়ংক্রিয়ভাবে মুছে যায়', en: 'It is automatically deleted' },
          { bn: 'কোড পরিবর্তন হয়ে যায়', en: 'Its code gets changed' },
        ],
        answer: 1,
        explanation: {
          bn: 'Apple/Google review করে নীতি যাচাই করে; এটি সময় নেয় ও প্রত্যাখ্যাত হতে পারে — তাৎক্ষণিক/গ্যারান্টিড নয়।',
          en: 'Apple/Google review for policy; it takes time and can be rejected — not instant/guaranteed.',
        },
        difficulty: 'expert',
      },
      {
        id: 'mp.stores.quiz.q2',
        type: 'multiple_choice',
        prompt: { bn: 'store-তালিকা জমায় সাধারণত কোনটি লাগে?', en: 'What does a store listing submission typically require?' },
        options: [
          { bn: 'শুধু binary, আর কিছু নয়', en: 'Just the binary, nothing else' },
          { bn: 'binary + নাম/বিবরণ/স্ক্রিনশট/আইকন + privacy ও data-usage তথ্য + বয়স-রেটিং', en: 'The binary + name/description/screenshots/icon + privacy and data-usage info + age rating' },
          { bn: 'শুধু একটি গোপন key', en: 'Only a secret key' },
          { bn: 'অ্যাপের পূর্ণ সোর্স কোড public করা', en: 'Making the app’s full source code public' },
        ],
        answer: 1,
        explanation: {
          bn: 'binary ছাড়াও metadata ও privacy/data-usage ঘোষণা দরকার; এগুলো অসম্পূর্ণ হলে প্রত্যাখ্যাত হয়।',
          en: 'Besides the binary you need metadata and privacy/data-usage declarations; incomplete ones get rejected.',
        },
        difficulty: 'expert',
      },
    ],
  },
  {
    id: 'mp.quality.quiz',
    lessonId: 'mp.quality',
    questions: [
      {
        id: 'mp.quality.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'production-এ বাস্তব ডিভাইসের crash/error বুঝতে কী দরকার?', en: 'What do you need to understand real-device crashes/errors in production?' },
        options: [
          { bn: 'কিছুই না; সরাসরি console দেখা যায়', en: 'Nothing; you can watch the console directly' },
          { bn: 'crash reporting (যেমন Sentry) যা দূরবর্তী crash/error সংগ্রহ করে', en: 'Crash reporting (e.g. Sentry) that collects remote crashes/errors' },
          { bn: 'ব্যবহারকারীর পাসওয়ার্ড সংগ্রহ', en: 'Collecting users’ passwords' },
          { bn: 'অ্যাপ বন্ধ রাখা', en: 'Keeping the app offline' },
        ],
        answer: 1,
        explanation: {
          bn: 'production-এ সরাসরি লগ দেখা যায় না; crash reporting দূর থেকে crash/error সংগ্রহ করে।',
          en: 'In production you cannot watch logs directly; crash reporting collects crashes/errors remotely.',
        },
        difficulty: 'expert',
      },
      {
        id: 'mp.quality.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'crash/error রিপোর্টে ডিবাগ সহজ করতে token বা PII অন্তর্ভুক্ত করা একটি ভালো অভ্যাস।', en: 'Including tokens or PII in crash/error reports to ease debugging is good practice.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: false,
        explanation: {
          bn: 'রিপোর্টে secret/PII পাঠানো secrecy/privacy লঙ্ঘন; সংবেদনশীল তথ্য বাদ দিয়ে রিপোর্ট করুন।',
          en: 'Sending secrets/PII in reports violates secrecy/privacy; strip sensitive data before reporting.',
        },
        difficulty: 'expert',
      },
    ],
  },
  {
    id: 'mp.limits.quiz',
    lessonId: 'mp.limits',
    questions: [
      {
        id: 'mp.limits.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'credential-gated deployment ধাপ (EAS build/submit, signing, store প্রকাশ) নিয়ে সৎ রিপোর্ট কোনটি?', en: 'What is the honest way to report credential-gated deployment steps (EAS build/submit, signing, store publishing)?' },
        options: [
          { bn: 'চালানো না হলেও "সফলভাবে deployed" দাবি করা', en: 'Claim "successfully deployed" even if not run' },
          { bn: 'যা স্থানীয়ভাবে যাচাই হয়েছে (typecheck/lint/test/export) তা বলা, আর credential-gated ধাপকে "untested/যাচাই করা যায়নি" হিসেবে চিহ্নিত করা', en: 'State what was locally verified (typecheck/lint/test/export), and mark credential-gated steps as "untested/could not be verified"' },
          { bn: 'সব কিছু যাচাইকৃত ধরে নেওয়া', en: 'Assume everything is verified' },
          { bn: 'রিপোর্টে কিছুই না বলা', en: 'Say nothing in the report' },
        ],
        answer: 1,
        explanation: {
          bn: 'সততা দাবি করে: যা যাচাই হয়েছে তা-ই "verified"; credential-gated ধাপ "untested" — অনুমানকে সফলতা বলা যায় না।',
          en: 'Honesty demands: only what was verified is "verified"; credential-gated steps are "untested" — a guess cannot be called success.',
        },
        difficulty: 'expert',
      },
      {
        id: 'mp.limits.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'একটি সফল local export/bundle মানেই একটি সফল live store-deployment — দুটি একই জিনিস।', en: 'A successful local export/bundle means a successful live store deployment — they are the same thing.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: false,
        explanation: {
          bn: 'local export আর live store-deployment ভিন্ন; deployment credential-gated ও আলাদাভাবে যাচাই প্রয়োজন।',
          en: 'A local export and a live store deployment are different; deployment is credential-gated and needs separate verification.',
        },
        difficulty: 'expert',
      },
    ],
  },
];
