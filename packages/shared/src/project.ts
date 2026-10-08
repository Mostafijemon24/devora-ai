import { z } from 'zod';
import { DifficultySchema } from './curriculum';
import { LocalizedTextSchema } from './language';

/**
 * A guided build step / milestone of a project (Section 9 — project-based
 * learning). Each step has a localized goal plus a concrete checklist the
 * learner ticks off as they build.
 */
export const ProjectStepSchema = z.object({
  id: z.string(),
  title: LocalizedTextSchema,
  description: LocalizedTextSchema,
  /** Concrete, tickable acceptance criteria for this step. */
  checklist: z.array(LocalizedTextSchema).default([]),
  /** Optional starter / reference snippet for the step. */
  snippet: z.string().optional(),
});
export type ProjectStep = z.infer<typeof ProjectStepSchema>;

export const ProjectSchema = z.object({
  id: z.string(),
  slug: z.string(),
  skillId: z.string(),
  /** Minimum curriculum level this project belongs to. */
  level: z.number().int().min(0).max(40),
  title: LocalizedTextSchema,
  summary: LocalizedTextSchema,
  difficulty: DifficultySchema,
  estimatedMinutes: z.number().int().positive(),
  /** Module slugs that must be completed before this unlocks. */
  prerequisites: z.array(z.string()).default([]),
  /** Technologies the learner will use (e.g. "HTML", "Flexbox"). */
  techTags: z.array(z.string()).default([]),
  /** What a finished project must do/have. */
  requirements: z.array(LocalizedTextSchema).default([]),
  /** Ordered build milestones. */
  steps: z.array(ProjectStepSchema),
  /** Encouraging tips (shown as Project Mentor nudges). */
  tips: z.array(LocalizedTextSchema).default([]),
});
export type Project = z.infer<typeof ProjectSchema>;
