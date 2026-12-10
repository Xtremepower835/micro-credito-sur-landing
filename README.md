# Micro Crédito Sur · Landing en producción

Evaluación 2 · INFO8002 Computación en la Nube (UTEM) · Grupo 7
Integrantes: Diego Muñoz, Martin Fuentes, Benjamin Carvajal, Ivan Diaz.

Landing de **Micro Crédito Sur**, la fintech de préstamos pequeños por app que diseñamos en la evaluación 1 (50.000 clientes, peaks a fin de mes, regulación CMF y alta disponibilidad).

- **Producción:** https://mcsur-landing-g7.fly.dev
- **Plataforma:** Fly.io (HTTPS automático)
- **Diagrama animado de la arquitectura de la evaluación 1:** `/arquitectura.html` en la misma URL

## Cómo ejecutar

```bash
# Con Docker (un solo comando)
docker compose up --build      # http://localhost:8080

# Desarrollo local
npm ci
npm run lint && npm test
npm run build                  # genera dist/
```

## Pipeline

```mermaid
flowchart LR
  A[develop / feature/*] -->|Pull request| B[CI]
  B --> B1[npm ci] --> B2[eslint] --> B3[vitest] --> B4[npm audit] --> B5[docker build] --> B6[trivy]
  B6 -->|check verde + 1 aprobación| C[Merge a main]
  C --> D[flyctl deploy] --> E[curl -f verifica la versión]
```

| Momento | Etapa | Herramienta |
|---|---|---|
| Pull request | Instalación, linter, pruebas (5), auditoría, build Docker, escaneo | npm ci, eslint, vitest, npm audit, docker build, trivy |
| Merge en main | Despliegue y verificación | flyctl, curl |

La versión desplegada (SHA corto del commit) aparece en el pie de página de la landing.

## Flujo de ramas

Trabajo en `develop` o `feature/*` → PR a `main` → CI en verde + 1 aprobación de otro integrante → merge → deploy automático.
`main` está protegida: sin push directo, check `ci` obligatorio.

## Docker

Multi-stage (`node:20-alpine` para construir → `nginx-unprivileged` para servir), usuario no root, `.dockerignore`, healthcheck, puerto 8080.

## Secretos

Solo en GitHub Secrets: `FLY_API_TOKEN`. No hay credenciales en el repositorio.

## Relación con la evaluación 1

En la evaluación 1 propusimos para Micro Crédito Sur un monolito modular en contenedores (ECS Fargate, 3 tareas en 3 zonas) con Aurora PostgreSQL, ALB + WAF, Cognito, SQS + Lambda y S3 con respaldo en otra región. En aquel momento comparamos us-east-1 y São Paulo, y dejamos la región de Chile como opción futura porque aún no estaba disponible.

**Actualización:** el 11 de noviembre de 2026 AWS abrió la región South America (Chile), con 3 zonas de disponibilidad, en acceso anticipado para clientes seleccionados; la disponibilidad general se espera antes de fin de 2026. Por eso la arquitectura objetivo pasa a ser **la región de Chile**: menor latencia para nuestros clientes y mejor encaje con la Ley 21.719 al mantener los datos en el país. Al inicio la región ofrece servicios básicos de cómputo, almacenamiento, redes y bases de datos, así que antes de migrar hay que confirmar la disponibilidad de Fargate, Aurora, Cognito, WAF, SQS, Lambda y KMS, y los precios, que aún no están publicados.

**Costo (estimación del 13 de noviembre de 2026, AWS Pricing Calculator):** USD 1.538,45 al mes y USD 18.461,40 a 12 meses, es decir, cerca del 38 % del presupuesto de USD 4.000 mensuales. Los valores se calcularon con precios de us-east-1 y se reestimarán para Chile cuando estén publicados. Principales ítems: Cognito 600, Aurora 386,18, Fargate 108,12, VPC 21,90, Elastic Load Balancing 17,01, S3 12,20, WAF 9,60, KMS 3,30 y SQS 0,40 (Lambda 0). Estimación: https://calculator.aws/#/estimate?id=2bd483be77c91acd276c02e2a466e2baad21427a

Esta evaluación implementa solo la **landing** y su **cadena de entrega** (contenedor + CI/CD). Diferencias con la propuesta y su justificación:

| Evaluación 1 | Evaluación 2 | Por qué |
|---|---|---|
| Fargate + ALB + WAF en la región de Chile | Contenedor en Fly.io (región Santiago) | Costo y tiempo: capa gratuita, HTTPS automático y despliegue con un comando; la región de Chile de AWS está en acceso anticipado y aún sin catálogo ni precios completos. El mismo contenedor se puede mover a Fargate sin cambios. |
| Aurora, Cognito, SQS/Lambda, S3 | No incluidos | Alcance: una landing estática no maneja pagos, usuarios ni documentos. |
| Infraestructura como código | GitHub Actions + `flyctl` | Alcance: demostrar el flujo PR → CI → merge → producción. |

## Costo de esta solución

Fly.io con una máquina `shared-cpu-1x` de 256 MB que se detiene sin tráfico (costo cercano a cero), y GitHub Actions en capa gratuita.

## Qué mejoraríamos

Migrar el contenedor a Fargate en la región de Chile cuando esté disponible de forma general, reestimar costos con precios de esa región, agregar infraestructura como código, alarmas y prueba de carga (15 → 75 → 150 solicitudes/s).

## Uso de IA

Se usó IA (Claude, de Anthropic) como apoyo para generar la estructura inicial del proyecto, el Dockerfile y los workflows, y para organizar el texto. El equipo revisó y probó el resultado y puede explicar cada parte del pipeline y del Dockerfile. Las cifras de costos salen de AWS Pricing Calculator.

<!-- deploy: mcsur-landing-g7 scl -->
