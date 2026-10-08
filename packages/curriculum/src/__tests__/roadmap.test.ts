import { describe, it, expect } from 'vitest';
import type { OnboardingAnswers } from '@devora/shared';
import { RoadmapPlanSchema } from '@devora/shared';
import { generateRoadmap } from '../roadmap';

const base: OnboardingAnswers = {
  overall: 'none',
  html: 'none',
  css: 'none',
  javascript: 'none',
  react: 'none',
  backend: 'none',
  database: 'none',
  git: 'none',
  dailyMinutes: 60,
  goal: 'first_job',
  language: 'bn',
  pace: 'steady',
};

describe('generateRoadmap', () => {
  it('starts an absolute beginner at Level 0 with no review', () => {
    const plan = generateRoadmap(base);
    expect(plan.startLevel).toBe(0);
    expect(plan.recommendedModuleSlug).toBe('developer-foundations');
    expect(plan.reviewSlugs).toHaveLength(0);
    expect(plan.moduleSlugs[0]).toBe('developer-foundations');
    expect(plan.moduleSlugs).toHaveLength(32);
  });

  it('produces a schema-valid plan', () => {
    expect(RoadmapPlanSchema.safeParse(generateRoadmap(base)).success).toBe(true);
  });

  it('skips known frontend skills to start at JavaScript', () => {
    const plan = generateRoadmap({
      ...base,
      overall: 'intermediate',
      html: 'advanced',
      css: 'intermediate',
    });
    expect(plan.startLevel).toBe(5); // javascript
    expect(plan.recommendedModuleSlug).toBe('javascript');
    expect(plan.reviewSlugs).toContain('html');
    expect(plan.reviewSlugs).toContain('css');
  });

  it('fills a gap: strong JS but weak CSS still starts at CSS', () => {
    const plan = generateRoadmap({
      ...base,
      overall: 'intermediate',
      html: 'advanced',
      css: 'none',
      javascript: 'advanced',
    });
    expect(plan.startLevel).toBe(2); // css
    expect(plan.recommendedModuleSlug).toBe('css');
  });

  it('advances a React-capable learner past the React levels', () => {
    const plan = generateRoadmap({
      ...base,
      overall: 'advanced',
      html: 'advanced',
      css: 'advanced',
      javascript: 'advanced',
      git: 'advanced',
      react: 'advanced',
    });
    // backend still 'none' -> should land at authentication (19)
    expect(plan.startLevel).toBe(19);
    expect(plan.recommendedModuleSlug).toBe('authentication');
  });
});
