import { dayDiff } from './progress';

/** How the learner rated a review (Section 11 — spaced repetition). */
export type ReviewGrade = 'again' | 'hard' | 'good' | 'easy';

export interface ReviewState {
  /** Days until the next review. */
  intervalDays: number;
  /** Ease factor (SM-2-style), clamped to [1.3, 3.0]. */
  ease: number;
  /** Next due date, YYYY-MM-DD. */
  dueDate: string;
  /** Successful repetitions in a row. */
  reps: number;
}

const MIN_EASE = 1.3;
const MAX_EASE = 3.0;

function clampEase(ease: number): number {
  return Math.max(MIN_EASE, Math.min(MAX_EASE, Math.round(ease * 100) / 100));
}

/** Adds (or subtracts) whole days to a YYYY-MM-DD date, returning YYYY-MM-DD. */
export function addDays(iso: string, days: number): string {
  const base = Date.parse(`${iso}T00:00:00Z`);
  const d = new Date(base + days * 86_400_000);
  const y = d.getUTCFullYear();
  const m = String(d.getUTCMonth() + 1).padStart(2, '0');
  const day = String(d.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

/**
 * Advances a concept's spaced-repetition schedule after a review (SM-2-lite).
 * Passing `undefined` schedules the very first review from `todayIso`.
 */
export function scheduleReview(
  prev: ReviewState | undefined,
  grade: ReviewGrade,
  todayIso: string,
): ReviewState {
  const prevEase = prev?.ease ?? 2.5;
  const prevInterval = prev?.intervalDays ?? 0;
  const prevReps = prev?.reps ?? 0;

  let ease = prevEase;
  let interval: number;
  let reps: number;

  switch (grade) {
    case 'again':
      ease = clampEase(prevEase - 0.2);
      interval = 1;
      reps = 0;
      break;
    case 'hard':
      ease = clampEase(prevEase - 0.15);
      interval = Math.max(1, Math.round(prevInterval * 1.2) || 1);
      reps = prevReps + 1;
      break;
    case 'easy':
      ease = clampEase(prevEase + 0.15);
      interval = Math.max(1, Math.round((prevInterval || 1) * ease * 1.3));
      reps = prevReps + 1;
      break;
    case 'good':
    default:
      ease = clampEase(prevEase);
      if (prevReps === 0) interval = 1;
      else if (prevReps === 1) interval = 3;
      else interval = Math.max(1, Math.round((prevInterval || 1) * ease));
      reps = prevReps + 1;
      break;
  }

  return { intervalDays: interval, ease, reps, dueDate: addDays(todayIso, interval) };
}

/** True when a concept is due for review on or before `todayIso`. */
export function isDue(state: ReviewState, todayIso: string): boolean {
  return dayDiff(state.dueDate, todayIso) >= 0;
}
