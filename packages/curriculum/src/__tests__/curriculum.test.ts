import { describe, it, expect } from 'vitest';
import {
  LESSONS,
  MODULES,
  TOTAL_LEVELS,
  getLessonBySlug,
  getModuleBySlug,
} from '../index';
import { ModuleSchema, LessonSchema } from '@devora/shared';

describe('curriculum', () => {
  it('has the full 32-level roadmap', () => {
    expect(TOTAL_LEVELS).toBe(32);
    expect(MODULES).toHaveLength(32);
  });

  it('every module matches the shared schema', () => {
    for (const mod of MODULES) {
      expect(ModuleSchema.safeParse(mod).success).toBe(true);
    }
  });

  it('levels are ordered and chained by prerequisites', () => {
    expect(MODULES[0]!.prerequisites).toEqual([]);
    expect(MODULES[5]!.prerequisites).toEqual([MODULES[4]!.slug]);
  });

  it('every authored lesson matches the shared schema', () => {
    for (const lesson of LESSONS) {
      expect(LessonSchema.safeParse(lesson).success).toBe(true);
    }
  });

  it('can look up the flagship map() lesson bilingually', () => {
    const lesson = getLessonBySlug('array-map');
    expect(lesson).toBeDefined();
    expect(lesson!.title.bn).toContain('map');
    expect(getModuleBySlug('javascript')).toBeDefined();
  });
});
