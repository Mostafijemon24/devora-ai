import type { Exercise, Lesson, LocalizedText, Module, Project, Quiz, Skill } from '@devora/shared';

/**
 * Content integrity tooling for the admin/content-management system (Section 36).
 *
 * This is the backendless, read-only slice of admin: it validates the authored
 * curriculum (the source of truth in this package) for referential integrity and
 * bilingual completeness, and computes inventory stats. A DB-backed authoring UI
 * arrives with the backend; until then these pure checks guard content quality
 * and power the in-app internal Admin screen.
 */

export type IssueSeverity = 'error' | 'warning';

export interface ContentIssue {
  severity: IssueSeverity;
  /** Stable machine code, e.g. 'DUPLICATE_ID' or 'MISSING_TRANSLATION'. */
  code: string;
  message: string;
  /** What the issue points at, e.g. 'lesson:html-intro'. */
  ref: string;
}

export interface CurriculumData {
  skills: Skill[];
  modules: Module[];
  lessons: Lesson[];
  exercises: Exercise[];
  quizzes: Quiz[];
  projects: Project[];
}

export interface LevelStat {
  level: number;
  slug: string;
  lessons: number;
  exercises: number;
  quizzes: number;
}

export interface ContentStats {
  skills: number;
  modules: number;
  lessons: number;
  exercises: number;
  quizzes: number;
  questions: number;
  projects: number;
  byLevel: LevelStat[];
}

/** True when a LocalizedText is missing either language. */
function missingLanguages(text: LocalizedText | undefined): ('bn' | 'en')[] {
  if (!text) return ['bn', 'en'];
  const missing: ('bn' | 'en')[] = [];
  if (!text.bn || text.bn.trim().length === 0) missing.push('bn');
  if (!text.en || text.en.trim().length === 0) missing.push('en');
  return missing;
}

/** Collects duplicate values from a list of keys. */
function findDuplicates(values: string[]): string[] {
  const seen = new Set<string>();
  const dupes = new Set<string>();
  for (const value of values) {
    if (seen.has(value)) dupes.add(value);
    seen.add(value);
  }
  return [...dupes];
}

/**
 * Validates referential integrity and bilingual completeness of the curriculum.
 * Returns an empty array when the content is healthy.
 */
