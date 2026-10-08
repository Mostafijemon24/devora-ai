import { z } from 'zod';

export const LessonStatusSchema = z.enum(['locked', 'available', 'in_progress', 'completed']);
export type LessonStatus = z.infer<typeof LessonStatusSchema>;

export const ProgressSchema = z.object({
  userId: z.string().uuid(),
  lessonId: z.string(),
  status: LessonStatusSchema,
  completedAt: z.string().datetime().nullable(),
});
export type Progress = z.infer<typeof ProgressSchema>;

/** Skill mastery 0..100 (Section 10 — the mastery bars). */
export const MasterySchema = z.object({
  userId: z.string().uuid(),
  skillId: z.string(),
  score: z.number().min(0).max(100),
  lastUpdated: z.string().datetime(),
});
export type Mastery = z.infer<typeof MasterySchema>;

export const StreakSchema = z.object({
  userId: z.string().uuid(),
  current: z.number().int().nonnegative(),
  longest: z.number().int().nonnegative(),
  lastActiveDate: z.string(), // YYYY-MM-DD
});
export type Streak = z.infer<typeof StreakSchema>;

export const XpEventTypeSchema = z.enum([
  'lesson_completed',
  'exercise_completed',
  'quiz_completed',
  'project_completed',
  'streak_bonus',
  'challenge_completed',
]);
export type XpEventType = z.infer<typeof XpEventTypeSchema>;

export const XP_REWARDS: Record<XpEventType, number> = {
  lesson_completed: 20,
  exercise_completed: 15,
  quiz_completed: 25,
  project_completed: 150,
  streak_bonus: 10,
  challenge_completed: 40,
};

/** Level thresholds derived from total XP. */
export function levelFromXp(totalXp: number): number {
  // Smooth curve: each level needs progressively more XP.
  return Math.floor(0.1 * Math.sqrt(Math.max(0, totalXp))) + 1;
}

/** An entry in the adaptive/spaced-repetition queue (Sections 11 & 13). */
export const SpacedRepetitionItemSchema = z.object({
  userId: z.string().uuid(),
  conceptId: z.string(),
  intervalDays: z.number().int().positive(),
  ease: z.number().min(1.3).max(3.0),
  dueDate: z.string(), // YYYY-MM-DD
});
export type SpacedRepetitionItem = z.infer<typeof SpacedRepetitionItemSchema>;
