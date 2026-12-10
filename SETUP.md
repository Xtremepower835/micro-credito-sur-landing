# Pasos de configuración (una sola vez)

1. Crear repo en GitHub, subir esto en la rama `develop` y crear `main`. Dar acceso de lectura al profesor.
2. `npm install` (genera `package-lock.json`, necesario para `npm ci`). Commitearlo.
3. Fly.io: `flyctl auth login` → `flyctl apps create <nombre>` (ajusta `app` en fly.toml, `PROD_URL` en deploy.yml y el README) → `flyctl tokens create deploy` → guardar en GitHub: Settings → Secrets and variables → Actions → `FLY_API_TOKEN`.
4. Settings → Branches → Add rule para `main`:
   - Require a pull request before merging (1 approval)
   - Require status checks to pass → seleccionar `ci` (aparece tras la primera ejecución del CI)
   - Do not allow bypassing (incluye admins)
5. Cada integrante hace al menos un commit/PR propio.
6. Demo: commit del feature dummy en `develop` (ej. banner en src/index.html) → PR → CI → aprobación de otro integrante → merge → ver el cambio y la versión en la URL.

## Automatizar con opencode
El archivo `PROMPT_OPENCODE.md` tiene un prompt para que opencode ejecute estos pasos (repo, Fly, secrets, protección de rama, PR de prueba). Necesitas haber hecho `gh auth login` y `flyctl auth login` antes.
