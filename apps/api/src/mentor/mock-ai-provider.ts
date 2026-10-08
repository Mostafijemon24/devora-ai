import type { MentorRequest, MentorResponse } from '@devora/shared';
import type { AiProvider } from './ai-provider';

/**
 * ⚠️ DEV SCAFFOLDING — deterministic, offline AI provider. Produces real,
 * schema-valid structured responses (no network, no key). Used when
 * AI_PROVIDER=mock so the backend is runnable end-to-end without credentials.
 */
export class MockAiProvider implements AiProvider {
  readonly name = 'mock';

  async generate(request: MentorRequest): Promise<MentorResponse> {
    const { context, message } = request;
    const language = context.language;

    if (context.mode === 'code_reviewer') {
      return {
        type: 'code_review',
        language,
        score: 80,
        strengths: [
          language === 'bn' ? 'কোড চলছে এবং পড়ার মতো।' : 'The code runs and is readable.',
        ],
        problems: [],
        improvedVersion: context.currentCode,
      };
    }

    return {
      type: 'lesson_explanation',
      language,
      title:
        language === 'bn' ? 'চলো এটা সহজ করে বুঝি' : "Let's break this down simply",
      explanation:
        language === 'bn'
          ? `তোমার প্রশ্ন: "${message}". ধাপে ধাপে ভাবো — ছোট অংশে ভাগ করে নাও।`
          : `Your question: "${message}". Think step by step and break it into small parts.`,
    };
  }
}
