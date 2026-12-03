# Evidencia de sesión 19: pruebas y CI

| Proyecto | Integrantes y versión |
|---|---|
| VehicleControlApp Web · DazaDev | Ivan Dario Madrid Daza, trabajo individual. Versión 1.0 del 3 de diciembre de 2026. Cerrada el 3 de diciembre de 2026. |

**Por qué hago este trabajo.** El 1 de diciembre de 2026 decidí hacer, antes de publicar, la semana 8 de la cartilla en la [sesión 18](evidencia-sesion-18-concurrencia.md) y la semana 10 en esta. La semana 10 pide probar el flujo, las reglas y la integración de core-service con Hasura: pruebas de permisos y errores, un recorrido E2E del navegador con Playwright y CI (integración continua: una revisión automática en GitHub que instala, revisa el código y los tipos, corre las pruebas y compila en cada cambio). Su criterio: «Tipos, build y pruebas pasan en CI».

**Mis decisiones del 1 de diciembre de 2026**, después de que Claude Code verificara las sugerencias de otro agente revisor:
- Agregar Playwright para un recorrido E2E del navegador dentro del repositorio, porque la cartilla lo pide.
- Si la app se publica en un solo servicio o en dos, y en qué proveedor, lo decido cuando el instructor me dé su recomendación. Hasta entonces no se prepara nada de publicar.
- Sin necesidad de decidirlo yo, según la recomendación de Claude Code: el error de tipos de `vehiculos.spec.ts` se arregla como primer cambio; el CI corre en cada push a `main` y en los pull requests; las fechas fijas de los recorridos de Chrome de la sesión 17 se aplazan, salvo que volvamos a cambiar pantallas.

## 1. Registro de trabajo real

