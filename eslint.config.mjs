import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Coverage reports geram HTML/JS auxiliares com lint próprio.
    "coverage/**",
    "android/**/build/**",
    // Prisma Client gerado por `prisma generate`.
    "src/generated/**",
  ]),
]);

export default eslintConfig;
