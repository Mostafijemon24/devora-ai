import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  EMPTY_STREAK,
  XP_REWARDS,
  nextStreak,
  type StreakState,
} from '@devora/shared';
import { create } from 'zustand';
import { isoDate } from '@/lib/progress';

export type ProgressStatus = 'idle' | 'loading' | 'ready';

interface CompletedLesson {
  completedAt: string; // ISO datetime
}

interface PersistedProgress {
  lessons: Record<string, CompletedLesson>;
  xp: number;
  streak: StreakState;
}

interface ProgressState extends PersistedProgress {
  status: ProgressStatus;
  loadForUser: (userId: string) => Promise<void>;
  /** Marks a lesson complete (idempotent — no double XP). Returns true if newly completed. */
  completeLesson: (userId: string, lessonId: string) => Promise<boolean>;
  reset: () => void;
}

const keyFor = (userId: string) => `devora.progress.${userId}`;

const EMPTY: PersistedProgress = { lessons: {}, xp: 0, streak: EMPTY_STREAK };

export const useProgressStore = create<ProgressState>((set, get) => ({
  ...EMPTY,
  status: 'idle',

  loadForUser: async (userId) => {
    set({ status: 'loading' });
    try {
      const raw = await AsyncStorage.getItem(keyFor(userId));
      if (!raw) {
        set({ ...EMPTY, status: 'ready' });
        return;
      }
      const parsed = JSON.parse(raw) as Partial<PersistedProgress>;
      set({
        lessons: parsed.lessons ?? {},
        xp: parsed.xp ?? 0,
        streak: parsed.streak ?? EMPTY_STREAK,
        status: 'ready',
      });
    } catch {
      set({ ...EMPTY, status: 'ready' });
    }
  },

  completeLesson: async (userId, lessonId) => {
    const state = get();
    if (state.lessons[lessonId]) return false; // already done

    const lessons = {
      ...state.lessons,
      [lessonId]: { completedAt: new Date().toISOString() },
    };
    const xp = state.xp + XP_REWARDS.lesson_completed;
    const streak = nextStreak(state.streak, isoDate());

    set({ lessons, xp, streak });
    await AsyncStorage.setItem(keyFor(userId), JSON.stringify({ lessons, xp, streak }));
    return true;
  },

  reset: () => set({ ...EMPTY, status: 'idle' }),
}));
