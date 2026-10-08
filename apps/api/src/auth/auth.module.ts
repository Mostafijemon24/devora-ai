import { Module } from '@nestjs/common';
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
    return {
      module: AuthModule,
      controllers: [AuthController],
      providers: [
        PrismaService,
        {
          provide: USERS_REPOSITORY,
          inject: [PrismaService],
          useFactory: (prisma: PrismaService): UsersRepository =>
            usePostgres ? new PrismaUsersRepository(prisma) : new InMemoryUsersRepository(),
        },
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
