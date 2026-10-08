import { describe, expect, it } from 'vitest';
import { ProjectSchema } from '@devora/shared';
import { MODULES, PROJECTS, getProjectBySlug } from '../index';

const moduleSlugs = new Set(MODULES.map((m) => m.slug));

describe('project content integrity', () => {
  it('every project is schema-valid and bilingual', () => {
    expect(PROJECTS.length).toBeGreaterThanOrEqual(3);
    for (const project of PROJECTS) {
      expect(ProjectSchema.safeParse(project).success).toBe(true);
      expect(project.title.bn.length).toBeGreaterThan(0);
      expect(project.title.en.length).toBeGreaterThan(0);
      expect(project.summary.bn.length).toBeGreaterThan(0);
      expect(project.summary.en.length).toBeGreaterThan(0);
    }
  });

  it('every project has actionable steps with checklists', () => {
    for (const project of PROJECTS) {
      expect(project.steps.length).toBeGreaterThanOrEqual(2);
      expect(project.requirements.length).toBeGreaterThanOrEqual(1);
      for (const step of project.steps) {
        expect(step.checklist.length).toBeGreaterThanOrEqual(1);
      }
    }
  });

  it('every prerequisite points at a real module', () => {
    for (const project of PROJECTS) {
      for (const slug of project.prerequisites) {
        expect(moduleSlugs.has(slug)).toBe(true);
      }
    }
  });

  it('has unique slugs and ids resolvable by helper', () => {
    const slugs = new Set(PROJECTS.map((p) => p.slug));
    expect(slugs.size).toBe(PROJECTS.length);
    for (const project of PROJECTS) {
      expect(getProjectBySlug(project.slug)?.id).toBe(project.id);
    }
  });
});
