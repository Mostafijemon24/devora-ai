import { MockMentorService } from './mock-mentor-service';
import type { MentorService } from './types';

export type { MentorService } from './types';

/**
 * Single injection point for the AI mentor backend.
 * Swap `MockMentorService` for `HttpMentorService` when the backend AI proxy
 * lands (secret key stays server-side) — nothing else in the app changes.
 */
export const mentorService: MentorService = new MockMentorService();
