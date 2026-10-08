import { describe, expect, it } from 'vitest';
import { deriveOnline } from '../network';

describe('deriveOnline', () => {
  it('is online when both signals are true', () => {
    expect(deriveOnline(true, true)).toBe(true);
  });

  it('is offline when the device is not connected', () => {
    expect(deriveOnline(false, true)).toBe(false);
  });

  it('is offline when the internet is not reachable', () => {
    expect(deriveOnline(true, false)).toBe(false);
  });

  it('is optimistically online when state is unknown', () => {
    expect(deriveOnline()).toBe(true);
    expect(deriveOnline(undefined, null)).toBe(true);
  });
});
