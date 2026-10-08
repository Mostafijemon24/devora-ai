import type { Language, LocalizedText } from '@devora/shared';
import { pickLocalized } from '@devora/shared';
import { useCallback } from 'react';
import { useSettingsStore } from '@/stores/settings-store';
import { translate, type StringKey } from './strings';

export { strings, type StringKey } from './strings';

/**
 * Translation hook. Returns:
 * - `t(key)`    -> UI string in the current language
 * - `loc(text)` -> localized content (LocalizedText) in the current language
 * - `language`, `setLanguage`, `toggleLanguage`
 */
export function useTranslation() {
  const language = useSettingsStore((s) => s.language);
  const setLanguage = useSettingsStore((s) => s.setLanguage);
  const toggleLanguage = useSettingsStore((s) => s.toggleLanguage);

  const t = useCallback((key: StringKey) => translate(key, language), [language]);
  const loc = useCallback((text: LocalizedText) => pickLocalized(text, language), [language]);

  return { t, loc, language: language as Language, setLanguage, toggleLanguage };
}
