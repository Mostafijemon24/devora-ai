import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  OnboardingRecordSchema,
  type OnboardingAnswers,
  type RoadmapPlan,
} from '@devora/shared';
import { generateRoadmap } from '@devora/curriculum';
import { create } from 'zustand';

export type OnboardingStatus = 'idle' | 'loading' | 'needed' | 'done';

const keyFor = (userId: string) => `devora.onboarding.${userId}`;

interface OnboardingState {
  status: OnboardingStatus;
  answers: OnboardingAnswers | null;
  roadmap: RoadmapPlan | null;
  /** Load a user's saved onboarding, or mark that onboarding is needed. */
  loadForUser: (userId: string) => Promise<void>;
  /** Compute (but don't yet finalize) a roadmap from assessment answers. */
  setPlan: (answers: OnboardingAnswers) => void;
  /** Persist the plan for the user and finish onboarding. */
  complete: (userId: string) => Promise<void>;
  /** Clear in-memory state (e.g. on logout). */
  reset: () => void;
}

export const useOnboardingStore = create<OnboardingState>((set, get) => ({
  status: 'idle',
  answers: null,
  roadmap: null,

  loadForUser: async (userId) => {
    set({ status: 'loading' });
    try {
      const raw = await AsyncStorage.getItem(keyFor(userId));
      if (!raw) {
        set({ status: 'needed', answers: null, roadmap: null });
        return;
      }
      const parsed = OnboardingRecordSchema.safeParse(JSON.parse(raw));
      if (!parsed.success) {
        await AsyncStorage.removeItem(keyFor(userId));
        set({ status: 'needed', answers: null, roadmap: null });
        return;
      }
      set({ status: 'done', answers: parsed.data.answers, roadmap: parsed.data.roadmap });
    } catch {
      set({ status: 'needed', answers: null, roadmap: null });
    }
  },

  setPlan: (answers) => {
    set({ answers, roadmap: generateRoadmap(answers) });
  },

  complete: async (userId) => {
    const { answers, roadmap } = get();
    if (!answers || !roadmap) return;
    const record = { answers, roadmap, completedAt: new Date().toISOString() };
    await AsyncStorage.setItem(keyFor(userId), JSON.stringify(record));
    set({ status: 'done' });
  },

  reset: () => set({ status: 'idle', answers: null, roadmap: null }),
}));