| Fecha real | Trabajo realizado | Comprobación o resultado | Archivos |
|---|---|---|---|
| 1 dic 2026 | Le pasé a Claude Code el encargo de otro agente revisor para verificar cinco hallazgos contra el repositorio, sin modificar archivos. Después le pedí separar lo realmente necesario y respondí las tres decisiones | Se confirmaron los cinco. `tsc --noEmit` en core-service sale con código 1 por `vehiculos.spec.ts(164,75)`; `tsconfig.build.json` excluye las pruebas; `.github/workflows/` solo tiene el flujo del prototipo; las fechas fijas de los recorridos están en el Hasura falso (8) y en tres scripts; la cartilla (páginas 24 a 27) pide Playwright y CI y no nombra proveedor | — |
| 1 dic 2026 | Abrí la sesión. Primer cambio: el arreglo de tipos en `apps/core-service/src/vehiculos/vehiculos.spec.ts`, que tipa como `Array<() => Promise<unknown>>` las tres llamadas que se prueban con un id no válido | Con Node 24.22.2: `npx tsc --noEmit -p apps/core-service/tsconfig.json`, código de salida 0; `npm run check`, 226 de 226. Una primera corrida falló porque Claude Code la lanzó con Node 22 | `apps/core-service/src/vehiculos/vehiculos.spec.ts` |
| 1 dic 2026 | Script `typecheck` en core-service y en la raíz, sumado a `npm run check`. Prueba nueva `src/hasura/metadata.spec.ts`: lee `infra/hasura/metadata/metadata.json` y falla si alguna tabla da permisos a un rol, porque la cartilla pide que Hasura no permita lectura anónima. Vigila el archivo del repositorio, no la configuración del proyecto en Hasura Cloud | `npm run check`: código de salida 0, 227 de 227, en unos 3 s. Comprobación de que detecta un permiso: con un `select_permissions` agregado un momento a la metadata, la prueba falló y señaló `.metadata.sources[0].tables[5].select_permissions`; la metadata se restauró con `git checkout` | `package.json`, `apps/core-service/package.json`, `apps/core-service/src/hasura/metadata.spec.ts`, `README.md`, `docs/guia-desarrollo.md` |
| 1 dic 2026 | Recorrido del navegador con Playwright (`@playwright/test` 1.65.1, la etiqueta `latest`, sin scripts de instalación bloqueados por npm 12): `apps/web-app/playwright.config.ts`, `e2e/hasura-falso.ts` (Hasura falso con el simulado de core-service y una contraseña nueva en cada corrida), `e2e/recorrido.spec.ts` (ingresar, recargar, registrar el ingreso del día) y `e2e/tsconfig.json` para sus tipos. Script `test:navegador`; `test-results/` y `playwright-report/` en `.gitignore`. Para correrlo, Claude Code detuvo mis servidores de desarrollo (vite, core-service y su `nest start --watch`), que ocupaban los puertos, sin cerrar las terminales | «1 passed (8.1s)». Comprobación de que detecta un fallo: con la renovación rota un momento en el Hasura simulado, falló en la línea 19, al recargar, porque no apareció «Mis vehículos»; el archivo se restauró con `git checkout`. `npm run typecheck` revisa también el recorrido; sin su `tsconfig.json`, la regla `erasableSyntaxOnly` de la web rechazaba las clases de core-service que importa | `apps/web-app/`, `package.json`, `package-lock.json`, `.gitignore` |
| 1 dic 2026 | Revisión automática en `.github/workflows/revision.yml`: en cada push a `main` y en cada pull request, con Node de `.node-version` y npm 12, corre `npm ci`, lint, tipos, unitarias, e2e de core-service, compilación y el recorrido; si el recorrido falla, guarda su captura y su rastro 7 días. Versiones de las acciones consultadas en GitHub: `checkout` v7, `setup-node` v7, `upload-artifact` v7 | Los mismos pasos en local, en orden, con Node 24.22.2: `npm ci` (7 s), lint, tipos, unitarias (227), e2e (71) y compilación con código 0; el recorrido pasó después de detener el `nest start --watch` que volvía a ocupar el puerto 3000. En GitHub todavía no ha corrido: falta el push | `.github/workflows/revision.yml`, `docs/guia-desarrollo.md`, `README.md` |
| 1 dic 2026 | Commit `75b95a4` con el typecheck, la prueba de la metadata, Playwright, el CI y sus notas, en uno solo porque los dos cambios compartían líneas de `package.json`, el README y la guía; push a GitHub | Primera corrida de la revisión en GitHub ([46685503367](https://github.com/Tecno85/vehicle-control-app-web/actions/runs/46685503367)): «success» en todos los pasos, de 15:58:19 a 16:03:13 UTC (unos 5 minutos). Unitarias «227 passed (227)», e2e «71 passed (71)», `npm ci` «found 0 vulnerabilities», recorrido «1 passed (7.8s)»; el paso que guarda la captura se omitió porque nada falló | `.github/workflows/revision.yml` |
| 1 dic 2026 | Claude Code hizo, a mi pedido, un PDF con el resumen de cómo vamos y qué falta, con las letras y colores de las evidencias, y me redactó un mensaje para pedirle orientación al instructor sobre cómo y dónde publicar | PDF de 2 páginas, revisado página por página. No es una evidencia de sesión | `Asesor_Técnico/Sesión_19/resumen-como-vamos-1-dic-2026.pdf` |
| 3 dic 2026 | Decidí cerrar la sesión sin esperar la respuesta del instructor: lo de la semana 10 ya estaba hecho, y dónde publicar se decide en la sesión de la semana 11. En las comprobaciones del cierre, `npm audit` encontró 2 vulnerabilidades altas nuevas en `minimatch`, que solo usa `@nestjs/cli`, la herramienta que compila y arranca core-service en desarrollo. Claude Code actualizó `@nestjs/cli` de 12.0.12 a 12.0.15, la versión `latest`, dentro del rango `^12.0.0` que ya tenía `package.json` | Antes: «2 high severity vulnerabilities». Después: `minimatch` 11.0.9 y «found 0 vulnerabilities»; las comprobaciones de la sección 3 pasan con la versión nueva | `package-lock.json` |


## 2. Matriz de pruebas

El paso 1 de la semana 10 pide una matriz de pruebas desde las historias, las reglas y los riesgos. Cada fila dice qué se protege y qué prueba falla si se rompe. «Unitarias» y «e2e» son las de core-service (`npm test` y `npm run test:e2e`, con el Hasura simulado); «Navegador» es el recorrido con Playwright.

| Qué se protege | Por qué importa | Prueba |
|---|---|---|
| Ingresar con correo y contraseña; el mismo mensaje para un correo inexistente, una contraseña equivocada o una cuenta desactivada; 429 al sexto intento en un minuto | Que nadie adivine cuentas ni pruebe contraseñas sin límite | e2e: `acceso.e2e-spec.ts` |
| La sesión: renovar, reutilizar una renovación (cierra ese ingreso), el límite de 30 días, cerrar sesión y el 403 desde otro sitio | Que una sesión robada o vieja no sirva | e2e: `acceso.e2e-spec.ts`; unitarias: `sesion.service.spec.ts` |
| Recargar la página sin volver a pedir la contraseña | Lo que Katerin hace todos los días | Navegador: `recorrido.spec.ts` |
| Un token de acceso vencido o alterado responde 401 | La cartilla: «tokens vencidos» | e2e: `acceso.e2e-spec.ts` |
| Cada cuenta ve solo lo suyo: vehículos, ingresos, gastos, categorías y documentos de otra cuenta responden 404 y no cambian | La cartilla: «un recurso ajeno … confirma rechazo» | e2e: `vehiculos.e2e-spec.ts` y `acceso.e2e-spec.ts` |
| Un id mal escrito responde 400 sin consultar Hasura; un campo de más responde 400 con «Este campo no está permitido.» | La cartilla: «cambios de id» y «body con campos extra» | Unitarias: `vehiculos.spec.ts`; e2e: `vehiculos.e2e-spec.ts` |
| Hasura con error, caído o lento responde 503, sin el secreto ni la dirección de Hasura | La cartilla: «errores/timeout de Hasura» | Unitarias: `hasura.service.spec.ts` |
| Hasura sin permisos para ningún rol en la metadata del repositorio | La cartilla: «Hasura no permite lectura anónima» | Unitarias: `metadata.spec.ts` |
| Vehículos: placa única por cuenta, datos según el tipo, con ingresos no cambia de tipo, con registros se desactiva en lugar de eliminarse | Reglas de la evidencia de sesión 3 | Unitarias: `vehiculos.spec.ts`; e2e: `vehiculos.e2e-spec.ts` |
| Ingresos: uno por vehículo y fecha, motivo si el taxi difiere de la cuota, inDrive solo en particulares habilitados, sin fechas futuras | Reglas de Katerin y de la sesión 13 | Unitarias: `ingresos.service.spec.ts`; e2e; navegador |
| Gastos y categorías: categoría de la cuenta y activa, una categoría usada se desactiva y no se elimina | Reglas de la sesión 15 | Unitarias: `gastos.service.spec.ts` y `categorias.service.spec.ts`; e2e |
| Documentos: estado calculado con la fecha de Bogotá y próximos vencimientos de la flota | Reglas de la sesión 16 | Unitarias: `documentos.service.spec.ts`; e2e |
| Dos acciones a la vez no rompen las reglas (vehículo desactivado, tipo, eliminar) | Semana 8 | e2e con carreras simuladas; PostgreSQL con dos transacciones reales ([sesión 18](evidencia-sesion-18-concurrencia.md)) |
| Los tipos de core-service y del recorrido, la compilación y todo lo anterior en cada cambio | La cartilla: «Tipos, build y pruebas pasan en CI» | Revisión automática: `.github/workflows/revision.yml` |

**Lo que no cubre ninguna prueba automática:** la configuración del proyecto en Hasura Cloud y en Neon (se comprueba a mano, como en la sesión 18), la parte visual (los recorridos de Chrome de la sesión 17, fuera del repositorio, con sus fechas fijas aplazadas) y la app publicada, que todavía no existe.

## 3. Pruebas

Comprobaciones del cierre, el 3 de diciembre de 2026, con Node 24.22.2 y npm 12.2.3, desde la raíz:

| Comprobación | Resultado real |
|---|---|
| `npm run check` (lint, tipos de core-service y del recorrido, unitarias) | Código de salida 0; «227 passed (227)» |
| `npm run build` | Código de salida 0. El paquete principal mide 613,56 kB, con el aviso conocido de los 500 kB |
| `npm run test:e2e` | Código de salida 0; «71 passed (71)» |
| `npm run test:navegador` (el recorrido con Playwright) | Código de salida 0; «1 passed (5.3s)» |
| `npm audit` | «found 0 vulnerabilities», después de actualizar `@nestjs/cli` (sección 1) |
| Revisión automática en GitHub | La corrida del 1 de diciembre, en la sección 1. Esta actualización correrá con el push del cierre |
| Revisión del orden del repositorio (los comandos de la guía) | 54,9 MB confirmados (`docs/` 53,63 MB, `apps/` 0,73 MB, `infra/` 0,02 MB y el prototipo 0,23 MB); las mismas 31 capturas sin citar de las sesiones 3, 6 y 10, que sus evidencias describen como archivo; solo `main.tsx` y `guia/main.tsx` sin importadores, que son entradas de la app. Esta sesión no agregó capturas ni archivos sin uso |

**Sin capturas de pantalla:** esta sesión no cambió ninguna pantalla. El recorrido con Playwright guarda su propia captura y su rastro solo cuando falla.

## 4. Registro de prompts

| Rol | Quién o qué herramienta |
|---|---|
| Redacción y ejecución | Claude Code (Claude Opus 5.5) |
| Revisión y envío | Ivan Dario Madrid Daza envía cada mensaje y aprueba cada paso |
| Revisión externa | Otro agente revisor redactó el encargo del prompt 1; lo pegué tal cual |

**Cómo se trabajó:** sin borradores de prompt. Mis mensajes son el texto de cada prompt; Claude Code propuso cada paso, lo aprobé y lo aplicó, anotando mis mensajes al momento. Los siete elementos se reconstruyen aquí a partir de esos mensajes y de lo que quedó anotado.

### Prompt 1 · la revisión del otro agente y mis decisiones (1 de diciembre de 2026)

Texto exacto enviado, con el encargo del otro agente revisor pegado:

```text
Aqui te paso:

Actúa como revisor del avance de VehicleControlApp Web, no como implementador.
Hoy es 1 de diciembre de 2026 y la entrega en el SENA es el 17 de diciembre de 2026.

Contexto verificado:
- La sesión 18 (reglas y concurrencia, semana 8) está cerrada en versión 1.0:
  commit 7f06193, etiqueta sesion-18-v1.0, árbol de Git limpio.
- La próxima sesión es la 19 (semana 10: revisión automática, recorrido e2e del
  navegador dentro del repositorio y pruebas de permisos que falten). Después
  sigue publicar (semana 11).
- La evidencia de sesión 18 ya deja estos pendientes: fechas relativas en los
  recorridos de Chrome, corregir el error de tipos de vehiculos.spec.ts, y la
  sesión 19 con GitHub Actions.

Quiero que verifiques cada hallazgo contra el repositorio real, no que los des
por ciertos. Para cada uno dime: si se confirma o no, la prueba (archivo:línea o
salida de comando), la propuesta, y qué decisión depende de mí.

Hallazgos a verificar:

1. Error de tipos TS2345. Corre `tsc --noEmit` en apps/core-service. Hoy da
   error en src/vehiculos/vehiculos.spec.ts:164 por tipar el arreglo de llamadas
   como Promise<void> y Promise<Vehiculo>. Confirma que `npm run build` excluye
   las pruebas y que el CI de la sesión 19 lo va a atrapar. Propón el arreglo
   mínimo (por ejemplo tipar como Array<() => Promise<unknown>>) y confirma que
   no cambia el comportamiento de las 226 pruebas.

2. Recorridos visuales clavados en noviembre. Revisa los scripts en
   Asesor_Técnico/Sesión_17/scripts-prueba-visual/navegador (fuera del
   repositorio). Cuenta las referencias a «2026-11» y «noviembre de 2026» en
   prueba-categorias.mjs, prueba-gastos.mjs y prueba-ingresos.mjs, y revisa si
   prueba-estilo.mjs también falla. La evidencia dice que fallan cuatro. Propón
   cómo generar los datos relativos a la fecha de hoy o congelar la fecha en el
   script, y qué implica cada opción.

3. Proveedor de publicación sin decidir. Revisa la cartilla del instructor
   (semana 11 y anexo C): pide HTTPS, Hasura solo para core-service con su
   secreto privado, secretos por entorno, revisar costos y ensayar respaldo y
   restauración, pero no nombra proveedor. Prepara una comparación de opciones
   con criterios concretos (HTTPS, compatibilidad con Neon/Hasura, manejo de
   secretos, costo, esfuerzo de configuración) y dime cuál recomiendas y por qué.
   No asumas un proveedor.

4. CI inexistente. Revisa .github/workflows: solo está
   publish-session-3-prototype.yml. Propón el pipeline de la sesión 19, que debe
   incluir `tsc --noEmit`, lint, unitarias y e2e. Indica qué falta y en qué orden
   montarlo.

5. Recorrido e2e del navegador dentro del repositorio. Hoy los recorridos viven
   fuera del repositorio (Carpeta Sesión_17). Dime qué hace falta para que uno de
   ellos entre al repositorio y corra en el CI, sin versionar capturas ni datos
   sensibles.

Reglas del encargo:
- No modifiques archivos ni hagas commits. Primero verificas y propones; yo
  decido qué se aplica.
- No inventes fechas, proveedores, resultados ni decisiones. Lo que no conste,
  dilo y márcalo como pendiente.
- Separa con claridad: (a) se arregla ya, (b) va en la sesión 19, (c) es para
  después de entregar, (d) se descarta.
- Usa lenguaje sencillo y en español, como en la documentación del proyecto.

Formato de salida:
1. Una tabla con: hallazgo, ¿se confirma?, prueba, propuesta.
2. El detalle de cada punto, con el comando o archivo:línea que lo respalda.
3. Una lista final: qué propongo aplicar ya, qué en la sesión 19, qué después y
   qué descartar.
4. Las preguntas concretas que necesitan mi decisión, una por una.
```

```text
Quiero que analicemos de lo que me propones a decidir que es realmente necesario. Lo que sea realmente necesario me haces el favor de explicarmelo mejor para que tomemos la decisión. Gracias
```

```text
Respeustas:
1. Si.
2. Esperemos hasta que el instructor nos comente.
3. También esperemos la recomendación del instructor.
Gracias
```

Las tres preguntas eran: 1, agregar Playwright; 2, publicar en un solo servicio; 3, escoger el proveedor después de revisar juntos los precios vigentes.

**Los siete elementos, según el encargo y mis mensajes:**

| Elemento | Contenido |
|---|---|
| Rol | Claude Code: revisor del avance, no implementador |
| Objetivo | Verificar contra el repositorio cinco hallazgos del otro agente revisor, proponer qué hacer con cada uno y, en la segunda vuelta, separar lo realmente necesario y explicármelo para decidir |
| Contexto | La sesión 18 cerrada en su versión 1.0; la sesión 19 era la semana 10 (revisión automática, recorrido del navegador y pruebas de permisos); la entrega en el SENA el 17 de diciembre de 2026 |
| Datos o archivos | `apps/core-service/src/vehiculos/vehiculos.spec.ts` y `tsconfig.build.json`; `.github/workflows/`; los recorridos de Chrome de `Asesor_Técnico/Sesión_17/scripts-prueba-visual/navegador/`; la cartilla del instructor, semanas 10 y 11 y anexo C |
| Restricciones | Sin modificar archivos ni hacer commits; sin inventar fechas, proveedores, resultados ni decisiones; separar lo que se arregla ya, lo de la sesión 19, lo de después de entregar y lo que se descarta; lenguaje sencillo y en español |
| Formato de salida | Una tabla de hallazgos, el detalle de cada uno con su comando o archivo y línea, la lista de qué aplicar y cuándo, y las preguntas para mí, una por una |
| Criterios de aceptación | Cada hallazgo confirmado o descartado con una prueba real; ninguna decisión tomada por mí sin preguntarme |

**Resultado:** se confirmaron los cinco hallazgos (fila del 1 de diciembre en la sección 1). Mis decisiones están al comienzo de esta evidencia. Lo que respondió Claude Code sobre los proveedores no quedó anotado en detalle; la decisión quedó en esperar la recomendación del instructor.

### Prompt 2 · abrir la sesión: tipos, permisos de Hasura, Playwright y la revisión automática (1 de diciembre de 2026)

Texto exacto enviado:

```text
Abramosla ya. Apenas tenga respeusta por parte del instructor te confirmo. Gracias
```

Después del arreglo de tipos, Claude Code me propuso el plan del resto de la sesión (script de tipos, prueba de que Hasura no permite lectura anónima, recorrido con Playwright, CI, matriz de pruebas y documentos) y me preguntó si hacía el commit del arreglo. Respondí:

```text
Si, si aportan realmente al proyecto. Gracias
```

Después de Playwright, el CI y la matriz, Claude Code me preguntó si hacía los commits y el push, para que la revisión corriera por primera vez en GitHub. Respondí:

```text
Si, por favor. Gracias
```

**Los siete elementos, según mis mensajes y el plan que aprobé:**

| Elemento | Contenido |
|---|---|
| Rol | Claude Code: desarrollador con NestJS, React, Playwright y GitHub Actions |
| Objetivo | Hacer la semana 10 de la cartilla: corregir el error de tipos, revisar los tipos en cada cambio, probar que Hasura no permite lectura anónima, llevar un recorrido del navegador al repositorio y montar la revisión automática en GitHub |
| Contexto | Mis decisiones del prompt 1; la cartilla pide un recorrido con Playwright y que «Tipos, build y pruebas pasan en CI»; los recorridos de Chrome viven fuera del repositorio |
| Datos o archivos | `vehiculos.spec.ts`, los `package.json`, `infra/hasura/metadata/metadata.json`, el Hasura simulado de core-service (`apps/core-service/test/hasura-simulado.ts`), `apps/web-app/` y `.github/workflows/` |
| Restricciones | Solo lo que aporte de verdad al proyecto; versiones `latest` comprobadas; sin capturas, secretos ni datos reales en el repositorio; nada de publicar hasta la respuesta del instructor; commits y push solo cuando los pida |
| Formato de salida | Los cambios con sus comprobaciones, la matriz de pruebas (sección 2) y las notas de esta evidencia |
| Criterios de aceptación | `tsc --noEmit` sin errores; la prueba de la metadata falla si se agrega un permiso; el recorrido falla si se rompe la renovación; la revisión automática pasa en GitHub |

**Archivos creados o cambiados**

| Archivo | Qué cambió |
|---|---|
| `apps/core-service/src/vehiculos/vehiculos.spec.ts` | Tipa como `Array<() => Promise<unknown>>` las tres llamadas que se prueban con un id no válido |
| `package.json` y `apps/core-service/package.json` | El script `typecheck`, sumado a `npm run check`, y `test:navegador` |
| `apps/core-service/src/hasura/metadata.spec.ts` | Nuevo: falla si alguna tabla de la metadata da permisos a un rol |
| `apps/web-app/playwright.config.ts`, `e2e/hasura-falso.ts`, `e2e/recorrido.spec.ts`, `e2e/tsconfig.json` y `package.json` | Nuevos: el recorrido del navegador (ingresar, recargar y registrar el ingreso del día) con su Hasura falso |
| `.github/workflows/revision.yml` | Nuevo: la revisión automática en cada push a `main` y en cada pull request |
| `package-lock.json` y `.gitignore` | `@playwright/test` 1.65.1; los resultados del recorrido fuera del repositorio |
| `README.md` y `docs/guia-desarrollo.md` | Cómo correr el recorrido, `npm run check` con los tipos y la revisión automática |

**Comandos ejecutados**, con Node 24.22.2: `npx tsc --noEmit -p apps/core-service/tsconfig.json`, `npm run check`, `npm run test:e2e`, `npm run build`, `npm run test:navegador` y `npm ci`; en GitHub, la corrida de la revisión automática.

**Comprobaciones:** las de la sección 1.

**Decisiones y problemas durante el prompt.**
- **Node 22:** una primera corrida falló porque Claude Code la lanzó con Node 22; con Node 24 pasó.
- **Los tipos del recorrido:** sin su propio `tsconfig.json`, la regla `erasableSyntaxOnly` de la web rechazaba las clases de core-service que importa el Hasura falso.
- **Los puertos:** para correr el recorrido, Claude Code detuvo mis servidores de desarrollo, sin cerrar las terminales; el `nest start --watch` volvía a ocupar el puerto 3000 y hubo que detenerlo otra vez.
- **Un solo commit:** `75b95a4` junta el typecheck, la prueba de la metadata, Playwright y la revisión automática, porque compartían líneas de `package.json`, el README y la guía. El arreglo de tipos tuvo su propio commit, `3b267dd`.

### Prompt 3 · el resumen de cómo vamos y el mensaje al instructor (1 de diciembre de 2026)

Claude Code me contó el resultado del CI y me preguntó si cerrábamos la sesión o la dejábamos abierta hasta la respuesta del instructor. Respondí:

```text
Si esperamos la instrucción del instructor. En que podemos ir adelantando. Gracias
```

Claude Code me propuso qué adelantar mientras tanto. Respondí:

```text
No creo que dejemos asi. Dame un resumen de como vamos y que nos hace falta. Gracias
```

Claude Code me dio el resumen de cómo vamos y qué falta. Le pedí:

```text
Dame este resumen en un pdf y me das la ruta donde lo crees. También quiero pedirte me des el texto con lenguaje sencillo para ver si le escribo al instuctor para que nos de orientación de si se publica en un solo servicio o en dos y en que proveedor. Gracias
```

```text
Por whatsApp, creo que debemos hacerlo más corto. Qué me dices. Gracias
```

**Los siete elementos, según mis mensajes:**

| Elemento | Contenido |
|---|---|
| Rol | Claude Code: quien resume el estado del proyecto y redacta en lenguaje sencillo |
| Objetivo | Un resumen de cómo vamos y qué falta, en PDF, y un mensaje corto para pedirle orientación al instructor sobre si se publica en un solo servicio o en dos, y en qué proveedor |
| Contexto | La semana 10 hecha y la revisión automática pasando en GitHub; la publicación (semana 11) en espera de la respuesta del instructor |
| Datos o archivos | Las evidencias, el índice de evidencias y la cartilla; el estilo de los PDF de las evidencias |
| Restricciones | Sin presentar como hecho lo que falta; el mensaje para WhatsApp, más corto |
| Formato de salida | Un PDF y su ruta; el texto del mensaje, listo para enviar |
| Criterios de aceptación | El PDF revisado página por página; un mensaje que el instructor pueda responder en pocas líneas |

**Resultado:** el PDF está en `Asesor_Técnico/Sesión_19/resumen-como-vamos-1-dic-2026.pdf` (sección 1). El texto del mensaje al instructor no quedó anotado en esta evidencia, y su respuesta todavía no llega.

### El cierre (3 de diciembre de 2026)

Texto exacto enviado:

```text
En que podemos seguir trabajando antes del despliegue. Gracias
```

Claude Code me propuso, en orden: cerrar la sesión 19, preparar los materiales de la entrega final de la semana 12, la segunda prueba con Katerin y, solo si cambiaba mi decisión del 1 de diciembre, los ajustes para publicar que no dependen del proveedor. Me sugirió cerrar la 19 y después adelantar la entrega final. Respondí:

```text
Listo, trabajemos como me sugieres. Gracias
```

Claude Code cerró la sesión con el procedimiento de `.claude/skills/cerrar-sesion/SKILL.md`: corrió las comprobaciones (sección 3), actualizó `@nestjs/cli` por las vulnerabilidades que encontró `npm audit` (sección 1), redactó los prompts a partir de mis mensajes y puso al día los documentos.

## 5. Pendientes y próximo paso

| Pendiente | Responsable | Fecha |
|---|---|---|
| Corregir el error de tipos de `vehiculos.spec.ts` | Claude Code | Hecho el 1 de diciembre de 2026 |
| Revisión automática en GitHub Actions y un recorrido del navegador dentro del repositorio | Claude Code, con Ivan | Hecho el 1 de diciembre de 2026 |
| La respuesta del instructor: si se publica en un solo servicio o en dos, y en qué proveedor | Instructor | Por definir |
| Publicar la app (semana 11) | Ivan, con Claude Code | Por definir, después de la respuesta del instructor |
| Que los datos ficticios de los recorridos de Chrome usen fechas relativas a hoy | Claude Code, con Ivan | Aplazado: solo si volvemos a cambiar pantallas |
| Preparar los materiales de la entrega final de la semana 12: manual de uso, guion de la presentación con el caso rechazado y el dossier | Ivan, con Claude Code | Sesión 20; fecha por definir |
| Segunda prueba con Katerin | Ivan | Por definir |
| A5 y el límite de la recarga doble | Claude Code, con Ivan | Después de entregar el proyecto en el SENA; fecha por definir |

## Fuentes

- La cartilla del instructor: semana 10 (pruebas y CI), semana 11 y anexo C (publicar).
- [Evidencia de sesión 18](evidencia-sesion-18-concurrencia.md): las reglas y la concurrencia, y los pendientes que pasaron a esta sesión.
- [Evidencia de sesión 17](evidencia-sesion-17-mejoras-visuales.md): los recorridos de Chrome.
- [Guía de desarrollo](guia-desarrollo.md): cómo correr las pruebas, el recorrido y la revisión automática.

## Historial de versiones

| Versión | Fecha | Cambios |
|---|---|---|
| 0.1 | 1 de diciembre de 2026 | Apertura: la revisión del otro agente, mis decisiones y el registro de mis mensajes. Después, notas del trabajo técnico, la matriz de pruebas, la primera corrida en GitHub y el resumen de cómo vamos. |
| 1.0 | 3 de diciembre de 2026 | Cierre: las pruebas del cierre, la actualización de `@nestjs/cli`, los prompts redactados completos, los pendientes y las fuentes. |
