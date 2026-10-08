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

/** Lightweight streak state (without the persisted userId). */
export interface StreakState {
  current: number;
  longest: number;
  /** YYYY-MM-DD of the last active day, or '' if never active. */
  lastActiveDate: string;
}

export const EMPTY_STREAK: StreakState = { current: 0, longest: 0, lastActiveDate: '' };

/** Whole-day difference between two YYYY-MM-DD dates (b - a). */
export function dayDiff(aIso: string, bIso: string): number {
  const a = Date.parse(`${aIso}T00:00:00Z`);
  const b = Date.parse(`${bIso}T00:00:00Z`);
  return Math.round((b - a) / 86_400_000);
}

/**
 * Computes the next streak after activity on `todayIso` (Section 10).
 * - same day  -> unchanged
 * - next day  -> +1
 * - gap/first -> reset to 1
 */
export function nextStreak(prev: StreakState, todayIso: string): StreakState {
  if (prev.lastActiveDate === todayIso) return prev;

  let current: number;
  if (!prev.lastActiveDate) {
    current = 1;
  } else {
    current = dayDiff(prev.lastActiveDate, todayIso) === 1 ? prev.current + 1 : 1;
  }

  return {
    current,
    longest: Math.max(prev.longest, current),
    lastActiveDate: todayIso,
  };
}

/** Mastery as a 0..100 percentage (Section 10 mastery bars). */
export function masteryPercent(completed: number, total: number): number {
  if (total <= 0) return 0;
  return Math.round((completed / total) * 100);
}

/** Maps a daily-minutes commitment to a target number of lessons (Section 12). */
export function dailyLessonGoal(dailyMinutes: number): number {
  if (dailyMinutes <= 30) return 1;
  if (dailyMinutes <= 60) return 2;
  if (dailyMinutes <= 120) return 3;
  return 4;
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
