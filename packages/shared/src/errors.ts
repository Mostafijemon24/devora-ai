import type { Language } from './language';

/**
 * User-facing error handling (Section 43 hardening).
 *
 * Raw error text can leak internals (stack traces, server messages, tokens),
 * so the UI never shows it directly. Instead we classify the error and return
 * a curated, localized message. Diagnostics stay in dev logs only.
 */

/** Extracts a lowercased string from any thrown value (for classification only). */
export function errorText(error: unknown): string {
  if (error instanceof Error) return error.message;
  if (typeof error === 'string') return error;
  if (error && typeof error === 'object' && 'message' in error) {
    return String((error as { message: unknown }).message);
  }
  return '';
}

/** Heuristic: does this look like a connectivity failure? */
export function isNetworkError(error: unknown): boolean {
  const text = errorText(error).toLowerCase();
  return (
    text.includes('network') ||
    text.includes('fetch') ||
    text.includes('timeout') ||
    text.includes('timed out') ||
    text.includes('offline') ||
    text.includes('connection')
  );
}

const GENERIC: Record<Language, string> = {
  bn: 'কিছু একটা সমস্যা হয়েছে। আবার চেষ্টা করো।',
  en: 'Something went wrong. Please try again.',
};

const NETWORK: Record<Language, string> = {
  bn: 'ইন্টারনেট সংযোগে সমস্যা। সংযোগ দেখে আবার চেষ্টা করো।',
  en: 'Connection problem. Check your internet and try again.',
};

/** Maps any error to a safe, localized message — never raw internal text. */
export function toUserMessage(error: unknown, language: Language = 'en'): string {
  if (isNetworkError(error)) return NETWORK[language];
  return GENERIC[language];
}
