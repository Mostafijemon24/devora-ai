import { MODULES, SKILLS, getLessonsForModule } from '@devora/curriculum';
import { describe, expect, it } from 'vitest';
import { buildMentorContext } from '@/lib/mentor-context';
import type { CompletedMap } from '@/lib/progress';
import type { MistakeRecord } from '@/stores/progress-store';

const firstModule = [...MODULES].sort((a, b) => a.order - b.order)[0]!;
const skillId = firstModule.skillId;
const skillSlug = SKILLS.find((s) => s.id === skillId)!.slug;
const lessonA = getLessonsForModule(firstModule.id)[0]!;

/** Completes every lesson across all modules of a skill. */
function completeSkill(): CompletedMap {
  const completed: CompletedMap = {};
  for (const mod of MODULES.filter((m) => m.skillId === skillId)) {
    for (const lesson of getLessonsForModule(mod.id)) {
      completed[lesson.id] = { completedAt: new Date().toISOString() };
    }
  }
  return completed;
}

describe('buildMentorContext', () => {
  it('produces a valid context for a fresh learner (no strengths yet, skills are weak at 0%)', () => {
    const ctx = buildMentorContext({
      language: 'en',
      mode: 'teacher',
      lessons: {},
      mistakes: [],
      recentMessages: [],
    });
    expect(ctx.mode).toBe('teacher');
    expect(ctx.language).toBe('en');
    expect(ctx.strongAreas).toEqual([]);
    expect(ctx.recentMistakes).toEqual([]);
    // Skills with authored content but no progress are "weak" (0% mastery).
    expect(ctx.weakAreas).toContain(skillSlug);
  });

  it('marks a fully-completed skill as a strong area', () => {
    const ctx = buildMentorContext({
      language: 'bn',
      mode: 'socratic',
      lessons: completeSkill(),
      mistakes: [],
      recentMessages: [],
    });
    expect(ctx.strongAreas).toContain(skillSlug);
  });

  it('maps recent mistakes to lesson slugs, newest-first and unique', () => {
    const mistakes: MistakeRecord[] = [
      { quizId: 'q1', questionId: 'x', lessonId: lessonA.id, at: '2026-10-01T00:00:00.000Z' },
      { quizId: 'q2', questionId: 'y', lessonId: lessonA.id, at: '2026-10-02T00:00:00.000Z' },
    ];
    const ctx = buildMentorContext({
      language: 'en',
      mode: 'teacher',
      lessons: {},
      mistakes,
      recentMessages: [],
    });
    expect(ctx.recentMistakes).toEqual([lessonA.slug]);
  });

  it('truncates conversation history to the last 20 messages', () => {
    const recentMessages = Array.from({ length: 30 }, (_, i) => ({
      role: 'user' as const,
      content: `m${i}`,
    }));
    const ctx = buildMentorContext({
      language: 'en',
      mode: 'teacher',
      lessons: {},
      mistakes: [],
      recentMessages,
    });
    expect(ctx.recentMessages).toHaveLength(20);
    expect(ctx.recentMessages[19]!.content).toBe('m29');
  });
});
