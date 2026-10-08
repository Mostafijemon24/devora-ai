import type { Question } from './curriculum';

/** A learner's answer to a single question. */
export type QuestionResponse = number | string | boolean;

/** Quizzes pass at this percentage or above (Section 7). */
export const QUIZ_PASS_THRESHOLD = 70;

/** Normalizes free-text answers so trivial differences don't fail a learner. */
export function normalizeText(value: string): string {
  return value.trim().toLowerCase().replace(/\s+/g, ' ');
}

/** True when `response` correctly answers `question`. */
export function isCorrect(question: Question, response: QuestionResponse | undefined): boolean {
  if (response === undefined || response === null) return false;
  const { answer } = question;

  if (typeof answer === 'boolean') {
    return response === answer;
  }
  if (typeof answer === 'number') {
    return Number(response) === answer;
  }
  // String answer (fill_in_the_blank etc.) — compare leniently.
  return normalizeText(String(response)) === normalizeText(answer);
}

export interface GradedAnswer {
  questionId: string;
  response: QuestionResponse | undefined;
  correct: boolean;
}

export interface QuizResult {
  correct: number;
  total: number;
  percent: number;
  passed: boolean;
  answers: GradedAnswer[];
  /** IDs of questions answered incorrectly (for mentor context / review). */
  incorrectQuestionIds: string[];
}

/** Grades a full set of responses against a quiz's questions. */
export function gradeQuiz(
  questions: readonly Question[],
  responses: Record<string, QuestionResponse | undefined>,
): QuizResult {
  const answers: GradedAnswer[] = questions.map((q) => ({
    questionId: q.id,
    response: responses[q.id],
    correct: isCorrect(q, responses[q.id]),
  }));

  const correct = answers.filter((a) => a.correct).length;
  const total = questions.length;
  const percent = total === 0 ? 0 : Math.round((correct / total) * 100);

  return {
    correct,
    total,
    percent,
    passed: total > 0 && percent >= QUIZ_PASS_THRESHOLD,
    answers,
    incorrectQuestionIds: answers.filter((a) => !a.correct).map((a) => a.questionId),
  };
}
