
import path from "node:path";
import { config } from "dotenv";
import { PrismaClient } from "./generated/client/client";
import { PrismaNeon } from "@prisma/adapter-neon";

config({ path: path.resolve(__dirname, "../../../.env") });

const globalForPrisma = globalThis as unknown as {
  __prismaClient: PrismaClient | undefined;
};

function createClient(): PrismaClient {
  const connectionString = process.env.DATABASE_URL;

  if (!connectionString) {
    throw new Error("[database] DATABASE_URL is not set.");
  }

  const adapter = new PrismaNeon({ connectionString });

  return new PrismaClient({
    adapter,
    log:
      process.env.NODE_ENV === "development"
        ? ["query", "error", "warn"]
        : ["error"],
  });
}

export const db = globalForPrisma.__prismaClient ?? createClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.__prismaClient = db;
}

export * from "./generated/client/client";
