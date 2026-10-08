import { SKILLS, getLessonById } from '@devora/curriculum';
import type {
  ChatRole,
  ExplanationLanguage,
  HintLevel,
  MentorContext,
  MentorMode,
} from '@devora/shared';
import { MentorContextSchema } from '@devora/shared';
import { skillMastery, type CompletedMap } from '@/lib/progress';
import type { MistakeRecord } from '@/stores/progress-store';

/** Skills below this mastery % count as "weak" for mentor context. */
const WEAK_THRESHOLD = 60;
const MAX_RECENT_MISTAKES = 5;

export interface BuildContextArgs {
  language: ExplanationLanguage;
  mode: MentorMode;
  lessons: CompletedMap;
  mistakes: MistakeRecord[];
  recentMessages: { role: ChatRole; content: string }[];
  currentLessonSlug?: string;
  currentCode?: string;
  currentProjectSlug?: string;
  hintLevel?: HintLevel;
}

/**
 * Builds the compressed, structured context the mentor reasons over
 * (Sections 27 & 42) — the core differentiator. The full curriculum is never
 * sent; only the learner's weak/strong areas, recent mistakes, current
 * lesson/code/project and a budgeted slice of conversation.
 */
export function buildMentorContext(args: BuildContextArgs): MentorContext {
  const weakAreas: string[] = [];
  const strongAreas: string[] = [];
  for (const skill of SKILLS) {
    const mastery = skillMastery(skill.id, args.lessons);
    if (mastery.total === 0) continue;
    if (mastery.percent >= 100) strongAreas.push(skill.slug);
    else if (mastery.percent < WEAK_THRESHOLD) weakAreas.push(skill.slug);
  }

  // Most recent unique lessons the learner got wrong.
  const recentMistakes: string[] = [];
  for (const mistake of [...args.mistakes].reverse()) {
    const slug = getLessonById(mistake.lessonId)?.slug ?? mistake.lessonId;
    if (!recentMistakes.includes(slug)) recentMistakes.push(slug);
    if (recentMistakes.length >= MAX_RECENT_MISTAKES) break;
  }

  return MentorContextSchema.parse({
    language: args.language,
    mode: args.mode,
    currentLessonSlug: args.currentLessonSlug,
    currentCode: args.currentCode,
    currentProjectSlug: args.currentProjectSlug,
    hintLevel: args.hintLevel,
    recentMistakes,
    weakAreas,
    strongAreas,
    recentMessages: args.recentMessages.slice(-20),
  });
}
