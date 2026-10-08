import { z } from 'zod';
import { LocalizedTextSchema } from './language';

export const DifficultySchema = z.enum(['beginner', 'easy', 'medium', 'hard', 'expert']);
export type Difficulty = z.infer<typeof DifficultySchema>;

/** A top-level curriculum skill track (JavaScript, React, etc.). */
export const SkillSchema = z.object({
  id: z.string(),
  slug: z.string(),
  name: LocalizedTextSchema,
});
export type Skill = z.infer<typeof SkillSchema>;

/**
 * A Module maps to a curriculum LEVEL section (Section 6).
 * `level` is the numeric level (0..31).
 */
export const ModuleSchema = z.object({
  id: z.string(),
  level: z.number().int().min(0).max(40),
  slug: z.string(),
  skillId: z.string(),
  title: LocalizedTextSchema,
  summary: LocalizedTextSchema,
  order: z.number().int().nonnegative(),
  difficulty: DifficultySchema,
  estimatedMinutes: z.number().int().positive(),
  /** Module slugs that must be completed before this unlocks. */
  prerequisites: z.array(z.string()).default([]),
});
export type Module = z.infer<typeof ModuleSchema>;

/**
 * Every lesson follows the 13-step teaching structure (Section 5).
 * Content is localized (bn + en) and authored naturally.
 */
export const LessonContentSchema = z.object({
  /** 1. What is it? */
  definition: LocalizedTextSchema,
  /** 2. Why do we need it? */
  motivation: LocalizedTextSchema,
  /** 3. Simple real-world analogy */
  analogy: LocalizedTextSchema,
  /** 4. Syntax */
  syntax: z.string().optional(),
  /** 5. Basic example (code) */
  basicExample: z.string().optional(),
  /** 6. Practical example (code) */
  practicalExample: z.string().optional(),
  /** 7. Common mistakes */
  commonMistakes: z.array(LocalizedTextSchema).default([]),
});
export type LessonContent = z.infer<typeof LessonContentSchema>;

export const LessonSchema = z.object({
  id: z.string(),
  moduleId: z.string(),
  slug: z.string(),
  title: LocalizedTextSchema,
  order: z.number().int().nonnegative(),
  difficulty: DifficultySchema,
  estimatedMinutes: z.number().int().positive(),
  content: LessonContentSchema,
  exerciseIds: z.array(z.string()).default([]),
  quizId: z.string().optional(),
});
export type Lesson = z.infer<typeof LessonSchema>;

export const ExerciseTypeSchema = z.enum([
  'coding',
  'fix_the_bug',
  'predict_output',
  'fill_in_the_blank',
]);
export type ExerciseType = z.infer<typeof ExerciseTypeSchema>;

export const ExerciseSchema = z.object({
  id: z.string(),
  lessonId: z.string(),
  type: ExerciseTypeSchema,
  prompt: LocalizedTextSchema,
  starterCode: z.string().default(''),
  solution: z.string(),
  /** Hint ladder (Section 8): revealed progressively. */
  hints: z.array(LocalizedTextSchema).default([]),
  difficulty: DifficultySchema,
});
export type Exercise = z.infer<typeof ExerciseSchema>;

export const QuestionTypeSchema = z.enum([
  'multiple_choice',
  'true_false',
  'code_output',
  'find_the_bug',
  'fill_in_the_blank',
  'predict_output',
]);
export type QuestionType = z.infer<typeof QuestionTypeSchema>;

export const QuestionSchema = z.object({
  id: z.string(),
  type: QuestionTypeSchema,
  prompt: LocalizedTextSchema,
  code: z.string().optional(),
  options: z.array(LocalizedTextSchema).default([]),
  /** Index into `options` for choice-based, or raw string for input-based. */
  answer: z.union([z.number().int(), z.string(), z.boolean()]),
  explanation: LocalizedTextSchema,
  difficulty: DifficultySchema,
});
export type Question = z.infer<typeof QuestionSchema>;

export const QuizSchema = z.object({
  id: z.string(),
  lessonId: z.string(),
  questions: z.array(QuestionSchema),
});
export type Quiz = z.infer<typeof QuizSchema>;
