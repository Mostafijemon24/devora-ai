import type { StringKey } from '@/i18n';

export function greetingKey(date = new Date()): StringKey {
  const hour = date.getHours();
  if (hour < 12) return 'home.greeting.morning';
  if (hour < 17) return 'home.greeting.afternoon';
  return 'home.greeting.evening';
}
