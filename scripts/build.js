import { cpSync, mkdirSync, readFileSync, writeFileSync, rmSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

export function build({ version = "dev", srcDir = "src", outDir = "dist" } = {}) {
  rmSync(outDir, { recursive: true, force: true });
  mkdirSync(outDir, { recursive: true });
  cpSync(srcDir, outDir, { recursive: true });
  const indexPath = join(outDir, "index.html");
  const html = readFileSync(indexPath, "utf8").replaceAll("__APP_VERSION__", version);
  writeFileSync(indexPath, html);
  return indexPath;
}

if (resolve(process.argv[1] ?? "") === fileURLToPath(import.meta.url)) {
  const version = process.env.APP_VERSION || "dev";
  build({ version });
  console.log(`Build listo. Versión: ${version}`);
}
