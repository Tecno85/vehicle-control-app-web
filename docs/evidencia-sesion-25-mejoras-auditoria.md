# Evidencia de sesión 25: mejoras de una auditoría técnica

| Proyecto | Integrantes y versión |
|---|---|
| VehicleControlApp Web · DazaDev | Ivan Dario Madrid Daza, trabajo individual. Versión 0.1 del 10 de diciembre de 2026. En curso. |

**Por qué hago este trabajo.** Le pedí a Claude Code una auditoría técnica completa del repositorio, sin cambiar nada: errores lógicos, seguridad, arquitectura, calidad, rendimiento, manejo de errores, pruebas y dependencias, con cada hallazgo comprobado antes de reportarlo. Después le pedí aplicar las mejoras que sugirió, en su orden. Es trabajo fuera de la cartilla.

**Lo que encontró la auditoría.** Ningún problema crítico ni grave. Un hallazgo importante (MEDIUM-1) y siete mejoras recomendadas (LOW-1 a LOW-7), además de trece sospechas que comprobó y descartó, entre ellas una redirección abierta en la página de ingreso: react-router 8 la bloquea. Al empezar a aplicarlas, Claude Code revisó las evidencias anteriores y corrigió dos puntos de su propia auditoría: LOW-4 (limpiar `sesiones`) ya lo decidí en la sesión 24, y en LOW-7 las dos versiones de TypeScript tienen motivo (sesión 24) y `npm audit fix` ya se intentó en la sesión 20.

**Mis decisiones del 10 de diciembre de 2026.**
- Aplicar las mejoras en el orden de la auditoría.
- Además del límite de 5 intentos por minuto por correo, un límite total de 30 intentos por minuto para el ingreso.
- Agregar a la revisión automática una prueba de las reglas de la base con PostgreSQL real.
- Rechazar las cifras con puntos mal puestos, con el mensaje «Escribe la cifra en pesos, como 70.000.».
- Registrar la pila de un error inesperado, sin su mensaje.

## 1. Registro de trabajo real

