import path from "node:path";
import { pathToFileURL } from "node:url";

export function databasePath(url = process.env.DATABASE_URL): string {
  if (!url?.startsWith("file:")) throw new Error("DATABASE_URL deve apontar para SQLite local");
  const name = decodeURIComponent(url.slice(5).split("?")[0]);
  return path.resolve(path.isAbsolute(name) ? "/" : path.join(process.cwd(), "prisma"), name);
}

// Prisma 6 resolvia "file:./dev.db" a partir de prisma/; o adaptador do
// Prisma 7 resolve a partir do cwd. Fixar o caminho absoluto mantém o mesmo
// arquivo de banco das instalações existentes.
export function databaseUrl(url = process.env.DATABASE_URL): string {
  return pathToFileURL(databasePath(url)).href;
}

// O schema engine (db push) não decodifica %20 em URLs file://, então a CLI
// recebe o caminho cru, com barras normais para funcionar também no Windows.
export function schemaEngineUrl(url = process.env.DATABASE_URL): string {
  return `file:${databasePath(url).split(path.sep).join("/")}`;
}
