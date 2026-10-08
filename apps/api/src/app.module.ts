import { Module, type DynamicModule } from '@nestjs/common';
import { AuthModule } from './auth/auth.module';
import type { Env } from './config/env';
import { HealthController } from './health/health.controller';
import { MentorModule } from './mentor/mentor.module';

@Module({})
export class AppModule {
  static register(env: Env): DynamicModule {
    return {
      module: AppModule,
      imports: [AuthModule.register(env), MentorModule.register(env)],
      controllers: [HealthController],
    };
  }
}
