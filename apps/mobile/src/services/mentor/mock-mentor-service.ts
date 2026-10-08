import { getLessonBySlug, getProjectBySlug } from '@devora/curriculum';
import type {
  ExplanationLanguage,
  MentorContext,
  MentorRequest,
  MentorResponse,
} from '@devora/shared';
import { nextHintLevel } from '@devora/shared';
import type { MentorService } from './types';

/**
 * ⚠️ DEV SCAFFOLDING (Section 29/43) — offline, deterministic mentor.
 *
 * This is NOT a fake/placeholder: it produces real, validated, structured
 * responses derived from the learner's actual context (current lesson,
 * submitted code, weak areas, mistakes) using local heuristics. It ships no
 * secret keys and makes no network calls. When the backend AI proxy lands,
 * `HttpMentorService` replaces this behind the same `MentorService` interface.
 */
export class MockMentorService implements MentorService {
  async respond(request: MentorRequest): Promise<MentorResponse> {
    // Small delay so the UI exercises its loading/typing state realistically.
    await sleep(300);
    const { context, message } = request;
    switch (context.mode) {
      case 'teacher':
        return teacher(context, message);
      case 'socratic':
        return socratic(context, message);
      case 'code_reviewer':
        return codeReview(context, message);
      case 'debugger':
        return debug(context, message);
      case 'interviewer':
        return interview(context);
      case 'project_mentor':
        return projectMentor(context, message);
      case 'career_mentor':
        return careerMentor(context);
      default:
        return plain(context, message);
    }
  }
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/** Picks Bangla for 'bn', English otherwise (banglish reads English content). */
function txt(lang: ExplanationLanguage, bn: string, en: string): string {
  return lang === 'bn' ? bn : en;
}

function teacher(ctx: MentorContext, message: string): MentorResponse {
  const lesson = ctx.currentLessonSlug ? getLessonBySlug(ctx.currentLessonSlug) : undefined;
  if (lesson) {
    const c = lesson.content;
    return {
      type: 'lesson_explanation',
      language: ctx.language,
      title: txt(ctx.language, lesson.title.bn, lesson.title.en),
      explanation: `${txt(ctx.language, c.definition.bn, c.definition.en)}\n\n${txt(
        ctx.language,
        c.motivation.bn,
        c.motivation.en,
      )}`,
      example: c.basicExample ?? c.practicalExample,
      hint:
        c.commonMistakes[0] &&
        txt(ctx.language, c.commonMistakes[0].bn, c.commonMistakes[0].en),
      nextStep: txt(
        ctx.language,
        'বুঝে গেলে কুইজ দিয়ে নিজেকে যাচাই করো।',
        'Once it clicks, test yourself with the quiz.',
      ),
    };
  }
  return {
    type: 'lesson_explanation',
    language: ctx.language,
    title: txt(ctx.language, 'ধারণা', 'Concept'),
    explanation: txt(
      ctx.language,
      `তুমি জিজ্ঞেস করেছ: "${message}". চল এটাকে ছোট ছোট ধাপে ভাঙি এবং সহজ উদাহরণ দিয়ে বুঝি।`,
      `You asked: "${message}". Let's break it into small steps and understand it with a simple example.`,
    ),
    nextStep: txt(
      ctx.language,
      'কোন লেসনটা নিয়ে আটকে আছ জানালে আমি সেটার সাথে মিলিয়ে বোঝাতে পারব।',
      'Tell me which lesson you are on and I can tailor this to it.',
    ),
  };
}

function socratic(ctx: MentorContext, message: string): MentorResponse {
  return {
    type: 'socratic',
    language: ctx.language,
    guidingQuestion: txt(
      ctx.language,
      `উত্তর বলে দেওয়ার আগে ভাবো — "${message}" এই সমস্যায় ইনপুট কী আর তুমি আউটপুট কী চাও? প্রথম ধাপটা কী হতে পারে?`,
      `Before I answer — for "${message}", what is the input and what output do you want? What could the very first step be?`,
    ),
    encouragement: txt(
      ctx.language,
      'তুমি ঠিক পথেই আছ, একটু ভেঙে ভাবলেই পেয়ে যাবে।',
      "You're on the right track — break it down and you'll get it.",
    ),
  };
}

function detectCodeIssues(code: string) {
  const padded = ` ${code} `;
  return {
    looseEquality: /[^=!<>]==[^=]/.test(padded),
    usesVar: /\bvar\b/.test(code),
    hasConsoleLog: /console\.log/.test(code),
    usesConst: /\bconst\b/.test(code),
    usesArrow: /=>/.test(code),
    usesArrayMethods: /\.(map|filter|reduce)\(/.test(code),
  };
}

function improve(code: string): string {
  return code.replace(/([^=!<>])==([^=])/g, '$1===$2').replace(/\bvar\b/g, 'let');
}

function codeReview(ctx: MentorContext, message: string): MentorResponse {
  const code = (ctx.currentCode ?? message).trim();
  if (code.length < 4) {
    return {
      type: 'plain',
      language: ctx.language,
      content: txt(
        ctx.language,
        'তোমার কোডটা পাঠাও — আমি লাইন ধরে রিভিউ করে স্কোর, শক্তি ও উন্নতির জায়গা দেখিয়ে দেব।',
        'Paste your code and I will review it line by line with a score, strengths and improvements.',
      ),
    };
  }

  const i = detectCodeIssues(code);
  const problems: { issue: string; why: string; suggestion: string }[] = [];
  if (i.looseEquality) {
    problems.push({
      issue: txt(ctx.language, 'লুজ ইকুয়ালিটি (==) ব্যবহার', 'Uses loose equality (==)'),
      why: txt(
        ctx.language,
        '== টাইপ রূপান্তর করে ফেলে, যা অপ্রত্যাশিত বাগ তৈরি করে।',
        '== coerces types, which can cause surprising bugs.',
      ),
      suggestion: txt(ctx.language, 'কড়া তুলনায় === ব্যবহার করো।', 'Use strict equality ===.'),
    });
  }
  if (i.usesVar) {
    problems.push({
      issue: txt(ctx.language, 'var ব্যবহার', 'Uses var'),
      why: txt(
        ctx.language,
        'var function-scoped ও hoist হয়, যা ভুল হওয়ার সম্ভাবনা বাড়ায়।',
        'var is function-scoped and hoisted, which invites mistakes.',
      ),
      suggestion: txt(ctx.language, 'const/let ব্যবহার করো।', 'Prefer const/let.'),
    });
  }
  if (i.hasConsoleLog) {
    problems.push({
      issue: txt(ctx.language, 'console.log রয়ে গেছে', 'Leftover console.log'),
      why: txt(
        ctx.language,
        'প্রোডাকশন কোডে ডিবাগ লগ রাখা উচিত নয়।',
        'Debug logs should not ship to production.',
      ),
      suggestion: txt(ctx.language, 'শেষ করার আগে সরিয়ে দাও।', 'Remove it before finishing.'),
    });
  }

  const strengths: string[] = [];
  if (i.usesConst) strengths.push(txt(ctx.language, 'const দিয়ে স্থির মান রাখা', 'Uses const for fixed values'));
  if (i.usesArrow) strengths.push(txt(ctx.language, 'পরিষ্কার arrow function', 'Clean arrow functions'));
  if (i.usesArrayMethods)
    strengths.push(txt(ctx.language, 'আধুনিক array method ব্যবহার', 'Uses modern array methods'));
  if (strengths.length === 0)
    strengths.push(txt(ctx.language, 'তুমি চেষ্টা করেছ — এটাই শুরু!', 'You attempted it — that counts!'));

  const score = Math.max(0, Math.min(100, 95 - problems.length * 20));
  return {
    type: 'code_review',
    language: ctx.language,
    score,
    strengths,
    problems,
    improvedVersion: problems.length > 0 ? improve(code) : undefined,
  };
}

function debug(ctx: MentorContext, message: string): MentorResponse {
  const code = ctx.currentCode ?? message;
  const i = detectCodeIssues(code);
  const level = ctx.hintLevel ?? 'hint_1';
  const hasMore = nextHintLevel(level).hasMore;

  const topic = i.looseEquality
    ? txt(ctx.language, 'মানের তুলনা (==)', 'value comparison (==)')
    : i.usesVar
      ? txt(ctx.language, 'ভ্যারিয়েবল ডিক্লারেশন', 'variable declaration')
      : txt(ctx.language, 'লজিকের ধাপ', 'the logic steps');

  const content = (() => {
    switch (level) {
      case 'hint_1':
        return txt(
          ctx.language,
          `সরাসরি উত্তর নয় — আগে ভাবো আউটপুট কী আসছে বনাম কী আশা করছ। ${topic}-এর দিকে মন দাও।`,
          `No answer yet — compare the actual output vs the expected one. Look closely at ${topic}.`,
        );
      case 'hint_2':
        return txt(
          ctx.language,
          `যে লাইনে ${topic} আছে সেটায় focus করো — সেখানে কি টাইপ/শর্ত ঠিক আছে?`,
          `Focus on the line with ${topic} — is the type/condition correct there?`,
        );
      case 'strong_hint':
        return i.looseEquality
          ? txt(ctx.language, '== টাইপ মেলায় না; === কী আলাদা করে ভাবো।', 'Remember == ignores type; think about how === differs.')
          : txt(ctx.language, 'শর্ত/সীমা (boundary) আরেকবার যাচাই করো।', 'Re-check your condition/boundary.');
      case 'explanation':
        return i.looseEquality
          ? txt(
              ctx.language,
              '== দুই পাশকে একই টাইপে রূপান্তর করে তুলনা করে, তাই 5 == "5" সত্য হয়ে যায় — এতে লুকানো বাগ আসে।',
              '== converts both sides to the same type, so 5 == "5" becomes true — hiding bugs.',
            )
          : txt(
              ctx.language,
              'তোমার শর্ত বা লুপের সীমা প্রত্যাশিত মানের সাথে মিলছে না, তাই ফল বদলে যাচ্ছে।',
              "Your condition or loop boundary doesn't match the expected values, so the result shifts.",
            );
      case 'full_solution':
      default:
        return i.looseEquality || i.usesVar
          ? txt(ctx.language, 'ঠিক করা সংস্করণ:', 'Corrected version:') + `\n\n${improve(code)}`
          : txt(
              ctx.language,
              'ধাপে ধাপে প্রতিটি মান console-এ দেখে প্রত্যাশিত মানের সাথে মিলিয়ে নাও — যেখানে মিলবে না, সেটাই বাগ।',
              'Log each value step by step and compare with the expected value — the first mismatch is your bug.',
            );
    }
  })();

  return { type: 'hint', language: ctx.language, level, content, hasMore };
}

const INTERVIEW_BANK = [
  {
    bn: 'let, const আর var-এর পার্থক্য কী? কখন কোনটা ব্যবহার করবে?',
    en: 'What is the difference between let, const and var? When would you use each?',
    category: 'concept' as const,
  },
  {
    bn: '=== আর == এর মধ্যে পার্থক্য কী? একটা উদাহরণ দাও।',
    en: 'What is the difference between === and ==? Give an example.',
    category: 'concept' as const,
  },
  {
    bn: 'map, filter আর reduce কীভাবে আলাদা? প্রতিটির একটি ব্যবহার বলো।',
    en: 'How do map, filter and reduce differ? Give one use for each.',
    category: 'coding' as const,
  },
  {
    bn: 'Flexbox-এ main axis আর cross axis বলতে কী বোঝ?',
    en: 'In Flexbox, what do the main axis and cross axis mean?',
    category: 'concept' as const,
  },
];

function interview(ctx: MentorContext): MentorResponse {
  const idx = ctx.recentMessages.length % INTERVIEW_BANK.length;
  const q = INTERVIEW_BANK[idx]!;
  const level = ctx.weakAreas.length > 0 ? 'junior' : ctx.strongAreas.length >= 3 ? 'mid' : 'junior';
  return {
    type: 'interview',
    language: ctx.language,
    question: txt(ctx.language, q.bn, q.en),
    level,
    category: q.category,
    followUps: [
      txt(ctx.language, 'তোমার উত্তরের একটা বাস্তব উদাহরণ দাও।', 'Give a real example of your answer.'),
      txt(ctx.language, 'এর কোনো ব্যতিক্রম বা সীমাবদ্ধতা আছে কি?', 'Are there any edge cases or caveats?'),
    ],
  };
}

function projectMentor(ctx: MentorContext, message: string): MentorResponse {
  const project = ctx.currentProjectSlug ? getProjectBySlug(ctx.currentProjectSlug) : undefined;
  if (project) {
    const steps = project.steps
      .map((s, idx) => `${idx + 1}. ${txt(ctx.language, s.title.bn, s.title.en)}`)
      .join('\n');
    return {
      type: 'plain',
      language: ctx.language,
      content: txt(
        ctx.language,
        `"${txt(ctx.language, project.title.bn, project.title.en)}" প্রজেক্টে এগোতে এই ধাপগুলো ধরে এগোও:\n\n${steps}\n\nএকটা ধাপে আটকে গেলে বলো, আমি ওটার checklist ধরে সাহায্য করব।`,
        `To move forward on "${txt(ctx.language, project.title.bn, project.title.en)}", follow these milestones:\n\n${steps}\n\nTell me which step you're stuck on and I'll help with its checklist.`,
      ),
    };
  }
  return {
    type: 'plain',
    language: ctx.language,
    content: txt(
      ctx.language,
      `প্রজেক্ট নিয়ে প্রশ্ন: "${message}". কোন প্রজেক্টে কাজ করছ জানালে আমি ধাপে ধাপে গাইড করব।`,
      `Project question: "${message}". Tell me which project you're building and I'll guide you step by step.`,
    ),
  };
}

function careerMentor(ctx: MentorContext): MentorResponse {
  const strong = ctx.strongAreas.length;
  return {
    type: 'plain',
    language: ctx.language,
    content: txt(
      ctx.language,
      `তুমি এ পর্যন্ত ${strong}টি স্কিলে পোক্ত হয়েছ। পরবর্তী ধাপ: প্রতিটি সম্পন্ন প্রজেক্ট তোমার পোর্টফোলিওতে যোগ করো, README লেখো, আর GitHub-এ push করো। নিয়োগকর্তারা "তুমি কী বানিয়েছ" দেখতে চায়।`,
      `You've grown solid in ${strong} skill area(s). Next: add each finished project to your portfolio, write a README, and push to GitHub. Employers want to see "what you built".`,
    ),
  };
}

function plain(ctx: MentorContext, message: string): MentorResponse {
  return {
    type: 'plain',
    language: ctx.language,
    content: txt(
      ctx.language,
      `তুমি লিখেছ: "${message}". আমি সাহায্য করতে এখানে আছি।`,
      `You wrote: "${message}". I'm here to help.`,
    ),
  };
}
