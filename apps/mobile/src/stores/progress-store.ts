import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  EMPTY_STREAK,
  XP_REWARDS,
  nextStreak,
  type QuizResult,
  type StreakState,
} from '@devora/shared';
import { create } from 'zustand';
import { isoDate } from '@/lib/progress';

export type ProgressStatus = 'idle' | 'loading' | 'ready';

const MAX_MISTAKES = 50;

interface CompletedLesson {
  completedAt: string; // ISO datetime
}

export interface QuizRecord {
  bestPercent: number;
  passed: boolean;
  attempts: number;
  lastAt: string; // ISO datetime
}

/** A recorded wrong answer — feeds mentor context and review (Sections 7 & 37). */
export interface MistakeRecord {
  quizId: string;
  questionId: string;
  lessonId: string;
  at: string; // ISO datetime
}

interface PersistedProgress {
  lessons: Record<string, CompletedLesson>;
  xp: number;
  streak: StreakState;
  quizzes: Record<string, QuizRecord>;
  mistakes: MistakeRecord[];
  exercises: Record<string, { completedAt: string }>;
}

export interface RecordQuizInput {
  quizId: string;
  lessonId: string;
  result: QuizResult;
}

interface ProgressState extends PersistedProgress {
  status: ProgressStatus;
  loadForUser: (userId: string) => Promise<void>;
  /** Marks a lesson complete (idempotent — no double XP). Returns true if newly completed. */
  completeLesson: (userId: string, lessonId: string) => Promise<boolean>;
  /** Records a quiz attempt. Awards XP only the first time it is passed. Returns XP earned. */
  recordQuiz: (userId: string, input: RecordQuizInput) => Promise<number>;
  /** Marks an exercise solved (idempotent — no double XP). Returns true if newly solved. */
  completeExercise: (userId: string, exerciseId: string) => Promise<boolean>;
  reset: () => void;
}

const keyFor = (userId: string) => `devora.progress.${userId}`;

const EMPTY: PersistedProgress = {
  lessons: {},
  xp: 0,
  streak: EMPTY_STREAK,
  quizzes: {},
  mistakes: [],
  exercises: {},
};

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
        quizzes: parsed.quizzes ?? {},
        mistakes: parsed.mistakes ?? [],
        exercises: parsed.exercises ?? {},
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
    const next: PersistedProgress = {
      lessons,
      xp: state.xp + XP_REWARDS.lesson_completed,
      streak: nextStreak(state.streak, isoDate()),
      quizzes: state.quizzes,
      mistakes: state.mistakes,
      exercises: state.exercises,
    };

    set(next);
    await persist(userId, next);
    return true;
  },

  recordQuiz: async (userId, { quizId, lessonId, result }) => {
    const state = get();
    const prev = state.quizzes[quizId];
    const now = new Date().toISOString();

    // Award XP only the first time this quiz is passed.
    const firstPass = result.passed && !prev?.passed;
    const xpAwarded = firstPass ? XP_REWARDS.quiz_completed : 0;

    const quizzes: Record<string, QuizRecord> = {
      ...state.quizzes,
      [quizId]: {
        bestPercent: Math.max(prev?.bestPercent ?? 0, result.percent),
        passed: prev?.passed || result.passed,
        attempts: (prev?.attempts ?? 0) + 1,
        lastAt: now,
      },
    };

    // Replace this quiz's prior mistakes with the current wrong answers, newest last, capped.
    const kept = state.mistakes.filter((m) => m.quizId !== quizId);
    const fresh: MistakeRecord[] = result.incorrectQuestionIds.map((questionId) => ({
      quizId,
      questionId,
      lessonId,
      at: now,
    }));
    const mistakes = [...kept, ...fresh].slice(-MAX_MISTAKES);

    const next: PersistedProgress = {
      lessons: state.lessons,
      xp: state.xp + xpAwarded,
      streak: nextStreak(state.streak, isoDate()),
      quizzes,
      mistakes,
      exercises: state.exercises,
    };

    set(next);
    await persist(userId, next);
    return xpAwarded;
  },

  completeExercise: async (userId, exerciseId) => {
    const state = get();
    if (state.exercises[exerciseId]) return false; // already solved

    const exercises = {
      ...state.exercises,
      [exerciseId]: { completedAt: new Date().toISOString() },
    };
    const next: PersistedProgress = {
      lessons: state.lessons,
      xp: state.xp + XP_REWARDS.exercise_completed,
      streak: nextStreak(state.streak, isoDate()),
      quizzes: state.quizzes,
      mistakes: state.mistakes,
      exercises,
    };

    set(next);
    await persist(userId, next);
    return true;
  },

  reset: () => set({ ...EMPTY, status: 'idle' }),
}));

async function persist(userId: string, data: PersistedProgress): Promise<void> {
  await AsyncStorage.setItem(keyFor(userId), JSON.stringify(data));
}
