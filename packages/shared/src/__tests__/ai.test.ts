import { describe, expect, it } from 'vitest';
import {
  MODE_MODEL_TIER,
  MentorContextSchema,
  MentorResponseSchema,
  nextHintLevel,
} from '../ai';

describe('nextHintLevel', () => {
  it('starts at the gentlest hint', () => {
    expect(nextHintLevel()).toEqual({ level: 'hint_1', hasMore: true });
  });

  it('escalates through the ladder', () => {
    expect(nextHintLevel('hint_1').level).toBe('hint_2');
    expect(nextHintLevel('hint_2').level).toBe('strong_hint');
    expect(nextHintLevel('strong_hint').level).toBe('explanation');
    expect(nextHintLevel('explanation')).toEqual({ level: 'full_solution', hasMore: false });
  });

  it('does not advance past the full solution', () => {
    expect(nextHintLevel('full_solution')).toEqual({ level: 'full_solution', hasMore: false });
  });
});

describe('MentorContextSchema', () => {
  it('applies safe defaults for optional context', () => {
    const parsed = MentorContextSchema.parse({ language: 'bn', mode: 'teacher' });
    expect(parsed.recentMistakes).toEqual([]);
    expect(parsed.weakAreas).toEqual([]);
    expect(parsed.recentMessages).toEqual([]);
  });

  it('caps recent messages at 20', () => {
    const messages = Array.from({ length: 21 }, () => ({ role: 'user' as const, content: 'x' }));
    const result = MentorContextSchema.safeParse({ language: 'en', mode: 'socratic', recentMessages: messages });
    expect(result.success).toBe(false);
  });
});

describe('MentorResponseSchema', () => {
  it('validates a discriminated hint response', () => {
    const result = MentorResponseSchema.safeParse({
      type: 'hint',
      language: 'bn',
      level: 'hint_1',
      content: 'try ===',
      hasMore: true,
    });
    expect(result.success).toBe(true);
  });

  it('rejects an unknown response type', () => {
    const result = MentorResponseSchema.safeParse({ type: 'nope', language: 'bn' });
    expect(result.success).toBe(false);
  });

  it('maps every mode to a model tier', () => {
    expect(Object.keys(MODE_MODEL_TIER)).toHaveLength(7);
    expect(MODE_MODEL_TIER.debugger).toBe('deep');
  });
});
