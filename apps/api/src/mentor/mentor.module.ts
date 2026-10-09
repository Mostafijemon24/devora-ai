import { Module } from '@nestjs/common';
import { TokenService } from '../auth/token.service';
import type { Env } from '../config/env';
import type { AiProvider } from './ai-provider';
import { MentorController } from './mentor.controller';
import { MentorProxyService } from './mentor-proxy.service';
import { MockAiProvider } from './mock-ai-provider';
import { OpenAiProvider } from './openai-provider';
import { RATE_LIMIT_STORE, RateLimitStore } from './rate-limit.guard';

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
        // Dependencies for the controller-scoped guards (@UseGuards on
        // MentorController). The guards themselves are @Injectable and are
        // registered as injectables by Nest from the @UseGuards metadata; Nest
        // resolves their constructor deps from these providers.
        //  - TokenService: stateless re-use of the existing HMAC signer.
        //  - RATE_LIMIT_STORE: the single shared in-process counter for this
        //    instance (fixed window from validated env).
        { provide: TokenService, useFactory: () => new TokenService(env.JWT_SECRET) },
        {
          provide: RATE_LIMIT_STORE,
          useFactory: () =>
            new RateLimitStore({
              windowMs: env.MENTOR_RATE_LIMIT_WINDOW_MS,
              max: env.MENTOR_RATE_LIMIT_MAX,
            }),
        },
      ],
      exports: [MentorProxyService],
    };
  }
}
