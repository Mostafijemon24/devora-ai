import { describe, expect, it } from 'vitest';
import { formatReminderTime, nextDailyOccurrence } from '../reminders';

describe('nextDailyOccurrence', () => {
  it('returns today when the time is still ahead', () => {
    const from = new Date(2026, 9, 9, 8, 0, 0); // 08:00
    const next = nextDailyOccurrence(19, 0, from);
    expect(next.getDate()).toBe(9);
    expect(next.getHours()).toBe(19);
    expect(next.getMinutes()).toBe(0);
  });

  it('rolls to tomorrow when the time has passed', () => {
    const from = new Date(2026, 9, 9, 20, 0, 0); // 20:00
    const next = nextDailyOccurrence(19, 0, from);
    expect(next.getDate()).toBe(10);
    expect(next.getHours()).toBe(19);
  });

  it('rolls over month end', () => {
    const from = new Date(2026, 9, 31, 23, 30, 0); // Oct 31 23:30
    const next = nextDailyOccurrence(9, 0, from);
    expect(next.getMonth()).toBe(10); // November
    expect(next.getDate()).toBe(1);
  });
});

describe('formatReminderTime', () => {
  it('zero-pads to HH:MM', () => {
    expect(formatReminderTime(9, 0)).toBe('09:00');
    expect(formatReminderTime(19, 5)).toBe('19:05');
  });
});
