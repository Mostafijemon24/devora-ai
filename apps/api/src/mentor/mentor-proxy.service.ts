import {
  MentorRequestSchema,
  MentorResponseSchema,
  type MentorRequest,
  type MentorResponse,
} from '@devora/shared';
import type { AiProvider } from './ai-provider';

/**
 * Server-side AI proxy (Section 27/28). Validates the request contract, calls
 * the configured provider, and re-validates the response before returning it.
 * The client depends on validated structured data — never free-form text.
 * Plain class (no Nest decorators) for direct unit testing.
 */
export class MentorProxyService {
  constructor(private readonly provider: AiProvider) {}

  async respond(request: unknown): Promise<MentorResponse> {
    const parsedRequest = MentorRequestSchema.parse(request);
    const raw = await this.provider.generate(parsedRequest as MentorRequest);
    // Guarantee the contract regardless of provider implementation.
    return MentorResponseSchema.parse(raw);
  }
}
