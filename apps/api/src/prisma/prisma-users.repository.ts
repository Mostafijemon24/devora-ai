import type { PrismaClient, User as PrismaUser } from '@prisma/client';
import type { User, UserRole } from '@devora/shared';
import type { StoredUser, UsersRepository } from '../auth/users.repository';

/** The slice of PrismaClient this repository needs (keeps it easy to mock). */
export type UsersPrisma = Pick<PrismaClient, 'user'>;

function toStoredUser(row: PrismaUser): StoredUser {
  const user: User = {
    id: row.id,
    email: row.email,
    role: row.role as UserRole,
    createdAt: row.createdAt.toISOString(),
    verifiedAt: row.verifiedAt ? row.verifiedAt.toISOString() : null,
  };
  return { user, passwordHash: row.passwordHash };
}

/**
 * PostgreSQL-backed users repository (Prisma). Implements the same
 * UsersRepository contract as the in-memory one — the service is unchanged.
 */
export class PrismaUsersRepository implements UsersRepository {
  constructor(private readonly prisma: UsersPrisma) {}

  async findByEmail(email: string): Promise<StoredUser | null> {
    const row = await this.prisma.user.findUnique({ where: { email: email.toLowerCase() } });
    return row ? toStoredUser(row) : null;
  }

  async create(record: StoredUser): Promise<StoredUser> {
    const row = await this.prisma.user.create({
      data: {
        id: record.user.id,
        email: record.user.email.toLowerCase(),
        passwordHash: record.passwordHash,
        role: record.user.role,
        verifiedAt: record.user.verifiedAt ? new Date(record.user.verifiedAt) : null,
        createdAt: new Date(record.user.createdAt),
      },
    });
    return toStoredUser(row);
  }

  async save(record: StoredUser): Promise<StoredUser> {
    const row = await this.prisma.user.update({
      where: { id: record.user.id },
      data: {
        email: record.user.email.toLowerCase(),
        passwordHash: record.passwordHash,
        role: record.user.role,
        verifiedAt: record.user.verifiedAt ? new Date(record.user.verifiedAt) : null,
      },
    });
    return toStoredUser(row);
  }
}
