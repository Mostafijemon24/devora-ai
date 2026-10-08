import type { CurriculumData } from '../validate';
import { describe, expect, it } from 'vitest';
import { curriculumStats, getCurriculumData, validateCurriculum } from '../index';
import { computeStats, validateCurriculum as validate } from '../validate';

describe('validateCurriculum (live content)', () => {
  it('has no integrity errors in the authored curriculum', () => {
    const errors = validateCurriculum().filter((i) => i.severity === 'error');
    expect(errors).toEqual([]);
  });

  it('has no missing translations in the authored curriculum', () => {
    const missing = validateCurriculum().filter((i) => i.code === 'MISSING_TRANSLATION');
    expect(missing).toEqual([]);
  });
});

describe('curriculumStats', () => {
  it('counts every authored collection', () => {
    const data = getCurriculumData();
    const stats = curriculumStats();
    expect(stats.lessons).toBe(data.lessons.length);
    expect(stats.quizzes).toBe(data.quizzes.length);
    expect(stats.exercises).toBe(data.exercises.length);
    expect(stats.projects).toBe(data.projects.length);
  });

  it('covers levels 0 through 5 with authored lessons', () => {
    const stats = curriculumStats();
    for (let level = 0; level <= 5; level += 1) {
      const row = stats.byLevel.find((r) => r.level === level);
      expect(row).toBeDefined();
      expect(row!.lessons).toBeGreaterThan(0);
    }
  });
});

describe('validate (fixtures)', () => {
  const base: CurriculumData = {
    skills: [{ id: 'js', slug: 'js', name: { bn: 'জেএস', en: 'JS' } }],
    modules: [
      {
        id: 'm1',
        level: 0,
        slug: 'm1',
        skillId: 'js',
        title: { bn: 'এক', en: 'One' },
        summary: { bn: 'সার', en: 'Summary' },
        order: 0,
        difficulty: 'beginner',
        estimatedMinutes: 10,
        prerequisites: [],
      },
    ],
    lessons: [
      {
        id: 'l1',
        moduleId: 'm1',
        slug: 'l1',
        title: { bn: 'পাঠ', en: 'Lesson' },
        order: 0,
        difficulty: 'beginner',
        estimatedMinutes: 5,
        content: {
          definition: { bn: 'সংজ্ঞা', en: 'Definition' },
          motivation: { bn: 'কেন', en: 'Why' },
          analogy: { bn: 'উপমা', en: 'Analogy' },
          commonMistakes: [],
        },
        exerciseIds: [],
      },
    ],
    exercises: [],
    quizzes: [],
    projects: [],
  };

  it('passes a clean fixture', () => {
    expect(validate(base)).toEqual([]);
  });

  it('flags a bad prerequisite', () => {
    const data: CurriculumData = {
      ...base,
      modules: [{ ...base.modules[0]!, prerequisites: ['ghost'] }],
    };
    expect(validate(data)).toContainEqual(
      expect.objectContaining({ code: 'BAD_PREREQUISITE', severity: 'error' }),
    );
  });

  it('flags a lesson referencing an unknown module', () => {
    const data: CurriculumData = {
      ...base,
      lessons: [{ ...base.lessons[0]!, moduleId: 'nope' }],
    };
    expect(validate(data)).toContainEqual(
      expect.objectContaining({ code: 'BAD_MODULE_REF', severity: 'error' }),
    );
  });

  it('flags an out-of-range multiple-choice answer and empty solution', () => {
    const data: CurriculumData = {
      ...base,
      quizzes: [
        {
          id: 'q1',
          lessonId: 'l1',
          questions: [
            {
              id: 'q1a',
              type: 'multiple_choice',
              prompt: { bn: 'প্রশ্ন', en: 'Q' },
              options: [{ bn: 'ক', en: 'A' }],
              answer: 5,
              explanation: { bn: 'ব্যাখ্যা', en: 'Explain' },
              difficulty: 'beginner',
            },
          ],
        },
      ],
      exercises: [
        {
          id: 'e1',
          lessonId: 'l1',
          type: 'coding',
          prompt: { bn: 'করো', en: 'Do it' },
          starterCode: '',
          solution: '   ',
          hints: [],
          difficulty: 'beginner',
        },
      ],
    };
    const issues = validate(data);
    expect(issues).toContainEqual(expect.objectContaining({ code: 'BAD_ANSWER_INDEX' }));
    expect(issues).toContainEqual(expect.objectContaining({ code: 'TOO_FEW_OPTIONS' }));
    expect(issues).toContainEqual(expect.objectContaining({ code: 'EMPTY_SOLUTION' }));
  });

  it('flags a missing translation as a warning', () => {
    const data: CurriculumData = {
      ...base,
      modules: [{ ...base.modules[0]!, title: { bn: '', en: 'One' } }],
    };
    expect(validate(data)).toContainEqual(
      expect.objectContaining({ code: 'MISSING_TRANSLATION', severity: 'warning' }),
    );
  });
});

describe('computeStats', () => {
  it('sums questions across quizzes', () => {
    const stats = computeStats({
      skills: [],
      modules: [],
      lessons: [],
      exercises: [],
      quizzes: [
        { id: 'q1', lessonId: 'l1', questions: [] },
        {
          id: 'q2',
          lessonId: 'l2',
          questions: [
            {
              id: 'a',
              type: 'true_false',
              prompt: { bn: '', en: '' },
              options: [],
              answer: true,
              explanation: { bn: '', en: '' },
              difficulty: 'beginner',
            },
          ],
        },
      ],
      projects: [],
    });
    expect(stats.questions).toBe(1);
  });
});
