import {
  LESSONS,
  MODULES,
  SKILLS,
  getLessonsForModule,
  getModuleBySlug,
} from '@devora/curriculum';
import type { Lesson, Module, Project } from '@devora/shared';
import { masteryPercent } from '@devora/shared';
import type { ProjectRecord } from '@/stores/progress-store';

export type CompletedMap = Record<string, { completedAt: string }>;

/** Local YYYY-MM-DD for a date (defaults to now). */
export function isoDate(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export interface ModuleProgress {
  completed: number;
  total: number;
  percent: number;
  done: boolean;
}

export function moduleProgress(moduleId: string, completed: CompletedMap): ModuleProgress {
  const lessons = getLessonsForModule(moduleId);
  const total = lessons.length;
  const doneCount = lessons.filter((l) => completed[l.id]).length;
  return {
    completed: doneCount,
    total,
    percent: masteryPercent(doneCount, total),
    done: total > 0 && doneCount === total,
  };
}

/** A module is unlocked when all its prerequisite modules are fully completed. */
export function isModuleUnlocked(mod: Module, completed: CompletedMap): boolean {
  if (mod.prerequisites.length === 0) return true;
  return mod.prerequisites.every((slug) => {
    const prereq = getModuleBySlug(slug);
    if (!prereq) return true;
    const p = moduleProgress(prereq.id, completed);
    // If a prerequisite has no authored lessons yet, don't hard-block the learner.
    return p.total === 0 ? true : p.done;
  });
}

/** Skill mastery = completed lessons across all of a skill's modules. */
export function skillMastery(skillId: string, completed: CompletedMap): ModuleProgress {
  const mods = MODULES.filter((m) => m.skillId === skillId);
  let total = 0;
  let done = 0;
  for (const m of mods) {
    const lessons = getLessonsForModule(m.id);
    total += lessons.length;
    done += lessons.filter((l) => completed[l.id]).length;
  }
  return { completed: done, total, percent: masteryPercent(done, total), done: total > 0 && done === total };
}

/** First not-yet-completed lesson in curriculum order, within unlocked modules. */
export function nextIncompleteLesson(completed: CompletedMap): Lesson | undefined {
  const orderedModules = [...MODULES].sort((a, b) => a.order - b.order);
  for (const mod of orderedModules) {
    if (!isModuleUnlocked(mod, completed)) continue;
    const lessons = getLessonsForModule(mod.id);
    const next = lessons.find((l) => !completed[l.id]);
    if (next) return next;
  }
  return undefined;
}

/** The next lesson within the same module, or undefined if it was the last. */
export function nextLessonInModule(lesson: Lesson): Lesson | undefined {
  const lessons = getLessonsForModule(lesson.moduleId);
  const idx = lessons.findIndex((l) => l.id === lesson.id);
  return idx >= 0 ? lessons[idx + 1] : undefined;
}

/** Skill with the lowest (non-zero, incomplete) mastery — the "weak area". */
export function weakestSkill(completed: CompletedMap) {
  let weakest: { skillId: string; percent: number } | undefined;
  for (const skill of SKILLS) {
    const m = skillMastery(skill.id, completed);
    if (m.total === 0 || m.percent >= 100) continue;
    if (!weakest || m.percent < weakest.percent) {
      weakest = { skillId: skill.id, percent: m.percent };
    }
  }
  return weakest;
}

/** Number of lessons completed today (for the daily goal ring). */
export function lessonsCompletedToday(completed: CompletedMap): number {
  const today = isoDate();
  return Object.values(completed).filter((c) => isoDate(new Date(c.completedAt)) === today).length;
}

export const TOTAL_LESSONS = LESSONS.length;

/** Progress across a project's build steps. */
export function projectProgress(project: Project, record: ProjectRecord | undefined): ModuleProgress {
  const total = project.steps.length;
  const done = record ? project.steps.filter((s) => record.steps[s.id]).length : 0;
  return {
    completed: done,
    total,
    percent: masteryPercent(done, total),
    done: total > 0 && done === total,
  };
}

/** A project unlocks when its prerequisite modules are fully completed. */
export function isProjectUnlocked(project: Project, completed: CompletedMap): boolean {
  if (project.prerequisites.length === 0) return true;
  return project.prerequisites.every((slug) => {
    const prereq = getModuleBySlug(slug);
    if (!prereq) return true;
    const p = moduleProgress(prereq.id, completed);
    return p.total === 0 ? true : p.done;
  });
}
