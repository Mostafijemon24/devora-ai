import { describe, expect, it } from 'vitest';
import { addDays, isDue, scheduleReview, type ReviewState } from '../spaced-repetition';

describe('addDays', () => {
  it('adds and subtracts whole days across month boundaries', () => {
    expect(addDays('2026-01-31', 1)).toBe('2026-02-01');
    expect(addDays('2026-03-01', -1)).toBe('2026-02-28');
    expect(addDays('2026-10-09', 7)).toBe('2026-10-16');
  });
});

describe('scheduleReview', () => {
  it('schedules a first review one day out on good', () => {
    const state = scheduleReview(undefined, 'good', '2026-10-09');
    expect(state.intervalDays).toBe(1);
    expect(state.reps).toBe(1);
    expect(state.dueDate).toBe('2026-10-10');
  });

  it('grows the interval over successive good reviews', () => {
    let s = scheduleReview(undefined, 'good', '2026-10-09'); // interval 1, reps 1
    s = scheduleReview(s, 'good', '2026-10-10'); // reps 1 -> interval 3
    expect(s.intervalDays).toBe(3);
    s = scheduleReview(s, 'good', '2026-10-13'); // interval*ease
    expect(s.intervalDays).toBeGreaterThan(3);
  });

  it('resets to 1 day and lowers ease on again', () => {
    const prev: ReviewState = { intervalDays: 10, ease: 2.5, reps: 4, dueDate: '2026-10-20' };
    const s = scheduleReview(prev, 'again', '2026-10-09');
    expect(s.intervalDays).toBe(1);
    expect(s.reps).toBe(0);
    expect(s.ease).toBeCloseTo(2.3, 5);
  });

  it('keeps ease within bounds', () => {
    let s: ReviewState = { intervalDays: 1, ease: 1.3, reps: 0, dueDate: '2026-10-09' };
    for (let i = 0; i < 10; i += 1) s = scheduleReview(s, 'again', '2026-10-09');
    expect(s.ease).toBeGreaterThanOrEqual(1.3);
    s = { intervalDays: 1, ease: 3.0, reps: 0, dueDate: '2026-10-09' };
    for (let i = 0; i < 10; i += 1) s = scheduleReview(s, 'easy', '2026-10-09');
    expect(s.ease).toBeLessThanOrEqual(3.0);
  });
});

describe('isDue', () => {
  it('is due when the due date is on or before today', () => {
    const s: ReviewState = { intervalDays: 1, ease: 2.5, reps: 1, dueDate: '2026-10-09' };
    expect(isDue(s, '2026-10-09')).toBe(true);
    expect(isDue(s, '2026-10-10')).toBe(true);
    expect(isDue(s, '2026-10-08')).toBe(false);
  });
});
