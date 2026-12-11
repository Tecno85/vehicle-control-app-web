# Evidencia de sesión 26: segunda auditoría técnica

| Proyecto | Integrantes y versión |
|---|---|
| VehicleControlApp Web · DazaDev | Ivan Dario Madrid Daza, trabajo individual. Versión 0.1 del 10 de diciembre de 2026. En curso. |

**Por qué hago este trabajo.** Después de cerrar la sesión 25, le pedí a Claude Code usar un subagente para una segunda auditoría técnica del repositorio, sin cambiar nada, y después aplicar lo que sugirió. Es trabajo fuera de la cartilla.

**Lo que encontró la auditoría.** Ningún problema crítico ni grave: un hallazgo importante (MEDIUM-1) y nueve mejoras recomendadas (LOW-1 a LOW-9). El subagente no leyó las evidencias. Claude Code me pasó primero el informe tal como llegó, y al empezar a aplicarlo revisó las evidencias 24 y 25 y me corrigió: cinco hallazgos ya tenían una decisión mía (sección 2). El informe completo, con ese cruce, quedó fuera del repositorio, en `Asesor_Técnico/Sesión_26/auditoria-2026-12-10.md`.

**Mis decisiones del 10 de diciembre de 2026.**
- Aplicar LOW-1 (un límite para renovar y cerrar la sesión), LOW-2 (contar los caracteres como la base y rechazar el año 0000 en el filtro por mes) y actualizar Playwright a 1.66.
- El límite de LOW-1: 60 por minuto entre las dos rutas y todas las cuentas.
- Revisar yo en Railway y en Vercel si la publicación espera a que pase la revisión automática de GitHub.

**Autoría.** Escribo en primera persona lo que decidí, pedí hacer o probé. Claude Code (Claude Opus 5.5) lanzó el subagente que hizo la auditoría (también Claude Opus 5.5), cruzó el informe con las evidencias, programó los cambios con sus pruebas, ejecutó las comprobaciones y redactó esta evidencia. Las decisiones son mías.

## 1. Registro de trabajo real

