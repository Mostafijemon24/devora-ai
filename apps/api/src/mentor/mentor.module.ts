import { Logger, Module } from '@nestjs/common';
import { TokenService } from '../auth/token.service';
import { createRateLimiter } from '../common/rate-limit.factory';
import type { Env } from '../config/env';
import type { AiProvider } from './ai-provider';
import { type BudgetAlertInfo, BudgetedAiProvider } from './budgeted-ai-provider';
import { MentorController } from './mentor.controller';
import { MentorProxyService } from './mentor-proxy.service';
import { MockAiProvider } from './mock-ai-provider';
import { OpenAiProvider } from './openai-provider';
import { RATE_LIMIT_STORE } from './rate-limit.guard';

export const AI_PROVIDER = Symbol('AiProvider');

/**
 * Selects the AI provider from config. The secret key is used only here. A live
 * provider is ALWAYS wrapped with a global spend ceiling (enforced by env
 * validation); the mock provider is cost-free and runs unwrapped.
 */
export function createAiProvider(env: Env): AiProvider {
  if (env.AI_PROVIDER !== 'openai') {
    return new MockAiProvider();
  }

  const logger = new Logger('AiBudget');
  const live = new OpenAiProvider(env.AI_API_KEY!, env.AI_MODEL, env.AI_BASE_URL);
  return new BudgetedAiProvider(live, {
    ceiling: env.AI_GLOBAL_REQUEST_CEILING!,
    windowMs: env.AI_SPEND_WINDOW_MS,
    alertRatio: env.AI_BUDGET_ALERT_RATIO,
    onAlert: (info: BudgetAlertInfo) => {
      logger.warn(
        `AI spend alert: ${info.used}/${info.ceiling} provider calls ` +
          `(${Math.round(info.ratio * 100)}% of the window ceiling)`,
      );
      const url = env.AI_BUDGET_ALERT_WEBHOOK_URL;
      if (url) {
        // Best-effort; never block a request and never include secrets.
        void fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ kind: 'ai_budget_alert', ...info }),
        }).catch(() => undefined);
      }
    },
  });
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
        //  - RATE_LIMIT_STORE: the configured limiter (distributed Upstash store
        //    for serverless/multi-instance, or the in-process counter for a
        //    single instance) — fixed window from validated env.
        { provide: TokenService, useFactory: () => new TokenService(env.JWT_SECRET) },
        {
          provide: RATE_LIMIT_STORE,
          useFactory: () =>
            createRateLimiter(env, {
              windowMs: env.MENTOR_RATE_LIMIT_WINDOW_MS,
              max: env.MENTOR_RATE_LIMIT_MAX,
              prefix: 'mentor',
            }),
        },
      ],
      exports: [MentorProxyService],
    };
  }
}
