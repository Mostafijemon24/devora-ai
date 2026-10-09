import type { MentorResponse } from '@devora/shared';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  MentorAuthRequiredError,
  MentorRateLimitError,
  mentorService,
} from '@/services/mentor';
import { classifyMentorError, useMentorStore } from '@/stores/mentor-store';
import { useProgressStore } from '@/stores/progress-store';
import AsyncStorage from './mocks/async-storage';

const USER = 'learner-1';
const okResponse: MentorResponse = { type: 'plain', language: 'bn', content: 'হ্যালো' };

function userMessages() {
  return useMentorStore.getState().items.filter((i) => i.role === 'user');
}
function assistantMessages() {
  return useMentorStore.getState().items.filter((i) => i.role === 'assistant');
}

beforeEach(async () => {
  await AsyncStorage.clear();
  await useProgressStore.getState().loadForUser(USER);
  await useMentorStore.getState().loadForUser(USER);
  useMentorStore.getState().reset();
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe('classifyMentorError', () => {
  it('maps each error to a safe, user-actionable kind', () => {
    expect(classifyMentorError(new MentorAuthRequiredError())).toEqual({ kind: 'auth' });
    expect(classifyMentorError(new MentorRateLimitError(42))).toEqual({
      kind: 'rateLimit',
      retryAfterSeconds: 42,
    });
    expect(classifyMentorError(new TypeError('Failed to fetch'))).toEqual({ kind: 'network' });
    expect(classifyMentorError(new Error('boom'))).toEqual({ kind: 'provider' });
  });

  it('never surfaces the raw exception message', () => {
    const result = classifyMentorError(new Error('secret internal detail: AI_API_KEY=sk-xxx'));
    expect(JSON.stringify(result)).not.toContain('sk-');
    expect(JSON.stringify(result)).not.toContain('AI_API_KEY');
  });
});

describe('useMentorStore.send', () => {
  it('adds the assistant reply, clears error, and persists on success', async () => {
    vi.spyOn(mentorService, 'respond').mockResolvedValue(okResponse);
    await useMentorStore.getState().send(USER, 'ভেরিয়েবল কী?', 'bn');

    expect(useMentorStore.getState().sending).toBe(false);
    expect(useMentorStore.getState().error).toBeNull();
    expect(userMessages()).toHaveLength(1);
    expect(assistantMessages()).toHaveLength(1);

    const raw = await AsyncStorage.getItem(`devora.mentor.${USER}`);
    expect(raw).toBeTruthy();
  });

  it('ignores an empty message', async () => {
    const spy = vi.spyOn(mentorService, 'respond').mockResolvedValue(okResponse);
    await useMentorStore.getState().send(USER, '   ', 'bn');
    expect(spy).not.toHaveBeenCalled();
    expect(useMentorStore.getState().items).toHaveLength(0);
  });

  it('prevents a duplicate request while one is already in flight', async () => {
    let resolve!: (r: MentorResponse) => void;
    const pending = new Promise<MentorResponse>((r) => {
      resolve = r;
    });
    const spy = vi.spyOn(mentorService, 'respond').mockReturnValue(pending);

    const inFlight = useMentorStore.getState().send(USER, 'first', 'bn');
    await useMentorStore.getState().send(USER, 'second', 'bn'); // ignored

    expect(spy).toHaveBeenCalledTimes(1);
    expect(userMessages()).toHaveLength(1);

    resolve(okResponse);
    await inFlight;
    expect(useMentorStore.getState().sending).toBe(false);
  });

  it.each([
    ['auth', new MentorAuthRequiredError(), { kind: 'auth' }],
    ['rateLimit', new MentorRateLimitError(30), { kind: 'rateLimit', retryAfterSeconds: 30 }],
    ['network', new TypeError('Failed to fetch'), { kind: 'network' }],
    ['provider', new Error('500'), { kind: 'provider' }],
  ])('surfaces a %s error without swallowing it (keeps the question + enables retry)', async (
    _label,
    thrown,
    expected,
  ) => {
    vi.spyOn(mentorService, 'respond').mockRejectedValue(thrown);
    await useMentorStore.getState().send(USER, 'why is this failing?', 'bn');

    const state = useMentorStore.getState();
    expect(state.sending).toBe(false);
    expect(state.error).toEqual(expected);
    // The user's question is retained (not lost) and no assistant reply added.
    expect(userMessages()).toHaveLength(1);
    expect(assistantMessages()).toHaveLength(0);
    // No successful response was persisted.
    expect(await AsyncStorage.getItem(`devora.mentor.${USER}`)).toBeNull();
  });
});

describe('useMentorStore.retry', () => {
  it('re-sends the failed question without adding a duplicate user message', async () => {
    const spy = vi
      .spyOn(mentorService, 'respond')
      .mockRejectedValueOnce(new MentorRateLimitError(5))
      .mockResolvedValueOnce(okResponse);

    await useMentorStore.getState().send(USER, 'retry me', 'bn');
    expect(useMentorStore.getState().error).toEqual({ kind: 'rateLimit', retryAfterSeconds: 5 });

    await useMentorStore.getState().retry();

    expect(spy).toHaveBeenCalledTimes(2);
    expect(useMentorStore.getState().error).toBeNull();
    expect(userMessages()).toHaveLength(1); // no duplicate question
    expect(assistantMessages()).toHaveLength(1);
  });

  it('does nothing when there is no prior failure', async () => {
    const spy = vi.spyOn(mentorService, 'respond').mockResolvedValue(okResponse);
    await useMentorStore.getState().retry();
    expect(spy).not.toHaveBeenCalled();
  });
});

describe('useMentorStore.clearError', () => {
  it('dismisses the error banner', async () => {
    vi.spyOn(mentorService, 'respond').mockRejectedValue(new Error('x'));
    await useMentorStore.getState().send(USER, 'hi', 'bn');
    expect(useMentorStore.getState().error).not.toBeNull();

    useMentorStore.getState().clearError();
    expect(useMentorStore.getState().error).toBeNull();
  });
});