| Fecha real | Trabajo realizado | Comprobación o resultado | Archivos |
|---|---|---|---|
| 10 dic 2026 | Le pedí a Claude Code usar un subagente para una consulta y le pasé mi prompt de auditoría. Claude Code lanzó un subagente de propósito general con mi prompt sin cambios y le añadió el contexto: lo que el alcance deja fuera a propósito, el límite conocido de Safari, que revisara `apps/`, `infra/` y la configuración raíz, y que solo usara comandos de lectura, sin leer los `.env`, sin compilar, sin las e2e y sin servidores | El subagente usó 40 herramientas en unos 5 minutos. `npm run check`: lint y tipos sin errores; 244 pruebas de core-service y 59 de la web. `npm audit`: 2 vulnerabilidades bajas en desarrollo y 0 con `--omit=dev`. `git status` limpio al terminar | — |
| 10 dic 2026 | Le pedí aplicar lo que sugería. Claude Code revisó las evidencias 24 y 25 y me corrigió cinco hallazgos que ya tenían decisión (sección 2). Comprobó él mismo los dos nuevos que iba a aplicar. Guardó el informe con ese cruce en `Asesor_Técnico/Sesión_26/`. Respondí sus preguntas | LOW-1: `renovar` y `cerrar` en `sesion.controller.ts` no tenían ningún límite. LOW-2: con `validator` 13.15.35, `'❤️'.repeat(40)` tiene 80 puntos de código e `isLength(s, {max: 40})` da `true`. En un PostgreSQL 15 temporal (puerto 5499, borrado al terminar), `select '0000-01-01'::date` dio «ERROR: date/time field value out of range: "0000-01-01"». Las fechas de los formularios ya rechazaban el año 0000 (`isISO8601` estricto da `false`) | — |
| 10 dic 2026 | LOW-1: un tercer límite con nombre en `@nestjs/throttler`, `renovar-y-cerrar`, de 60 por minuto, que solo usan `POST /api/sesion/renovar` y `DELETE /api/sesion`, con su guard `LimiteSesionGuard`. Cada ruta salta los límites que no son suyos. Responde 429 `DEMASIADOS_INTENTOS` con «Hay demasiadas solicitudes en este momento. Espera un minuto y vuelve a intentarlo.» y no borra la cookie. Al probarlo, Claude Code encontró que la librería cuenta aparte cada ruta; con una clave propia, renovar y cerrar cuentan juntas. En la web, un 429 al abrir la página lleva a «sin conexión» con «Reintentar», y al cerrar sesión, al aviso de falla, sin perder la sesión | La prueba e2e nueva falló primero (la renovación 61 respondió 200, porque cada ruta llevaba su propia cuenta) y pasó con la clave propia. `test/acceso.e2e-spec.ts`: 21 pruebas, todas pasaron | `apps/core-service/src/auth/limite-sesion.guard.ts` (nuevo), `auth.module.ts`, `sesion.controller.ts` y `sesion.reglas.ts`, `apps/core-service/test/acceso.e2e-spec.ts`, `docs/api-core-service.md`, `docs/guia-desarrollo.md` |
| 10 dic 2026 | LOW-2: `LargoMaximo` en `common/validacion.ts` reemplaza a `@MaxLength` en los cinco DTO y cuenta los caracteres como PostgreSQL en `varchar(n)`. `leerMes` rechaza el año 0000: `?mes=0000-01` responde 400 «Escribe el mes como AAAA-MM.» en lugar de 503 | Unitarias nuevas: seis «❤️» (12 caracteres) se rechazan con «La placa tiene hasta 10 caracteres.» y cinco (10) pasan; `leerMes('0000-01')` da `null`. E2e: el nombre de categoría con 21 «❤️» responde 400 con «El nombre tiene hasta 40 caracteres.», y `?mes=0000-01`, 400. `npm run test:e2e` de core-service: «80 passed (80)». El lint avisó de `no-misused-spread` por `[...valor]`; se cambió por `Array.from(valor)`, que cuenta lo mismo, y el aviso desapareció | `apps/core-service/src/common/validacion.ts` y su `.spec.ts`, `fechas.ts` y su `.spec.ts`, los cinco `crear-*.dto.ts`, `apps/core-service/test/vehiculos.e2e-spec.ts` |
| 10 dic 2026 | Playwright: `@playwright/test` 1.65.2 → 1.66.0 en la web. Para correr el recorrido, Claude Code detuvo mis `npm run dev:web` y `dev:api`, que ocupaban los puertos 5173 y 3000. Mis terminales quedaron abiertas | `npx playwright --version`: «Version 1.66.0». Recorrido del navegador, que compila core-service con LOW-1 y LOW-2: «2 passed». `npm run check`: lint y tipos sin errores, 246 pruebas de core-service y 59 de la web. `npm audit`: las mismas 2 vulnerabilidades bajas de `minimatch` | `apps/web-app/package.json`, `package-lock.json` |
| 10 dic 2026 | Le pedí los commits. Claude Code hizo tres, uno por cambio, cada uno con su nota de esta evidencia: `0848769` `fix: límite para renovar y cerrar la sesión`, `63ef208` `fix: largos como en la base y mes del año 0000` y `d9b352e` `chore: actualizar Playwright a 1.66` | Las versiones intermedias de esta evidencia se armaron desde el último commit, y la última coincidió con el archivo completo. En una copia de trabajo temporal, cada uno de los dos primeros por separado: `npm run check` sin errores (244 y 246 pruebas de core-service, 59 de la web) y e2e de core-service «80 passed (80)». El tercero es el estado probado completo (fila anterior) | — |
| 10 dic 2026 | Le pedí a Claude Code analizar con un subagente el orden de las carpetas del repositorio y de `Asesor_Técnico`, sin cambiar nada. El subagente (Claude Opus 5.5, solo lectura) las midió contra las reglas de orden de AGENTS.md. No encontró barrels, carpetas `hooks/`, archivos sin importadores ni artefactos versionados. Propuso: quitar `tsconfigPaths` de las dos configuraciones de vitest de core-service, porque ningún `tsconfig` tiene `paths`; quitar los campos vacíos de la plantilla de su `package.json`; poner al día la frase de estado de `requerimientos-y-modelo.md`, y borrar los cuadros intermedios de los videos de la sesión 17 | `grep -rn '"paths"' apps/*/tsconfig*.json`: nada. `git ls-files -ci --exclude-standard`: nada. `Asesor_Técnico`: 918 MB, de ellos unos 101 MB en carpetas `cuadros-*` de `Sesión_17`, que solo citan los scripts que las crean | — |
| 10 dic 2026 | Le pedí aplicarlo sin afectar la app. Claude Code quitó `tsconfigPaths` y su comentario en inglés de `vitest.config.ts` y `vitest.config.e2e.ts`; quitó `description`, `author` y `license: "UNLICENSED"` de `apps/core-service/package.json`, como ya está el de la web, porque contradecía el `LICENSE` MIT de la raíz; y en `requerimientos-y-modelo.md` agregó que la app está publicada desde el 8 de diciembre de 2026 (evidencia de sesión 22), sin cambiar la fecha del estado. Fuera de git borró las 7 carpetas `cuadros-*` de `Sesión_17` (los `.mp4` siguen al lado), dos `.txt` vacíos de `Sesión_14/scripts-prueba-estilo/` y la caché suelta `apps/node_modules/` | `npm run check`: lint y tipos sin errores, 246 pruebas de core-service y 59 de la web. `npm run test:e2e` de core-service: «80 passed (80)». `npm run build` de core-service sin errores. `Asesor_Técnico` pasó de 918 a 816 MB y Time Machine sigue «[Included]» | `apps/core-service/vitest.config.ts`, `vitest.config.e2e.ts` y `package.json`, `package-lock.json`, `docs/requerimientos-y-modelo.md` |

