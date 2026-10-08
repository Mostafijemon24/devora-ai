import { describe, expect, it, vi } from 'vitest';
import type { User as PrismaUser } from '@prisma/client';
import {
  PrismaUsersRepository,
  type UsersPrisma,
} from '../src/prisma/prisma-users.repository';
import type { StoredUser } from '../src/auth/users.repository';

const createdAt = new Date('2026-01-01T00:00:00.000Z');

function row(overrides: Partial<PrismaUser> = {}): PrismaUser {
  return {
    id: 'u-1',
    email: 'alice@devora.ai',
    passwordHash: 'scrypt$salt$hash',
    role: 'learner',
    verifiedAt: null,
    createdAt,
    updatedAt: createdAt,
    ...overrides,
  } as PrismaUser;
}

function mockPrisma(): {
  client: UsersPrisma;
  user: { findUnique: ReturnType<typeof vi.fn>; create: ReturnType<typeof vi.fn>; update: ReturnType<typeof vi.fn> };
} {
  const user = {
    findUnique: vi.fn(),
    create: vi.fn(),
    update: vi.fn(),
  };
  return { client: { user } as unknown as UsersPrisma, user };
}

describe('PrismaUsersRepository', () => {
  it('findByEmail lowercases the lookup and maps the row to a domain user', async () => {
    const { client, user } = mockPrisma();
    user.findUnique.mockResolvedValue(row());
    const repo = new PrismaUsersRepository(client);

    const result = await repo.findByEmail('Alice@Devora.AI');

    expect(user.findUnique).toHaveBeenCalledWith({ where: { email: 'alice@devora.ai' } });
    expect(result).toEqual<StoredUser>({
      user: {
        id: 'u-1',
        email: 'alice@devora.ai',
        role: 'learner',
        createdAt: createdAt.toISOString(),
        verifiedAt: null,
      },
      passwordHash: 'scrypt$salt$hash',
    });
  });

  it('findByEmail returns null when no row exists', async () => {
    const { client, user } = mockPrisma();
    user.findUnique.mockResolvedValue(null);
    const repo = new PrismaUsersRepository(client);

    expect(await repo.findByEmail('nobody@devora.ai')).toBeNull();
  });

  it('create persists normalized data and returns the stored user', async () => {
    const { client, user } = mockPrisma();
    user.create.mockResolvedValue(row({ role: 'admin' }));
    const repo = new PrismaUsersRepository(client);

    const result = await repo.create({
      user: {
        id: 'u-1',
        email: 'Alice@Devora.AI',
        role: 'admin',
        createdAt: createdAt.toISOString(),
        verifiedAt: null,
      },
      passwordHash: 'scrypt$salt$hash',
    });

    expect(user.create).toHaveBeenCalledWith({
      data: {
        id: 'u-1',
        email: 'alice@devora.ai',
        passwordHash: 'scrypt$salt$hash',
        role: 'admin',
        verifiedAt: null,
        createdAt,
      },
    });
    expect(result.user.role).toBe('admin');
  });

  it('save updates by id and maps verifiedAt back to ISO', async () => {
    const verified = new Date('2026-02-02T10:00:00.000Z');
    const { client, user } = mockPrisma();
    user.update.mockResolvedValue(row({ verifiedAt: verified }));
    const repo = new PrismaUsersRepository(client);

    const result = await repo.save({
      user: {
        id: 'u-1',
        email: 'alice@devora.ai',
        role: 'learner',
        createdAt: createdAt.toISOString(),
        verifiedAt: verified.toISOString(),
      },
      passwordHash: 'scrypt$salt$hash',
    });

    expect(user.update).toHaveBeenCalledWith({
      where: { id: 'u-1' },
      data: {
        email: 'alice@devora.ai',
        passwordHash: 'scrypt$salt$hash',
        role: 'learner',
        verifiedAt: verified,
      },
    });
    expect(result.user.verifiedAt).toBe(verified.toISOString());
  });
});
