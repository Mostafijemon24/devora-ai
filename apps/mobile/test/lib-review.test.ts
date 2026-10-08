import { MODULES, getLessonsForModule } from '@devora/curriculum';
import type { ReviewState } from '@devora/shared';
import { describe, expect, it } from 'vitest';
import { dueReviews } from '@/lib/review';
import type { CompletedMap } from '@/lib/progress';

const firstModule = [...MODULES].sort((a, b) => a.order - b.order)[0]!;
const lessons = getLessonsForModule(firstModule.id);
const lessonA = lessons[0]!;

const today = '2026-10-09';

function review(dueDate: string): ReviewState {
  return { intervalDays: 1, ease: 2.5, dueDate, reps: 1 };
}

describe('dueReviews', () => {
  it('returns reviews that are due and belong to completed lessons', () => {
    const reviews = { [lessonA.id]: review('2026-10-01') };
    const completed: CompletedMap = { [lessonA.id]: { completedAt: new Date().toISOString() } };
    const due = dueReviews(reviews, completed, today);
    expect(due).toHaveLength(1);
    expect(due[0]!.lesson.id).toBe(lessonA.id);
  });

  it('skips reviews for lessons not yet completed', () => {
    const reviews = { [lessonA.id]: review('2026-10-01') };
    expect(dueReviews(reviews, {}, today)).toHaveLength(0);
  });

  it('skips reviews that are not yet due', () => {
    const reviews = { [lessonA.id]: review('2026-12-01') };
    const completed: CompletedMap = { [lessonA.id]: { completedAt: new Date().toISOString() } };
    expect(dueReviews(reviews, completed, today)).toHaveLength(0);
  });

  it('sorts by due date (oldest first)', () => {
    if (lessons.length < 2) return;
    const lessonB = lessons[1]!;
    const completed: CompletedMap = {
      [lessonA.id]: { completedAt: new Date().toISOString() },
      [lessonB.id]: { completedAt: new Date().toISOString() },
    };
    const reviews = {
      [lessonA.id]: review('2026-10-05'),
      [lessonB.id]: review('2026-10-02'),
    };
    const due = dueReviews(reviews, completed, today);
    expect(due.map((d) => d.lesson.id)).toEqual([lessonB.id, lessonA.id]);
  });
});