| Fecha real | Trabajo realizado | Comprobación o resultado | Archivos |
|---|---|---|---|
| 10 dic 2026 | Le pedí a Claude Code una auditoría técnica del repositorio, sin modificar archivos. Leyó core-service completo, las migraciones y la metadata de Hasura, la configuración de Vercel y de la revisión automática, y el acceso, la API y la carga de datos de la web | `npm run check`: lint y tipos sin errores; 244 pruebas de core-service y 40 de la web. `npm audit`: «2 low severity vulnerabilities» en `minimatch`, el pendiente de la sesión 20. Comprobó en Chromium que `history.replaceState` con `/\evil.example/x` lanza `SecurityError` (el navegador lo lee como `http://evil.example/x`), y en el código de react-router 8.5.2 que `validateNavigationTarget` rechaza la navegación externa | — |
| 10 dic 2026 | Le pedí aplicar las mejoras en su orden. Claude Code revisó las evidencias 20 y 24 y me corrigió LOW-4 y LOW-7; respondí sus cuatro preguntas (sección 2) | — | — |
| 10 dic 2026 | MEDIUM-1: un segundo límite para el ingreso, de 30 intentos por minuto entre todos los correos, junto al de 5 por correo. Usa los límites con nombre de `@nestjs/throttler` 6.8.0, cada uno con su forma de contar. Con el total, el mensaje no le atribuye los intentos a la titular: «Hay demasiados intentos de ingreso en este momento. Espera un minuto y vuelve a intentarlo.» Una prueba e2e nueva hace 30 intentos con correos inventados y comprueba que el de la titular, con su contraseña correcta, recibe ese 429 | `test/acceso.e2e-spec.ts`: 20 pruebas, todas pasaron (la del límite por correo sigue igual). Lint, tipos y 244 pruebas unitarias de core-service, sin errores | `apps/core-service/src/auth/sesion.reglas.ts`, `limite-ingreso.guard.ts` y `auth.module.ts`, `apps/core-service/test/acceso.e2e-spec.ts`, `docs/api-core-service.md`, `docs/guia-desarrollo.md` |
| 10 dic 2026 | Para correr el recorrido, Claude Code detuvo mis `npm run dev:web` y `dev:api`, que ocupaban los puertos 5173 y 3000. Mis terminales quedaron abiertas | `lsof`: puertos libres | — |
| 10 dic 2026 | LOW-1 y LOW-2: `destinoDe` lee el destino con `URL`, como el navegador, y solo lo acepta si queda en el mismo origen. Así rechaza también `/<tabulador>/otro.sitio`, que el navegador convierte en `//otro.sitio`, como `/\otro.sitio`; Claude Code lo encontró al preparar la corrección. Las reglas del acceso pasaron de `AccesoProvider.tsx` y `PaginaIngreso.tsx` a `acceso-reglas.ts`, sin React, para probarlas: a dónde volver, cuándo se renueva y se repite una petición, y cuándo termina la sesión. Pruebas unitarias nuevas de esas reglas y del cliente HTTP, y una segunda prueba en el recorrido del navegador, que ingresa con `volver=/%5Cotro.sitio/vehiculos` | Unitarias de la web: 58 (18 nuevas), todas pasaron. Lint y tipos de la web, sin errores. Recorrido del navegador: «2 passed». Con la regla anterior puesta a propósito, la prueba nueva falló, y la captura mostró «Algo falló al mostrar esta página»; con la regla nueva restaurada, pasó | `apps/web-app/src/features/auth/acceso-reglas.ts` y `acceso-reglas.spec.ts` (nuevos), `AccesoProvider.tsx` y `PaginaIngreso.tsx`, `apps/web-app/src/api/api-client.spec.ts` (nuevo), `apps/web-app/e2e/recorrido.spec.ts`, `docs/guia-desarrollo.md`, `README.md` |
| 10 dic 2026 | LOW-3: `infra/hasura/prueba-reglas.sql` crea datos ficticios y comprueba 14 casos: que la base rechace cada regla con el nombre que espera core-service (placa, ingreso del día y categoría repetidos; eliminar un vehículo con ingresos, gastos o documentos; registrar en un vehículo desactivado; un ingreso que no corresponde al tipo; cambiar el tipo o quitar inDrive con ingresos). Un trabajo nuevo en la revisión automática aplica las migraciones en un PostgreSQL 18 vacío y corre la prueba, en paralelo con la revisión de siempre. Al probarlo, Claude Code encontró que un PostgreSQL instalado en español da los mensajes traducidos, sin la palabra «constraint» que busca core-service; Neon los da en inglés. Por eso la prueba fija los mensajes en inglés | En un PostgreSQL 15.18 temporal (en el puerto 5499, sin tocar el que tengo instalado, y borrado al terminar): con las tres migraciones, «Las reglas de la base rechazaron los 14 casos con el nombre que espera core-service.», código 0; sin la migración de reglas, se detuvo con «Se esperaba el rechazo por "vehiculo_activo_al_registrar", pero se guardó…», código 3. El YAML del workflow es válido, con los trabajos `revision` y `reglas-de-la-base`. El trabajo nuevo todavía no ha corrido en GitHub: correrá con el push | `infra/hasura/prueba-reglas.sql` (nuevo), `.github/workflows/revision.yml`, `docs/guia-desarrollo.md` |
| 10 dic 2026 | LOW-5: en el valor del ingreso, el del gasto y la cuota del taxi, los puntos van de mil en mil («70.000», «1.200.000») o no van. Si no, el campo dice «Escribe la cifra en pesos, como 70.000.» Antes, «70.5» se guardaba como 705 y «6.0000» como 60000. Mientras el valor del taxi tenga los puntos mal puestos, tampoco pide el motivo | Unitarias de la web: 59, todas pasaron, con casos nuevos en los tres formularios («70.5», «6.0000», «1.20.000», «.70000», «70000.», «85.5», «8.5000» y «7.0000» se rechazan; «1.200.000» y «$ 85.000» se aceptan). Lint y tipos, sin errores. Capturas: pendientes para el cierre | `apps/web-app/src/utils/formato.ts`, `ingreso-formulario.ts`, `gasto-formulario.ts` y `vehiculo-formulario.ts`, con sus `*.spec.ts` |
| 10 dic 2026 | LOW-6, en cuatro partes. (1) Un error inesperado se registra con su tipo y las líneas `at …` de su pila, que dicen el archivo y la línea, sin el mensaje. (2) `recortado` pasó a `common/validacion.ts`: estaba copiado en 5 DTO (la auditoría decía 6; el sexto era `recortadoOVacioANulo`, propio del vehículo). (3) El 404 `VEHICULO_NO_ENCONTRADO`, repetido en cuatro servicios, pasó a `common/errores.ts`, y la lectura del id de cada ruta, repetida en cinco controladores, a `idDeLaRuta` en `common/ids.ts`, con el mismo mensaje de cada ruta. (4) Registrar un ingreso revisa que Hasura responda una lista, como los gastos y los documentos: antes, otro formato daba 404 en lugar de 503 | Lint y tipos de core-service, sin errores. Unitarias: 244, todas pasaron; la del filtro de errores comprueba que se registre la pila y no el texto «dato-privado» del mensaje. E2e de core-service: «79 passed (79)», incluidos los cinco mensajes de id no válido | `apps/core-service/src/common/errores.filter.ts` y su `.spec.ts`, `errores.ts`, `ids.ts` y `validacion.ts`; los cinco DTO `crear-*.dto.ts`; `vehiculos.service.ts`, `ingresos.service.ts`, `gastos.service.ts` y `documentos.service.ts`; los cinco controladores; `docs/guia-desarrollo.md` |
| 10 dic 2026 | LOW-7: `npm update`, dentro de los rangos de `package.json`. Subieron, entre otras: `@nestjs/common`, `core`, `platform-express` y `testing` 12.4.0 → 12.6.3; `@nestjs/schematics` 12.0.13 → 12.0.17; `@mui/material` y `@mui/icons-material` 9.5.0 → 9.6.0; `react-router` 8.5.2 → 8.5.4; `vite` 8.3.6 → 8.4.2; `@vitejs/plugin-react` 6.2.1 → 6.3.1; `oxlint` 1.92.0 → 1.97.0; `@playwright/test` 1.65.1 → 1.65.2 y `@fontsource/saira` 5.3.0 → 5.3.1. Solo cambió `package-lock.json`. Quedan, como estaba decidido: TypeScript 6 en core-service (sesión 24), `@types/node` 24, que corresponde a Node 24, y `minimatch` 11.0.9, porque `@nestjs/cli` 12.0.15, la más reciente, todavía la pide (sesión 20) | `npm outdated`: solo `@types/node` 26 y TypeScript 7. `npm audit`: las mismas «2 low severity vulnerabilities». `npm run check`: 244 pruebas de core-service y 59 de la web. Compilación: el paquete principal pasó de 616,41 kB (189,23 kB comprimido) a 619,51 kB (190,35 kB). E2e: «79 passed (79)». Recorrido del navegador: «2 passed» | `package-lock.json`, `docs/guia-desarrollo.md` |

