import { Body, Controller, Inject, Post } from '@nestjs/common';
import { MentorRequestSchema, type MentorRequest, type MentorResponse } from '@devora/shared';
import { ZodValidationPipe } from '../common/zod-validation.pipe';
import { MentorProxyService } from './mentor-proxy.service';

@Controller('mentor')
export class MentorController {
  constructor(@Inject(MentorProxyService) private readonly proxy: MentorProxyService) {}

  @Post('respond')
  async respond(
    @Body(new ZodValidationPipe(MentorRequestSchema)) body: MentorRequest,
  ): Promise<MentorResponse> {
    return this.proxy.respond(body);
  }
}
