import { describe, it, expect, beforeEach, afterAll } from "vitest";
import { readFileSync, existsSync, rmSync } from "node:fs";
import { build } from "../scripts/build.js";

const OUT = "dist-test";

describe("build de la landing de Micro Crédito Sur", () => {
  beforeEach(() => rmSync(OUT, { recursive: true, force: true }));
  afterAll(() => rmSync(OUT, { recursive: true, force: true }));

  it("inyecta la versión en el pie de página", () => {
    const html = readFileSync(build({ version: "abc1234", outDir: OUT }), "utf8");
    expect(html).toContain("Versión: abc1234");
    expect(html).not.toContain("__APP_VERSION__");
  });

  it("usa 'dev' como versión por defecto", () => {
    const html = readFileSync(build({ outDir: OUT }), "utf8");
    expect(html).toContain("Versión: dev");
  });

  it("copia estilos y el diagrama de arquitectura", () => {
    build({ outDir: OUT });
    expect(existsSync(`${OUT}/styles.css`)).toBe(true);
    expect(existsSync(`${OUT}/arquitectura.html`)).toBe(true);
  });

  it("incluye nombre, propuesta, servicios y contacto", () => {
    const html = readFileSync(build({ outDir: OUT }), "utf8");
    expect(html).toContain("Micro Crédito Sur");
    for (const id of ["propuesta", "servicios", "contacto"]) {
      expect(html).toContain(`id="${id}"`);
    }
  });

  it("enlaza al diagrama y este existe", () => {
    const html = readFileSync(build({ outDir: OUT }), "utf8");
    expect(html).toContain('href="arquitectura.html"');
  });
});
