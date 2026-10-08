import { MentorResponseSchema, type MentorRequest, type MentorResponse } from '@devora/shared';
import { API_BASE_URL } from '@/config';
import type { MentorService } from './types';

/**
 * Real AI mentor client. Forwards the request to the server-side proxy, which
 * holds the AI provider secret key (Section 29 — keys NEVER ship in the client).
 * The structured response is validated against the shared schema before use.
 */
export class HttpMentorService implements MentorService {
  constructor(private readonly baseUrl: string = API_BASE_URL ?? '') {}

  async respond(request: MentorRequest): Promise<MentorResponse> {
    const res = await fetch(`${this.baseUrl}/api/mentor/respond`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(request),
    });
    if (!res.ok) {
      throw new Error(`Mentor request failed: ${res.status}`);
    }
    return MentorResponseSchema.parse(await res.json());
  }
}
