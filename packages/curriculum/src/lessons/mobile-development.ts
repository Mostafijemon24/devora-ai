import type { Exercise, Lesson, Quiz } from '@devora/shared';

const MODULE = 'mobile-development';

/**
 * Level 27 — Mobile Development (skill: mobile).
 *
 * Prerequisites: Levels 12-14 (React). Covers React Native + Expo fundamentals:
 * what RN/Expo are, core components (View/Text/Image/ScrollView, not div/span),
 * styling with StyleSheet + flexbox (no CSS/className), handling touch and text
 * input (Pressable/TextInput/onChangeText), platform differences + safe areas,
 * the Expo dev workflow, and the web-vs-mobile mindset.
 *
 * Accuracy notes: examples use the project's actual stack — Expo SDK + React
 * Native + TypeScript. React Native APIs (View, Text, StyleSheet.create,
 * Pressable, TextInput onChangeText, Platform, SafeAreaView) are used exactly as
 * they exist; web/DOM concepts are explicitly contrasted, not conflated.
 *
 * Natural Bangla; technical terms (React Native, Expo, View, Text, StyleSheet,
 * flexbox, Pressable, TextInput, Platform, SafeArea, Metro) stay in English.
 */
export const mobileDevelopmentLessons: Lesson[] = [
  {
    id: 'mob.whatis',
    moduleId: MODULE,
    slug: 'what-is-react-native-and-expo',
    title: { bn: 'React Native ও Expo কী', en: 'What Are React Native and Expo' },
    order: 0,
    difficulty: 'medium',
    estimatedMinutes: 20,
    content: {
      definition: {
        bn: 'React Native হলো React দিয়ে আসল native mobile অ্যাপ (iOS/Android) বানানোর framework — এটি web-এর HTML নয়, বরং প্রকৃত native UI উপাদান render করে। Expo হলো React Native-এর উপর একটি টুলসেট ও platform যা সেটআপ, development, native API ব্যবহার ও build অনেক সহজ করে। (এই Devora অ্যাপ Expo + React Native + TypeScript-এ তৈরি।)',
        en: 'React Native is a framework for building real native mobile apps (iOS/Android) with React — it renders actual native UI elements, not web HTML. Expo is a toolset and platform on top of React Native that makes setup, development, using native APIs and building much easier. (This Devora app is built with Expo + React Native + TypeScript.)',
      },
      motivation: {
        bn: 'React জানলে React Native দিয়ে একটি codebase থেকেই iOS ও Android-এর জন্য অ্যাপ বানানো যায় — আলাদা করে Swift ও Kotlin শেখার দরকার নেই। Expo এই যাত্রাকে আরও মসৃণ করে (তাৎক্ষণিক চালানো, built-in native module)। তবে web নয়, mobile — তাই এর উপাদান ও নিয়ম আলাদা।',
        en: 'If you know React, React Native lets you build iOS and Android apps from a single codebase — no need to learn Swift and Kotlin separately. Expo makes this journey smoother (instant running, built-in native modules). But it is mobile, not web — so its elements and rules differ.',
      },
      analogy: {
        bn: 'React হলো আপনার শেখা রান্নার দক্ষতা; React Native হলো সেই দক্ষতা দিয়ে ভিন্ন ধরনের রান্নাঘরে (mobile) রান্না করা। Expo হলো সেই রান্নাঘরের সাজানো সরঞ্জাম-কিট — যা শুরু করা ও কাজ করা সহজ করে।',
        en: 'React is the cooking skill you learned; React Native is using that skill in a different kind of kitchen (mobile). Expo is a ready-made toolkit for that kitchen — making it easy to start and work.',
      },
      syntax: [
        '// React Native: native UI, web HTML নয়',
        'import { View, Text } from "react-native";',
        '',
        'export function Hello() {',
        '  return (',
        '    <View>',
        '      <Text>হ্যালো, Devora!</Text>',
        '    </View>',
        '  );',
        '}',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'ধরে নেওয়া React Native মানেই browser/HTML/CSS। এটি native UI render করে; <div>, <p>, className ইত্যাদি এখানে নেই।',
          en: 'Assuming React Native means browser/HTML/CSS. It renders native UI; there are no <div>, <p>, className here.',
        },
        {
          bn: 'Expo আর React Native-কে প্রতিযোগী ভাবা। Expo হলো React Native-এর উপর একটি টুলসেট/platform, বিকল্প নয়।',
          en: 'Thinking of Expo and React Native as competitors. Expo is a toolset/platform on top of React Native, not an alternative to it.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'mob.whatis.quiz',
  },
  {
    id: 'mob.components',
    moduleId: MODULE,
    slug: 'core-components',
    title: { bn: 'Core Component', en: 'Core Components' },
    order: 1,
    difficulty: 'hard',
    estimatedMinutes: 24,
    content: {
      definition: {
        bn: 'React Native-এর নিজস্ব core component আছে যা native উপাদানে map করে: View (container, web-এর div-এর মতো ভূমিকা), Text (সব লেখা অবশ্যই এর ভেতরে), Image (ছবি), ScrollView (স্ক্রলযোগ্য container), এবং TextInput (ইনপুট)। web-এর <div>/<span>/<p> এখানে কাজ করে না — RN component ব্যবহার করতে হয়।',
        en: 'React Native has its own core components that map to native elements: View (a container, playing a div-like role), Text (all text must be inside it), Image (pictures), ScrollView (a scrollable container), and TextInput (input). The web’s <div>/<span>/<p> do not work here — you must use RN components.',
      },
      motivation: {
        bn: 'web থেকে আসা ডেভেলপাররা প্রায়ই <div>/<p> লিখে ফেলে, যা RN-এ error দেয়। মূল পার্থক্যগুলো জানা — বিশেষত "সব লেখা Text-এর ভেতরে থাকতেই হবে" — mobile UI বানানোর প্রথম ও সবচেয়ে ঘন ঘন দরকারি জ্ঞান।',
        en: 'Developers coming from the web often write <div>/<p>, which errors in RN. Knowing the key differences — especially "all text must be inside a Text" — is the first and most frequently needed knowledge for building mobile UI.',
      },
      analogy: {
        bn: 'web ও React Native একই ভাষা (React) বলে কিন্তু ভিন্ন "শব্দভাণ্ডার": web-এর div = RN-এর View, web-এর span/p = RN-এর Text। একই অর্থ, ভিন্ন শব্দ — ভুল শব্দ ব্যবহার করলে কেউ বোঝে না (error)।',
        en: 'Web and React Native speak the same language (React) but a different "vocabulary": web’s div = RN’s View, web’s span/p = RN’s Text. Same meaning, different words — use the wrong word and nobody understands (an error).',
      },
      syntax: [
        'import { View, Text, Image } from "react-native";',
        '',
        '<View>                              {/* container (≈ div) */}',
        '  <Text>একটি শিরোনাম</Text>          {/* সব লেখা Text-এ */}',
        '  <Image source={{ uri: url }} style={{ width: 80, height: 80 }} />',
        '</View>',
        '// ❌ <div>, <p>, <span> — RN-এ কাজ করে না',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'লেখা সরাসরি View-তে রাখা (Text ছাড়া) — RN-এ এটি error। সব স্ট্রিং অবশ্যই একটি <Text>-এর ভেতরে থাকতে হবে।',
          en: 'Putting text directly in a View (without Text) — this errors in RN. Every string must be inside a <Text>.',
        },
        {
          bn: 'web-এর <div>/<p>/<button> ব্যবহার করা। RN-এ View/Text/Pressable-এর মতো native component ব্যবহার করুন।',
          en: 'Using the web’s <div>/<p>/<button>. In RN use native components like View/Text/Pressable.',
        },
      ],
    },
    exerciseIds: ['mob.components.ex1'],
    quizId: 'mob.components.quiz',
  },
  {
    id: 'mob.styling',
    moduleId: MODULE,
    slug: 'styling-with-stylesheet-and-flexbox',
    title: { bn: 'StyleSheet ও Flexbox দিয়ে Styling', en: 'Styling with StyleSheet and Flexbox' },
    order: 2,
    difficulty: 'hard',
    estimatedMinutes: 26,
    content: {
      definition: {
        bn: 'React Native-এ CSS/className নেই; styling দেওয়া হয় JavaScript object দিয়ে style prop-এ, সাধারণত StyleSheet.create দিয়ে সংজ্ঞায়িত করে। লেআউট পুরোপুরি flexbox-ভিত্তিক — তবে একটি মূল পার্থক্য: ডিফল্ট flexDirection "column" (web-এ "row"), মান unitless number (px নয়), আর property-নাম camelCase (backgroundColor)।',
        en: 'React Native has no CSS/className; styling is given as a JavaScript object to a style prop, usually defined with StyleSheet.create. Layout is entirely flexbox-based — but with a key difference: the default flexDirection is "column" (it is "row" on the web), values are unitless numbers (not px), and property names are camelCase (backgroundColor).',
      },
      motivation: {
        bn: 'web-এর CSS অভ্যাস সরাসরি কাজ করে না — তাই পার্থক্যগুলো না জানলে লেআউট অপ্রত্যাশিত দেখায় (বিশেষত ডিফল্ট column)। StyleSheet.create পঠনযোগ্যতা, পুনর্ব্যবহার ও সামান্য optimization দেয়। flexbox আয়ত্ত করাই RN লেআউটের মূল।',
        en: 'Web CSS habits do not carry over directly — so without knowing the differences your layout looks unexpected (especially the default column). StyleSheet.create gives readability, reuse and slight optimization. Mastering flexbox is the core of RN layout.',
      },
      analogy: {
        bn: 'RN styling হলো CSS-এর একটি আত্মীয় ভাষা: অনেক শব্দ চেনা, কিন্তু ব্যাকরণে পার্থক্য (ডিফল্ট দিক column, unit নেই, camelCase)। চেনা ভেবে পুরোনো নিয়ম চাপালে ভুল বোঝাবুঝি হয়।',
        en: 'RN styling is a cousin language of CSS: many familiar words, but grammar differences (default direction column, no units, camelCase). Assuming it is identical and forcing old rules causes misunderstanding.',
      },
      syntax: [
        'import { View, Text, StyleSheet } from "react-native";',
        '',
        '<View style={styles.card}><Text style={styles.title}>Devora</Text></View>',
        '',
        'const styles = StyleSheet.create({',
        '  card: { flexDirection: "row", padding: 16, backgroundColor: "#fff" },',
        '  title: { fontSize: 18, fontWeight: "600" }, // unitless, camelCase',
        '});',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'web-এর মতো className/CSS string ব্যবহার করা। RN-এ style prop-এ object (StyleSheet.create) দিন।',
          en: 'Using className/CSS strings like on the web. In RN pass an object (StyleSheet.create) to the style prop.',
        },
        {
          bn: 'ডিফল্ট flexDirection "row" ধরে নেওয়া (web-এর মতো)। RN-এ ডিফল্ট "column"; প্রয়োজনে স্পষ্টভাবে "row" দিন।',
          en: 'Assuming the default flexDirection is "row" (as on the web). In RN the default is "column"; set "row" explicitly when needed.',
        },
      ],
    },
    exerciseIds: ['mob.styling.ex1'],
    quizId: 'mob.styling.quiz',
  },
  {
    id: 'mob.input',
    moduleId: MODULE,
    slug: 'touch-and-text-input',
    title: { bn: 'Touch ও Text Input', en: 'Touch and Text Input' },
    order: 3,
    difficulty: 'hard',
    estimatedMinutes: 24,
    content: {
      definition: {
        bn: 'mobile-এ click নয়, touch। বোতাম/স্পর্শ সামলাতে Pressable (বা TouchableOpacity) ব্যবহার হয় onPress দিয়ে। text input-এর জন্য TextInput ব্যবহার হয়, যেখানে মান value দিয়ে বাঁধা হয় এবং পরিবর্তন ধরা হয় onChangeText দিয়ে (web-এর onChange+e.target.value নয়) — onChangeText সরাসরি নতুন string দেয়।',
        en: 'On mobile it is touch, not click. To handle buttons/taps you use Pressable (or TouchableOpacity) with onPress. For text input you use TextInput, whose value is bound with value and whose changes are captured with onChangeText (not the web’s onChange + e.target.value) — onChangeText gives the new string directly.',
      },
      motivation: {
        bn: 'web-এর onClick/onChange অভ্যাস RN-এ সরাসরি খাটে না — ভুল handler ব্যবহার করলে input কাজ করে না। সঠিক API (onPress, onChangeText) জানা প্রতিটি interactive mobile screen-এর ভিত্তি; এটি Level 16 (Forms)-এর mobile রূপ।',
        en: 'Web onClick/onChange habits do not apply directly in RN — using the wrong handler means the input does not work. Knowing the right APIs (onPress, onChangeText) is the basis of every interactive mobile screen; it is the mobile form of Level 16 (Forms).',
      },
      analogy: {
        bn: 'web-এ "click" একটি মাউসের ইশারা; mobile-এ "press" একটি আঙুলের স্পর্শ। TextInput-এর onChangeText হলো একজন সহকারী যে সরাসরি নতুন লেখাটাই হাতে দেয় — আপনাকে খাম (event) খুলে বের করতে হয় না।',
        en: 'On the web "click" is a mouse gesture; on mobile "press" is a finger touch. TextInput’s onChangeText is like an assistant who hands you the new text directly — you do not open an envelope (event) to extract it.',
      },
      syntax: [
        'import { Pressable, Text, TextInput } from "react-native";',
        '',
        '<TextInput',
        '  value={email}',
        '  onChangeText={setEmail}   // সরাসরি নতুন string',
        '  placeholder="ইমেইল"',
        '/>',
        '<Pressable onPress={submit}><Text>Login</Text></Pressable>',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'TextInput-এ web-এর মতো onChange ও e.target.value ব্যবহার করা। RN-এ onChangeText ব্যবহার করুন, যা সরাসরি নতুন string দেয়।',
          en: 'Using the web’s onChange and e.target.value on a TextInput. In RN use onChangeText, which gives the new string directly.',
        },
        {
          bn: 'touch সামলাতে <button onClick> ব্যবহার করা। RN-এ Pressable/TouchableOpacity-তে onPress ব্যবহার করুন।',
          en: 'Using <button onClick> to handle touch. In RN use onPress on Pressable/TouchableOpacity.',
        },
      ],
    },
    exerciseIds: ['mob.input.ex1'],
    quizId: 'mob.input.quiz',
  },
  {
    id: 'mob.platform',
    moduleId: MODULE,
    slug: 'platform-differences-and-safe-areas',
    title: { bn: 'Platform পার্থক্য ও Safe Area', en: 'Platform Differences and Safe Areas' },
    order: 4,
    difficulty: 'hard',
    estimatedMinutes: 24,
    content: {
      definition: {
        bn: 'একই codebase iOS ও Android-এ চললেও কিছু আচরণ/চেহারা আলাদা। RN-এর Platform API দিয়ে প্ল্যাটফর্ম-ভিত্তিক কোড লেখা যায় (Platform.OS === "ios")। আধুনিক ফোনে notch/status bar/হোম-ইন্ডিকেটর থাকায় UI যাতে এসবের নিচে চাপা না পড়ে, তার জন্য safe area (SafeAreaView / useSafeAreaInsets) ব্যবহার করা হয়।',
        en: 'Even though one codebase runs on iOS and Android, some behavior/appearance differs. RN’s Platform API lets you write platform-specific code (Platform.OS === "ios"). Because modern phones have a notch/status bar/home indicator, you use a safe area (SafeAreaView / useSafeAreaInsets) so the UI is not hidden under them.',
      },
      motivation: {
        bn: 'safe area উপেক্ষা করলে উপরের লেখা status bar-এর নিচে বা নিচের বোতাম হোম-ইন্ডিকেটরে চাপা পড়ে — একটি সাধারণ, দৃশ্যমান mobile বাগ। আর প্ল্যাটফর্ম-পার্থক্য সামলানো অ্যাপকে দুই OS-এই পেশাদার দেখায়।',
        en: 'Ignoring the safe area makes top text hide under the status bar or bottom buttons collide with the home indicator — a common, visible mobile bug. And handling platform differences makes the app look professional on both OSes.',
      },
      analogy: {
        bn: 'safe area হলো একটি ছবির ফ্রেমের নিরাপদ মার্জিন: গুরুত্বপূর্ণ অংশ একদম কিনারায় রাখলে ফ্রেম/কাটছাঁটে ঢেকে যায়। safe area নিশ্চিত করে কনটেন্ট দৃশ্যমান, "কাটা" অংশের বাইরে থাকে।',
        en: 'A safe area is like the safe margin of a picture frame: putting important parts right at the edge gets them hidden by the frame/cropping. The safe area ensures content stays visible, outside the "cut" zones.',
      },
      syntax: [
        'import { Platform } from "react-native";',
        'import { SafeAreaView } from "react-native-safe-area-context";',
        '',
        'const topPad = Platform.OS === "ios" ? 8 : 0;',
        '<SafeAreaView style={{ flex: 1 }}>',
        '  {/* notch/status bar-এর নিচে চাপা পড়বে না */}',
        '</SafeAreaView>',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'safe area উপেক্ষা করে কনটেন্ট স্ক্রিনের একদম প্রান্তে রাখা — notch/status bar/হোম-ইন্ডিকেটরে ঢেকে যায়। SafeAreaView/insets ব্যবহার করুন।',
          en: 'Ignoring the safe area and placing content at the very edge — it gets hidden by the notch/status bar/home indicator. Use SafeAreaView/insets.',
        },
        {
          bn: 'ধরে নেওয়া iOS ও Android হুবহু একরকম আচরণ করবে। প্ল্যাটফর্ম-পার্থক্য থাকলে Platform API দিয়ে সামলান ও দুই OS-এ পরীক্ষা করুন।',
          en: 'Assuming iOS and Android behave identically. Handle differences with the Platform API and test on both OSes.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'mob.platform.quiz',
  },
  {
    id: 'mob.workflow',
    moduleId: MODULE,
    slug: 'the-expo-dev-workflow',
    title: { bn: 'Expo Dev Workflow', en: 'The Expo Dev Workflow' },
    order: 5,
    difficulty: 'hard',
    estimatedMinutes: 22,
    content: {
      definition: {
        bn: 'Expo-তে development চালানো হয় Metro bundler দিয়ে; কোড বদলালে Fast Refresh সঙ্গে সঙ্গে অ্যাপে প্রতিফলিত করে (পুরো রিস্টার্ট ছাড়া)। আপনি দ্রুত শুরু করতে Expo Go অ্যাপে চালাতে পারেন, আর যখন কোনো native module দরকার যা Expo Go-তে নেই, তখন একটি development build (dev client) বানাতে হয়।',
        en: 'In Expo, development runs through the Metro bundler; when you change code, Fast Refresh reflects it in the app immediately (without a full restart). You can run quickly in the Expo Go app, and when you need a native module that is not in Expo Go, you build a development build (dev client).',
      },
      motivation: {
        bn: 'এই workflow দ্রuত feedback দেয় — পরিবর্তন সেকেন্ডে দেখা যায়, যা শেখা ও ডিবাগিং দ্রুত করে। কিন্তু Expo Go-র একটি সীমা আছে: সব native module এতে থাকে না। কখন Expo Go যথেষ্ট আর কখন dev build দরকার তা জানা বাস্তব mobile কাজের জন্য জরুরি।',
        en: 'This workflow gives fast feedback — changes are seen in seconds, which speeds up learning and debugging. But Expo Go has a limit: not every native module is in it. Knowing when Expo Go suffices and when you need a dev build is essential for real mobile work.',
      },
      analogy: {
        bn: 'Fast Refresh হলো একটি live রান্নার শো: মশলা বদলালেই সঙ্গে সঙ্গে স্বাদ-পরিবর্তন দেখা যায়, নতুন করে পুরো রান্না শুরু করতে হয় না। Expo Go হলো একটি রেডিমেড রান্নাঘর; বিশেষ সরঞ্জাম (native module) দরকার হলে নিজের রান্নাঘর (dev build) সাজাতে হয়।',
        en: 'Fast Refresh is like a live cooking show: change a spice and you immediately see the taste change, with no need to restart the whole dish. Expo Go is a ready-made kitchen; when you need special equipment (native modules) you set up your own kitchen (a dev build).',
      },
      syntax: [
        '// dev server চালু (Metro)',
        'npx expo start',
        '',
        '// Expo Go-তে দ্রুত চালান (সীমিত native module)',
        '// native module দরকার হলে → development build (dev client):',
        '// npx expo run:ios   /   npx expo run:android   (বা EAS build)',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'ধরে নেওয়া Expo Go-তে সব native module চলবে। Expo Go সীমিত; এর বাইরের native module-এর জন্য development build দরকার।',
          en: 'Assuming every native module works in Expo Go. Expo Go is limited; a development build is needed for native modules outside it.',
        },
        {
          bn: 'ছোট পরিবর্তনেও বারবার পুরো অ্যাপ/সার্ভার রিস্টার্ট করা। Fast Refresh সাধারণত সঙ্গে সঙ্গে পরিবর্তন দেখায়।',
          en: 'Restarting the whole app/server for every small change. Fast Refresh usually reflects changes instantly.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'mob.workflow.quiz',
  },
  {
    id: 'mob.mindset',
    moduleId: MODULE,
    slug: 'the-web-vs-mobile-mindset',
    title: { bn: 'Web বনাম Mobile Mindset', en: 'The Web vs Mobile Mindset' },
    order: 6,
    difficulty: 'expert',
    estimatedMinutes: 22,
    content: {
      definition: {
        bn: 'mobile অ্যাপ ডিজাইনে কিছু মৌলিক পার্থক্য মাথায় রাখতে হয়: ইনপুট touch (বড়, আঙুল-বান্ধব target), স্ক্রিন ছোট ও বৈচিত্র্যময়, network ধীর/অনিশ্চিত, ব্যাটারি ও performance সীমিত, এবং অ্যাপ background-এ যেতে/ফিরতে পারে। তাই web-এর হুবহু নকল নয়; mobile-এর প্রেক্ষাপটে ভাবতে হয়।',
        en: 'Designing a mobile app requires keeping some fundamental differences in mind: input is touch (large, finger-friendly targets), screens are small and varied, the network is slow/uncertain, battery and performance are limited, and the app can go to the background and return. So it is not a copy of the web; you must think in the mobile context.',
      },
      motivation: {
        bn: 'web-এর UI/UX হুবহু mobile-এ চাপালে ছোট touch target, অপ্রস্তুত offline আচরণ, বা ব্যাটারি-ক্ষয়ী প্যাটার্ন তৈরি হয়। mobile-কেন্দ্রিক mindset অ্যাপকে স্বাভাবিক, দ্রুত ও নির্ভরযোগ্য করে — এটি পরবর্তী mobile level-গুলোর (navigation, native, storage, production) ভিত্তি।',
        en: 'Forcing web UI/UX directly onto mobile creates tiny touch targets, unprepared offline behavior, or battery-draining patterns. A mobile-first mindset makes the app feel natural, fast and reliable — the foundation for the next mobile levels (navigation, native, storage, production).',
      },
      analogy: {
        bn: 'web-কে mobile-এ হুবহু আনা হলো একটি বড় ডেস্কটপ-অফিসকে একটি ছোট হাতব্যাগে ঢোকানোর চেষ্টার মতো — আসবাব একই হলেও বিন্যাস, মাপ ও ব্যবহার সম্পূর্ণ নতুন করে ভাবতে হয়।',
        en: 'Bringing the web to mobile verbatim is like trying to stuff a big desktop office into a small handbag — even with the same furniture, the layout, size and use must be rethought entirely.',
      },
      syntax: [
        '// mobile-কেন্দ্রিক বিবেচনা:',
        '// - touch target যথেষ্ট বড় (আঙুল-বান্ধব)',
        '// - ছোট/বিভিন্ন স্ক্রিন → responsive, flex লেআউট',
        '// - ধীর/বিচ্ছিন্ন network → loading/error/offline সামলান',
        '// - battery/performance → ভারী কাজ ও পোলিং কমান',
      ].join('\n'),
      commonMistakes: [
        {
          bn: 'web-এর ডিজাইন/প্যাটার্ন হুবহু mobile-এ চাপানো (ছোট click target, hover-নির্ভর UI)। mobile-এর touch, মাপ ও প্রেক্ষাপটে নতুন করে ভাবুন।',
          en: 'Forcing the web’s design/patterns onto mobile verbatim (tiny click targets, hover-dependent UI). Rethink for mobile’s touch, size and context.',
        },
        {
          bn: 'ধীর/বিচ্ছিন্ন network ও background/foreground পরিবর্তন উপেক্ষা করা। mobile-এ এগুলো স্বাভাবিক; আগে থেকে সামলান।',
          en: 'Ignoring slow/intermittent networks and background/foreground transitions. On mobile these are normal; handle them up front.',
        },
      ],
    },
    exerciseIds: [],
    quizId: 'mob.mindset.quiz',
  },
];

export const mobileDevelopmentExercises: Exercise[] = [
  {
    id: 'mob.components.ex1',
    lessonId: 'mob.components',
    type: 'fix_the_bug',
    prompt: {
      bn: 'এই component web-এর <div> ও <p> ব্যবহার করছে, যা React Native-এ কাজ করে না (এবং লেখা Text ছাড়া রাখা যায় না)। View ও Text দিয়ে ঠিক করুন।',
      en: 'This component uses the web’s <div> and <p>, which do not work in React Native (and text cannot be placed without a Text). Fix it with View and Text.',
    },
    starterCode: [
      'export function Card({ title }) {',
      '  return (',
      '    <div>',
      '      <p>{title}</p>',
      '    </div>',
      '  );',
      '}',
    ].join('\n'),
    solution: [
      'import { View, Text } from "react-native";',
      '',
      'export function Card({ title }) {',
      '  return (',
      '    <View>',
      '      <Text>{title}</Text>',
      '    </View>',
      '  );',
      '}',
    ].join('\n'),
    hints: [
      { bn: 'RN-এ <div> → <View>, এবং সব লেখা <Text>-এর ভেতরে।', en: 'In RN <div> → <View>, and all text goes inside <Text>.' },
      { bn: 'react-native থেকে View ও Text import করুন।', en: 'Import View and Text from react-native.' },
    ],
    difficulty: 'hard',
  },
  {
    id: 'mob.styling.ex1',
    lessonId: 'mob.styling',
    type: 'fix_the_bug',
    prompt: {
      bn: 'এই component web-এর মতো className ও CSS string দিয়ে style করছে — RN-এ এটি কাজ করে না। StyleSheet.create ও style prop ব্যবহার করে ঠিক করুন (মান unitless, property camelCase)।',
      en: 'This component styles with className and CSS strings like on the web — which does not work in RN. Fix it using StyleSheet.create and the style prop (unitless values, camelCase properties).',
    },
    starterCode: [
      'export function Badge({ label }) {',
      '  return <View className="badge" style="padding: 8px; background: blue">',
      '    <Text>{label}</Text>',
      '  </View>;',
      '}',
    ].join('\n'),
    solution: [
      'import { View, Text, StyleSheet } from "react-native";',
      '',
      'export function Badge({ label }) {',
      '  return (',
      '    <View style={styles.badge}>',
      '      <Text>{label}</Text>',
      '    </View>',
      '  );',
      '}',
      '',
      'const styles = StyleSheet.create({',
      '  badge: { padding: 8, backgroundColor: "blue" },',
      '});',
    ].join('\n'),
    hints: [
      { bn: 'RN-এ className/CSS string নয়; style prop-এ একটি object দিন।', en: 'In RN there is no className/CSS string; pass an object to the style prop.' },
      { bn: 'StyleSheet.create ব্যবহার করুন; মান unitless number ও property camelCase (backgroundColor)।', en: 'Use StyleSheet.create; values are unitless numbers and properties are camelCase (backgroundColor).' },
    ],
    difficulty: 'hard',
  },
  {
    id: 'mob.input.ex1',
    lessonId: 'mob.input',
    type: 'fix_the_bug',
    prompt: {
      bn: 'এই TextInput web-এর মতো onChange ও e.target.value ব্যবহার করছে — RN-এ এতে মান আসে না। onChangeText দিয়ে ঠিক করুন (যা সরাসরি নতুন string দেয়)।',
      en: 'This TextInput uses the web’s onChange and e.target.value — which does not deliver the value in RN. Fix it with onChangeText (which gives the new string directly).',
    },
    starterCode: [
      '<TextInput',
      '  value={name}',
      '  onChange={(e) => setName(e.target.value)}',
      '/>',
    ].join('\n'),
    solution: [
      '<TextInput',
      '  value={name}',
      '  onChangeText={setName}',
      '/>',
    ].join('\n'),
    hints: [
      { bn: 'RN-এর TextInput-এ onChange/e.target.value নেই।', en: 'RN’s TextInput has no onChange/e.target.value.' },
      { bn: 'onChangeText ব্যবহার করুন; এটি callback-এ সরাসরি নতুন string দেয়।', en: 'Use onChangeText; it passes the new string directly to the callback.' },
    ],
    difficulty: 'hard',
  },
];

export const mobileDevelopmentQuizzes: Quiz[] = [
  {
    id: 'mob.whatis.quiz',
    lessonId: 'mob.whatis',
    questions: [
      {
        id: 'mob.whatis.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'React Native মূলত কী করে?', en: 'What does React Native essentially do?' },
        options: [
          { bn: 'browser-এ HTML পৃষ্ঠা render করে', en: 'Renders HTML pages in the browser' },
          { bn: 'React দিয়ে আসল native mobile UI (iOS/Android) render করে', en: 'Renders real native mobile UI (iOS/Android) with React' },
          { bn: 'শুধু একটি CSS framework', en: 'Is only a CSS framework' },
          { bn: 'একটি ডেটাবেজ', en: 'Is a database' },
        ],
        answer: 1,
        explanation: {
          bn: 'React Native React দিয়ে native UI উপাদান render করে — web HTML নয়।',
          en: 'React Native renders native UI elements with React — not web HTML.',
        },
        difficulty: 'medium',
      },
      {
        id: 'mob.whatis.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'Expo হলো React Native-এর উপর একটি টুলসেট/platform যা development সহজ করে।', en: 'Expo is a toolset/platform on top of React Native that makes development easier.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: true,
        explanation: {
          bn: 'Expo React Native-এর উপর সেটআপ, native API ও build সহজ করে — বিকল্প নয়।',
          en: 'Expo simplifies setup, native APIs and builds on top of React Native — not an alternative to it.',
        },
        difficulty: 'medium',
      },
    ],
  },
  {
    id: 'mob.components.quiz',
    lessonId: 'mob.components',
    questions: [
      {
        id: 'mob.components.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'React Native-এ একটি container (web-এর div-এর ভূমিকায়) কী?', en: 'In React Native, what is a container (playing the web div’s role)?' },
        options: [
          { bn: '<div>', en: '<div>' },
          { bn: '<View>', en: '<View>' },
          { bn: '<section>', en: '<section>' },
          { bn: '<container>', en: '<container>' },
        ],
        answer: 1,
        explanation: {
          bn: 'RN-এ container হলো <View>; web-এর <div> এখানে কাজ করে না।',
          en: 'In RN the container is <View>; the web’s <div> does not work here.',
        },
        difficulty: 'hard',
      },
      {
        id: 'mob.components.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'React Native-এ যেকোনো লেখা অবশ্যই একটি <Text> component-এর ভেতরে থাকতে হবে।', en: 'In React Native, any text must be inside a <Text> component.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: true,
        explanation: {
          bn: 'View-তে সরাসরি string রাখলে RN error দেয়; সব লেখা <Text>-এ রাখতে হয়।',
          en: 'Putting a string directly in a View errors in RN; all text must be in a <Text>.',
        },
        difficulty: 'hard',
      },
    ],
  },
  {
    id: 'mob.styling.quiz',
    lessonId: 'mob.styling',
    questions: [
      {
        id: 'mob.styling.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'React Native-এ styling কীভাবে দেওয়া হয়?', en: 'How is styling applied in React Native?' },
        options: [
          { bn: 'className ও CSS ফাইল দিয়ে', en: 'With className and CSS files' },
          { bn: 'style prop-এ একটি JavaScript object দিয়ে (সাধারণত StyleSheet.create)', en: 'With a JavaScript object on the style prop (usually StyleSheet.create)' },
          { bn: 'একটি .scss ফাইল দিয়ে', en: 'With a .scss file' },
          { bn: 'styling সম্ভব নয়', en: 'Styling is not possible' },
        ],
        answer: 1,
        explanation: {
          bn: 'RN-এ CSS/className নেই; style prop-এ object (StyleSheet.create) দেওয়া হয়।',
          en: 'RN has no CSS/className; you pass an object (StyleSheet.create) to the style prop.',
        },
        difficulty: 'hard',
      },
      {
        id: 'mob.styling.quiz.q2',
        type: 'multiple_choice',
        prompt: { bn: 'React Native-এ ডিফল্ট flexDirection কী?', en: 'What is the default flexDirection in React Native?' },
        options: [
          { bn: '"row" (web-এর মতো)', en: '"row" (like the web)' },
          { bn: '"column"', en: '"column"' },
          { bn: '"grid"', en: '"grid"' },
          { bn: 'কোনো ডিফল্ট নেই', en: 'There is no default' },
        ],
        answer: 1,
        explanation: {
          bn: 'RN-এ ডিফল্ট flexDirection "column" (web-এ "row"); প্রয়োজনে স্পষ্টভাবে "row" দিন।',
          en: 'In RN the default flexDirection is "column" (it is "row" on the web); set "row" explicitly when needed.',
        },
        difficulty: 'hard',
      },
    ],
  },
  {
    id: 'mob.input.quiz',
    lessonId: 'mob.input',
    questions: [
      {
        id: 'mob.input.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'React Native-এ TextInput-এর পরিবর্তন কীভাবে ধরা হয়?', en: 'How are changes to a TextInput captured in React Native?' },
        options: [
          { bn: 'onChange + e.target.value (web-এর মতো)', en: 'onChange + e.target.value (like the web)' },
          { bn: 'onChangeText, যা সরাসরি নতুন string দেয়', en: 'onChangeText, which gives the new string directly' },
          { bn: 'onInput + innerHTML', en: 'onInput + innerHTML' },
          { bn: 'ধরা যায় না', en: 'It cannot be captured' },
        ],
        answer: 1,
        explanation: {
          bn: 'RN-এ onChangeText callback-এ সরাসরি নতুন text দেয়; e.target.value নেই।',
          en: 'In RN onChangeText passes the new text directly to the callback; there is no e.target.value.',
        },
        difficulty: 'hard',
      },
      {
        id: 'mob.input.quiz.q2',
        type: 'multiple_choice',
        prompt: { bn: 'React Native-এ একটি tap/স্পর্শ সামলানোর উপযুক্ত উপাদান কোনটি?', en: 'Which is the appropriate element to handle a tap/touch in React Native?' },
        options: [
          { bn: '<button onClick>', en: '<button onClick>' },
          { bn: 'Pressable/TouchableOpacity-তে onPress', en: 'onPress on Pressable/TouchableOpacity' },
          { bn: '<a href>', en: '<a href>' },
          { bn: 'onHover', en: 'onHover' },
        ],
        answer: 1,
        explanation: {
          bn: 'mobile-এ touch সামলাতে Pressable/TouchableOpacity-র onPress ব্যবহার হয়।',
          en: 'On mobile, touch is handled with onPress on Pressable/TouchableOpacity.',
        },
        difficulty: 'hard',
      },
    ],
  },
  {
    id: 'mob.platform.quiz',
    lessonId: 'mob.platform',
    questions: [
      {
        id: 'mob.platform.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'notch/status bar-এর নিচে UI চাপা পড়া ঠেকাতে কী ব্যবহার করবেন?', en: 'What do you use to prevent UI being hidden under the notch/status bar?' },
        options: [
          { bn: 'একটি safe area (SafeAreaView / insets)', en: 'A safe area (SafeAreaView / insets)' },
          { bn: 'একটি বড় margin এলোমেলোভাবে', en: 'A large margin at random' },
          { bn: 'CSS media query', en: 'A CSS media query' },
          { bn: 'কিছুই দরকার নেই', en: 'Nothing is needed' },
        ],
        answer: 0,
        explanation: {
          bn: 'safe area নিশ্চিত করে কনটেন্ট notch/status bar/হোম-ইন্ডিকেটরের নিচে চাপা পড়ে না।',
          en: 'A safe area ensures content is not hidden under the notch/status bar/home indicator.',
        },
        difficulty: 'hard',
      },
      {
        id: 'mob.platform.quiz.q2',
        type: 'multiple_choice',
        prompt: { bn: 'iOS ও Android-এর মধ্যে প্ল্যাটফর্ম-ভিত্তিক কোড লিখতে RN-এ কী ব্যবহার হয়?', en: 'What does RN provide to write platform-specific code between iOS and Android?' },
        options: [
          { bn: 'navigator.userAgent', en: 'navigator.userAgent' },
          { bn: 'Platform API (যেমন Platform.OS)', en: 'The Platform API (e.g. Platform.OS)' },
          { bn: 'window.innerWidth', en: 'window.innerWidth' },
          { bn: 'document.platform', en: 'document.platform' },
        ],
        answer: 1,
        explanation: {
          bn: 'RN-এর Platform API (Platform.OS === "ios"/"android") দিয়ে প্ল্যাটফর্ম-ভিত্তিক কোড লেখা যায়।',
          en: 'RN’s Platform API (Platform.OS === "ios"/"android") lets you write platform-specific code.',
        },
        difficulty: 'hard',
      },
    ],
  },
  {
    id: 'mob.workflow.quiz',
    lessonId: 'mob.workflow',
    questions: [
      {
        id: 'mob.workflow.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'Fast Refresh কী করে?', en: 'What does Fast Refresh do?' },
        options: [
          { bn: 'অ্যাপ সম্পূর্ণ মুছে ফেলে', en: 'Deletes the app entirely' },
          { bn: 'কোড পরিবর্তন প্রায় সঙ্গে সঙ্গে অ্যাপে প্রতিফলিত করে (পুরো রিস্টার্ট ছাড়া)', en: 'Reflects code changes in the app almost instantly (without a full restart)' },
          { bn: 'ডেটাবেজ reset করে', en: 'Resets the database' },
          { bn: 'অ্যাপ store-এ publish করে', en: 'Publishes the app to the store' },
        ],
        answer: 1,
        explanation: {
          bn: 'Fast Refresh পরিবর্তন সঙ্গে সঙ্গে দেখায়, দ্রুত feedback দেয়।',
          en: 'Fast Refresh shows changes instantly, giving fast feedback.',
        },
        difficulty: 'hard',
      },
      {
        id: 'mob.workflow.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'Expo Go-তে সব native module চলে, তাই development build কখনো দরকার হয় না।', en: 'Every native module runs in Expo Go, so a development build is never needed.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: false,
        explanation: {
          bn: 'Expo Go সীমিত; এর বাইরের native module-এর জন্য development build (dev client) দরকার।',
          en: 'Expo Go is limited; a development build (dev client) is needed for native modules outside it.',
        },
        difficulty: 'hard',
      },
    ],
  },
  {
    id: 'mob.mindset.quiz',
    lessonId: 'mob.mindset',
    questions: [
      {
        id: 'mob.mindset.quiz.q1',
        type: 'multiple_choice',
        prompt: { bn: 'mobile-কেন্দ্রিক ডিজাইনে কোনটি গুরুত্বপূর্ণ বিবেচনা?', en: 'Which is an important consideration in mobile-first design?' },
        options: [
          { bn: 'hover-নির্ভর UI ও ক্ষুদ্র click target', en: 'Hover-dependent UI and tiny click targets' },
          { bn: 'আঙুল-বান্ধব বড় touch target, ছোট স্ক্রিন, ধীর network ও battery', en: 'Finger-friendly large touch targets, small screens, slow networks and battery' },
          { bn: 'শুধু ডেস্কটপ-সাইজ লেআউট', en: 'Only desktop-size layouts' },
          { bn: 'network কখনো সমস্যা নয়', en: 'The network is never a problem' },
        ],
        answer: 1,
        explanation: {
          bn: 'mobile-এ touch, ছোট/বিভিন্ন স্ক্রিন, ধীর network ও সীমিত battery — সব মাথায় রাখতে হয়।',
          en: 'On mobile you must consider touch, small/varied screens, slow networks and limited battery.',
        },
        difficulty: 'expert',
      },
      {
        id: 'mob.mindset.quiz.q2',
        type: 'true_false',
        prompt: { bn: 'web-এর UI/UX হুবহু mobile-এ কপি করলেই সেরা mobile অভিজ্ঞতা পাওয়া যায়।', en: 'Copying the web’s UI/UX verbatim to mobile gives the best mobile experience.' },
        options: [
          { bn: 'সত্য', en: 'True' },
          { bn: 'মিথ্যা', en: 'False' },
        ],
        answer: false,
        explanation: {
          bn: 'mobile-এর touch, মাপ ও প্রেক্ষাপট আলাদা; হুবহু কপি দুর্বল অভিজ্ঞতা দেয়, নতুন করে ভাবতে হয়।',
          en: 'Mobile’s touch, size and context differ; a verbatim copy gives a poor experience — it must be rethought.',
        },
        difficulty: 'expert',
      },
    ],
  },
];
