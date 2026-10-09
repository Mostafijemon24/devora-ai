import { Body, Controller, Inject, Post, UseGuards } from '@nestjs/common';
import { MentorRequestSchema, type MentorRequest, type MentorResponse } from '@devora/shared';
import { BearerAuthGuard } from '../auth/bearer-auth.guard';
import { ZodValidationPipe } from '../common/zod-validation.pipe';
import { MentorProxyService } from './mentor-proxy.service';
import { MentorRateLimitGuard } from './rate-limit.guard';

@Controller('mentor')
export class MentorController {
  constructor(@Inject(MentorProxyService) private readonly proxy: MentorProxyService) {}

  // Guards run in order: authenticate first (401 on missing/invalid/expired),
  // then enforce the per-user rate limit (429) BEFORE any paid provider call.
  @Post('respond')
  @UseGuards(BearerAuthGuard, MentorRateLimitGuard)
  async respond(
    @Body(new ZodValidationPipe(MentorRequestSchema)) body: MentorRequest,
  ): Promise<MentorResponse> {
    return this.proxy.respond(body);
  }
}
