import type { Exercise, Lesson, Quiz } from '@devora/shared';

const MODULE = 'native-features';

/**
 * Level 29 — Native Features (skill: mobile).
 *
 * Prerequisites: Levels 27 (Mobile Development), 28 (Mobile Navigation). Covers
 * device/native capabilities and the permission model: what native features
 * are, requesting permissions correctly, local notifications, camera/image,
 * location, biometric authentication, and reliability (failure/fallback +
 * platform differences).
 *
 * Accuracy notes:
 *  - The notifications lesson uses EXACTLY this app's expo-notifications flow:
 *    getPermissionsAsync -> check canAskAgain -> requestPermissionsAsync, an
 *    Android channel via setNotificationChannelAsync, and
 *    scheduleNotificationAsync with SchedulableTriggerInputTypes.DAILY. These
 *    are on-device LOCAL notifications — no remote push, no server, no secrets.
 *  - Camera/location/biometrics are shown with the standard Expo modules
 *    (expo-camera / expo-image-picker, expo-location, expo-local-authentication)
 *    and are presented as the correct APIs for those features. They are NOT
 *    currently wired into the Devora app (only local notifications are); the
 *    lessons teach the real pattern without claiming the app ships them.
 *  - Biometric success unlocks the device locally; it is NOT a substitute for
 *    server-side authentication/authorization (Level 19).
 *
 * Natural Bangla; technical terms stay in English.
 */
