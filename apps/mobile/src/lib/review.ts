import { getLessonById } from '@devora/curriculum';
import type { Lesson, ReviewState } from '@devora/shared';
import { isDue } from '@devora/shared';
import { isoDate, type CompletedMap } from '@/lib/progress';

export interface DueReview {
  lesson: Lesson;
  state: ReviewState;
}

/**
 * Concepts whose spaced-repetition review is due on/before today, limited to
 * lessons the learner has actually completed. Sorted by due date (oldest first).
 */
export function dueReviews(
  reviews: Record<string, ReviewState>,
  lessons: CompletedMap,
  todayIso: string = isoDate(),
): DueReview[] {
  const out: DueReview[] = [];
  for (const [conceptId, state] of Object.entries(reviews)) {
    if (!lessons[conceptId]) continue;
    if (!isDue(state, todayIso)) continue;
    const lesson = getLessonById(conceptId);
    if (lesson) out.push({ lesson, state });
  }
  return out.sort((a, b) => a.state.dueDate.localeCompare(b.state.dueDate));
}
