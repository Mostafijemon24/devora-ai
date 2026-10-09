import 'reflect-metadata';
import { Logger } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import type { NestExpressApplication } from '@nestjs/platform-express';
import { AppModule } from './app.module';
import { loadEnv } from './config/env';

async function bootstrap(): Promise<void> {
  const env = loadEnv();
  const app = await NestFactory.create<NestExpressApplication>(AppModule.register(env), {
    cors: true,
  });
  // Only honor X-Forwarded-For when an explicit trusted proxy is configured;
  // otherwise req.ip reflects the raw socket and cannot be spoofed via headers.
  if (env.TRUST_PROXY) {
    app.set('trust proxy', 1);
  }
  app.setGlobalPrefix('api');
  await app.listen(env.PORT);
  Logger.log(
    `Devora API listening on :${env.PORT} (AI provider: ${env.AI_PROVIDER})`,
    'Bootstrap',
  );
}

void bootstrap();