export const nativeFeaturesLessons: Lesson[] = [
  {
    id: 'nf.whatis',
    moduleId: MODULE,
    slug: 'native-features-and-permissions',
    title: { bn: 'Native Feature ও Permission', en: 'Native Features and Permissions' },
    order: 0,
    difficulty: 'hard',
    estimatedMinutes: 20,
    content: {
      definition: {
        bn: 'native feature হলো ডিভাইসের সেই ক্ষমতা যেগুলো একটি সাধারণ ওয়েবপেজে সহজলভ্য নয়: ক্যামেরা, অবস্থান (location), notification, বায়োমেট্রিক ইত্যাদি। React Native/Expo-তে এগুলো ব্যবহার করা হয় module (যেমন expo-notifications, expo-camera, expo-location) দিয়ে। প্রায় সব সংবেদনশীল ক্ষমতার জন্য প্রথমে user-এর permission লাগে — ওই অনুমতি ছাড়া OS ফিচারটি ব্যবহার করতে দেয় না।',
        en: 'Native features are device capabilities not readily available on a plain web page: camera, location, notifications, biometrics, and so on. In React Native/Expo you use them via modules (e.g. expo-notifications, expo-camera, expo-location). Almost every sensitive capability first needs the user’s permission — without it the OS will not let the feature be used.',
      },
      motivation: {
        bn: 'native feature-ই একটি অ্যাপকে ওয়েবপেজ থেকে আলাদা করে — কিন্তু সেগুলো ব্যবহারকারীর গোপনীয়তাকে স্পর্শ করে, তাই OS সেগুলোকে permission দিয়ে পাহারা দেয়। permission-কে সঠিকভাবে না সামলালে অ্যাপ হয় crash করে, নয়তো নীরবে কাজ করা বন্ধ করে দেয় — দুটোই খারাপ অভিজ্ঞতা।',
        en: 'Native features are what set an app apart from a web page — but they touch user privacy, so the OS guards them with permissions. Mishandling permissions makes the app either crash or silently stop working — both are bad experiences.',
      },
      analogy: {
        bn: 'native feature ব্যবহার করা অনেকটা কারো বাড়ির ভেতরের ঘর ব্যবহারের মতো: দরজা (OS) পাহারায়। permission হলো গৃহকর্তার অনুমতি — অনুমতি ছাড়া আপনি ক্যামেরা-ঘরে ঢুকতে পারবেন না, আর "না" বললে ভদ্রভাবে ফিরে আসতে হবে।',
        en: 'Using a native feature is like using a room inside someone’s house: the door (the OS) stands guard. A permission is the owner’s consent — without it you cannot enter the camera room, and if they say "no" you must retreat politely.',
      },
      syntax: [
        '// Expo module দিয়ে native feature (উদাহরণ)',
        'import * as Notifications from "expo-notifications";',
        'import * as Location from "expo-location";',
        '// প্রতিটি module-এর নিজস্ব get/requestPermissions + feature API আছে',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'permission চাওয়ার আগেই feature কল করা (বা permission denied হলেও চালিয়ে যাওয়া)। সবসময় আগে অনুমতি নিশ্চিত করুন, না-পেলে gracefully সামলান।',
          en: 'Calling the feature before requesting permission (or proceeding even when permission is denied). Always ensure permission first, and handle denial gracefully.',
        },
        {
          bn: 'ধরে নেওয়া সব native API ওয়েবের মতো সব প্ল্যাটফর্মে একভাবে কাজ করে। iOS/Android-এ আচরণ ও permission প্রবাহ ভিন্ন হতে পারে।',
          en: 'Assuming every native API behaves identically across platforms like on the web. Behaviour and permission flows can differ on iOS/Android.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'nf.whatis.quiz',
  },
  {
    id: 'nf.permissions',
    moduleId: MODULE,
    slug: 'requesting-permissions',
    title: { bn: 'Permission সঠিকভাবে চাওয়া', en: 'Requesting Permissions Correctly' },
    order: 1,
    difficulty: 'hard',
    estimatedMinutes: 24,
    content: {
      definition: {
        bn: 'অধিকাংশ Expo module-এ permission-এর জন্য দুটি ফাংশন থাকে: getPermissionsAsync (বর্তমান অবস্থা পড়ে) ও requestPermissionsAsync (user-কে জিজ্ঞাসা করে)। সঠিক প্রবাহ: আগে get দিয়ে দেখুন granted কিনা; না হলে এবং canAskAgain হলে তবেই request করুন; granted ফলাফল দেখে এগোন। user "deny" করলে বা আর জিজ্ঞাসা করা না গেলে (canAskAgain=false) feature ছাড়াই gracefully চালিয়ে যেতে হবে।',
        en: 'Most Expo modules expose two functions for permissions: getPermissionsAsync (reads the current state) and requestPermissionsAsync (asks the user). The correct flow: first use get to see if it is granted; only if not — and if canAskAgain — do you request; then act on the granted result. If the user denies, or you can no longer ask (canAskAgain=false), you must proceed gracefully without the feature.',
      },
      motivation: {
        bn: 'permission UX নষ্ট করা সহজ: বারবার prompt দেখানো বিরক্তিকর, আর denied হওয়ার পরেও feature কল করলে crash বা নীরব ব্যর্থতা। get→(প্রয়োজনে)request→granted-যাচাই প্রবাহ এই অ্যাপের requestNotificationPermission ঠিক এভাবেই করে, এবং এটি নির্ভরযোগ্য ও ভদ্র অভিজ্ঞতা দেয়।',
        en: 'It is easy to ruin permission UX: repeated prompts annoy, and calling a feature after denial causes crashes or silent failure. The get→(if needed)request→check-granted flow is exactly how this app’s requestNotificationPermission works, and it yields a reliable, polite experience.',
      },
      analogy: {
        bn: 'এটা অনেকটা দরজায় কড়া নাড়ার শিষ্টাচার: আগে দেখে নিন দরজা ইতিমধ্যে খোলা কিনা (get); বন্ধ হলে একবার ভদ্রভাবে কড়া নাড়ুন (request); কেউ "আর ডেকো না" বললে (canAskAgain=false) বারবার নাড়বেন না — অন্য পথে কাজ সারুন।',
        en: 'It is like the etiquette of knocking: first check if the door is already open (get); if closed, knock once politely (request); if someone says "don’t knock again" (canAskAgain=false) do not keep knocking — get the job done another way.',
      },
      syntax: [
        '// এই অ্যাপের requestNotificationPermission প্যাটার্ন',
        'const current = await Notifications.getPermissionsAsync();',
        'if (current.granted) return true;',
        'if (!current.canAskAgain) return false;   // আর জিজ্ঞাসা নয়',
        'const next = await Notifications.requestPermissionsAsync();',
        'return next.granted;',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'get না দেখেই প্রতিবার requestPermissionsAsync কল করা, ফলে বারবার prompt। আগে get দিয়ে granted/canAskAgain যাচাই করুন।',
          en: 'Calling requestPermissionsAsync every time without checking get first, causing repeated prompts. Check granted/canAskAgain with get first.',
        },
        {
          bn: 'permission denied হলেও feature চালিয়ে যাওয়া। denied/canAskAgain=false ক্ষেত্রে fallback বা ব্যাখ্যা-বার্তা দিন।',
          en: 'Proceeding with the feature even when permission is denied. On denied/canAskAgain=false, provide a fallback or an explanatory message.',
        },
      ],
    },
    exerciseIds: ['nf.permissions.ex1'],
    quizId: 'nf.permissions.quiz',
  },
  {
    id: 'nf.notifications',
    moduleId: MODULE,
    slug: 'local-notifications',
    title: { bn: 'Local Notification', en: 'Local Notifications' },
    order: 2,
    difficulty: 'hard',
    estimatedMinutes: 24,
    content: {
      definition: {
        bn: 'local notification হলো ডিভাইসেই OS দ্বারা নির্ধারিত সময়ে দেখানো notification — কোনো সার্ভার বা remote push ছাড়া। expo-notifications-এ প্রবাহ: permission নিন → (Android-এ) setNotificationChannelAsync দিয়ে একটি channel বানান → scheduleNotificationAsync দিয়ে একটি trigger (যেমন SchedulableTriggerInputTypes.DAILY, hour/minute) সেট করুন। এই অ্যাপ ঠিক এভাবেই দৈনিক study reminder দেয়।',
        en: 'A local notification is one scheduled and shown by the OS on the device itself — with no server or remote push. The expo-notifications flow: get permission → (on Android) create a channel with setNotificationChannelAsync → schedule a trigger with scheduleNotificationAsync (e.g. SchedulableTriggerInputTypes.DAILY with hour/minute). This app uses exactly this to deliver a daily study reminder.',
      },
      motivation: {
        bn: 'local notification ব্যবহারকারীকে ফিরিয়ে আনে (daily reminder) — কোনো backend, খরচ বা গোপন key ছাড়াই, কারণ সবকিছু OS স্থানীয়ভাবে সময়মতো দেখায়। এটি backend deferred থাকা অবস্থায় production-উপযোগী, নিরাপদ পন্থা (কোনো secret জড়িত নয়)।',
        en: 'Local notifications bring users back (a daily reminder) — with no backend, cost, or secret key, because the OS schedules and shows everything locally. It is a production-worthy, safe approach while the backend is deferred (no secrets involved).',
      },
      analogy: {
        bn: 'local notification হলো নিজের ঘরের অ্যালার্ম ঘড়ি: আপনি সময় সেট করেন, ঘড়িই নির্দিষ্ট সময়ে বাজে — কোনো বাইরের অফিস/সার্ভারকে ফোন করতে হয় না। remote push হবে অন্যের অফিস থেকে ফোন করে জাগানো।',
        en: 'A local notification is like an alarm clock in your own room: you set the time and the clock rings at that moment — no need to call an outside office/server. A remote push would be someone calling from another office to wake you.',
      },
      syntax: [
        '// এই অ্যাপের scheduleDailyReminder প্যাটার্ন (সরলীকৃত)',
        'await Notifications.setNotificationChannelAsync("daily-reminder", {',
        '  name: "Study reminders",',
        '  importance: Notifications.AndroidImportance.DEFAULT,',
        '}); // Android',
        'await Notifications.scheduleNotificationAsync({',
        '  content: { title, body },',
        '  trigger: { type: Notifications.SchedulableTriggerInputTypes.DAILY, hour, minute },',
        '});',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'Android-এ channel না বানিয়ে schedule করা, ফলে notification ঠিকমতো দেখায় না। Android-এ আগে setNotificationChannelAsync কল করুন।',
          en: 'Scheduling without creating an Android channel, so the notification does not show properly. Call setNotificationChannelAsync first on Android.',
        },
        {
          bn: 'নতুন reminder schedule করার আগে পুরোনোগুলো cancel না করা, ফলে একাধিক ডুপ্লিকেট reminder। নতুন schedule-এর আগে cancelAllScheduledNotificationsAsync কল করুন।',
          en: 'Not cancelling old reminders before scheduling a new one, causing duplicate reminders. Call cancelAllScheduledNotificationsAsync before scheduling anew.',
        },
      ],
    },
    exerciseIds: ['nf.notifications.ex1'],
    quizId: 'nf.notifications.quiz',
  },
  {
    id: 'nf.camera',
    moduleId: MODULE,
    slug: 'camera-and-images',
    title: { bn: 'Camera ও Image', en: 'Camera and Images' },
    order: 3,
    difficulty: 'hard',
    estimatedMinutes: 22,
    content: {
      definition: {
        bn: 'ক্যামেরা/ছবি ব্যবহারের জন্য Expo-তে দুটি সাধারণ module: expo-camera (সরাসরি ক্যামেরা view ও ছবি তোলা) এবং expo-image-picker (সিস্টেম UI দিয়ে গ্যালারি থেকে বেছে নেওয়া বা ছবি তোলা)। দুটোই আগে permission চায় (ক্যামেরা/মিডিয়া), তারপর একটি result ফেরায় যাতে canceled flag ও নির্বাচিত asset থাকে। (দ্রষ্টব্য: এগুলো এই Devora অ্যাপে এখনো যুক্ত নয়; এটি সঠিক আদর্শ প্যাটার্ন।)',
        en: 'For camera/images Expo offers two common modules: expo-camera (a direct camera view and taking photos) and expo-image-picker (choose from the gallery or take a photo via the system UI). Both first request permission (camera/media), then return a result containing a canceled flag and the selected asset. (Note: these are not yet wired into this Devora app; this is the correct, standard pattern.)',
      },
      motivation: {
        bn: 'অনেক অ্যাপে প্রোফাইল ছবি, ডকুমেন্ট স্ক্যান বা প্রমাণ আপলোডের জন্য ক্যামেরা/গ্যালারি লাগে। সঠিক module ও permission প্রবাহ জানা থাকলে এই ফিচার নিরাপদে ও crash ছাড়া যোগ করা যায়, এবং user "cancel" করলে তা সম্মান করা যায়।',
        en: 'Many apps need camera/gallery for profile photos, document scanning, or proof uploads. Knowing the right module and permission flow lets you add this safely and without crashes, and respect the user cancelling.',
      },
      analogy: {
        bn: 'expo-image-picker হলো অফিসের রিসেপশন ডেস্কে গিয়ে "একটা ছবি দিন" বলা — সিস্টেম নিজেই পরিচিত UI দেখায়; আর expo-camera হলো নিজের হাতে ক্যামেরা ধরে সরাসরি ছবি তোলা। দুই ক্ষেত্রেই আগে অনুমতি লাগে।',
        en: 'expo-image-picker is like going to the office reception and asking "give me a photo" — the system shows a familiar UI; expo-camera is holding the camera yourself and shooting directly. Both need permission first.',
      },
      syntax: [
        '// expo-image-picker (সঠিক প্যাটার্ন; এই অ্যাপে এখনো যুক্ত নয়)',
        'import * as ImagePicker from "expo-image-picker";',
        'const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();',
        'if (!perm.granted) return; // gracefully ফিরে যান',
        'const result = await ImagePicker.launchImageLibraryAsync();',
        'if (!result.canceled) use(result.assets[0]);',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'result.canceled যাচাই না করে সরাসরি asset ব্যবহার করা, ফলে user cancel করলে crash। আগে canceled চেক করুন।',
          en: 'Using the asset directly without checking result.canceled, crashing when the user cancels. Check canceled first.',
        },
        {
          bn: 'ক্যামেরা ও মিডিয়া-লাইব্রেরি permission গুলিয়ে ফেলা। প্রতিটি ফিচারের জন্য সঠিক permission (ক্যামেরা বনাম মিডিয়া) চান।',
          en: 'Confusing camera and media-library permissions. Request the correct permission (camera vs media) for each feature.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'nf.camera.quiz',
  },
  {
    id: 'nf.location',
    moduleId: MODULE,
    slug: 'location',
    title: { bn: 'Location', en: 'Location' },
    order: 4,
    difficulty: 'hard',
    estimatedMinutes: 22,
    content: {
      definition: {
        bn: 'অবস্থান পেতে expo-location ব্যবহার হয়: requestForegroundPermissionsAsync দিয়ে অনুমতি নিন, তারপর getCurrentPositionAsync দিয়ে বর্তমান স্থানাঙ্ক (latitude/longitude) নিন, বা watchPositionAsync দিয়ে চলমান আপডেট পান। location সংবেদনশীল ও ব্যাটারি-ব্যয়ী, তাই কেবল প্রয়োজনমতো চান এবং denied হলে fallback দিন। (এই অ্যাপে এখনো যুক্ত নয়।)',
        en: 'To get location you use expo-location: request permission with requestForegroundPermissionsAsync, then read the current coordinates (latitude/longitude) with getCurrentPositionAsync, or get continuous updates with watchPositionAsync. Location is sensitive and battery-costly, so request it only when needed and provide a fallback if denied. (Not yet wired into this app.)',
      },
      motivation: {
        bn: 'location দিয়ে কাছাকাছি ফলাফল, মানচিত্র বা ডেলিভারি-ট্র্যাকিং সম্ভব। কিন্তু এটি অত্যন্ত ব্যক্তিগত ডেটা — ভুলভাবে বা অকারণে চাইলে user বিশ্বাস হারায় এবং OS কঠোরভাবে permission দিয়ে পাহারা দেয়। তাই সঠিক সময়ে, ব্যাখ্যাসহ চাওয়া জরুরি।',
        en: 'Location enables nearby results, maps, or delivery tracking. But it is highly personal data — requesting it wrongly or needlessly loses user trust, and the OS guards it strictly with permissions. So it is important to request it at the right moment, with explanation.',
      },
      analogy: {
        bn: 'getCurrentPositionAsync হলো একবার "আমি এখন কোথায়?" জিজ্ঞেস করা (একটি snapshot); watchPositionAsync হলো একজন গাইডকে সাথে নিয়ে চলা যিনি নড়াচড়ায় বারবার জানান — সুবিধাজনক, কিন্তু ব্যাটারি বেশি খায়।',
        en: 'getCurrentPositionAsync is asking once "where am I now?" (a snapshot); watchPositionAsync is walking with a guide who keeps reporting as you move — convenient, but it drains more battery.',
      },
      syntax: [
        '// expo-location (সঠিক প্যাটার্ন; এই অ্যাপে এখনো যুক্ত নয়)',
        'import * as Location from "expo-location";',
        'const { status } = await Location.requestForegroundPermissionsAsync();',
        'if (status !== "granted") return showFallback();',
        'const pos = await Location.getCurrentPositionAsync();',
        '// pos.coords.latitude, pos.coords.longitude',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'অকারণে বা অ্যাপ শুরুতেই location চাওয়া। যে মুহূর্তে সত্যিই দরকার সেখানে, কারণ ব্যাখ্যা করে চান।',
          en: 'Requesting location needlessly or right at app start. Request it at the moment it is truly needed, with an explanation.',
        },
        {
          bn: 'watchPositionAsync চালু রেখে subscription বন্ধ না করা, ফলে ব্যাটারি ক্ষয়। ব্যবহার শেষে subscription remove করুন।',
          en: 'Leaving watchPositionAsync running without removing the subscription, draining battery. Remove the subscription when done.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'nf.location.quiz',
  },
  {
    id: 'nf.biometrics',
    moduleId: MODULE,
    slug: 'biometric-authentication',
    title: { bn: 'Biometric Authentication', en: 'Biometric Authentication' },
    order: 5,
    difficulty: 'hard',
    estimatedMinutes: 24,
    content: {
      definition: {
        bn: 'biometric authentication (ফিঙ্গারপ্রিন্ট/ফেস) করা হয় expo-local-authentication দিয়ে: hasHardwareAsync ও isEnrolledAsync দিয়ে যোগ্যতা যাচাই করুন, তারপর authenticateAsync দিয়ে OS-এর biometric prompt দেখান যা success/ব্যর্থতা ফেরায়। এটি একটি স্থানীয় "আনলক" — ডিভাইসে এই ব্যক্তিই আছেন তা নিশ্চিত করে — কিন্তু এটি server-এর কাছে কোনো পরিচয় প্রমাণ করে না।',
        en: 'Biometric authentication (fingerprint/face) is done with expo-local-authentication: check eligibility with hasHardwareAsync and isEnrolledAsync, then show the OS biometric prompt with authenticateAsync, which returns success/failure. It is a local "unlock" — confirming this person is at the device — but it proves no identity to the server.',
      },
      motivation: {
        bn: 'biometric দ্রুত ও সুবিধাজনক স্থানীয় সুরক্ষা দেয় (যেমন অ্যাপ খুলতে বা সংরক্ষিত টোকেন আনলক করতে)। কিন্তু সবচেয়ে গুরুত্বপূর্ণ সতর্কতা: biometric success মানে কেবল ডিভাইসে বৈধ ব্যক্তি — এটি server-side authentication/authorization-এর বিকল্প নয়। সংরক্ষিত ডেটা/কাজ এখনও server-এ টোকেন দিয়ে যাচাই হতে হবে (Level 19)।',
        en: 'Biometrics give fast, convenient local protection (e.g. to open the app or unlock a stored token). But the most important caution: a biometric success only means a valid person at the device — it is NOT a substitute for server-side authentication/authorization. Protected data/actions must still be verified on the server with a token (Level 19).',
      },
      analogy: {
        bn: 'biometric হলো নিজের ফোনের লক খোলা — এতে প্রমাণ হয় "এই ফোনের মালিক আমি"। কিন্তু ব্যাংকের ভল্টে (server) ঢুকতে এখনও আলাদা পরিচয়পত্র (token) লাগবে; ফোন আনলক করা মানেই ভল্টের চাবি নয়।',
        en: 'Biometrics are like unlocking your own phone — it proves "I am this phone’s owner". But entering the bank vault (server) still needs separate credentials (a token); unlocking the phone is not the vault key.',
      },
      syntax: [
        '// expo-local-authentication (সঠিক প্যাটার্ন; এই অ্যাপে এখনো যুক্ত নয়)',
        'import * as LocalAuthentication from "expo-local-authentication";',
        'if (!(await LocalAuthentication.hasHardwareAsync())) return fallback();',
        'if (!(await LocalAuthentication.isEnrolledAsync())) return fallback();',
        'const r = await LocalAuthentication.authenticateAsync();',
        'if (r.success) unlockLocally(); // server auth এখনও আলাদা',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'biometric success-কে server-side authentication-এর বিকল্প ভাবা। এটি কেবল স্থানীয় আনলক; সংরক্ষিত ডেটা/কাজ server-এ টোকেন দিয়ে যাচাই করতেই হবে।',
          en: 'Treating a biometric success as a substitute for server-side authentication. It is only a local unlock; protected data/actions must still be verified with a token on the server.',
        },
        {
          bn: 'hasHardwareAsync/isEnrolledAsync যাচাই না করে authenticateAsync কল করা। হার্ডওয়্যার না থাকলে বা enroll না থাকলে fallback (যেমন পাসওয়ার্ড) দিন।',
          en: 'Calling authenticateAsync without checking hasHardwareAsync/isEnrolledAsync. If there is no hardware or no enrolment, provide a fallback (e.g. a password).',
        },
      ],
    },
    exerciseIds: ['nf.biometrics.ex1'],
    quizId: 'nf.biometrics.quiz',
  },
  {
    id: 'nf.reliability',
    moduleId: MODULE,
    slug: 'failure-fallback-and-platform-differences',
    title: { bn: 'ব্যর্থতা, Fallback ও Platform পার্থক্য', en: 'Failure, Fallback and Platform Differences' },
    order: 6,
    difficulty: 'hard',
    estimatedMinutes: 22,
    content: {
      definition: {
        bn: 'native feature "সফল হবেই" ধরা যায় না: permission denied হতে পারে, হার্ডওয়্যার না-ও থাকতে পারে, ফিচার iOS/Android-এ ভিন্নভাবে আচরণ করতে পারে, বা runtime error হতে পারে। নির্ভরযোগ্য কোড প্রতিটি কল try/catch-এ মোড়ে, ব্যর্থ/অনুপস্থিত হলে একটি fallback বা পরিষ্কার বার্তা দেয়, এবং Platform.OS দিয়ে প্ল্যাটফর্ম-ভেদ সামলায়।',
        en: 'Native features cannot be assumed to "always succeed": permission may be denied, hardware may be absent, a feature may behave differently on iOS/Android, or a runtime error may occur. Reliable code wraps each call in try/catch, provides a fallback or a clear message when it fails/is missing, and handles platform differences with Platform.OS.',
      },
      motivation: {
        bn: 'বাস্তব ডিভাইসে পরিবেশ অপ্রত্যাশিত — permission বদলায়, হার্ডওয়্যার ভিন্ন, OS ভিন্ন। "happy path" ধরে লেখা কোড মাঠে crash করে। fallback ও platform-সচেতনতা থাকলে অ্যাপ প্রতিকূল অবস্থায়ও ভদ্রভাবে কাজ চালিয়ে যায়।',
        en: 'On real devices the environment is unpredictable — permissions change, hardware differs, OSes differ. Code written only for the "happy path" crashes in the field. With fallbacks and platform-awareness, the app keeps working gracefully even in adverse conditions.',
      },
      analogy: {
        bn: 'এটা ভ্রমণের আগে প্ল্যান-বি রাখার মতো: গাড়ি নষ্ট হলে (permission denied/হার্ডওয়্যার নেই) আপনি বাস বা হাঁটার পথ (fallback) রাখেন, আর ভিন্ন শহরে (iOS/Android) নিয়ম ভিন্ন জেনে প্রস্তুত থাকেন।',
        en: 'It is like keeping a plan B before a trip: if the car breaks down (permission denied/no hardware) you keep a bus or walking route (fallback), and you stay prepared knowing rules differ in different cities (iOS/Android).',
      },
      syntax: [
        'try {',
        '  if (!(await requestPermission())) return showFallback();',
        '  await useFeature();',
        '} catch (e) {',
        '  showFriendlyError(); // crash নয়, ভদ্র বার্তা',
        '}',
        '// প্ল্যাটফর্ম-ভেদ: if (Platform.OS === "android") { ... }',
      ].join('\n'),
      commonMistakes: [
        {
          bn: '"happy path" ধরে native কল করা — permission, হার্ডওয়্যার বা error না ভেবে। প্রতিটি সম্ভাব্য ব্যর্থতায় fallback রাখুন।',
          en: 'Coding native calls for the "happy path" only — ignoring permission, hardware, or errors. Keep a fallback for every possible failure.',
        },
        {
          bn: 'এক প্ল্যাটফর্মে পরীক্ষা করে ধরে নেওয়া অন্যটিতেও একইভাবে চলবে। iOS ও Android উভয়ে যাচাই করুন ও Platform.OS দিয়ে ভিন্নতা সামলান।',
          en: 'Testing on one platform and assuming the other behaves the same. Verify on both iOS and Android and handle differences with Platform.OS.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'nf.reliability.quiz',
  },
];

export const nativeFeaturesExercises: Exercise[] = [
  {
    id: 'nf.permissions.ex1',
    lessonId: 'nf.permissions',
    type: 'fix_the_bug',
    prompt: {
      bn: 'এই কোড permission ফলাফল যাচাই না করেই feature চালায় (denied হলেও)। granted যাচাই করে, না-পেলে gracefully ফিরে যাওয়ার মতো করে ঠিক করুন।',
      en: 'This code runs the feature without checking the permission result (even if denied). Fix it to check granted and return gracefully when not granted.',
    },
    starterCode: [
      'async function openCamera() {',
      '  await Camera.requestCameraPermissionsAsync();',
      '  startCamera();',
      '}',
    ].join('\n'),
    solution: [
      'async function openCamera() {',
      '  const { granted } = await Camera.requestCameraPermissionsAsync();',
      '  if (!granted) {',
      '    showPermissionFallback();',
      '    return;',
      '  }',
      '  startCamera();',
      '}',
    ].join('\n'),
    hints: [
      { bn: 'requestCameraPermissionsAsync একটি ফলাফল ফেরায় যাতে granted থাকে।', en: 'requestCameraPermissionsAsync returns a result containing granted.' },
      { bn: 'granted না হলে startCamera() কল করবেন না; fallback দিয়ে ফিরে যান।', en: 'If not granted, do not call startCamera(); show a fallback and return.' },
    ],
    difficulty: 'hard',
  },
  {
    id: 'nf.notifications.ex1',
    lessonId: 'nf.notifications',
    type: 'fix_the_bug',
    prompt: {
      bn: 'এই কোড permission না নিয়েই সরাসরি notification schedule করে, তাই অনুমতি না থাকলে কাজ করে না। schedule-এর আগে permission নিশ্চিত করে ঠিক করুন।',
      en: 'This code schedules a notification directly without obtaining permission, so it fails when permission is absent. Fix it by ensuring permission before scheduling.',
    },
    starterCode: [
      'async function scheduleReminder(hour, minute, content) {',
      '  await Notifications.scheduleNotificationAsync({',
      '    content,',
      '    trigger: { type: Notifications.SchedulableTriggerInputTypes.DAILY, hour, minute },',
      '  });',
      '}',
    ].join('\n'),
    solution: [
      'async function scheduleReminder(hour, minute, content) {',
      '  const granted = await requestNotificationPermission();',
      '  if (!granted) return;',
      '  await Notifications.scheduleNotificationAsync({',
      '    content,',
      '    trigger: { type: Notifications.SchedulableTriggerInputTypes.DAILY, hour, minute },',
      '  });',
      '}',
    ].join('\n'),
    hints: [
      { bn: 'notification দেখানোর আগে OS-এর permission লাগে।', en: 'Showing a notification needs OS permission first.' },
      { bn: 'schedule করার আগে permission নিন এবং না-পেলে return করুন।', en: 'Obtain permission before scheduling and return if not granted.' },
    ],
    difficulty: 'hard',
  },
  {
    id: 'nf.biometrics.ex1',
    lessonId: 'nf.biometrics',
    type: 'fix_the_bug',
    prompt: {
      bn: 'এই কোড biometric success-কেই server থেকে সংরক্ষিত ডেটা আনার যথেষ্ট প্রমাণ ধরে নিয়েছে (কোনো token ছাড়াই)। biometric-কে স্থানীয় আনলক হিসেবে রেখে, সংরক্ষিত ডেটা আনার সময় server-এ token পাঠিয়ে ঠিক করুন।',
      en: 'This code treats a biometric success as sufficient proof to fetch protected data from the server (with no token). Fix it by keeping biometrics as a local unlock, and sending the token to the server when fetching protected data.',
    },
    starterCode: [
      'async function openSecret() {',
      '  const r = await LocalAuthentication.authenticateAsync();',
      '  if (r.success) {',
      '    const data = await fetch("/api/secret").then((x) => x.json());',
      '    render(data);',
      '  }',
      '}',
    ].join('\n'),
    solution: [
      'async function openSecret() {',
      '  const r = await LocalAuthentication.authenticateAsync();',
      '  if (!r.success) return; // স্থানীয় আনলক ব্যর্থ',
      '  // biometric শুধু আনলক; server এখনও token দিয়ে authorize করে',
      '  const token = await getStoredToken();',
      '  const data = await fetch("/api/secret", {',
      '    headers: { Authorization: `Bearer ${token}` },',
      '  }).then((x) => x.json());',
      '  render(data);',
      '}',
    ].join('\n'),
    hints: [
      { bn: 'biometric success মানে কেবল ডিভাইসে বৈধ ব্যক্তি; server এটা জানে না।', en: 'A biometric success only means a valid person at the device; the server does not know this.' },
      { bn: 'সংরক্ষিত ডেটা আনতে request-এ Authorization token পাঠান।', en: 'Send an Authorization token on the request to fetch protected data.' },
    ],
    difficulty: 'hard',
  },
];

export const nativeFeaturesQuizzes: Quiz[] = [
  {
    id: 'nf.whatis.quiz',
    lessonId: 'nf.whatis',
    questions: [
      {
        id: 'nf.whatis.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'অধিকাংশ সংবেদনশীল native feature ব্যবহারের আগে কী প্রয়োজন?', en: 'What is required before using most sensitive native features?' },
        options: [
          { bn: 'কিছুই না; সরাসরি কল করলেই হয়', en: 'Nothing; you just call them directly' },
          { bn: 'user-এর permission, OS দিয়ে পাহারা দেওয়া', en: 'The user’s permission, guarded by the OS' },
          { bn: 'একটি গোপন API key frontend-এ', en: 'A secret API key in the frontend' },
          { bn: 'ইন্টারনেট সংযোগ বাধ্যতামূলক', en: 'A mandatory internet connection' },
        ],
        answer: 1,
        explanation: {
          bn: 'ক্যামেরা/location/notification-এর মতো ফিচার গোপনীয়তা স্পর্শ করে; OS permission দিয়ে পাহারা দেয়।',
          en: 'Features like camera/location/notifications touch privacy; the OS guards them with permissions.',
        },
        difficulty: 'hard',
      },
      {
        id: 'nf.whatis.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'সব native API প্রতিটি প্ল্যাটফর্মে (iOS/Android) একদম একইভাবে আচরণ করে।', en: 'Every native API behaves identically on every platform (iOS/Android).' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: false,
        explanation: {
          bn: 'আচরণ ও permission প্রবাহ প্ল্যাটফর্মভেদে ভিন্ন হতে পারে; Platform.OS দিয়ে সামলান।',
          en: 'Behaviour and permission flows can differ by platform; handle them with Platform.OS.',
        },
        difficulty: 'hard',
      },
    ],
  },
  {
    id: 'nf.permissions.quiz',
    lessonId: 'nf.permissions',
    questions: [
      {
        id: 'nf.permissions.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'permission-এর সঠিক প্রবাহ কোনটি?', en: 'Which is the correct permission flow?' },
        options: [
          { bn: 'প্রতিবার সরাসরি requestPermissionsAsync কল করা', en: 'Call requestPermissionsAsync directly every time' },
          { bn: 'আগে getPermissionsAsync; granted না হলে ও canAskAgain হলে তবেই request; granted যাচাই করে এগোন', en: 'First getPermissionsAsync; only if not granted and canAskAgain do you request; then act on granted' },
          { bn: 'permission কখনো চাওয়ার দরকার নেই', en: 'Never request permission' },
          { bn: 'denied হলেও feature চালিয়ে যাওয়া', en: 'Proceed with the feature even when denied' },
        ],
        answer: 1,
        explanation: {
          bn: 'get→(প্রয়োজনে)request→granted-যাচাই প্রবাহই সঠিক; এই অ্যাপও তাই করে।',
          en: 'The get→(if needed)request→check-granted flow is correct; this app does the same.',
        },
        difficulty: 'hard',
      },
      {
        id: 'nf.permissions.quiz.q2',
        type: 'multiple_choice',
        prompt: { bn: 'canAskAgain false হলে কী করা উচিত?', en: 'What should you do when canAskAgain is false?' },
        options: [
          { bn: 'আবার আবার requestPermissionsAsync কল করা', en: 'Call requestPermissionsAsync again and again' },
          { bn: 'আর prompt না দেখিয়ে feature ছাড়াই gracefully চালিয়ে যাওয়া (বা ব্যাখ্যা দেওয়া)', en: 'Stop prompting and proceed gracefully without the feature (or show an explanation)' },
          { bn: 'অ্যাপ crash করানো', en: 'Crash the app' },
          { bn: 'permission জোর করে granted ধরে নেওয়া', en: 'Force-assume permission is granted' },
        ],
        answer: 1,
        explanation: {
          bn: 'canAskAgain=false মানে OS আর prompt দেখাবে না; fallback/ব্যাখ্যা দিন, বারবার request নয়।',
          en: 'canAskAgain=false means the OS will not prompt again; give a fallback/explanation, do not keep requesting.',
        },
        difficulty: 'hard',
      },
    ],
  },
  {
    id: 'nf.notifications.quiz',
    lessonId: 'nf.notifications',
    questions: [
      {
        id: 'nf.notifications.quiz.q1',
        type: 'true_false',
        prompt: { bn: 'local notification ডিভাইসেই OS দ্বারা নির্ধারিত সময়ে দেখানো হয়, কোনো সার্ভার বা গোপন key ছাড়াই।', en: 'A local notification is scheduled and shown by the OS on the device itself, with no server or secret key.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: true,
        explanation: {
          bn: 'local notification সম্পূর্ণ on-device; কোনো remote push/সার্ভার/secret জড়িত নয় — এই অ্যাপের reminder তাই।',
          en: 'A local notification is entirely on-device; no remote push/server/secret is involved — as with this app’s reminder.',
        },
        difficulty: 'hard',
      },
      {
        id: 'nf.notifications.quiz.q2',
        type: 'multiple_choice',
        prompt: { bn: 'Android-এ notification ঠিকমতো দেখাতে schedule-এর আগে কী করা দরকার?', en: 'On Android, what is needed before scheduling so notifications show properly?' },
        options: [
          { bn: 'setNotificationChannelAsync দিয়ে একটি channel বানানো', en: 'Create a channel with setNotificationChannelAsync' },
          { bn: 'একটি গোপন key যোগ করা', en: 'Add a secret key' },
          { bn: 'ইন্টারনেট চালু রাখা', en: 'Keep the internet on' },
          { bn: 'কিছুই দরকার নেই', en: 'Nothing is needed' },
        ],
        answer: 0,
        explanation: {
          bn: 'Android-এ notification channel দরকার; তাই schedule-এর আগে setNotificationChannelAsync কল করা হয়।',
          en: 'Android needs a notification channel; so setNotificationChannelAsync is called before scheduling.',
        },
        difficulty: 'hard',
      },
    ],
  },
  {
    id: 'nf.camera.quiz',
    lessonId: 'nf.camera',
    questions: [
      {
        id: 'nf.camera.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'expo-image-picker-এর result ব্যবহার করার আগে কী যাচাই করা উচিত?', en: 'What should you check before using the result from expo-image-picker?' },
        options: [
          { bn: 'কিছু যাচাই দরকার নেই', en: 'No check is needed' },
          { bn: 'result.canceled — user cancel করলে asset ব্যবহার করবেন না', en: 'result.canceled — do not use the asset if the user cancelled' },
          { bn: 'ডিভাইসের ব্যাটারি লেভেল', en: 'The device’s battery level' },
          { bn: 'ইন্টারনেট গতি', en: 'The internet speed' },
        ],
        answer: 1,
        explanation: {
          bn: 'canceled true হলে কোনো asset নেই; যাচাই না করলে crash হতে পারে।',
          en: 'If canceled is true there is no asset; not checking can crash.',
        },
        difficulty: 'hard',
      },
      {
        id: 'nf.camera.quiz.q2',
        type: 'multiple_choice',
        prompt: { bn: 'সরাসরি ক্যামেরা view/ছবি তোলা বনাম গ্যালারি থেকে বাছাই — সাধারণত কোন দুটি module?', en: 'A direct camera view/taking photos vs choosing from the gallery — which two modules typically?' },
        options: [
          { bn: 'expo-camera এবং expo-image-picker', en: 'expo-camera and expo-image-picker' },
          { bn: 'expo-router এবং expo-status-bar', en: 'expo-router and expo-status-bar' },
          { bn: 'react-query এবং zustand', en: 'react-query and zustand' },
          { bn: 'কোনো module লাগে না', en: 'No module is needed' },
        ],
        answer: 0,
        explanation: {
          bn: 'expo-camera সরাসরি ক্যামেরা, expo-image-picker সিস্টেম UI দিয়ে বাছাই/তোলা।',
          en: 'expo-camera for the direct camera, expo-image-picker for choosing/taking via the system UI.',
        },
        difficulty: 'hard',
      },
    ],
  },
  {
    id: 'nf.location.quiz',
    lessonId: 'nf.location',
    questions: [
      {
        id: 'nf.location.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'একবারের বর্তমান স্থানাঙ্ক বনাম চলমান আপডেট — expo-location-এ কোনটি কোনটি?', en: 'A one-off current position vs continuous updates — which is which in expo-location?' },
        options: [
          { bn: 'getCurrentPositionAsync = snapshot; watchPositionAsync = চলমান আপডেট', en: 'getCurrentPositionAsync = snapshot; watchPositionAsync = continuous updates' },
          { bn: 'দুটোই একই জিনিস', en: 'They are the same thing' },
          { bn: 'getCurrentPositionAsync = চলমান; watchPositionAsync = snapshot', en: 'getCurrentPositionAsync = continuous; watchPositionAsync = snapshot' },
          { bn: 'কোনোটিই location দেয় না', en: 'Neither gives location' },
        ],
        answer: 0,
        explanation: {
          bn: 'getCurrentPositionAsync একবার, watchPositionAsync বারবার আপডেট (ব্যাটারি বেশি)।',
          en: 'getCurrentPositionAsync is once, watchPositionAsync keeps updating (more battery).',
        },
        difficulty: 'hard',
      },
      {
        id: 'nf.location.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'অ্যাপ শুরুতেই, কারণ ছাড়া location permission চাওয়া একটি ভালো অভ্যাস।', en: 'Requesting location permission right at app start, without reason, is good practice.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: false,
        explanation: {
          bn: 'location অত্যন্ত ব্যক্তিগত; যে মুহূর্তে সত্যিই দরকার, কারণসহ চাওয়া উচিত।',
          en: 'Location is highly personal; request it at the moment it is truly needed, with a reason.',
        },
        difficulty: 'hard',
      },
    ],
  },
  {
    id: 'nf.biometrics.quiz',
    lessonId: 'nf.biometrics',
    questions: [
      {
        id: 'nf.biometrics.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'biometric authentication success আসলে কী প্রমাণ করে?', en: 'What does a biometric authentication success actually prove?' },
        options: [
          { bn: 'server-এর কাছে user-এর পূর্ণ পরিচয় প্রমাণ হয়ে যায়', en: 'It fully proves the user’s identity to the server' },
          { bn: 'কেবল স্থানীয়ভাবে এই ডিভাইসে বৈধ ব্যক্তি আছেন — server auth-এর বিকল্প নয়', en: 'Only that a valid person is locally at the device — it is not a substitute for server auth' },
          { bn: 'অ্যাপ এখন সব সুরক্ষা উপেক্ষা করতে পারে', en: 'The app can now ignore all security' },
          { bn: 'সার্ভার এখন কোনো token ছাড়াই ট্রাস্ট করবে', en: 'The server will now trust it without any token' },
        ],
        answer: 1,
        explanation: {
          bn: 'biometric একটি স্থানীয় আনলক; সংরক্ষিত ডেটা/কাজ এখনও server-এ token দিয়ে যাচাই হতে হবে।',
          en: 'Biometrics are a local unlock; protected data/actions must still be verified with a token on the server.',
        },
        difficulty: 'hard',
      },
      {
        id: 'nf.biometrics.quiz.q2',
        type: 'multiple_choice',
        prompt: { bn: 'authenticateAsync কল করার আগে কী যাচাই করা উচিত?', en: 'What should you check before calling authenticateAsync?' },
        options: [
          { bn: 'ইন্টারনেট গতি', en: 'Internet speed' },
          { bn: 'hasHardwareAsync ও isEnrolledAsync — না হলে fallback (যেমন পাসওয়ার্ড)', en: 'hasHardwareAsync and isEnrolledAsync — otherwise fall back (e.g. password)' },
          { bn: 'ব্যাটারি লেভেল', en: 'Battery level' },
          { bn: 'কিছুই না', en: 'Nothing' },
        ],
        answer: 1,
        explanation: {
          bn: 'হার্ডওয়্যার ও enrolment যাচাই না করলে authenticateAsync অর্থহীন/ব্যর্থ হতে পারে; fallback রাখুন।',
          en: 'Without checking hardware and enrolment, authenticateAsync may be meaningless/fail; keep a fallback.',
        },
        difficulty: 'hard',
      },
    ],
  },
  {
    id: 'nf.reliability.quiz',
    lessonId: 'nf.reliability',
    questions: [
      {
        id: 'nf.reliability.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'নির্ভরযোগ্য native-feature কোড কীভাবে লেখা উচিত?', en: 'How should reliable native-feature code be written?' },
        options: [
          { bn: 'শুধু "happy path" ধরে; error/permission উপেক্ষা করে', en: 'For the "happy path" only; ignoring errors/permissions' },
          { bn: 'try/catch-এ মুড়ে, ব্যর্থ/অনুপস্থিত হলে fallback ও পরিষ্কার বার্তা, Platform.OS দিয়ে ভিন্নতা', en: 'Wrapped in try/catch, with a fallback and clear message on failure/absence, and Platform.OS for differences' },
          { bn: 'সব error চুপচাপ গিলে ফেলে', en: 'Silently swallowing all errors' },
          { bn: 'permission জোর করে ধরে নিয়ে', en: 'Force-assuming permission' },
        ],
        answer: 1,
        explanation: {
          bn: 'বাস্তব ডিভাইসে পরিবেশ অপ্রত্যাশিত; try/catch + fallback + platform-সচেতনতা দরকার।',
          en: 'On real devices the environment is unpredictable; you need try/catch + fallback + platform-awareness.',
        },
        difficulty: 'hard',
      },
      {
        id: 'nf.reliability.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'একটি প্ল্যাটফর্মে কাজ করলে ধরে নেওয়া যায় অন্য প্ল্যাটফর্মেও একইভাবে কাজ করবে, তাই আলাদা পরীক্ষার দরকার নেই।', en: 'If it works on one platform, you can assume it works the same on the other, so no separate testing is needed.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: false,
        explanation: {
          bn: 'iOS ও Android-এ আচরণ ভিন্ন হতে পারে; উভয়ে যাচাই করুন এবং Platform.OS দিয়ে সামলান।',
          en: 'Behaviour can differ on iOS and Android; verify on both and handle with Platform.OS.',
        },
        difficulty: 'hard',
      },
    ],
  },
];
