import type { User } from '@devora/shared';

export interface StoredUser {
  user: User;
  passwordHash: string;
}

/**
 * Persistence boundary for users. The in-memory implementation below is the
 * dev/default; a Postgres-backed implementation (Prisma) drops in behind this
 * same interface in the database phase — no service changes required.
 */
export interface UsersRepository {
  findByEmail(email: string): Promise<StoredUser | null>;
  create(record: StoredUser): Promise<StoredUser>;
  save(record: StoredUser): Promise<StoredUser>;
}

/** ⚠️ DEV SCAFFOLDING — process-memory store, replaced by Postgres later. */
export class InMemoryUsersRepository implements UsersRepository {
  private readonly byEmail = new Map<string, StoredUser>();

  async findByEmail(email: string): Promise<StoredUser | null> {
    return this.byEmail.get(email.toLowerCase()) ?? null;
  }

  async create(record: StoredUser): Promise<StoredUser> {
    this.byEmail.set(record.user.email.toLowerCase(), record);
    return record;
  }

  async save(record: StoredUser): Promise<StoredUser> {
    this.byEmail.set(record.user.email.toLowerCase(), record);
    return record;
  }
}
