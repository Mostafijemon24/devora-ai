import { MentorResponseSchema, type MentorRequest, type MentorResponse } from '@devora/shared';
import type { AiProvider } from './ai-provider';

/**
 * Real LLM provider (OpenAI-compatible Chat Completions). This is the single
 * place the AI secret key is used — it NEVER leaves the server (Section 29).
 *
 * The model is instructed to return strict JSON matching our MentorResponse
 * contract; the output is validated with the shared Zod schema before it is
 * returned, so malformed model output can never reach the client.
 */
export class OpenAiProvider implements AiProvider {
  readonly name = 'openai';

  constructor(
    private readonly apiKey: string,
    private readonly model: string,
    private readonly baseUrl: string = 'https://api.openai.com/v1',
  ) {}

  async generate(request: MentorRequest): Promise<MentorResponse> {
    const res = await fetch(`${this.baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${this.apiKey}`,
      },
      body: JSON.stringify({
        model: this.model,
        response_format: { type: 'json_object' },
        messages: [
          { role: 'system', content: this.systemPrompt(request) },
          { role: 'user', content: request.message },
        ],
      }),
    });

    if (!res.ok) {
      throw new Error(`AI provider error: ${res.status}`);
    }

    const data = (await res.json()) as { choices?: { message?: { content?: string } }[] };
    const content = data.choices?.[0]?.message?.content ?? '{}';
    // The model may return non-JSON despite instructions; parse defensively so
    // unparseable output falls back to a safe plain response instead of
    // throwing an uncaught error.
    let candidate: unknown;
    try {
      candidate = JSON.parse(content);
    } catch {
      return { type: 'plain', language: request.context.language, content };
    }
    const parsed = MentorResponseSchema.safeParse(candidate);
    if (!parsed.success) {
      // Fall back to a safe plain response rather than leaking malformed output.
      return { type: 'plain', language: request.context.language, content };
    }
    return parsed.data;
  }

  private systemPrompt(request: MentorRequest): string {
    const { context } = request;
    return [
      `You are Devora AI, a ${context.mode} mentor for a full-stack learner.`,
      `Reply in language: ${context.language}.`,
      context.weakAreas.length ? `Weak areas: ${context.weakAreas.join(', ')}.` : '',
      context.strongAreas.length ? `Strong areas: ${context.strongAreas.join(', ')}.` : '',
      'Return ONLY JSON matching the MentorResponse schema (discriminated by "type").',
    ]
      .filter(Boolean)
      .join(' ');
  }
}
