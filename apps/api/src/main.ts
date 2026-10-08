import 'reflect-metadata';
import { Logger } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { loadEnv } from './config/env';

async function bootstrap(): Promise<void> {
  const env = loadEnv();
  const app = await NestFactory.create(AppModule.register(env), { cors: true });
  app.setGlobalPrefix('api');
  await app.listen(env.PORT);
  Logger.log(
    `Devora API listening on :${env.PORT} (AI provider: ${env.AI_PROVIDER})`,
    'Bootstrap',
  );
}

void bootstrap();
