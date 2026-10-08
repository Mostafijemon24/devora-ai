import {
  SKILL_LEVEL_SCORE,
  type OnboardingAnswers,
  type RoadmapPlan,
  type SkillLevel,
} from '@devora/shared';
import { LEVELS } from './levels';

const INTERMEDIATE = SKILL_LEVEL_SCORE.intermediate; // 2
const ADVANCED = SKILL_LEVEL_SCORE.advanced; // 3

function score(level: SkillLevel): number {
  return SKILL_LEVEL_SCORE[level];
}

/**
 * Returns true if the learner can treat `level` as already-known (review),
 * based on the governing skill for that curriculum level.
 */
function isCovered(level: number, a: OnboardingAnswers): boolean {
  if (level === 0) return score(a.overall) >= INTERMEDIATE; // foundations
  if (level === 1) return score(a.html) >= INTERMEDIATE;
  if (level >= 2 && level <= 4) return score(a.css) >= INTERMEDIATE;
  if (level >= 5 && level <= 9) return score(a.javascript) >= INTERMEDIATE; // JS, DOM, async, API, debugging
  if (level === 10) return score(a.git) >= INTERMEDIATE;
  if (level === 11) return score(a.javascript) >= ADVANCED; // TypeScript needs strong JS
  if (level >= 12 && level <= 18) return score(a.react) >= INTERMEDIATE;
  if (level === 19 || level === 20 || level === 22) return score(a.backend) >= INTERMEDIATE;
  if (level === 21) return score(a.database) >= INTERMEDIATE;
  // Quality, Next.js and Mobile (23-31) are always learned fresh.
  return false;
}

/**
 * Generates a personalized roadmap: the learner starts at the first level
 * they do NOT already know, keeps known lower levels as optional review,
 * and gets an ordered path to the end of the curriculum (Sections 3 & 11).
 */
export function generateRoadmap(
  answers: OnboardingAnswers,
  now: Date = new Date(),
): RoadmapPlan {
  const sorted = [...LEVELS].sort((x, y) => x.level - y.level);

  let startIndex = sorted.findIndex((lvl) => !isCovered(lvl.level, answers));
  if (startIndex === -1) startIndex = 0; // every assessed skill known → still review from start

  const start = sorted[startIndex]!;
  const moduleSlugs = sorted.slice(startIndex).map((l) => l.slug);
  const reviewSlugs = sorted
    .slice(0, startIndex)
    .filter((l) => isCovered(l.level, answers))
    .map((l) => l.slug);

  return {
    generatedAt: now.toISOString(),
    startLevel: start.level,
    recommendedModuleSlug: start.slug,
    moduleSlugs,
    reviewSlugs,
  };
}
