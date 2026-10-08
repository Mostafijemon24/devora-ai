/**
 * Computes the next calendar occurrence of a daily reminder time.
 * If today's time has already passed, returns tomorrow's occurrence.
 * Pure and timezone-local (used for display and scheduling math).
 */
export function nextDailyOccurrence(hour: number, minute: number, from: Date = new Date()): Date {
  const next = new Date(from);
  next.setHours(hour, minute, 0, 0);
  if (next.getTime() <= from.getTime()) {
    next.setDate(next.getDate() + 1);
  }
  return next;
}

/** Formats an hour/minute as a zero-padded 24h HH:MM label. */
export function formatReminderTime(hour: number, minute: number): string {
  return `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`;
}
