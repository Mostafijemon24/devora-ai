import { EXERCISES } from '@devora/curriculum';
import type { ReviewState } from '@devora/shared';
import { dailyLessonGoal } from '@devora/shared';
import {
  isoDate,
  lessonsCompletedToday,
  nextIncompleteLesson,
  type CompletedMap,
} from '@/lib/progress';
import { dueReviews } from '@/lib/review';

export type PlanTaskKind = 'review' | 'continue' | 'goal' | 'practice';

export interface PlanTask {
  id: string;
  kind: PlanTaskKind;
  done: boolean;
  /** For 'goal' (done today) and 'review' (due count). */
  count?: number;
  total?: number;
  /** For 'continue' — the lesson to resume. */
  lessonSlug?: string;
  /** For 'practice' — an unsolved exercise. */
  exerciseId?: string;
}

export interface DailyPlanArgs {
  lessons: CompletedMap;
  exercises: Record<string, { completedAt: string }>;
  reviews: Record<string, ReviewState>;
  dailyMinutes: number;
  todayIso?: string;
}

/**
 * Builds today's adaptive plan (Sections 11 & 12): due reviews first, then
 * continue learning, hit the daily goal, and practice.
 */
export function buildDailyPlan(args: DailyPlanArgs): PlanTask[] {
  const today = args.todayIso ?? isoDate();
  const tasks: PlanTask[] = [];

  const due = dueReviews(args.reviews, args.lessons, today);
  tasks.push({ id: 'review', kind: 'review', done: due.length === 0, count: due.length });

  const next = nextIncompleteLesson(args.lessons);
  tasks.push({
    id: 'continue',
    kind: 'continue',
    done: !next,
    lessonSlug: next?.slug,
  });

  const goal = dailyLessonGoal(args.dailyMinutes);
  const doneToday = lessonsCompletedToday(args.lessons);
  tasks.push({
    id: 'goal',
    kind: 'goal',
    done: doneToday >= goal,
    count: doneToday,
    total: goal,
  });

  const unsolved = EXERCISES.find((e) => !args.exercises[e.id]);
  tasks.push({
    id: 'practice',
    kind: 'practice',
    done: !unsolved,
    exerciseId: unsolved?.id,
  });

  return tasks;
}
