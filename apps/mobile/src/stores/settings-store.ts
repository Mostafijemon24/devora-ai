import AsyncStorage from '@react-native-async-storage/async-storage';
import type { Language } from '@devora/shared';
import { DEFAULT_LANGUAGE } from '@devora/shared';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

export type ThemeMode = 'light' | 'dark' | 'system';

interface SettingsState {
  language: Language;
  themeMode: ThemeMode;
  /** Daily study reminder (local notification). */
  notificationsEnabled: boolean;
  reminderHour: number;
  reminderMinute: number;
  /** Whether the persisted state has finished loading from storage. */
  hydrated: boolean;
  setLanguage: (language: Language) => void;
  toggleLanguage: () => void;
  setThemeMode: (mode: ThemeMode) => void;
  setNotificationsEnabled: (enabled: boolean) => void;
  setReminderTime: (hour: number, minute: number) => void;
}

export const DEFAULT_REMINDER_HOUR = 19;
export const DEFAULT_REMINDER_MINUTE = 0;

/**
 * No-op storage used during server-side static rendering (`expo export
 * --platform web`), where `window`/`localStorage` don't exist. Real
 * AsyncStorage is used everywhere else (native + client web).
 */
const noopStorage = {
  getItem: async (_key: string): Promise<string | null> => null,
  setItem: async (_key: string, _value: string): Promise<void> => {},
  removeItem: async (_key: string): Promise<void> => {},
};

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set, get) => ({
      language: DEFAULT_LANGUAGE,
      themeMode: 'system',
      notificationsEnabled: false,
      reminderHour: DEFAULT_REMINDER_HOUR,
      reminderMinute: DEFAULT_REMINDER_MINUTE,
      hydrated: false,
      setLanguage: (language) => set({ language }),
      toggleLanguage: () => set({ language: get().language === 'bn' ? 'en' : 'bn' }),
      setThemeMode: (themeMode) => set({ themeMode }),
      setNotificationsEnabled: (notificationsEnabled) => set({ notificationsEnabled }),
      setReminderTime: (reminderHour, reminderMinute) => set({ reminderHour, reminderMinute }),
    }),
    {
      name: 'devora.settings',
      storage: createJSONStorage(() => (typeof window === 'undefined' ? noopStorage : AsyncStorage)),
      partialize: (state) => ({
        language: state.language,
        themeMode: state.themeMode,
        notificationsEnabled: state.notificationsEnabled,
        reminderHour: state.reminderHour,
        reminderMinute: state.reminderMinute,
      }),
      onRehydrateStorage: () => (state) => {
        state?.setThemeMode(state.themeMode);
        useSettingsStore.setState({ hydrated: true });
      },
    },
  ),
);
