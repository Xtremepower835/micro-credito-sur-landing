import js from "@eslint/js";
import globals from "globals";

export default [
  { ignores: ["dist/", "node_modules/", "dist-test*", "scripts/"] },
  js.configs.recommended,
  {
    files: ["src/**/*.js", "public/**/*.js"],
    languageOptions: { globals: { ...globals.browser } }
  },
  {
    files: ["*.config.js", "vite.config.js", "eslint.config.js", "tests/**/*.js"],
    languageOptions: { globals: { ...globals.node } }
  }
];
