import { z } from 'zod';
import { ExplanationLanguageSchema } from './language';

/** The 7 AI mentor modes (Section 7). */
export const MentorModeSchema = z.enum([
  'teacher', // explains concepts simply
  'socratic', // guides with questions instead of answers
  'code_reviewer', // reviews submitted code
  'debugger', // helps debug without immediately giving the fix
  'project_mentor', // supervises projects step-by-step
  'interviewer', // runs mock interviews
  'career_mentor', // portfolio / resume / job-readiness
]);
export type MentorMode = z.infer<typeof MentorModeSchema>;

export const ChatRoleSchema = z.enum(['user', 'assistant', 'system']);
export type ChatRole = z.infer<typeof ChatRoleSchema>;

/** Progressive hint ladder levels (Section 8). */
export const HintLevelSchema = z.enum([
  'hint_1',
  'hint_2',
  'strong_hint',
  'explanation',
  'full_solution',
]);
export type HintLevel = z.infer<typeof HintLevelSchema>;

/**
 * Structured context the server builds per request (Section 27).
 * The full curriculum is NEVER sent — only relevant, compressed context.
 */
export const MentorContextSchema = z.object({
  language: ExplanationLanguageSchema,
  mode: MentorModeSchema,
  currentLessonSlug: z.string().optional(),
  currentCode: z.string().optional(),
  /** Concept slugs the learner recently got wrong. */
  recentMistakes: z.array(z.string()).default([]),
  /** Concept slugs the learner is weak at (low mastery). */
  weakAreas: z.array(z.string()).default([]),
  /** Concept slugs the learner has mastered. */
  strongAreas: z.array(z.string()).default([]),
  currentProjectSlug: z.string().optional(),
  /** How far up the hint ladder the learner already is (debugger/hint modes). */
  hintLevel: HintLevelSchema.optional(),
  /** Budgeted, truncated recent conversation (Section 44). */
  recentMessages: z
    .array(z.object({ role: ChatRoleSchema, content: z.string() }))
    .max(20)
    .default([]),
});
export type MentorContext = z.infer<typeof MentorContextSchema>;

export const MentorRequestSchema = z.object({
  message: z.string().min(1),
  context: MentorContextSchema,
});
export type MentorRequest = z.infer<typeof MentorRequestSchema>;

/* -------------------------------------------------------------------------- */
/* Structured AI response contracts (Section 28)                              */
/* Critical app logic depends on validated schemas, not free-form text.       */
/* -------------------------------------------------------------------------- */

const BaseResponse = z.object({
  language: ExplanationLanguageSchema,
});

export const LessonExplanationResponseSchema = BaseResponse.extend({
  type: z.literal('lesson_explanation'),
  title: z.string(),
  explanation: z.string(),
  example: z.string().optional(),
  challenge: z.string().optional(),
  hint: z.string().optional(),
  nextStep: z.string().optional(),
});

export const CodeReviewResponseSchema = BaseResponse.extend({
  type: z.literal('code_review'),
  score: z.number().min(0).max(100),
  strengths: z.array(z.string()),
  problems: z.array(
    z.object({
      issue: z.string(),
      why: z.string(),
      suggestion: z.string(),
    }),
  ),
  improvedVersion: z.string().optional(),
});

export const DebugResponseSchema = BaseResponse.extend({
  type: z.literal('debug'),
  likelyRootCause: z.string(),
  explanation: z.string(),
  diagnosticQuestions: z.array(z.string()).default([]),
  hint: z.string(),
  /** Only populated when the learner explicitly asked for the full fix. */
  solution: z.string().optional(),
});

export const HintResponseSchema = BaseResponse.extend({
  type: z.literal('hint'),
  level: HintLevelSchema,
  content: z.string(),
  hasMore: z.boolean(),
});

/** The fixed order in which hints escalate (answer is never first). */
export const HINT_LADDER: HintLevel[] = [
  'hint_1',
  'hint_2',
  'strong_hint',
  'explanation',
  'full_solution',
];

/**
 * Advances the hint ladder. Returns the next level and whether more remain.
 * Passing `undefined` starts at the gentlest hint.
 */
export function nextHintLevel(current?: HintLevel): { level: HintLevel; hasMore: boolean } {
  const idx = current ? HINT_LADDER.indexOf(current) : -1;
  const nextIdx = Math.min(idx + 1, HINT_LADDER.length - 1);
  return {
    level: HINT_LADDER[nextIdx]!,
    hasMore: nextIdx < HINT_LADDER.length - 1,
  };
}

export const SocraticResponseSchema = BaseResponse.extend({
  type: z.literal('socratic'),
  guidingQuestion: z.string(),
  encouragement: z.string().optional(),
});

export const InterviewResponseSchema = BaseResponse.extend({
  type: z.literal('interview'),
  question: z.string(),
  level: z.enum(['junior', 'mid', 'senior']),
  category: z.enum(['coding', 'debugging', 'architecture', 'concept']),
  followUps: z.array(z.string()).default([]),
});

export const PlainResponseSchema = BaseResponse.extend({
  type: z.literal('plain'),
  content: z.string(),
});

export const MentorResponseSchema = z.discriminatedUnion('type', [
  LessonExplanationResponseSchema,
  CodeReviewResponseSchema,
  DebugResponseSchema,
  HintResponseSchema,
  SocraticResponseSchema,
  InterviewResponseSchema,
  PlainResponseSchema,
]);
export type MentorResponse = z.infer<typeof MentorResponseSchema>;

/** Task-based model tiers for cost control (Section 44). */
export const ModelTierSchema = z.enum(['fast', 'balanced', 'deep']);
export type ModelTier = z.infer<typeof ModelTierSchema>;

/** Maps a mentor mode to the cheapest adequate model tier. */
export const MODE_MODEL_TIER: Record<MentorMode, ModelTier> = {
  teacher: 'balanced',
  socratic: 'fast',
  code_reviewer: 'deep',
  debugger: 'deep',
  project_mentor: 'balanced',
  interviewer: 'balanced',
  career_mentor: 'balanced',
};
