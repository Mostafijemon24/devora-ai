import { Module, type Provider } from '@nestjs/common';
import type { Env } from '../config/env';
import { PrismaService } from '../prisma/prisma.service';
import { PrismaUsersRepository } from '../prisma/prisma-users.repository';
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
      ],
      exports: [AuthService],
    };
  }
}
