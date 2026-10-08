import { describe, expect, it } from 'vitest';
import { errorText, isNetworkError, toUserMessage } from '../errors';

describe('errorText', () => {
  it('extracts from Error, string, and object shapes', () => {
    expect(errorText(new Error('boom'))).toBe('boom');
    expect(errorText('plain')).toBe('plain');
    expect(errorText({ message: 42 })).toBe('42');
    expect(errorText(null)).toBe('');
  });
});

describe('isNetworkError', () => {
  it('detects connectivity-related failures', () => {
    expect(isNetworkError(new Error('Network request failed'))).toBe(true);
    expect(isNetworkError('fetch timed out')).toBe(true);
    expect(isNetworkError(new Error('Connection reset'))).toBe(true);
  });

  it('is false for unrelated errors', () => {
    expect(isNetworkError(new Error('invalid_credentials'))).toBe(false);
  });
});

describe('toUserMessage', () => {
  it('never returns the raw error text', () => {
    const raw = 'SECRET token=sk-123 stack trace at line 5';
    const msg = toUserMessage(new Error(raw), 'en');
    expect(msg).not.toContain('sk-123');
    expect(msg).not.toContain('stack');
  });

  it('returns a localized network message for network errors', () => {
    expect(toUserMessage(new Error('network down'), 'en')).toMatch(/connection/i);
    expect(toUserMessage(new Error('network down'), 'bn')).toContain('সংযোগ');
  });

  it('falls back to a generic localized message', () => {
    expect(toUserMessage(new Error('weird'), 'en')).toMatch(/went wrong/i);
    expect(toUserMessage(new Error('weird'), 'bn')).toContain('সমস্যা');
  });
});
