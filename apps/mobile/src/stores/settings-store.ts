import AsyncStorage from '@react-native-async-storage/async-storage';
import type { Language } from '@devora/shared';
import { DEFAULT_LANGUAGE } from '@devora/shared';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

export type ThemeMode = 'light' | 'dark' | 'system';

interface SettingsState {
  language: Language;
  themeMode: ThemeMode;
  /** Whether the persisted state has finished loading from storage. */
  hydrated: boolean;
  setLanguage: (language: Language) => void;
  toggleLanguage: () => void;
  setThemeMode: (mode: ThemeMode) => void;
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set, get) => ({
      language: DEFAULT_LANGUAGE,
      themeMode: 'system',
      hydrated: false,
      setLanguage: (language) => set({ language }),
      toggleLanguage: () => set({ language: get().language === 'bn' ? 'en' : 'bn' }),
      setThemeMode: (themeMode) => set({ themeMode }),
    }),
    {
      name: 'devora.settings',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({ language: state.language, themeMode: state.themeMode }),
      onRehydrateStorage: () => (state) => {
        state?.setThemeMode(state.themeMode);
        useSettingsStore.setState({ hydrated: true });
      },
    },
  ),
);
