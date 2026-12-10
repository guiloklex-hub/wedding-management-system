import { defineConfig } from "prisma/config";
import { schemaEngineUrl } from "./src/lib/database-url";

// O Prisma 7 não carrega mais o .env sozinho.
try {
  process.loadEnvFile();
} catch {}

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    seed: "tsx prisma/seed.ts",
  },
  ...(process.env.DATABASE_URL ? { datasource: { url: schemaEngineUrl() } } : {}),
});
