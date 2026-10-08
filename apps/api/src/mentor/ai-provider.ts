import type { MentorRequest, MentorResponse } from '@devora/shared';

/**
 * The provider-agnostic AI boundary (Section 28). Implementations may be a
 * deterministic mock or a real LLM call — but ONLY the server ever holds the
 * provider secret key. The client always talks to our proxy, never the provider.
 */
export interface AiProvider {
  readonly name: string;
  generate(request: MentorRequest): Promise<MentorResponse>;
}
