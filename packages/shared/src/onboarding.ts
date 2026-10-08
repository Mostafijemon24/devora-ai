import { z } from 'zod';
import { LanguageSchema } from './language';
import {
  DailyMinutesSchema,
  LearningGoalSchema,
  LearningPaceSchema,
  SkillLevelSchema,
} from './user';

/** The seven assessed skill areas (Section 3). */
export const SkillAreaSchema = z.enum([
  'html',
  'css',
  'javascript',
  'react',
  'backend',
  'database',
  'git',
]);
export type SkillArea = z.infer<typeof SkillAreaSchema>;

/** Answers collected during the 12-question onboarding (Section 3). */
export const OnboardingAnswersSchema = z.object({
  overall: SkillLevelSchema,
  html: SkillLevelSchema,
  css: SkillLevelSchema,
  javascript: SkillLevelSchema,
  react: SkillLevelSchema,
  backend: SkillLevelSchema,
  database: SkillLevelSchema,
  git: SkillLevelSchema,
  dailyMinutes: DailyMinutesSchema,
  goal: LearningGoalSchema,
  language: LanguageSchema,
  pace: LearningPaceSchema,
});
export type OnboardingAnswers = z.infer<typeof OnboardingAnswersSchema>;

/** A generated, personalized learning plan (Section 3 / 11). */
export const RoadmapPlanSchema = z.object({
  generatedAt: z.string().datetime(),
  /** The level the learner should begin at, based on their answers. */
  startLevel: z.number().int().min(0).max(40),
  /** Slug of the first module to start. */
  recommendedModuleSlug: z.string(),
  /** Ordered module slugs to learn, from the start level onward. */
  moduleSlugs: z.array(z.string()),
  /** Modules below the start level, offered as optional review. */
  reviewSlugs: z.array(z.string()),
});
export type RoadmapPlan = z.infer<typeof RoadmapPlanSchema>;

/** Persisted onboarding record for a user. */
export const OnboardingRecordSchema = z.object({
  answers: OnboardingAnswersSchema,
  roadmap: RoadmapPlanSchema,
  completedAt: z.string().datetime(),
});
export type OnboardingRecord = z.infer<typeof OnboardingRecordSchema>;

/** Numeric weight for a skill level, used by roadmap generation. */
export const SKILL_LEVEL_SCORE = {
  none: 0,
  beginner: 1,
  intermediate: 2,
  advanced: 3,
} as const;
