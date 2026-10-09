import AsyncStorage from '@react-native-async-storage/async-storage';
import type {
  ChatRole,
  ExplanationLanguage,
  HintLevel,
  MentorMode,
  MentorResponse,
} from '@devora/shared';
import { nextHintLevel } from '@devora/shared';
import { create } from 'zustand';
import { buildMentorContext } from '@/lib/mentor-context';
import { uuidv4 } from '@/lib/uuid';
import {
  MentorAuthRequiredError,
  MentorRateLimitError,
  mentorService,
} from '@/services/mentor';
import { useProgressStore } from '@/stores/progress-store';

export type MentorStatus = 'idle' | 'loading' | 'ready';

/** Distinct, user-actionable failure kinds for the mentor request. */
export type MentorErrorKind = 'auth' | 'rateLimit' | 'network' | 'provider';

export interface MentorError {
  kind: MentorErrorKind;
  /** Present for rate-limit errors (from the server Retry-After header). */
  retryAfterSeconds?: number;
}

/**
 * Maps a thrown error to a safe, user-actionable kind. Never surfaces the raw
 * exception message (which could leak internals) — the UI shows a localized
 * message per kind instead.
 */
export function classifyMentorError(err: unknown): MentorError {
  if (err instanceof MentorAuthRequiredError) return { kind: 'auth' };
  if (err instanceof MentorRateLimitError) {
    return { kind: 'rateLimit', retryAfterSeconds: err.retryAfterSeconds };
  }
  // fetch() rejects with a TypeError on connectivity failures.
  if (err instanceof TypeError) return { kind: 'network' };
  return { kind: 'provider' };
}

export type ChatItem =
  | { id: string; role: 'user'; text: string }
  | { id: string; role: 'assistant'; response: MentorResponse };

export interface ContextHints {
  currentLessonSlug?: string;
  currentCode?: string;
  currentProjectSlug?: string;
}

interface PersistedMentor {
  mode: MentorMode;
  items: ChatItem[];
  hints: ContextHints;
  hintLevel?: HintLevel;
}

interface RetryContext {
  userId: string;
  language: ExplanationLanguage;
}

interface MentorState extends PersistedMentor {
  status: MentorStatus;
  sending: boolean;
  /** Last request failure (null when the last request succeeded or none yet). */
  error: MentorError | null;
  /** Internal: enough context to re-send the last failed request. */
  retryContext: RetryContext | null;
  loadForUser: (userId: string) => Promise<void>;
  setMode: (mode: MentorMode) => void;
  setHints: (hints: ContextHints) => void;
  /** Prefill the next question without sending it yet (deep-link entry). */
  send: (userId: string, text: string, language: ExplanationLanguage) => Promise<void>;
  /** Re-send the last failed question (no duplicate user message is added). */
  retry: () => Promise<void>;
  /** Dismiss the current error banner. */
  clearError: () => void;
  clearConversation: (userId: string) => Promise<void>;
  reset: () => void;
}

const MAX_ITEMS = 30;
const keyFor = (userId: string) => `devora.mentor.${userId}`;

const EMPTY: PersistedMentor = { mode: 'teacher', items: [], hints: {} };

/** A short text summary of a structured response (for conversation memory). */
export function responseToText(response: MentorResponse): string {
  switch (response.type) {
    case 'lesson_explanation':
      return `${response.title}: ${response.explanation}`;
    case 'code_review':
      return `Score ${response.score}. ${response.problems.map((p) => p.issue).join('; ')}`;
    case 'hint':
      return response.content;
    case 'debug':
      return `${response.likelyRootCause}. ${response.hint}`;
    case 'socratic':
      return response.guidingQuestion;
    case 'interview':
      return response.question;
    case 'plain':
    default:
      return 'content' in response ? response.content : '';
  }
}

