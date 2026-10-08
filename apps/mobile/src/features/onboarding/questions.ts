import type { LocalizedText, OnboardingAnswers, SkillLevel } from '@devora/shared';

export interface StepOption {
  value: string;
  label: LocalizedText;
}

export interface Step {
  id: keyof OnboardingAnswers;
  title: LocalizedText;
  subtitle?: LocalizedText;
  options: StepOption[];
}

const SKILL_OPTIONS: StepOption[] = [
  { value: 'none', label: { bn: 'কিছুই জানি না', en: 'None' } },
  { value: 'beginner', label: { bn: 'অল্প জানি (beginner)', en: 'Beginner' } },
  { value: 'intermediate', label: { bn: 'মোটামুটি জানি (intermediate)', en: 'Intermediate' } },
  { value: 'advanced', label: { bn: 'ভালো জানি (advanced)', en: 'Advanced' } },
];

function skillStep(
  id: keyof OnboardingAnswers,
  title: LocalizedText,
): Step {
  return { id, title, options: SKILL_OPTIONS };
}

export const STEPS: Step[] = [
  skillStep('overall', {
    bn: 'এই মুহূর্তে তোমার সামগ্রিক ডেভেলপমেন্ট দক্ষতা কেমন?',
    en: 'Overall, how would you rate your development skills right now?',
  }),
  skillStep('html', { bn: 'HTML কতটা জানো?', en: 'How well do you know HTML?' }),
  skillStep('css', { bn: 'CSS কতটা জানো?', en: 'How well do you know CSS?' }),
  skillStep('javascript', {
    bn: 'JavaScript কতটা জানো?',
    en: 'How well do you know JavaScript?',
  }),
  skillStep('react', { bn: 'React কতটা জানো?', en: 'How well do you know React?' }),
  skillStep('backend', {
    bn: 'Backend (Node/API) কতটা জানো?',
    en: 'How well do you know backend (Node/API)?',
  }),
  skillStep('database', {
    bn: 'Database (SQL) কতটা জানো?',
    en: 'How well do you know databases (SQL)?',
  }),
  skillStep('git', { bn: 'Git/GitHub কতটা জানো?', en: 'How well do you know Git/GitHub?' }),
  {
    id: 'dailyMinutes',
    title: { bn: 'প্রতিদিন কত সময় শিখতে পারবে?', en: 'How much time can you learn per day?' },
    options: [
      { value: '30', label: { bn: '৩০ মিনিট', en: '30 minutes' } },
      { value: '60', label: { bn: '১ ঘণ্টা', en: '1 hour' } },
      { value: '120', label: { bn: '২ ঘণ্টা', en: '2 hours' } },
      { value: '180', label: { bn: '৩+ ঘণ্টা', en: '3+ hours' } },
    ],
  },
  {
    id: 'goal',
    title: { bn: 'তোমার মূল লক্ষ্য কী?', en: 'What is your primary goal?' },
    options: [
      { value: 'first_job', label: { bn: 'প্রথম চাকরি পাওয়া', en: 'Land my first job' } },
      {
        value: 'switch_to_fullstack',
        label: { bn: 'Full-stack-এ শিফট করা', en: 'Switch to full-stack' },
      },
      { value: 'learn_react', label: { bn: 'React/Next.js শেখা', en: 'Learn React/Next.js' } },
      { value: 'interview_prep', label: { bn: 'ইন্টারভিউ প্রস্তুতি', en: 'Interview preparation' } },
      { value: 'build_product', label: { bn: 'নিজের প্রোডাক্ট বানানো', en: 'Build my own product' } },
      { value: 'hobby', label: { bn: 'শখ / আগ্রহ', en: 'Hobby / curiosity' } },
    ],
  },
  {
    id: 'language',
    title: { bn: 'কোন ভাষায় শিখতে চাও?', en: 'Which language do you prefer to learn in?' },
    options: [
      { value: 'bn', label: { bn: 'বাংলা', en: 'Bangla' } },
      { value: 'en', label: { bn: 'English', en: 'English' } },
    ],
  },
  {
    id: 'pace',
    title: { bn: 'তোমার শেখার গতি কেমন হবে?', en: 'What learning pace suits you?' },
    options: [
      { value: 'relaxed', label: { bn: 'ধীরে-সুস্থে', en: 'Relaxed' } },
      { value: 'steady', label: { bn: 'নিয়মিত', en: 'Steady' } },
      { value: 'intense', label: { bn: 'দ্রুত / নিবিড়', en: 'Intense' } },
    ],
  },
];

export const TOTAL_STEPS = STEPS.length;

/** Convert the collected string answers into a typed, validated-ready object. */
export function buildAnswers(raw: Record<string, string>): OnboardingAnswers {
  const skill = (v: string | undefined): SkillLevel => (v as SkillLevel) ?? 'none';
  return {
    overall: skill(raw.overall),
    html: skill(raw.html),
    css: skill(raw.css),
    javascript: skill(raw.javascript),
    react: skill(raw.react),
    backend: skill(raw.backend),
    database: skill(raw.database),
    git: skill(raw.git),
    dailyMinutes: Number(raw.dailyMinutes) as OnboardingAnswers['dailyMinutes'],
    goal: raw.goal as OnboardingAnswers['goal'],
    language: raw.language as OnboardingAnswers['language'],
    pace: raw.pace as OnboardingAnswers['pace'],
  };
}
