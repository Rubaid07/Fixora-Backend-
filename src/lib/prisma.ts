import "dotenv/config";
import { PrismaClient } from "../generated/prisma";
import { PrismaPg } from "@prisma/adapter-pg";

const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) {
  throw new Error(
    "Missing DATABASE_URL. Set DATABASE_URL in your environment or .env file.",
  );
}

export const prisma = new PrismaClient({
  adapter: new PrismaPg(databaseUrl),
});
