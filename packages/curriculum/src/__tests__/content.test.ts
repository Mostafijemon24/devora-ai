import { describe, it, expect } from 'vitest';
import { ExerciseSchema, LessonSchema, QuizSchema } from '@devora/shared';
import { EXERCISES, LESSONS, MODULES, QUIZZES, getLessonsForModule } from '../index';

const moduleSlugs = new Set(MODULES.map((m) => m.slug));
const exerciseIds = new Set(EXERCISES.map((e) => e.id));
const quizIds = new Set(QUIZZES.map((q) => q.id));
const lessonIds = new Set(LESSONS.map((l) => l.id));

describe('curriculum content integrity', () => {
  it('every lesson is schema-valid and bilingual', () => {
    for (const lesson of LESSONS) {
      expect(LessonSchema.safeParse(lesson).success).toBe(true);
      expect(lesson.title.bn.length).toBeGreaterThan(0);
      expect(lesson.title.en.length).toBeGreaterThan(0);
      expect(lesson.content.definition.bn.length).toBeGreaterThan(0);
      expect(lesson.content.definition.en.length).toBeGreaterThan(0);
    }
  });

  it('every lesson belongs to a real module', () => {
    for (const lesson of LESSONS) {
      expect(moduleSlugs.has(lesson.moduleId)).toBe(true);
    }
  });

  it('Levels 0–5 each have at least one lesson', () => {
    const levelSlugs = [
      'developer-foundations',
      'html',
      'css',
      'responsive-design',
      'tailwind-css',
      'javascript',
    ];
    for (const slug of levelSlugs) {
      expect(getLessonsForModule(slug).length).toBeGreaterThan(0);
    }
  });

  it('Level 6 (DOM) is authored with lessons, exercises and quizzes', () => {
    const domLessons = getLessonsForModule('dom');
    expect(domLessons.length).toBeGreaterThanOrEqual(6);
    for (const lesson of domLessons) {
      expect(lesson.quizId).toBeTruthy();
      expect(lesson.content.motivation.bn.length).toBeGreaterThan(0);
      expect(lesson.content.analogy.en.length).toBeGreaterThan(0);
    }
    expect(EXERCISES.some((e) => e.lessonId.startsWith('dom.'))).toBe(true);
  });

  it('Level 7 (Async JS) is authored with lessons, exercises and quizzes', () => {
    const asyncLessons = getLessonsForModule('async-javascript');
    expect(asyncLessons.length).toBeGreaterThanOrEqual(6);
    for (const lesson of asyncLessons) {
      expect(lesson.quizId).toBeTruthy();
      expect(lesson.content.motivation.bn.length).toBeGreaterThan(0);
      expect(lesson.content.analogy.en.length).toBeGreaterThan(0);
    }
    expect(EXERCISES.some((e) => e.lessonId.startsWith('async.'))).toBe(true);
  });

  it('Level 8 (REST API) is authored with lessons, exercises and quizzes', () => {
    const restLessons = getLessonsForModule('rest-api');
    expect(restLessons.length).toBeGreaterThanOrEqual(6);
    for (const lesson of restLessons) {
      expect(lesson.quizId).toBeTruthy();
      expect(lesson.content.motivation.bn.length).toBeGreaterThan(0);
      expect(lesson.content.analogy.en.length).toBeGreaterThan(0);
    }
    expect(EXERCISES.some((e) => e.lessonId.startsWith('rest.'))).toBe(true);
  });

  it('every referenced exerciseId and quizId exists', () => {
    for (const lesson of LESSONS) {
      for (const exId of lesson.exerciseIds) {
        expect(exerciseIds.has(exId)).toBe(true);
      }
      if (lesson.quizId) {
        expect(quizIds.has(lesson.quizId)).toBe(true);
      }
    }
  });

  it('every exercise is schema-valid and links to a real lesson', () => {
    for (const ex of EXERCISES) {
      expect(ExerciseSchema.safeParse(ex).success).toBe(true);
      expect(lessonIds.has(ex.lessonId)).toBe(true);
    }
  });

  it('every quiz is schema-valid with answerable questions', () => {
    for (const quiz of QUIZZES) {
      expect(QuizSchema.safeParse(quiz).success).toBe(true);
      expect(lessonIds.has(quiz.lessonId)).toBe(true);
      for (const q of quiz.questions) {
        if (q.type === 'multiple_choice' || q.type === 'predict_output') {
          expect(q.options.length).toBeGreaterThanOrEqual(2);
          expect(typeof q.answer).toBe('number');
          const idx = q.answer as number;
          expect(idx).toBeGreaterThanOrEqual(0);
          expect(idx).toBeLessThan(q.options.length);
        }
        if (q.type === 'true_false') {
          expect(typeof q.answer).toBe('boolean');
        }
      }
    }
  });

  it('has a substantial Level 0–5 curriculum', () => {
    expect(LESSONS.length).toBeGreaterThanOrEqual(30);
  });
});
