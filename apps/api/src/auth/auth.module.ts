import { Module, type Provider } from '@nestjs/common';
import { createRateLimiter } from '../common/rate-limit.factory';
import type { Env } from '../config/env';
import { PrismaService } from '../prisma/prisma.service';
import { PrismaUsersRepository } from '../prisma/prisma-users.repository';
import { AUTH_RATE_LIMIT_STORE, TRUSTED_CLIENT_IP_HEADER } from './auth-rate-limit.guard';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { TokenService } from './token.service';
import { InMemoryUsersRepository, type UsersRepository } from './users.repository';

export const USERS_REPOSITORY = Symbol('UsersRepository');

@Module({})
export class AuthModule {
  /** Builds the auth module with explicit providers (no reflection needed). */
  static register(env: Env) {
    const usePostgres = env.DB_DRIVER === 'postgres';

    // Only wire PrismaService (which connects to PostgreSQL on module init) when
    // the postgres driver is actually selected. In memory mode we genuinely use
    // the in-memory repository and never open a DB connection — so the server
    // can boot without DATABASE_URL and we never implicitly couple to Postgres.
    const repositoryProviders: Provider[] = usePostgres
      ? [
          PrismaService,
          {
            provide: USERS_REPOSITORY,
            inject: [PrismaService],
            useFactory: (prisma: PrismaService): UsersRepository => new PrismaUsersRepository(prisma),
          },
        ]
      : [
          {
            provide: USERS_REPOSITORY,
            useFactory: (): UsersRepository => new InMemoryUsersRepository(),
          },
        ];

    return {
      module: AuthModule,
      controllers: [AuthController],
      providers: [
        ...repositoryProviders,
        {
          provide: TokenService,
          useFactory: () => new TokenService(env.JWT_SECRET),
        },
        {
          provide: AuthService,
          inject: [USERS_REPOSITORY, TokenService],
          useFactory: (users: UsersRepository, tokens: TokenService) => new AuthService(users, tokens),
        },
        // Per-IP abuse protection for login/register (@UseGuards on the
        // controller). The guard is @Injectable and resolves this store.
        {
          provide: AUTH_RATE_LIMIT_STORE,
          useFactory: () =>
            createRateLimiter(env, {
              windowMs: env.AUTH_RATE_LIMIT_WINDOW_MS,
              max: env.AUTH_RATE_LIMIT_MAX,
              prefix: 'auth',
            }),
        },
        // The trusted, provider-set client-IP header (e.g. x-vercel-forwarded-for),
        // or undefined to use the raw socket / req.ip. Never an arbitrary header.
        { provide: TRUSTED_CLIENT_IP_HEADER, useValue: env.TRUSTED_CLIENT_IP_HEADER },
      ],
      exports: [AuthService],
    };
  }
}
