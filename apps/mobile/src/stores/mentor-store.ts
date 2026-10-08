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
import { mentorService } from '@/services/mentor';
import { useProgressStore } from '@/stores/progress-store';

export type MentorStatus = 'idle' | 'loading' | 'ready';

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

interface MentorState extends PersistedMentor {
  status: MentorStatus;
  sending: boolean;
  loadForUser: (userId: string) => Promise<void>;
  setMode: (mode: MentorMode) => void;
  setHints: (hints: ContextHints) => void;
  /** Prefill the next question without sending it yet (deep-link entry). */
  send: (userId: string, text: string, language: ExplanationLanguage) => Promise<void>;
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

export const useMentorStore = create<MentorState>((set, get) => ({
  ...EMPTY,
  status: 'idle',
  sending: false,

  loadForUser: async (userId) => {
    set({ status: 'loading' });
    try {
      const raw = await AsyncStorage.getItem(keyFor(userId));
      if (!raw) {
        set({ ...EMPTY, status: 'ready' });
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
      set({ ...EMPTY, status: 'ready' });
    }
  },

  setMode: (mode) => {
    // Starting a different mode begins a fresh hint ladder.
    set({ mode, hintLevel: undefined });
  },

  setHints: (hints) => set((s) => ({ hints: { ...s.hints, ...hints } })),

  send: async (userId, text, language) => {
    const trimmed = text.trim();
    if (trimmed === '' || get().sending) return;

    const state = get();
    const userItem: ChatItem = { id: uuidv4(), role: 'user', text: trimmed };
    const itemsWithUser = [...state.items, userItem].slice(-MAX_ITEMS);
    set({ items: itemsWithUser, sending: true });

    // Hint-ladder escalation for debugger mode.
    const laddered = state.mode === 'debugger';
    const nextLevel = laddered ? nextHintLevel(state.hintLevel).level : undefined;

    const progress = useProgressStore.getState();
    const recentMessages = itemsWithUser.map((item) => ({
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
      const response = await mentorService.respond({ message: trimmed, context });
      const assistantItem: ChatItem = { id: uuidv4(), role: 'assistant', response };
      const items = [...get().items, assistantItem].slice(-MAX_ITEMS);
      const persist: PersistedMentor = {
        mode: state.mode,
        items,
        hints: state.hints,
        hintLevel: nextLevel ?? state.hintLevel,
      };
      set({ items, hintLevel: persist.hintLevel, sending: false });
      await AsyncStorage.setItem(keyFor(userId), JSON.stringify(persist));
    } catch {
      set({ sending: false });
    }
  },

  clearConversation: async (userId) => {
    const { mode, hints } = get();
    set({ items: [], hintLevel: undefined });
    await AsyncStorage.setItem(
      keyFor(userId),
      JSON.stringify({ mode, items: [], hints } satisfies PersistedMentor),
    );
  },

  reset: () => set({ ...EMPTY, status: 'idle', sending: false }),
}));