## 2. Hallazgos de la auditoría y lo que decidí

| ID | Hallazgo | Decisión |
|---|---|---|
| MEDIUM-1 | El ingreso cuenta los intentos solo por correo: con correos distintos, cada petición calcula un Argon2id sin tope | Límite total de 30 intentos por minuto |
| LOW-1 | `volver=/\…` pasa el filtro de la página de ingreso y deja la pantalla «Algo falló» | Corregir |
| LOW-2 | La web no tiene pruebas unitarias del acceso | Agregarlas |
| LOW-3 | La revisión automática no prueba las reglas de la base con PostgreSQL real | Agregar la prueba ahora |
| LOW-4 | `sesiones` crece sin limpieza | Ya decidido en la sesión 24: limpieza manual en la guía de desarrollo |
| LOW-5 | Un punto mal puesto cambia la cifra sin avisar | Rechazar con mensaje |
| LOW-6 | Duplicaciones pequeñas, una comprobación distinta en ingresos y el registro de errores sin la pila | Unificar y registrar la pila sin el mensaje |
| LOW-7 | Dependencias | Actualizar las versiones menores. TypeScript y `minimatch` siguen como se decidió en las sesiones 24 y 20 |

Las respuestas que escogí en el cuadro de preguntas de Claude Code: «30 por minuto (Recomendado)», «Sí, ahora (Recomendado)», «Rechazar con mensaje (Recomendado)» y «Sí, la pila sin el mensaje (Recomendado)».

## 3. Registro de prompts

Notas para redactar al cierre.

### Prompt 1 · la auditoría técnica (10 de diciembre de 2026)

Mensaje enviado (texto exacto):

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

### Prompt 2 · aplicar las mejoras (10 de diciembre de 2026)

Mensaje enviado (texto exacto entre comillas):

- «Listo, apliquemos las mejoras que me sugieres en su orden. Gracias»

## Historial de versiones

| Versión | Fecha | Cambios |
|---|---|---|
| 0.1 | 10 de diciembre de 2026 | Apertura: la auditoría, mis decisiones, MEDIUM-1, LOW-1, LOW-2, LOW-3, LOW-5, LOW-6 y LOW-7 programados y probados, y las notas de los dos prompts |
