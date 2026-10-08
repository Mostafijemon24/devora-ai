import type { Language } from '@devora/shared';

/**
 * UI string dictionary. Bangla is authored naturally, not word-for-word (Section 4).
 * Content (lessons/quizzes) is localized separately via LocalizedText from @devora/shared.
 */
export const strings = {
  'app.name': { bn: 'Devora AI', en: 'Devora AI' },
  'app.tagline': {
    bn: 'তোমার ব্যক্তিগত AI Full-Stack মেন্টর',
    en: 'Your personal AI Full-Stack mentor',
  },

  // Tabs
  'tab.home': { bn: 'হোম', en: 'Home' },
  'tab.learn': { bn: 'শেখো', en: 'Learn' },
  'tab.practice': { bn: 'অনুশীলন', en: 'Practice' },
  'tab.projects': { bn: 'প্রজেক্ট', en: 'Projects' },
  'tab.mentor': { bn: 'মেন্টর', en: 'Mentor' },

  // Home
  'home.greeting.morning': { bn: 'শুভ সকাল', en: 'Good morning' },
  'home.greeting.afternoon': { bn: 'শুভ অপরাহ্ন', en: 'Good afternoon' },
  'home.greeting.evening': { bn: 'শুভ সন্ধ্যা', en: 'Good evening' },
  'home.continueLearning': { bn: 'শেখা চালিয়ে যাও', en: 'Continue learning' },
  'home.todaysGoal': { bn: 'আজকের লক্ষ্য', en: "Today's goal" },
  'home.streak': { bn: 'ডেইলি স্ট্রিক', en: 'Daily streak' },
  'home.days': { bn: 'দিন', en: 'days' },
  'home.recommended': { bn: 'সুপারিশকৃত', en: 'Recommended' },
  'home.weakArea': { bn: 'দুর্বল জায়গা', en: 'Weak area' },
  'home.currentProject': { bn: 'চলমান প্রজেক্ট', en: 'Current project' },

  // Learn
  'learn.roadmap': { bn: 'রোডম্যাপ', en: 'Roadmap' },
  'learn.level': { bn: 'লেভেল', en: 'Level' },
  'learn.estimatedTime': { bn: 'আনুমানিক সময়', en: 'Estimated time' },
  'learn.minutes': { bn: 'মিনিট', en: 'min' },
  'learn.locked': { bn: 'লক', en: 'Locked' },
  'learn.start': { bn: 'শুরু করো', en: 'Start' },

  // Practice
  'practice.title': { bn: 'অনুশীলন', en: 'Practice' },
  'practice.quiz': { bn: 'কুইজ', en: 'Quiz' },
  'practice.coding': { bn: 'কোডিং', en: 'Coding' },
  'practice.debugging': { bn: 'ডিবাগিং', en: 'Debugging' },
  'practice.output': { bn: 'আউটপুট অনুমান', en: 'Output Prediction' },
  'practice.interview': { bn: 'ইন্টারভিউ', en: 'Interview' },
  'practice.flashcards': { bn: 'ফ্ল্যাশকার্ড', en: 'Flashcards' },

  // Projects
  'projects.title': { bn: 'প্রজেক্ট', en: 'Projects' },

  // Mentor
  'mentor.title': { bn: 'AI মেন্টর', en: 'AI Mentor' },
  'mentor.askAnything': { bn: 'যেকোনো কিছু জিজ্ঞেস করো', en: 'Ask anything' },
  'mentor.explain': { bn: 'ব্যাখ্যা করো', en: 'Explain' },
  'mentor.debug': { bn: 'ডিবাগ করো', en: 'Debug' },
  'mentor.reviewCode': { bn: 'কোড রিভিউ', en: 'Review code' },
  'mentor.giveHint': { bn: 'হিন্ট দাও', en: 'Give hint' },
  'mentor.mockInterview': { bn: 'মক ইন্টারভিউ', en: 'Mock interview' },
  'mentor.comingSoon': {
    bn: 'AI মেন্টর Phase 9-এ যুক্ত হবে।',
    en: 'AI Mentor arrives in Phase 9.',
  },

  // Common states (Section 33)
  'state.loading': { bn: 'লোড হচ্ছে…', en: 'Loading…' },
  'state.empty': { bn: 'এখানে এখনো কিছু নেই', en: 'Nothing here yet' },
  'state.error': { bn: 'কিছু একটা সমস্যা হয়েছে', en: 'Something went wrong' },
  'state.retry': { bn: 'আবার চেষ্টা করো', en: 'Retry' },
  'state.offline': { bn: 'তুমি অফলাইনে আছো', en: 'You are offline' },

  // Settings / language
  'settings.title': { bn: 'সেটিংস', en: 'Settings' },
  'settings.language': { bn: 'ভাষা', en: 'Language' },
  'settings.theme': { bn: 'থিম', en: 'Theme' },
  'settings.theme.light': { bn: 'লাইট', en: 'Light' },
  'settings.theme.dark': { bn: 'ডার্ক', en: 'Dark' },
  'settings.theme.system': { bn: 'সিস্টেম', en: 'System' },

  // Auth
  'auth.login': { bn: 'লগইন', en: 'Log in' },
  'auth.register': { bn: 'রেজিস্টার', en: 'Sign up' },
  'auth.email': { bn: 'ইমেইল', en: 'Email' },
  'auth.password': { bn: 'পাসওয়ার্ড', en: 'Password' },
  'auth.comingSoon': {
    bn: 'অথেনটিকেশন Phase 2-এ যুক্ত হবে।',
    en: 'Authentication arrives in Phase 2.',
  },

  // Onboarding
  'onboarding.welcome': { bn: 'Devora AI-তে স্বাগতম', en: 'Welcome to Devora AI' },
  'onboarding.start': { bn: 'শুরু করো', en: 'Get started' },
  'onboarding.comingSoon': {
    bn: 'স্কিল অ্যাসেসমেন্ট Phase 3-এ যুক্ত হবে।',
    en: 'Skill assessment arrives in Phase 3.',
  },
} as const;

export type StringKey = keyof typeof strings;

export function translate(key: StringKey, language: Language): string {
  return strings[key][language];
}
