import { describe, expect, it } from 'vitest';
import type { Question } from '../curriculum';
import { gradeQuiz, isCorrect, normalizeText } from '../quiz';

function q(partial: Partial<Question> & Pick<Question, 'id' | 'type' | 'answer'>): Question {
  return {
    prompt: { bn: '', en: '' },
    options: [],
    explanation: { bn: '', en: '' },
    difficulty: 'easy',
    ...partial,
  } as Question;
}

describe('normalizeText', () => {
  it('trims, lowercases and collapses whitespace', () => {
    expect(normalizeText('  Justify-Between  ')).toBe('justify-between');
    expect(normalizeText('max   width')).toBe('max width');
  });
});

describe('isCorrect', () => {
  it('matches choice answers by index', () => {
    const question = q({ id: 'a', type: 'multiple_choice', answer: 2 });
    expect(isCorrect(question, 2)).toBe(true);
    expect(isCorrect(question, 1)).toBe(false);
  });

  it('matches boolean answers for true/false', () => {
    const question = q({ id: 'b', type: 'true_false', answer: false });
    expect(isCorrect(question, false)).toBe(true);
    expect(isCorrect(question, true)).toBe(false);
  });

  it('matches string answers leniently', () => {
    const question = q({ id: 'c', type: 'fill_in_the_blank', answer: 'alt' });
    expect(isCorrect(question, '  ALT ')).toBe(true);
    expect(isCorrect(question, 'src')).toBe(false);
  });

  it('treats a missing response as incorrect', () => {
    const question = q({ id: 'd', type: 'multiple_choice', answer: 0 });
    expect(isCorrect(question, undefined)).toBe(false);
  });
});

describe('gradeQuiz', () => {
  const questions: Question[] = [
    q({ id: 'q1', type: 'multiple_choice', answer: 1 }),
    q({ id: 'q2', type: 'true_false', answer: true }),
    q({ id: 'q3', type: 'fill_in_the_blank', answer: 'const' }),
  ];

  it('scores and flags the passing threshold', () => {
    const result = gradeQuiz(questions, { q1: 1, q2: true, q3: 'const' });
    expect(result.correct).toBe(3);
    expect(result.percent).toBe(100);
    expect(result.passed).toBe(true);
    expect(result.incorrectQuestionIds).toEqual([]);
  });

  it('reports incorrect questions and fails below threshold', () => {
    const result = gradeQuiz(questions, { q1: 0, q2: false, q3: 'let' });
    expect(result.correct).toBe(0);
    expect(result.percent).toBe(0);
    expect(result.passed).toBe(false);
    expect(result.incorrectQuestionIds).toEqual(['q1', 'q2', 'q3']);
  });

  it('handles an empty quiz safely', () => {
    const result = gradeQuiz([], {});
    expect(result.total).toBe(0);
    expect(result.percent).toBe(0);
    expect(result.passed).toBe(false);
  });
});
