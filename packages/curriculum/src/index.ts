import type { Exercise, Lesson, Module, Quiz } from '@devora/shared';
import { LEVELS, SKILLS, TOTAL_LEVELS, type LevelMeta } from './levels';
export { PROJECTS, getProjectBySlug, getProjectById } from './projects';
import { foundationsLessons, foundationsQuizzes } from './lessons/foundations';
import { htmlExercises, htmlLessons, htmlQuizzes } from './lessons/html';
import { cssExercises, cssLessons, cssQuizzes } from './lessons/css';
import { responsiveLessons, responsiveQuizzes } from './lessons/responsive';
import { tailwindExercises, tailwindLessons, tailwindQuizzes } from './lessons/tailwind';
import {
  javascriptExercises,
  javascriptLessons,
  javascriptQuizzes,
} from './lessons/javascript';

export { LEVELS, SKILLS, TOTAL_LEVELS };
export type { LevelMeta };
export { generateRoadmap } from './roadmap';

/** Build the canonical Module list from the level roadmap. */
export const MODULES: Module[] = LEVELS.map((level, index) => ({
  id: level.slug,
  level: level.level,
  slug: level.slug,
  skillId: level.skillId,
  title: level.title,
  summary: level.summary,
  order: index,
  difficulty: level.difficulty,
  estimatedMinutes: level.estimatedMinutes,
  // Each level requires the previous one (the first unlocks by default).
  prerequisites: index === 0 ? [] : [LEVELS[index - 1]!.slug],
}));

/** All authored lessons currently seeded (Levels 0–5). */
export const LESSONS: Lesson[] = [
  ...foundationsLessons,
  ...htmlLessons,
  ...cssLessons,
  ...responsiveLessons,
  ...tailwindLessons,
  ...javascriptLessons,
];

export const EXERCISES: Exercise[] = [
  ...htmlExercises,
  ...cssExercises,
  ...tailwindExercises,
  ...javascriptExercises,
];

export const QUIZZES: Quiz[] = [
  ...foundationsQuizzes,
  ...htmlQuizzes,
  ...cssQuizzes,
  ...responsiveQuizzes,
  ...tailwindQuizzes,
  ...javascriptQuizzes,
];

export function getModuleBySlug(slug: string): Module | undefined {
  return MODULES.find((m) => m.slug === slug);
}

export function getLessonsForModule(moduleId: string): Lesson[] {
  return LESSONS.filter((l) => l.moduleId === moduleId).sort((a, b) => a.order - b.order);
}

export function getLessonBySlug(slug: string): Lesson | undefined {
  return LESSONS.find((l) => l.slug === slug);
}

export function getLessonById(id: string): Lesson | undefined {
  return LESSONS.find((l) => l.id === id);
}

export function getExercisesByType(type: Exercise['type']): Exercise[] {
  return EXERCISES.filter((e) => e.type === type);
}

export function getExercise(id: string): Exercise | undefined {
  return EXERCISES.find((e) => e.id === id);
}

export function getQuiz(id: string): Quiz | undefined {
  return QUIZZES.find((q) => q.id === id);
}

export function getModulesForSkill(skillId: string): Module[] {
  return MODULES.filter((m) => m.skillId === skillId);
}
