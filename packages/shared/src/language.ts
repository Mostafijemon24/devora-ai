import { z } from 'zod';

/**
 * Supported content & UI languages.
 * `bn` = বাংলা, `en` = English.
 * `banglish` is used only for inline AI explanations (Section 4), never as a full UI locale.
 */
export const LanguageSchema = z.enum(['bn', 'en']);
export type Language = z.infer<typeof LanguageSchema>;

export const ExplanationLanguageSchema = z.enum(['bn', 'en', 'banglish']);
export type ExplanationLanguage = z.infer<typeof ExplanationLanguageSchema>;

export const DEFAULT_LANGUAGE: Language = 'bn';

export const LANGUAGE_LABELS: Record<Language, string> = {
  bn: 'বাংলা',
  en: 'English',
};

/**
 * A piece of content that exists in both languages.
 * Bangla is authored naturally (not word-for-word translated) per Section 4.
 */
export const LocalizedTextSchema = z.object({
  bn: z.string(),
  en: z.string(),
});
export type LocalizedText = z.infer<typeof LocalizedTextSchema>;

export function pickLocalized(text: LocalizedText, language: Language): string {
  return text[language];
}
