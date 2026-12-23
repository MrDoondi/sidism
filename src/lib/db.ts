import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

export class DatabaseUnavailableError extends Error {
  constructor() {
    super("Database is not configured.");
    this.name = "DatabaseUnavailableError";
  }
}

export function getDb(): PrismaClient {
  if (!process.env.DATABASE_URL) throw new DatabaseUnavailableError();
  if (!globalForPrisma.prisma) {
    globalForPrisma.prisma = new PrismaClient({ log: [] });
  }
  return globalForPrisma.prisma;
}
