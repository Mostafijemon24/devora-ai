import { MODULES, PROJECTS, getLessonsForModule } from '@devora/curriculum';
import { describe, expect, it } from 'vitest';
import {
  type CompletedMap,
  isModuleUnlocked,
  isProjectUnlocked,
  lessonsCompletedToday,
  moduleProgress,
  nextIncompleteLesson,
  nextLessonInModule,
  projectProgress,
  skillMastery,
  weakestSkill,
} from '@/lib/progress';

const orderedModules = [...MODULES].sort((a, b) => a.order - b.order);
const firstModule = orderedModules[0]!;
const secondModule = orderedModules[1]!;

/** Marks every lesson in a module complete, timestamped now. */
function completeModule(moduleId: string, into: CompletedMap = {}): CompletedMap {
  for (const lesson of getLessonsForModule(moduleId)) {
    into[lesson.id] = { completedAt: new Date().toISOString() };
  }
  return into;
}

describe('moduleProgress', () => {
  it('is empty with no completions', () => {
    const p = moduleProgress(firstModule.id, {});
    expect(p.completed).toBe(0);
    expect(p.done).toBe(false);
  });

  it('reaches 100% when all lessons are complete', () => {
    const completed = completeModule(firstModule.id);
    const p = moduleProgress(firstModule.id, completed);
    expect(p.percent).toBe(100);
    expect(p.done).toBe(true);
    expect(p.completed).toBe(p.total);
  });
});

describe('isModuleUnlocked', () => {
  it('unlocks the first module by default', () => {
    expect(isModuleUnlocked(firstModule, {})).toBe(true);
  });

  it('locks the second module until the first is complete', () => {
    expect(isModuleUnlocked(secondModule, {})).toBe(false);
    const completed = completeModule(firstModule.id);
    expect(isModuleUnlocked(secondModule, completed)).toBe(true);
  });
});

describe('nextIncompleteLesson', () => {
  it('returns the first lesson when nothing is done', () => {
    const next = nextIncompleteLesson({});
    const firstLesson = getLessonsForModule(firstModule.id)[0];
    expect(next?.id).toBe(firstLesson?.id);
  });

  it('advances within a module', () => {
    const lessons = getLessonsForModule(firstModule.id);
    if (lessons.length < 2) return; // module has a single lesson
    const completed: CompletedMap = { [lessons[0]!.id]: { completedAt: new Date().toISOString() } };
    const next = nextIncompleteLesson(completed);
    expect(next?.id).toBe(lessons[1]!.id);
  });
});

describe('nextLessonInModule', () => {
  it('returns undefined after the last lesson', () => {
    const lessons = getLessonsForModule(firstModule.id);
    const last = lessons[lessons.length - 1]!;
    expect(nextLessonInModule(last)).toBeUndefined();
  });
});

describe('skillMastery & weakestSkill', () => {
  it('reports partial mastery for a half-completed skill', () => {
    const completed = completeModule(firstModule.id);
    const mastery = skillMastery(firstModule.skillId, completed);
    expect(mastery.completed).toBeGreaterThan(0);
  });

  it('weakestSkill surfaces an incomplete skill (0% counts as weak)', () => {
    const weakAtZero = weakestSkill({});
    expect(weakAtZero).toBeDefined();
    expect(weakAtZero!.percent).toBe(0);

    const lessons = getLessonsForModule(firstModule.id);
    if (lessons.length < 2) return;
    const partial: CompletedMap = { [lessons[0]!.id]: { completedAt: new Date().toISOString() } };
    const weak = weakestSkill(partial);
    expect(weak).toBeDefined();
    expect(weak!.percent).toBeLessThan(100);
  });
});

describe('lessonsCompletedToday', () => {
  it('counts only today', () => {
    const completed: CompletedMap = {
      a: { completedAt: new Date().toISOString() },
      b: { completedAt: '2000-01-01T00:00:00.000Z' },
    };
    expect(lessonsCompletedToday(completed)).toBe(1);
  });
});

describe('projects', () => {
  const project = PROJECTS[0]!;

  it('projectProgress is 0 with no record and 100 when all steps done', () => {
    expect(projectProgress(project, undefined).percent).toBe(0);
    const steps: Record<string, true> = {};
    for (const s of project.steps) steps[s.id] = true;
    const full = projectProgress(project, { steps, completedAt: null });
    expect(full.done).toBe(true);
    expect(full.percent).toBe(100);
  });

  it('isProjectUnlocked respects prerequisites', () => {
    const unlocked = isProjectUnlocked(project, {});
    // Project with no prerequisites unlocks immediately; otherwise locked initially.
    expect(unlocked).toBe(project.prerequisites.length === 0);
  });
});
