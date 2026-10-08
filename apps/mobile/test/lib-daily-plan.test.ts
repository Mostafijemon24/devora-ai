import { MODULES, getLessonsForModule } from '@devora/curriculum';
import type { ReviewState } from '@devora/shared';
import { describe, expect, it } from 'vitest';
import { buildDailyPlan } from '@/lib/daily-plan';

const firstModule = [...MODULES].sort((a, b) => a.order - b.order)[0]!;
const lessonA = getLessonsForModule(firstModule.id)[0]!;
const today = '2026-10-09';

function review(dueDate: string): ReviewState {
  return { intervalDays: 1, ease: 2.5, dueDate, reps: 1 };
}

describe('buildDailyPlan', () => {
  it('emits exactly the four task kinds in order', () => {
    const plan = buildDailyPlan({
      lessons: {},
      exercises: {},
      reviews: {},
      dailyMinutes: 30,
      todayIso: today,
    });
    expect(plan.map((t) => t.kind)).toEqual(['review', 'continue', 'goal', 'practice']);
  });

  it('marks review done when nothing is due and reports the due count otherwise', () => {
    const empty = buildDailyPlan({ lessons: {}, exercises: {}, reviews: {}, dailyMinutes: 30, todayIso: today });
    expect(empty.find((t) => t.kind === 'review')!.done).toBe(true);

    const withDue = buildDailyPlan({
      lessons: { [lessonA.id]: { completedAt: new Date().toISOString() } },
      exercises: {},
      reviews: { [lessonA.id]: review('2026-10-01') },
      dailyMinutes: 30,
      todayIso: today,
    });
    const reviewTask = withDue.find((t) => t.kind === 'review')!;
    expect(reviewTask.done).toBe(false);
    expect(reviewTask.count).toBe(1);
  });

  it('surfaces the next lesson to continue', () => {
    const plan = buildDailyPlan({ lessons: {}, exercises: {}, reviews: {}, dailyMinutes: 30, todayIso: today });
    const cont = plan.find((t) => t.kind === 'continue')!;
    expect(cont.done).toBe(false);
    expect(cont.lessonSlug).toBe(lessonA.slug);
  });

  it('tracks the daily goal against minutes committed', () => {
    const plan = buildDailyPlan({ lessons: {}, exercises: {}, reviews: {}, dailyMinutes: 180, todayIso: today });
    const goal = plan.find((t) => t.kind === 'goal')!;
    expect(goal.total).toBe(4); // 180 minutes -> 4 lessons
    expect(goal.done).toBe(false);
  });
});