export const useMentorStore = create<MentorState>((set, get) => {
  /**
   * Runs one mentor request against the current conversation (the latest user
   * message must already be in `items`). Shared by send() and retry() so a
   * retry never appends a duplicate user message. Classifies failures into a
   * user-actionable error instead of swallowing them.
   */
  const runRequest = async (userId: string, language: ExplanationLanguage): Promise<void> => {
    set({ sending: true, error: null });
    const state = get();

    const lastUser = [...state.items].reverse().find((i) => i.role === 'user') as
      | Extract<ChatItem, { role: 'user' }>
      | undefined;
    const message = lastUser?.text ?? '';
    if (message === '') {
      set({ sending: false });
      return;
    }

    const laddered = state.mode === 'debugger';
    const nextLevel = laddered ? nextHintLevel(state.hintLevel).level : undefined;
    const progress = useProgressStore.getState();
    const recentMessages = state.items.map((item) => ({
      role: (item.role === 'user' ? 'user' : 'assistant') as ChatRole,
      content: item.role === 'user' ? item.text : responseToText(item.response),
    }));

    try {
      const context = buildMentorContext({
        language,
        mode: state.mode,
        lessons: progress.lessons,
        mistakes: progress.mistakes,
        recentMessages,
        currentLessonSlug: state.hints.currentLessonSlug,
        currentCode: state.hints.currentCode,
        currentProjectSlug: state.hints.currentProjectSlug,
        hintLevel: nextLevel,
      });
      const response = await mentorService.respond({ message, context });
      const assistantItem: ChatItem = { id: uuidv4(), role: 'assistant', response };
      const items = [...get().items, assistantItem].slice(-MAX_ITEMS);
      const persist: PersistedMentor = {
        mode: state.mode,
        items,
        hints: state.hints,
        hintLevel: nextLevel ?? state.hintLevel,
      };
      set({ items, hintLevel: persist.hintLevel, sending: false, error: null, retryContext: null });
      await AsyncStorage.setItem(keyFor(userId), JSON.stringify(persist));
    } catch (err) {
      // Surface a safe, actionable error and remember enough to retry.
      set({ sending: false, error: classifyMentorError(err), retryContext: { userId, language } });
    }
  };

  return {
    ...EMPTY,
    status: 'idle',
    sending: false,
    error: null,
    retryContext: null,

  loadForUser: async (userId) => {
    set({ status: 'loading', error: null, retryContext: null });
    try {
      const raw = await AsyncStorage.getItem(keyFor(userId));
      if (!raw) {
        set({ ...EMPTY, status: 'ready', error: null, retryContext: null });
        return;
      }
      const parsed = JSON.parse(raw) as Partial<PersistedMentor>;
      set({
        mode: parsed.mode ?? 'teacher',
        items: parsed.items ?? [],
        hints: parsed.hints ?? {},
        hintLevel: parsed.hintLevel,
        status: 'ready',
      });
    } catch {
      set({ ...EMPTY, status: 'ready', error: null, retryContext: null });
    }
  },

  setMode: (mode) => {
    // Starting a different mode begins a fresh hint ladder.
    set({ mode, hintLevel: undefined });
  },

  setHints: (hints) => set((s) => ({ hints: { ...s.hints, ...hints } })),

  send: async (userId, text, language) => {
    const trimmed = text.trim();
    // Prevent empty sends and duplicate requests while one is in flight.
    if (trimmed === '' || get().sending) return;

    const userItem: ChatItem = { id: uuidv4(), role: 'user', text: trimmed };
    const itemsWithUser = [...get().items, userItem].slice(-MAX_ITEMS);
    set({ items: itemsWithUser });
    await runRequest(userId, language);
  },

  retry: async () => {
    const ctx = get().retryContext;
    // Only retry a previously-failed request, and never while one is in flight.
    if (!ctx || get().sending) return;
    await runRequest(ctx.userId, ctx.language);
  },

  clearError: () => set({ error: null }),

  clearConversation: async (userId) => {
    const { mode, hints } = get();
    set({ items: [], hintLevel: undefined, error: null, retryContext: null });
    await AsyncStorage.setItem(
      keyFor(userId),
      JSON.stringify({ mode, items: [], hints } satisfies PersistedMentor),
    );
  },

    reset: () => set({ ...EMPTY, status: 'idle', sending: false, error: null, retryContext: null }),
  };
});
