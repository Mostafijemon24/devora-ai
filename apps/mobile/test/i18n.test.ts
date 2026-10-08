import { describe, expect, it } from 'vitest';
import { strings } from '@/i18n/strings';

describe('i18n strings', () => {
  const entries = Object.entries(strings);

  it('has at least one key', () => {
    expect(entries.length).toBeGreaterThan(0);
  });

  it('provides non-empty bn and en for every key', () => {
    const incomplete: string[] = [];
    for (const [key, value] of entries) {
      if (!value.bn || value.bn.trim().length === 0) incomplete.push(`${key} (bn)`);
      if (!value.en || value.en.trim().length === 0) incomplete.push(`${key} (en)`);
    }
    expect(incomplete).toEqual([]);
  });

  it('does not accidentally reuse the English text for Bangla', () => {
    // A loose guard: most keys should differ across languages (emoji/brand keys may not).
    const identical = entries.filter(([, v]) => v.bn === v.en);
    expect(identical.length).toBeLessThan(entries.length * 0.3);
  });
});
