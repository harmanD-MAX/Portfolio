import { Pool } from "pg";

const globalForPg = globalThis as unknown as {
  pgPool?: Pool;
};

export function getPostgresPool(): Pool | null {
  const connectionString =
    process.env.POSTGRES_URL ||
    process.env.DATABASE_URL ||
    process.env.SUPABASE_DB_URL ||
    process.env.POSTGRES_PRISMA_URL ||
    process.env.POSTGRES_URL_NON_POOLING;

  if (!connectionString) {
    return null;
  }

  if (!globalForPg.pgPool) {
    const isRemote =
      connectionString.includes("supabase") ||
      connectionString.includes("aws") ||
      connectionString.includes("sslmode") ||
      !connectionString.includes("localhost");

    globalForPg.pgPool = new Pool({
      connectionString: connectionString.trim().replace(/^["']|["']$/g, ""),
      ssl:
        process.env.NODE_ENV === "production" || isRemote
          ? { rejectUnauthorized: false }
          : undefined,
      max: 10,
      idleTimeoutMillis: 30000,
      connectionTimeoutMillis: 8000,
    });
  }
  return globalForPg.pgPool;
}
