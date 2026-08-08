import { env } from "./env";

interface ParsedConnection {
  host: string;
  port: string;
  database: string;
  user: string;
}

const parseConnectionString = (url: string): ParsedConnection => {
  const match = url.match(
    /^postgres(?:ql)?:\/\/([^:]+):[^@]*@([^:]+):(\d+)\/([^?]+)/
  );
  if (!match) {
    return { host: "", port: "", database: "", user: "" };
  }
  const [, user, host, port, database] = match;
  return { user, host, port, database };
};

export const supabase = {
  databaseUrl: env.DATABASE_URL,
  directUrl: env.DIRECT_URL,

  connection: parseConnectionString(env.DIRECT_URL || env.DATABASE_URL),

  pooler: {
    transactionPort: 6543,
    sessionPort: 5432,
  },

  prisma: {
    datasources: {
      db: { url: env.DATABASE_URL },
    },
  },
} as const;

export const isSupabaseConfigured = (): boolean =>
  supabase.databaseUrl.startsWith("postgresql://") ||
  supabase.databaseUrl.startsWith("postgres://");
