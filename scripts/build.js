import { cpSync, mkdirSync, readFileSync, writeFileSync, rmSync } from "node:fs";
import { join } from "node:path";

const version = process.env.VITE_APP_VERSION || process.env.APP_VERSION || "dev";
rmSync("dist", { recursive: true, force: true });
mkdirSync("dist", { recursive: true });
cpSync("public", "dist", { recursive: true });
const srcIndex = readFileSync("index.html", "utf8");
const outIndex = srcIndex
  .replace('</head>', `  <script>window.__APP_VERSION__ = ${JSON.stringify(version)};</script>\n</head>`)
  .replace('<span id="version">Versión: dev</span>', `<span id="version">Versión: ${version}</span>`);
writeFileSync(join("dist", "index.html"), outIndex);
cpSync("src", "dist/src", { recursive: true });
console.log(`Build listo. Version: ${version}`);
