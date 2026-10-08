import { MODULES, getLessonsForModule } from '@devora/curriculum';
import { XP_REWARDS, type QuizResult } from '@devora/shared';
import { beforeEach, describe, expect, it } from 'vitest';
import { useProgressStore } from '@/stores/progress-store';
import AsyncStorage from './mocks/async-storage';

const firstModule = [...MODULES].sort((a, b) => a.order - b.order)[0]!;
const lessonA = getLessonsForModule(firstModule.id)[0]!;

let userId = 'u0';
let seq = 0;

beforeEach(async () => {
  seq += 1;
  userId = `user-${seq}`;
  await AsyncStorage.clear();
  await useProgressStore.getState().loadForUser(userId);
});

function persisted(uid: string) {
  return AsyncStorage.getItem(`devora.progress.${uid}`).then((raw) =>
    raw ? (JSON.parse(raw) as Record<string, unknown>) : null,
  );
}

describe('completeLesson', () => {
  it('awards XP, starts a streak, seeds a review, and persists', async () => {
    const newly = await useProgressStore.getState().completeLesson(userId, lessonA.id);
    expect(newly).toBe(true);

    const s = useProgressStore.getState();
    expect(s.xp).toBe(XP_REWARDS.lesson_completed);
    expect(s.streak.current).toBe(1);
    expect(s.lessons[lessonA.id]).toBeDefined();
    expect(s.reviews[lessonA.id]).toBeDefined();

    const stored = await persisted(userId);
    expect(stored?.xp).toBe(XP_REWARDS.lesson_completed);
  });

  it('is idempotent (no double XP)', async () => {
    await useProgressStore.getState().completeLesson(userId, lessonA.id);
    const again = await useProgressStore.getState().completeLesson(userId, lessonA.id);
    expect(again).toBe(false);
    expect(useProgressStore.getState().xp).toBe(XP_REWARDS.lesson_completed);
  });
});

describe('recordQuiz', () => {
  const passResult: QuizResult = {
    correct: 3,
    total: 4,
    percent: 75,
    passed: true,
    answers: [],
    incorrectQuestionIds: ['q-wrong'],
  };

  it('awards XP only on the first pass and stores mistakes', async () => {
    const first = await useProgressStore.getState().recordQuiz(userId, {
      quizId: 'quiz-1',
      lessonId: lessonA.id,
      result: passResult,
    });
    expect(first).toBe(XP_REWARDS.quiz_completed);
    expect(useProgressStore.getState().mistakes).toHaveLength(1);

    const second = await useProgressStore.getState().recordQuiz(userId, {
      quizId: 'quiz-1',
      lessonId: lessonA.id,
      result: passResult,
    });
    expect(second).toBe(0);
    expect(useProgressStore.getState().quizzes['quiz-1']!.attempts).toBe(2);
  });
});

describe('completeExercise', () => {
  it('awards XP once', async () => {
    const newly = await useProgressStore.getState().completeExercise(userId, 'ex-1');
    expect(newly).toBe(true);
    expect(useProgressStore.getState().xp).toBe(XP_REWARDS.exercise_completed);
    const again = await useProgressStore.getState().completeExercise(userId, 'ex-1');
    expect(again).toBe(false);
  });
});

describe('setProjectStep', () => {
  it('awards project XP only when all steps are complete', async () => {
    const partial = await useProgressStore
      .getState()
      .setProjectStep(userId, 'proj-1', 'step-1', true, 2);
    expect(partial.justCompleted).toBe(false);
    expect(partial.xpAwarded).toBe(0);

    const done = await useProgressStore.getState().setProjectStep(userId, 'proj-1', 'step-2', true, 2);
    expect(done.justCompleted).toBe(true);
    expect(done.xpAwarded).toBe(XP_REWARDS.project_completed);
    expect(useProgressStore.getState().projects['proj-1']!.completedAt).not.toBeNull();
  });
});

describe('reviewConcept & reset', () => {
  it('updates the review schedule and persists', async () => {
    await useProgressStore.getState().reviewConcept(userId, lessonA.id, 'good');
    expect(useProgressStore.getState().reviews[lessonA.id]).toBeDefined();
    const stored = await persisted(userId);
    expect(stored?.reviews).toBeDefined();
  });

  it('reset clears in-memory state', async () => {
    await useProgressStore.getState().completeLesson(userId, lessonA.id);
    useProgressStore.getState().reset();
    expect(useProgressStore.getState().xp).toBe(0);
    expect(useProgressStore.getState().status).toBe('idle');
  });
});
