import { describe, it, expect } from 'vitest';
import {
  EMPTY_STREAK,
  dailyLessonGoal,
  dayDiff,
  levelFromXp,
  masteryPercent,
  nextStreak,
} from '../index';

describe('progress helpers', () => {
  it('computes day differences', () => {
    expect(dayDiff('2026-01-01', '2026-01-02')).toBe(1);
    expect(dayDiff('2026-01-01', '2026-01-01')).toBe(0);
    expect(dayDiff('2026-01-01', '2026-01-05')).toBe(4);
  });

  it('starts a streak on first activity', () => {
    const s = nextStreak(EMPTY_STREAK, '2026-01-01');
    expect(s.current).toBe(1);
    expect(s.longest).toBe(1);
    expect(s.lastActiveDate).toBe('2026-01-01');
  });

  it('increments on consecutive days and tracks longest', () => {
    let s = nextStreak(EMPTY_STREAK, '2026-01-01');
    s = nextStreak(s, '2026-01-02');
    s = nextStreak(s, '2026-01-03');
    expect(s.current).toBe(3);
    expect(s.longest).toBe(3);
  });

  it('does not change on the same day', () => {
    const s1 = nextStreak(EMPTY_STREAK, '2026-01-01');
    const s2 = nextStreak(s1, '2026-01-01');
    expect(s2).toBe(s1);
  });

  it('resets after a gap but keeps longest', () => {
    let s = nextStreak(EMPTY_STREAK, '2026-01-01');
    s = nextStreak(s, '2026-01-02'); // current 2
    s = nextStreak(s, '2026-01-10'); // gap -> reset
    expect(s.current).toBe(1);
    expect(s.longest).toBe(2);
  });

  it('computes mastery percentage safely', () => {
    expect(masteryPercent(0, 0)).toBe(0);
    expect(masteryPercent(1, 4)).toBe(25);
    expect(masteryPercent(5, 5)).toBe(100);
  });

  it('maps daily minutes to a lesson goal', () => {
    expect(dailyLessonGoal(30)).toBe(1);
    expect(dailyLessonGoal(60)).toBe(2);
    expect(dailyLessonGoal(120)).toBe(3);
    expect(dailyLessonGoal(180)).toBe(4);
  });

  it('derives increasing levels from xp', () => {
    expect(levelFromXp(0)).toBe(1);
    expect(levelFromXp(5000)).toBeGreaterThan(levelFromXp(50));
  });
});
