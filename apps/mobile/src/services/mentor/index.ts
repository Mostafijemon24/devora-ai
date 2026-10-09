import { isBackendEnabled } from '@/config';
import { HttpMentorService } from './http-mentor-service';
import { MockMentorService } from './mock-mentor-service';
import type { MentorService } from './types';

export type { MentorService } from './types';
export { MentorAuthRequiredError, MentorRateLimitError } from './http-mentor-service';

/**
 * Single injection point for the AI mentor backend. Uses the server-side AI
 * proxy (HttpMentorService, provider key stays server-side) when a backend URL
 * is configured, otherwise the offline MockMentorService.
 */
export const mentorService: MentorService = isBackendEnabled()
  ? new HttpMentorService()
  : new MockMentorService();
