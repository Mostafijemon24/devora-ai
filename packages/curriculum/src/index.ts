import type { Exercise, Lesson, Module, Quiz } from '@devora/shared';
import { LEVELS, SKILLS, TOTAL_LEVELS, type LevelMeta } from './levels';
import { PROJECTS as PROJECTS_DATA } from './projects';
import {
  computeStats,
  validateCurriculum as validateCurriculumData,
  type ContentIssue,
  type ContentStats,
  type CurriculumData,
} from './validate';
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
import { domExercises, domLessons, domQuizzes } from './lessons/dom';
import { asyncExercises, asyncLessons, asyncQuizzes } from './lessons/async';
import { restExercises, restLessons, restQuizzes } from './lessons/rest';
import { debuggingExercises, debuggingLessons, debuggingQuizzes } from './lessons/debugging';
import { gitGithubExercises, gitGithubLessons, gitGithubQuizzes } from './lessons/git-github';
import { typescriptExercises, typescriptLessons, typescriptQuizzes } from './lessons/typescript';
import { reactExercises, reactLessons, reactQuizzes } from './lessons/react';
import { reactHooksExercises, reactHooksLessons, reactHooksQuizzes } from './lessons/react-hooks';
import {
  reactArchitectureExercises,
  reactArchitectureLessons,
  reactArchitectureQuizzes,
} from './lessons/react-architecture';
import { routingExercises, routingLessons, routingQuizzes } from './lessons/routing';
import { formsExercises, formsLessons, formsQuizzes } from './lessons/forms';
import {
  stateManagementExercises,
  stateManagementLessons,
  stateManagementQuizzes,
} from './lessons/state-management';
import {
  serverStateExercises,
  serverStateLessons,
  serverStateQuizzes,
} from './lessons/server-state';
import {
  authenticationExercises,
  authenticationLessons,
  authenticationQuizzes,
} from './lessons/authentication';
import { backendExercises, backendLessons, backendQuizzes } from './lessons/backend';
import { databaseExercises, databaseLessons, databaseQuizzes } from './lessons/database';
import {
  fullstackArchitectureExercises,
  fullstackArchitectureLessons,
  fullstackArchitectureQuizzes,
} from './lessons/fullstack-architecture';
import { testingExercises, testingLessons, testingQuizzes } from './lessons/testing';
import {
  performanceExercises,
  performanceLessons,
  performanceQuizzes,
} from './lessons/performance';
import { securityExercises, securityLessons, securityQuizzes } from './lessons/security';
import { nextjsExercises, nextjsLessons, nextjsQuizzes } from './lessons/nextjs';
import {
  mobileDevelopmentExercises,
  mobileDevelopmentLessons,
  mobileDevelopmentQuizzes,
} from './lessons/mobile-development';
import {
  mobileNavigationExercises,
  mobileNavigationLessons,
  mobileNavigationQuizzes,
} from './lessons/mobile-navigation';
import {
  nativeFeaturesExercises,
  nativeFeaturesLessons,
  nativeFeaturesQuizzes,
} from './lessons/native-features';
import {
  mobileStorageExercises,
  mobileStorageLessons,
  mobileStorageQuizzes,
} from './lessons/mobile-storage';
import {
  mobileProductionExercises,
  mobileProductionLessons,
  mobileProductionQuizzes,
} from './lessons/mobile-production';

export { LEVELS, SKILLS, TOTAL_LEVELS };
export type { LevelMeta };
export { generateRoadmap } from './roadmap';
export {
  validateCurriculum as validateCurriculumData,
  computeStats,
} from './validate';
export type {
  ContentIssue,
  ContentStats,
  CurriculumData,
  IssueSeverity,
  LevelStat,
} from './validate';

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

/** All authored lessons currently seeded (Levels 0–31). */
export const LESSONS: Lesson[] = [
  ...foundationsLessons,
  ...htmlLessons,
  ...cssLessons,
  ...responsiveLessons,
  ...tailwindLessons,
  ...javascriptLessons,
  ...domLessons,
  ...asyncLessons,
  ...restLessons,
  ...debuggingLessons,
  ...gitGithubLessons,
  ...typescriptLessons,
  ...reactLessons,
  ...reactHooksLessons,
  ...reactArchitectureLessons,
  ...routingLessons,
  ...formsLessons,
  ...stateManagementLessons,
  ...serverStateLessons,
  ...authenticationLessons,
  ...backendLessons,
  ...databaseLessons,
  ...fullstackArchitectureLessons,
  ...testingLessons,
  ...performanceLessons,
  ...securityLessons,
  ...nextjsLessons,
  ...mobileDevelopmentLessons,
  ...mobileNavigationLessons,
  ...nativeFeaturesLessons,
  ...mobileStorageLessons,
  ...mobileProductionLessons,
];

export const EXERCISES: Exercise[] = [
  ...htmlExercises,
  ...cssExercises,
  ...tailwindExercises,
  ...javascriptExercises,
  ...domExercises,
  ...asyncExercises,
  ...restExercises,
  ...debuggingExercises,
  ...gitGithubExercises,
  ...typescriptExercises,
  ...reactExercises,
  ...reactHooksExercises,
  ...reactArchitectureExercises,
  ...routingExercises,
  ...formsExercises,
  ...stateManagementExercises,
  ...serverStateExercises,
  ...authenticationExercises,
  ...backendExercises,
  ...databaseExercises,
  ...fullstackArchitectureExercises,
  ...testingExercises,
  ...performanceExercises,
  ...securityExercises,
  ...nextjsExercises,
  ...mobileDevelopmentExercises,
  ...mobileNavigationExercises,
  ...nativeFeaturesExercises,
  ...mobileStorageExercises,
  ...mobileProductionExercises,
];

export const QUIZZES: Quiz[] = [
  ...foundationsQuizzes,
  ...htmlQuizzes,
  ...cssQuizzes,
  ...responsiveQuizzes,
  ...tailwindQuizzes,
  ...javascriptQuizzes,
  ...domQuizzes,
  ...asyncQuizzes,
  ...restQuizzes,
  ...debuggingQuizzes,
  ...gitGithubQuizzes,
  ...typescriptQuizzes,
  ...reactQuizzes,
  ...reactHooksQuizzes,
  ...reactArchitectureQuizzes,
  ...routingQuizzes,
  ...formsQuizzes,
  ...stateManagementQuizzes,
  ...serverStateQuizzes,
  ...authenticationQuizzes,
  ...backendQuizzes,
  ...databaseQuizzes,
  ...fullstackArchitectureQuizzes,
  ...testingQuizzes,
  ...performanceQuizzes,
  ...securityQuizzes,
  ...nextjsQuizzes,
  ...mobileDevelopmentQuizzes,
  ...mobileNavigationQuizzes,
  ...nativeFeaturesQuizzes,
  ...mobileStorageQuizzes,
  ...mobileProductionQuizzes,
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

/** Assembles the full authored curriculum for validation/stats tooling. */
export function getCurriculumData(): CurriculumData {
  return {
    skills: SKILLS,
    modules: MODULES,
    lessons: LESSONS,
    exercises: EXERCISES,
    quizzes: QUIZZES,
    projects: PROJECTS_DATA,
  };
}

/** Validates the live authored curriculum (Section 36 content integrity). */
export function validateCurriculum(): ContentIssue[] {
  return validateCurriculumData(getCurriculumData());
}

/** Inventory stats for the admin content dashboard. */
export function curriculumStats(): ContentStats {
  return computeStats(getCurriculumData());
}