## 2. Hallazgos de la auditoría y lo que decidí

| ID | Hallazgo | Decisión |
|---|---|---|
| MEDIUM-1 | Pocas pruebas de la interfaz, y cada push a `main` publica | Las pruebas por pantalla ya las descarté (F-18) y Playwright en celular quedó para después de la entrega (F-10), en la sesión 24. Lo nuevo: reviso yo si Railway y Vercel esperan a la revisión automática |
| LOW-1 | Renovar y cerrar la sesión consultan la base sin límite | 60 por minuto entre las dos rutas |
| LOW-2 | Los largos no se cuentan como en la base, y `?mes=0000-01` termina en 503 | Corregir |
| LOW-3 | El correo único de la base distingue mayúsculas | Ya decidido en la sesión 24 (F-07): migración después de la entrega |
| LOW-4 | Sin cabeceras de seguridad | Ya decidido en la sesión 24 (F-11): descartado por ahora |
| LOW-5 | `sesiones` crece sin limpieza | Ya decidido en la sesión 24 (F-03): limpieza manual en la guía de desarrollo |
| LOW-6 | Las páginas de registros piden más datos de los necesarios | No lo escogí |
| LOW-7 | Dependencias | Playwright 1.66. TypeScript 6 y `minimatch` siguen como se decidió en las sesiones 24 y 20 |
| LOW-8 | Líneas largas, una comprobación repetida en la web y las categorías dentro de `vehiculos/` | No lo escogí |
| LOW-9 | Acciones de la CI sin fijar por SHA y npm sin versión menor | No lo escogí |

## Notas para el cierre

Mis mensajes de esta sesión, con su texto exacto:

1. «Quiero usar unsubagente para una consulta. Me ayudas. gracias»
2. Mi prompt de la auditoría, pegado:

```text
Actúa como un Senior Software Engineer especializado
  en auditoría y revisión de proyectos de software.

  Realiza una revisión exhaustiva del repositorio actual.

  OBJETIVOS:

  1. Detectar errores lógicos y bugs.
  2. Identificar vulnerabilidades de seguridad.
  3. Evaluar la arquitectura del proyecto.
  4. Revisar calidad y mantenibilidad del código.
  5. Detectar problemas de rendimiento.
  6. Revisar manejo de excepciones.
  7. Evaluar pruebas y cobertura.
  8. Identificar dependencias problemáticas.

  REGLAS:

  - Inspecciona primero la estructura del proyecto.
  - Analiza las relaciones entre módulos.
  - Utiliza Git diff cuando corresponda.
  - No modifiques ningún archivo.
  - No inventes vulnerabilidades.
  - Comprueba cada hallazgo antes de reportarlo.
  - Evita señalar problemas puramente estilísticos
    como errores críticos.

  CLASIFICACIÓN:

  CRITICAL: vulnerabilidad o error crítico.
  HIGH: problema grave.
  MEDIUM: problema importante.
  LOW: mejora recomendada.

  INFORME FINAL:

  - Resumen ejecutivo.
  - Problemas encontrados.
  - Archivo y línea afectados.
  - Evidencia del problema.
  - Impacto potencial.
  - Solución recomendada.
  - Falsos positivos descartados.
  - Evaluación general del proyecto.
```

3. «Hagamos lo que me sugieres. gracias»
4. Mis respuestas en el cuadro de preguntas de Claude Code: «LOW-1: límite en sesión (Recomendado), LOW-2: largos y mes (Recomendado), Playwright 1.66»; «Lo reviso yo»; «60 por minuto (Recomendado)».
5. «Si gracias», cuando Claude Code me preguntó si hacía los commits.
6. «Hagamos un análisis en un subagrente  de la estructura de las carpetas del proyecto y las del repo. Quiero que sea lo más minimalista y organizado posible. Qué me dices. No cambies nada. Gracias»
7. «Si, apliquemos los cambios, la idea es que no se afecte la funcionalida de la app. Gracias», cuando Claude Code propuso un commit `chore` con los cambios del repositorio y borrar los cuadros de la sesión 17.

## Historial de versiones

| Versión | Fecha | Cambios |
|---|---|---|
| 0.1 | 10 de diciembre de 2026 | Apertura: la auditoría con el subagente, el cruce con las evidencias 24 y 25 y los cambios que escogí, programados y probados |