export function validateCurriculum(data: CurriculumData): ContentIssue[] {
  const issues: ContentIssue[] = [];
  const add = (severity: IssueSeverity, code: string, ref: string, message: string) =>
    issues.push({ severity, code, ref, message });

  const { skills, modules, lessons, exercises, quizzes, projects } = data;

  // 1. Unique IDs within each collection.
  const collections: [string, { id: string }[]][] = [
    ['skill', skills],
    ['module', modules],
    ['lesson', lessons],
    ['exercise', exercises],
    ['quiz', quizzes],
    ['project', projects],
  ];
  for (const [kind, list] of collections) {
    for (const id of findDuplicates(list.map((item) => item.id))) {
      add('error', 'DUPLICATE_ID', `${kind}:${id}`, `Duplicate ${kind} id "${id}"`);
    }
  }

  // Lookup sets for reference checks.
  const skillIds = new Set(skills.map((s) => s.id));
  const moduleIds = new Set(modules.map((m) => m.id));
  const moduleSlugs = new Set(modules.map((m) => m.slug));
  const lessonIds = new Set(lessons.map((l) => l.id));
  const exerciseIds = new Set(exercises.map((e) => e.id));
  const quizIds = new Set(quizzes.map((q) => q.id));

  // 2. Module integrity.
  for (const m of modules) {
    if (!skillIds.has(m.skillId)) {
      add('error', 'BAD_SKILL_REF', `module:${m.slug}`, `Module references unknown skill "${m.skillId}"`);
    }
    for (const prereq of m.prerequisites) {
      if (!moduleSlugs.has(prereq)) {
        add('error', 'BAD_PREREQUISITE', `module:${m.slug}`, `Prerequisite "${prereq}" does not exist`);
      }
    }
    for (const lang of missingLanguages(m.title)) {
      add('warning', 'MISSING_TRANSLATION', `module:${m.slug}`, `Title missing ${lang} text`);
    }
    for (const lang of missingLanguages(m.summary)) {
      add('warning', 'MISSING_TRANSLATION', `module:${m.slug}`, `Summary missing ${lang} text`);
    }
  }

  // 3. Lesson integrity.
  for (const l of lessons) {
    if (!moduleIds.has(l.moduleId)) {
      add('error', 'BAD_MODULE_REF', `lesson:${l.slug}`, `Lesson references unknown module "${l.moduleId}"`);
    }
    if (l.quizId && !quizIds.has(l.quizId)) {
      add('error', 'BAD_QUIZ_REF', `lesson:${l.slug}`, `Lesson references unknown quiz "${l.quizId}"`);
    }
    for (const exId of l.exerciseIds) {
      if (!exerciseIds.has(exId)) {
        add('error', 'BAD_EXERCISE_REF', `lesson:${l.slug}`, `Lesson references unknown exercise "${exId}"`);
      }
    }
    for (const lang of missingLanguages(l.title)) {
      add('warning', 'MISSING_TRANSLATION', `lesson:${l.slug}`, `Title missing ${lang} text`);
    }
    for (const lang of missingLanguages(l.content.definition)) {
      add('warning', 'MISSING_TRANSLATION', `lesson:${l.slug}`, `Definition missing ${lang} text`);
    }
  }

  // 4. Exercise integrity.
  for (const e of exercises) {
    if (!lessonIds.has(e.lessonId)) {
      add('error', 'BAD_LESSON_REF', `exercise:${e.id}`, `Exercise references unknown lesson "${e.lessonId}"`);
    }
    if (!e.solution || e.solution.trim().length === 0) {
      add('error', 'EMPTY_SOLUTION', `exercise:${e.id}`, 'Exercise has no solution');
    }
    for (const lang of missingLanguages(e.prompt)) {
      add('warning', 'MISSING_TRANSLATION', `exercise:${e.id}`, `Prompt missing ${lang} text`);
    }
  }

  // 5. Quiz + question integrity.
  for (const q of quizzes) {
    if (!lessonIds.has(q.lessonId)) {
      add('error', 'BAD_LESSON_REF', `quiz:${q.id}`, `Quiz references unknown lesson "${q.lessonId}"`);
    }
    if (q.questions.length === 0) {
      add('error', 'EMPTY_QUIZ', `quiz:${q.id}`, 'Quiz has no questions');
    }
    for (const question of q.questions) {
      const ref = `quiz:${q.id}:${question.id}`;
      const choiceBased = question.type === 'multiple_choice';
      if (choiceBased) {
        if (question.options.length < 2) {
          add('error', 'TOO_FEW_OPTIONS', ref, 'Multiple-choice question needs at least 2 options');
        }
        if (typeof question.answer !== 'number' || question.answer < 0 || question.answer >= question.options.length) {
          add('error', 'BAD_ANSWER_INDEX', ref, 'Answer index is out of range');
        }
      } else if (question.type === 'true_false') {
        if (typeof question.answer !== 'boolean') {
          add('error', 'BAD_ANSWER_TYPE', ref, 'True/false question needs a boolean answer');
        }
      } else if (typeof question.answer === 'string' && question.answer.trim().length === 0) {
        add('error', 'EMPTY_ANSWER', ref, 'Question answer is empty');
      }
      for (const lang of missingLanguages(question.explanation)) {
        add('warning', 'MISSING_TRANSLATION', ref, `Explanation missing ${lang} text`);
      }
    }
  }

  // 6. Project integrity.
  for (const p of projects) {
    if (p.steps.length === 0) {
      add('error', 'EMPTY_PROJECT', `project:${p.slug}`, 'Project has no steps');
    }
    for (const lang of missingLanguages(p.title)) {
      add('warning', 'MISSING_TRANSLATION', `project:${p.slug}`, `Title missing ${lang} text`);
    }
  }

  return issues;
}

/** Computes inventory stats for the admin content dashboard. */
export function computeStats(data: CurriculumData): ContentStats {
  const { skills, modules, lessons, exercises, quizzes, projects } = data;

  const lessonLevel = new Map<string, number>(); // lessonId -> level
  const moduleLevel = new Map<string, number>(); // moduleId -> level
  for (const m of modules) moduleLevel.set(m.id, m.level);
  for (const l of lessons) {
    const level = moduleLevel.get(l.moduleId);
    if (level !== undefined) lessonLevel.set(l.id, level);
  }

  const byLevel: LevelStat[] = [...modules]
    .sort((a, b) => a.level - b.level)
    .map((m) => ({
      level: m.level,
      slug: m.slug,
      lessons: lessons.filter((l) => l.moduleId === m.id).length,
      exercises: exercises.filter((e) => lessonLevel.get(e.lessonId) === m.level).length,
      quizzes: quizzes.filter((q) => lessonLevel.get(q.lessonId) === m.level).length,
    }));

  return {
    skills: skills.length,
    modules: modules.length,
    lessons: lessons.length,
    exercises: exercises.length,
    quizzes: quizzes.length,
    questions: quizzes.reduce((sum, q) => sum + q.questions.length, 0),
    projects: projects.length,
    byLevel,
  };
}
