import { Module } from '@nestjs/common';
import type { Env } from '../config/env';
import type { AiProvider } from './ai-provider';
import { MentorController } from './mentor.controller';
import { MentorProxyService } from './mentor-proxy.service';
import { MockAiProvider } from './mock-ai-provider';
import { OpenAiProvider } from './openai-provider';

export const AI_PROVIDER = Symbol('AiProvider');

/** Selects the AI provider from config. The secret key is used only here. */
export function createAiProvider(env: Env): AiProvider {
  if (env.AI_PROVIDER === 'openai') {
    return new OpenAiProvider(env.AI_API_KEY!, env.AI_MODEL, env.AI_BASE_URL);
  }
  return new MockAiProvider();
}

@Module({})
export class MentorModule {
  static register(env: Env) {
    return {
      module: MentorModule,
      controllers: [MentorController],
      providers: [
        { provide: AI_PROVIDER, useFactory: () => createAiProvider(env) },
        {
          provide: MentorProxyService,
          inject: [AI_PROVIDER],
          useFactory: (provider: AiProvider) => new MentorProxyService(provider),
        },
      ],
      exports: [MentorProxyService],
    };
  }
}
