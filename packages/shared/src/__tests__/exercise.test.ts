import { describe, expect, it } from 'vitest';
import type { Exercise } from '../curriculum';
import { checkExercise, normalizeCode, remainingHints } from '../exercise';

function ex(partial: Partial<Exercise> & Pick<Exercise, 'type' | 'solution'>): Exercise {
  return {
    id: 'x',
    lessonId: 'l',
    prompt: { bn: '', en: '' },
    starterCode: '',
    hints: [],
    difficulty: 'easy',
    ...partial,
  } as Exercise;
}

describe('normalizeCode', () => {
  it('ignores whitespace, comments and trailing semicolons', () => {
    expect(normalizeCode('const x = 1; // set x')).toBe('constx=1');
    expect(normalizeCode('const  x=1 ;')).toBe('constx=1');
    expect(normalizeCode('/* a */ const x = 1')).toBe('constx=1');
  });
});

describe('checkExercise', () => {
  it('accepts code that matches the reference regardless of formatting', () => {
    const exercise = ex({
      type: 'coding',
      solution: 'const greet = (name) => `Hello, ${name}!`;',
    });
    expect(checkExercise(exercise, 'const greet=(name)=>`Hello, ${name}!`')).toBe(true);
    expect(checkExercise(exercise, 'const greet = (n) => n')).toBe(false);
  });

  it('compares output/text answers leniently', () => {
    const exercise = ex({ type: 'predict_output', solution: 'false' });
    expect(checkExercise(exercise, '  FALSE ')).toBe(true);
    expect(checkExercise(exercise, 'true')).toBe(false);
  });

  it('treats an empty submission as incorrect', () => {
    const exercise = ex({ type: 'coding', solution: 'x' });
    expect(checkExercise(exercise, '   ')).toBe(false);
  });
});

describe('remainingHints', () => {
  it('counts unrevealed hints without going negative', () => {
    const exercise = ex({
      type: 'coding',
      solution: 'x',
      hints: [
        { bn: 'a', en: 'a' },
        { bn: 'b', en: 'b' },
      ],
    });
    expect(remainingHints(exercise, 0)).toBe(2);
    expect(remainingHints(exercise, 1)).toBe(1);
    expect(remainingHints(exercise, 5)).toBe(0);
  });
});
