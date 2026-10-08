import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  EMPTY_STREAK,
  XP_REWARDS,
  nextStreak,
  scheduleReview,
  type QuizResult,
  type ReviewGrade,
  type ReviewState,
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

export interface ProjectRecord {
  steps: Record<string, true>;
  completedAt: string | null;
}

interface PersistedProgress {
  lessons: Record<string, CompletedLesson>;
  xp: number;
  streak: StreakState;
  quizzes: Record<string, QuizRecord>;
  mistakes: MistakeRecord[];
  exercises: Record<string, { completedAt: string }>;
  projects: Record<string, ProjectRecord>;
  /** Spaced-repetition schedule keyed by concept (lessonId). */
  reviews: Record<string, ReviewState>;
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
  /** Toggles a project step. Awards XP the first time all steps are complete. */
  setProjectStep: (
    userId: string,
    projectId: string,
    stepId: string,
    done: boolean,
    totalSteps: number,
  ) => Promise<{ justCompleted: boolean; xpAwarded: number }>;
  /** Records a spaced-repetition review outcome for a concept (lessonId). */
  reviewConcept: (userId: string, conceptId: string, grade: ReviewGrade) => Promise<void>;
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
  projects: {},
  reviews: {},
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
        projects: parsed.projects ?? {},
        reviews: parsed.reviews ?? {},
        status: 'ready',
      });
    } catch {
      set({ ...EMPTY, status: 'ready' });
    }
  },

  completeLesson: async (userId, lessonId) => {
    const state = get();
    if (state.lessons[lessonId]) return false; // already done

    const today = isoDate();
    const lessons = {
      ...state.lessons,
      [lessonId]: { completedAt: new Date().toISOString() },
    };
    const next: PersistedProgress = {
      lessons,
      xp: state.xp + XP_REWARDS.lesson_completed,
      streak: nextStreak(state.streak, today),
      quizzes: state.quizzes,
      mistakes: state.mistakes,
      exercises: state.exercises,
      projects: state.projects,
      // Seed a spaced-repetition review for the concept just learned.
      reviews: { ...state.reviews, [lessonId]: scheduleReview(state.reviews[lessonId], 'good', today) },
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

    const today = isoDate();
    // A failed quiz brings the concept back soon; a pass pushes it out.
    const reviews = {
      ...state.reviews,
      [lessonId]: scheduleReview(state.reviews[lessonId], result.passed ? 'good' : 'again', today),
    };
    const next: PersistedProgress = {
      lessons: state.lessons,
      xp: state.xp + xpAwarded,
      streak: nextStreak(state.streak, today),
      quizzes,
      mistakes,
      exercises: state.exercises,
      projects: state.projects,
      reviews,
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
      projects: state.projects,
      reviews: state.reviews,
    };

    set(next);
    await persist(userId, next);
    return true;
  },

  setProjectStep: async (userId, projectId, stepId, done, totalSteps) => {
    const state = get();
    const prev = state.projects[projectId] ?? { steps: {}, completedAt: null };

    const steps = { ...prev.steps };
    if (done) {
      steps[stepId] = true;
    } else {
      delete steps[stepId];
    }

    const doneCount = Object.keys(steps).length;
    const justCompleted = totalSteps > 0 && doneCount === totalSteps && !prev.completedAt;
    const xpAwarded = justCompleted ? XP_REWARDS.project_completed : 0;
    const completedAt = prev.completedAt ?? (justCompleted ? new Date().toISOString() : null);

    const projects: Record<string, ProjectRecord> = {
      ...state.projects,
      [projectId]: { steps, completedAt },
    };
    const next: PersistedProgress = {
      lessons: state.lessons,
      xp: state.xp + xpAwarded,
      // Only count ticking a step as daily activity, not unticking.
      streak: done ? nextStreak(state.streak, isoDate()) : state.streak,
      quizzes: state.quizzes,
      mistakes: state.mistakes,
      exercises: state.exercises,
      projects,
      reviews: state.reviews,
    };

    set(next);
    await persist(userId, next);
    return { justCompleted, xpAwarded };
  },

  reviewConcept: async (userId, conceptId, grade) => {
    const state = get();
    const reviews = {
      ...state.reviews,
      [conceptId]: scheduleReview(state.reviews[conceptId], grade, isoDate()),
    };
    const next: PersistedProgress = {
      lessons: state.lessons,
      xp: state.xp,
      streak: state.streak,
      quizzes: state.quizzes,
      mistakes: state.mistakes,
      exercises: state.exercises,
      projects: state.projects,
      reviews,
    };
    set({ reviews });
    await persist(userId, next);
  },

  reset: () => set({ ...EMPTY, status: 'idle' }),
}));

async function persist(userId: string, data: PersistedProgress): Promise<void> {
  await AsyncStorage.setItem(keyFor(userId), JSON.stringify(data));
}
