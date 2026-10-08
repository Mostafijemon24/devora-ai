import type { Exercise } from './curriculum';
import { normalizeText } from './quiz';

/**
 * Normalizes code for a reference comparison.
 *
 * NOTE: Devora does not execute learner code yet (no sandbox) — checking is a
 * lenient structural match against the reference solution: comments and all
 * whitespace are stripped so formatting/indentation never fails a learner.
 * Real execution-based grading is a later phase.
 */
export function normalizeCode(code: string): string {
  return code
    .replace(/\/\*[\s\S]*?\*\//g, '') // block comments
    .replace(/\/\/.*$/gm, '') // line comments
    .replace(/\s+/g, '') // all whitespace
    .replace(/;+$/g, '') // trailing semicolons
    .trim();
}

/** True when a submission matches the exercise's reference solution. */
export function checkExercise(exercise: Exercise, submission: string): boolean {
  if (submission.trim() === '') return false;
  if (exercise.type === 'coding' || exercise.type === 'fix_the_bug') {
    return normalizeCode(submission) === normalizeCode(exercise.solution);
  }
  // predict_output / fill_in_the_blank — plain text comparison.
  return normalizeText(submission) === normalizeText(exercise.solution);
}

/** How many hints remain unrevealed given how many have already been shown. */
export function remainingHints(exercise: Exercise, revealed: number): number {
  return Math.max(0, exercise.hints.length - revealed);
}
