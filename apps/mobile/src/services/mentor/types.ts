import type { MentorRequest, MentorResponse } from '@devora/shared';

/**
 * The contract every AI mentor backend must satisfy (Sections 7, 27, 28).
 *
 * Phase 9 ships a local, provider-agnostic MockMentorService. A later phase
 * swaps in an HttpMentorService that forwards the request to the backend,
 * which holds the AI provider secret key server-side (Section 29 — keys are
 * NEVER shipped in the client). Nothing in the UI changes on swap.
 */
export interface MentorService {
  /** Produces a validated, structured mentor response for a request. */
  respond(request: MentorRequest): Promise<MentorResponse>;
}
