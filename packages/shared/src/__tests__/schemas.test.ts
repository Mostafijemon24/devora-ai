import { describe, it, expect } from 'vitest';
import {
  MentorResponseSchema,
  levelFromXp,
  pickLocalized,
  LANGUAGE_LABELS,
} from '../index';

describe('shared schemas', () => {
  it('validates a well-formed code_review mentor response', () => {
    const parsed = MentorResponseSchema.safeParse({
      type: 'code_review',
      language: 'bn',
      score: 80,
      strengths: ['পরিষ্কার naming'],
      problems: [{ issue: 'mutation', why: 'side effect', suggestion: 'use map()' }],
    });
    expect(parsed.success).toBe(true);
  });

  it('rejects an invalid mentor response type', () => {
    const parsed = MentorResponseSchema.safeParse({ type: 'unknown', language: 'en' });
    expect(parsed.success).toBe(false);
  });

  it('computes increasing levels from xp', () => {
    expect(levelFromXp(0)).toBe(1);
    expect(levelFromXp(10_000)).toBeGreaterThan(levelFromXp(100));
  });

  it('picks localized text by language', () => {
    const text = { bn: 'নমস্কার', en: 'Hello' };
    expect(pickLocalized(text, 'bn')).toBe('নমস্কার');
    expect(pickLocalized(text, 'en')).toBe('Hello');
    expect(LANGUAGE_LABELS.bn).toBe('বাংলা');
  });
});
