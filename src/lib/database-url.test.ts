import path from "node:path";
import { describe, expect, it } from "vitest";
import { databasePath, databaseUrl, schemaEngineUrl } from "./database-url";

describe("database-url", () => {
  it("resolve caminhos relativos a partir de prisma/, como no Prisma 6", () => {
    expect(databasePath("file:./dev.db")).toBe(path.join(process.cwd(), "prisma", "dev.db"));
  });

  it("mantém caminhos absolutos e ignora parâmetros", () => {
    expect(databasePath("file:/srv/casamento/dev.db?connection_limit=1")).toBe(path.resolve("/srv/casamento/dev.db"));
  });

  it("gera URL file:// codificada para o adaptador e caminho cru para a CLI", () => {
    const url = "file:/tmp/dir com espaço/banco.db";
    expect(databaseUrl(url)).toBe("file:///tmp/dir%20com%20espa%C3%A7o/banco.db");
    expect(schemaEngineUrl(url)).toBe("file:/tmp/dir com espaço/banco.db");
  });

  it("recusa bancos que não são SQLite local", () => {
    expect(() => databasePath("postgresql://localhost/db")).toThrow();
    expect(() => databasePath("")).toThrow();
  });
});
