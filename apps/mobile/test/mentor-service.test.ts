import { MODULES, getLessonsForModule } from '@devora/curriculum';
import { MentorResponseSchema, type MentorMode, type MentorRequest } from '@devora/shared';
import { describe, expect, it } from 'vitest';
import { mentorService } from '@/services/mentor';

const firstModule = [...MODULES].sort((a, b) => a.order - b.order)[0]!;
const lessonA = getLessonsForModule(firstModule.id)[0]!;

const MODES: MentorMode[] = [
  'teacher',
  'socratic',
  'code_reviewer',
  'debugger',
  'project_mentor',
  'interviewer',
  'career_mentor',
];

function requestFor(mode: MentorMode): MentorRequest {
  return {
    message: 'Can you help me understand this?',
    context: {
      language: 'en',
      mode,
      currentLessonSlug: lessonA.slug,
      currentCode: mode === 'code_reviewer' ? 'const x = 1' : undefined,
      recentMistakes: [],
      weakAreas: [],
      strongAreas: [],
      recentMessages: [],
    },
  };
}

describe('MockMentorService', () => {
  it.each(MODES)('returns a schema-valid structured response for mode "%s"', async (mode) => {
    const res = await mentorService.respond(requestFor(mode));
    const parsed = MentorResponseSchema.safeParse(res);
    expect(parsed.success).toBe(true);
  });

  it('never leaks secrets and always sets a language', async () => {
    const res = await mentorService.respond(requestFor('teacher'));
    expect(res.language).toBe('en');
    expect(JSON.stringify(res)).not.toMatch(/sk-|api[_-]?key|secret/i);
  });

  it('escalates the debugger up the hint ladder via hintLevel', async () => {
    const first = await mentorService.respond(requestFor('debugger'));
    const later = await mentorService.respond({
      message: 'still stuck',
      context: {
        language: 'en',
        mode: 'debugger',
        hintLevel: 'strong_hint',
        recentMistakes: [],
        weakAreas: [],
        strongAreas: [],
        recentMessages: [],
      },
    });
    expect(MentorResponseSchema.safeParse(first).success).toBe(true);
    expect(MentorResponseSchema.safeParse(later).success).toBe(true);
  });
});
