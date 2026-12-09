# Evidencia de sesión 24: diagnóstico técnico y guía de arquitectura

| Proyecto | Integrantes y versión |
|---|---|
| VehicleControlApp Web · DazaDev | Ivan Dario Madrid Daza, trabajo individual. Versión 1.0 del 9 de diciembre de 2026. Cerrada el 9 de diciembre de 2026. |

**Por qué hago este trabajo.** Quiero entender la arquitectura del proyecto para tener argumentos técnicos cuando se lo presente al instructor. Le pedí a Claude Code una explicación en lenguaje sencillo. Después le pasé un diagnóstico técnico del repositorio, que preparó otro agente de IA a mi pedido, para saber qué tomar de él. Es trabajo fuera de la cartilla.

**Lo que encontró Claude Code al revisar el diagnóstico contra el código.** El diagnóstico tiene 18 hallazgos (F-01 a F-18). Casi todos coinciden con el código, pero hay matices:
- **F-04** exagera el riesgo. Como Vercel reenvía `/api`, el navegador envía `Sec-Fetch-Site: same-origin` y NestJS acepta la petición aunque falte `WEB_APP_ORIGIN`. Solo fallaría con un navegador que no envíe ese encabezado.
- **F-02:** las dos versiones de TypeScript tienen un motivo. `@nestjs/cli` 12.0.15, que compila core-service, exige `typescript ~6.0.2`, y la web usa la 7, que es la estable recomendada.
- **F-03** calcula 96 filas al día en `sesiones`, pero eso supone usar la app 24 horas seguidas. La web solo renueva al abrir o recargar, o cuando vence el token mientras se usa.
- **F-09** no es un descuido: la evidencia de sesión 16 describe y prueba que, al editar un documento, se puede cambiar su tipo.
- **F-12** ya estaba documentado en la guía de desarrollo.

**Mis decisiones del 9 de diciembre de 2026.**
- Aplicar F-01 (`strict` en la web) y F-04 (`WEB_APP_ORIGIN` obligatoria en producción).
- Licencia MIT para el repositorio (F-16).
- Dejar dos versiones de TypeScript, con su motivo escrito en la guía (F-02).
- Dejar en la guía la limpieza manual de `sesiones`, sin migración ni tarea programada (F-03).
- Dejar como está la edición del tipo de un documento, que sirve para corregir un error al registrarlo (F-09).
- Consultar en Neon si hay correos con mayúsculas antes de pensar en una migración (F-07). No hubo ninguno, así que la migración queda para después de la entrega.
- Dejar para después de la entrega F-05, F-06 y F-10, y descartar F-08, F-11, F-13, F-14, F-15, F-17 y F-18, como recomienda el propio diagnóstico.
- Sumar a la guía de arquitectura las fortalezas y las decisiones intencionales del diagnóstico.
- Guardar el diagnóstico en `Asesor_Técnico/Sesión_24/`, fuera del repositorio.

**Lo que probé yo.** Corrí la consulta de F-07 en el SQL Editor de Neon y leí la guía de arquitectura. Las comprobaciones de código, de arranque y de la app publicada las ejecutó Claude Code (secciones 1 y 4).

**Autoría.** Escribo en primera persona lo que decidí, pedí hacer o probé. Otro agente de IA preparó el diagnóstico a mi pedido; la herramienta no quedó registrada. Claude Code (Claude Opus 5.5) redactó la guía de arquitectura, revisó el diagnóstico contra el código, programó los cambios, ejecutó las comprobaciones y redactó esta evidencia. Las decisiones son mías.

## 1. Registro de trabajo real

| Fecha real | Trabajo realizado | Comprobación o resultado | Archivos |
|---|---|---|---|
| 9 dic 2026 | Le pedí a Claude Code entender la arquitectura para la presentación. Leyó el código de las dos apps, las migraciones, la revisión automática y las evidencias, y redactó una guía de estudio con un diagrama, un recorrido de una petición, la seguridad de la sesión, las reglas en tres capas, las pruebas, la publicación, once preguntas probables del instructor y un glosario | Comprobó contra el código tres afirmaciones antes de generar el PDF y las corrigió: lo que hace la web con un vehículo desactivado, las columnas de `ingresos` y quién propuso que React no hable con Hasura. PDF de 9 páginas, revisado página por página; la revisión del generador salió limpia | Fuera del repositorio: `Asesor_Técnico/Guia_de_arquitectura/guia-arquitectura.md` y su PDF |
| 9 dic 2026 | Le pasé a Claude Code el diagnóstico técnico, que estaba sin versionar en `docs/`. Lo leyó completo y comprobó cada hallazgo en el código: `strict` con 0 errores en la web, las versiones de TypeScript con `npm ls`, la dependencia de `@nestjs/cli`, la protección de origen de NestJS y la evidencia de sesión 16 | Los resultados están en la sección 2. No cambió nada | — |
| 9 dic 2026 | Abrí la sesión 24. Claude Code movió el diagnóstico a `Asesor_Técnico/Sesión_24/` | `git status` ya no lo muestra | Fuera del repositorio: `Asesor_Técnico/Sesión_24/diagnostico-2026-12-09.md` |
| 9 dic 2026 | F-01: `"strict": true` en `tsconfig.app.json` y `tsconfig.node.json` de la web; `e2e/tsconfig.json` lo hereda | `tsc --showConfig` lo muestra activo en las tres configuraciones. `npm run typecheck` de la web, sin errores. La compilación produjo el mismo archivo, `index-aQSlB4eA.js` (616,04 kB; 189,04 kB comprimido), igual que antes del cambio | `apps/web-app/tsconfig.app.json`, `apps/web-app/tsconfig.node.json` |
| 9 dic 2026 | F-04: con `NODE_ENV=production`, core-service no arranca sin `WEB_APP_ORIGIN`, como con `JWT_SECRET` y las variables de Hasura. Una prueba nueva lo cubre, con la variable vacía, en blanco y presente | Lo compilado, desde una carpeta sin `.env`: en producción sin la variable, «Falta WEB_APP_ORIGIN: en producción core-service no arranca sin ella.»; con ella, sigue a la siguiente que falta («Falta JWT_SECRET…»); en desarrollo sin variables, `/api/health` respondió `{"status":"ok","service":"core-service"}`. En Railway la variable ya está desde la sesión 22 | `apps/core-service/src/configure-app.ts` y `configure-app.spec.ts`, `apps/core-service/.env.example`, `docs/api-core-service.md`, `docs/guia-desarrollo.md` |
| 9 dic 2026 | F-16: licencia MIT a mi nombre. En el README, `LICENSE` en la organización del repositorio, y la línea de `.github/workflows/`, que solo nombraba el prototipo, ahora nombra también la revisión automática | — | `LICENSE`, `README.md` |
| 9 dic 2026 | F-02 y F-03 en la guía de desarrollo: por qué hay dos versiones de TypeScript, y la limpieza manual de las sesiones viejas con su `delete` | — | `docs/guia-desarrollo.md` |
| 9 dic 2026 | Comprobaciones después de los cambios | `npm run check`: 244 pruebas de core-service (1 nueva) y 40 de la web. `npm run build`, `npm run test:e2e` (78 pruebas) y `npm run test:navegador` (1 recorrido): todo pasó | — |
| 9 dic 2026 | Claude Code actualizó la guía de arquitectura a la versión 1.1: `strict` en las dos apps, el arranque estricto, 244 pruebas, dos preguntas más (las versiones de TypeScript y la licencia) y dos secciones nuevas, con las fortalezas y las decisiones intencionales del diagnóstico | PDF de 10 páginas; la revisión del generador salió limpia, y Claude Code revisó las páginas nuevas | Fuera del repositorio: `Asesor_Técnico/Guia_de_arquitectura/` |
| 9 dic 2026 | F-07: Claude Code me dejó en el portapapeles la consulta `select id, correo from usuarios where correo <> lower(correo);` y la corrí en el SQL Editor de Neon, en producción | «Statement executed successfully», sin filas: ningún correo tiene mayúsculas. Le pasé la captura a Claude Code | — |
| 9 dic 2026 | Claude Code hizo los tres commits que le pedí (`288ef46` `chore: exigir strict en la web-app`, `b5470e4` `fix: no arrancar en producción sin WEB_APP_ORIGIN` y `6ce0507` `chore: licencia MIT y notas de mantenimiento`) y el push a `main` | La revisión automática de GitHub pasó, y Railway publicó core-service («success»). En la app publicada, a través de Vercel: `/api/health` respondió `{"status":"ok","service":"core-service"}` y la web, 200. Un ingreso con una cuenta inventada, con el origen de la web, con y sin `Sec-Fetch-Site`, llegó a core-service (401 «El correo o la contraseña no coinciden.»); desde otro sitio, 403 `ORIGEN_NO_PERMITIDO`. CORS responde con `https://vehicle-control-flax.vercel.app` | — |

## 2. Hallazgos del diagnóstico y lo que decidí

| ID | Hallazgo | Lo que comprobó Claude Code | Decisión |
|---|---|---|---|
| F-01 | La web compila sin `strict` | Cierto; con `strict`, 0 errores | Aplicado |
| F-02 | Dos versiones mayores de TypeScript | Cierto, con motivo: `@nestjs/cli` exige `~6.0.2` | No unificar; motivo en la guía |
| F-03 | `sesiones` crece sin purga | Cierto, pero con pocas filas al día con el uso real | Limpieza manual en la guía |
| F-04 | `WEB_APP_ORIGIN` no es obligatoria en producción | Cierto; el riesgo es menor por el reenvío de Vercel | Aplicado |
| F-05 | El lint de la web no revisa tipos | Cierto: 10 `navigate` sin `void` | Después de la entrega |
| F-06 | `setTimeout` sin limpieza en categorías | Cierto; no causa fallos visibles | Después de la entrega |
| F-07 | El correo no se exige en minúsculas en la base | Cierto; las cuentas se crean con SQL. En producción no hay correos con mayúsculas | Migración después de la entrega |
| F-08 | `noUncheckedIndexedAccess` apagado | — | Descartado, como recomienda el diagnóstico |
| F-09 | Se puede cambiar el tipo de un documento al editarlo | Es a propósito (evidencia de sesión 16) | Se queda como está |
| F-10 | Playwright solo en escritorio | Cierto | Después de la entrega |
| F-11 | Sin cabeceras de seguridad | — | Descartado por ahora |
| F-12 | La dirección de Railway escrita en `vercel.json` | Ya documentado en la guía de desarrollo | Nada que hacer |
| F-16 | Sin licencia | — | Licencia MIT |
| F-13 a F-15, F-17, F-18 | Peso del repositorio, paquete único, límite en memoria, `engines` sin npm, pruebas por pantalla | — | Descartados, como recomienda el diagnóstico |

## 3. Capturas

Esta sesión no cambió ninguna pantalla, así que no lleva capturas. `strict` solo cambia cómo se revisan los tipos: la compilación de la web produjo el mismo archivo que antes del cambio (`index-aQSlB4eA.js`). El arranque estricto de core-service no tiene pantalla, y se comprobó con el servicio compilado (fila del 9 de diciembre sobre F-04).

## 4. Pruebas del cierre

Con Node 24.22.2 y npm 12.2.3, el 9 de diciembre de 2026, sobre el commit `6ce0507`, con los documentos del cierre sin confirmar:

| Comprobación | Resultado |
|---|---|
| `npm run check` (lint, tipos y unitarias) | Código de salida 0; core-service, 20 archivos y 244 pruebas; la web, 5 archivos y 40 pruebas |
| `npm run build` | Código de salida 0. El paquete principal mide 616,04 kB (189,04 kB comprimido), igual que al cerrar la sesión 23, con el aviso conocido de los 500 kB |
| `npm run test:e2e` | «78 passed (78)» |
| `npm run test:navegador` (el recorrido con Playwright) | «1 passed (5.7s)» |
| `npm audit` | «2 low severity vulnerabilities» en `minimatch`, el mismo pendiente de la sesión 20 |
| `git diff --check` | Sin errores |
| Revisión automática en GitHub | La corrida del commit `6ce0507`, que incluye los tres commits de la sesión, terminó bien. El commit del cierre correrá la suya con el push |
| App publicada | Railway publicó core-service con el arranque estricto y la protección de origen sigue funcionando (fila del push en la sección 1) |
| Revisión del orden del repositorio (los comandos de la guía) | 57,9 MB confirmados (`docs/` 56,49 MB, `apps/` 0,87 MB, `infra/` 0,02 MB y el prototipo 0,23 MB). Sin citar: las mismas 31 capturas de las sesiones 3, 6 y 10, que sus evidencias describen como archivo. Sin importadores: solo `main.tsx` y `guia/main.tsx`, que son entradas de la app. El diagnóstico, que estaba suelto en `docs/`, quedó fuera del repositorio |

## 5. Registro de prompts

| Rol | Quién o qué herramienta |
|---|---|
| Redacción y ejecución | Claude Code (Claude Opus 5.5). El diagnóstico técnico lo preparó otro agente de IA, cuya herramienta no quedó registrada |
| Revisión y envío | Ivan Dario Madrid Daza envía cada mensaje, decide sobre cada hallazgo y aprueba cada paso |

**Cómo se trabajó:** sin borradores de prompt. Le escribía a Claude Code, él me respondía con un análisis y una propuesta, y yo decidía. Claude Code anotó mis mensajes al momento. Los siete elementos se reconstruyen aquí a partir de esos mensajes y de la sección 1.

### Prompt 1 · la guía de arquitectura (9 de diciembre de 2026)

Mensaje enviado (texto exacto entre comillas):

- «Quiero que me ayudes, necesito entender la parte de arquitectura que desarrollamos, la ides es poder entender la parte relacionado al código del proyecto. Esto te lo digo con el objetivo de cuando tenga que presentar el proyecto delante el instructor tenga los argumentos tecnicos para expresarme. Quiero que lo hagas si es posible en un lenguaje sencillo, para poder comprender lo máximo posible. Qué me dices. Gracias»

| Elemento | Contenido |
|---|---|
| Rol | Claude Code: quien explica la arquitectura del proyecto a partir de su código |
| Objetivo | Que yo entienda la arquitectura y tenga argumentos técnicos para presentarle el proyecto al instructor |
| Contexto | La primera versión publicada (sesión 22) y pulida (sesión 23); la entrega sería la primera semana de febrero de 2027 |
| Datos o archivos | El código de `apps/`, las migraciones de `infra/hasura`, la revisión automática y las evidencias |
| Restricciones | Lenguaje sencillo; cada término técnico explicado una vez; solo lo que está en el código o en las evidencias; no cambiar el proyecto |
| Formato de salida | No lo fijé. Claude Code escogió una guía de estudio en Markdown con su PDF en `Asesor_Técnico`, como el estado del proyecto |
| Criterios de aceptación | No los fijé de forma explícita. Claude Code comprobó contra el código las afirmaciones dudosas y revisó el PDF página por página |

**Comprobaciones y resultado:** fila 1 de la sección 1. La guía quedó en `Asesor_Técnico/Guia_de_arquitectura/`, con 9 páginas.

### Prompt 2 · el análisis del diagnóstico técnico (9 de diciembre de 2026)

Mensaje enviado (texto exacto entre comillas):

- «Analiza este informe y dime que podemos tomar de el. Gracias». Con el mensaje pegué el resumen del diagnóstico: qué contiene, los hallazgos que importan, lo verificado y sus límites. El diagnóstico completo está en `Asesor_Técnico/Sesión_24/`.

| Elemento | Contenido |
|---|---|
| Rol | Claude Code: quien revisa un diagnóstico técnico hecho por otro agente |
| Objetivo | Saber qué hallazgos del diagnóstico conviene aplicar |
| Contexto | El diagnóstico estaba sin versionar en `docs/`, con 18 hallazgos y un plan por fases |
| Datos o archivos | El diagnóstico, el código, `package.json` y `node_modules` de las dos apps, y las evidencias de las sesiones 16 y 22 |
| Restricciones | No cambiar nada antes de que yo decidiera; comprobar cada hallazgo en el código en lugar de darlo por cierto |
| Formato de salida | Lo que conviene tomar, lo que no hay que tomar como viene, lo que debo decidir yo y preguntas para seguir |
| Criterios de aceptación | No los fijé de forma explícita. Cada recomendación de Claude Code se apoya en una comprobación (fila 2 de la sección 1) |

**Comprobaciones y resultado:** fila 2 de la sección 1 y sección 2. Cinco hallazgos tenían matices o ya estaban resueltos: F-02, F-03, F-04, F-09 y F-12.

### Prompt 3 · aplicar lo sugerido y la licencia MIT (9 de diciembre de 2026)

Mensajes enviados, en orden (texto exacto entre comillas):

- «Si, hagamos lo que me sugieres. Con referencia a la licencia utilicemos la MIT. Gracias»
- «Copia nuevamente al portapapeles»
- Sin texto: la captura del SQL Editor de Neon con el resultado de la consulta de F-07.

| Elemento | Contenido |
|---|---|
| Rol | Claude Code: quien programa y documenta los cambios que aprobé |
| Objetivo | Abrir la sesión 24 y aplicar F-01, F-04 y la licencia MIT; documentar F-02 y F-03; sumar a la guía de arquitectura lo útil del diagnóstico; guardar el diagnóstico fuera del repositorio; revisar F-07 en Neon |
| Contexto | La revisión del prompt 2 |
| Datos o archivos | Los `tsconfig` de la web, `configure-app.ts` y su prueba, `.env.example`, la API, la guía de desarrollo, el README y la guía de arquitectura |
| Restricciones | Sin migraciones ni dependencias nuevas; el mismo patrón de arranque estricto de `JWT_SECRET`; sin commits hasta que yo los pida; la consulta de Neon la corro yo |
| Formato de salida | Los cambios en el repositorio, la evidencia en versión 0.1 y una propuesta de commits |
| Criterios de aceptación | `npm run check`, la compilación, las e2e y el recorrido del navegador pasan; core-service compilado no arranca en producción sin `WEB_APP_ORIGIN` y sí en desarrollo |

**Comprobaciones y resultado:** filas 3 a 10 de la sección 1. Todo pasó, y la consulta de F-07 no devolvió filas.

### Prompt 4 · los commits y el push (9 de diciembre de 2026)

Mensajes enviados, en orden (texto exacto entre comillas):

- «Si, gracias», para hacer los tres commits.
- «Si, haz el push.»

| Elemento | Contenido |
|---|---|
| Rol | Claude Code: quien hace los commits y el push, y comprueba la publicación |
| Objetivo | Subir los tres cambios y comprobar que la app publicada sigue funcionando |
| Contexto | Cada push a `main` publica la web en Vercel y, si cambia core-service, en Railway |
| Datos o archivos | Los cambios del prompt 3 |
| Restricciones | Un commit por cambio, con su prefijo; no forzar el push |
| Formato de salida | Los tres commits, el push y el resultado de la revisión automática y de la app publicada |
| Criterios de aceptación | La revisión de GitHub pasa, Railway publica bien y la web puede ingresar a través de Vercel |

**Comprobaciones y resultado:** fila 11 de la sección 1.

### Prompt 5 · el cierre (9 de diciembre de 2026)

Mensaje enviado (texto exacto entre comillas):

- «Cerremos la sesión 24. Gracias»
- «Si, hazlo.», para el commit del cierre, el push y la etiqueta.

| Elemento | Contenido |
|---|---|
| Rol | Claude Code: quien cierra la sesión con la skill `cerrar-sesion` |
| Objetivo | Dejar la evidencia en su versión 1.0 y los documentos al día |
| Contexto | Los cambios de la sesión ya estaban subidos |
| Datos o archivos | Esta evidencia, el índice, el README, el contexto y AGENTS.md |
| Restricciones | No inventar lo que no quedó anotado; el commit del cierre, el push y la etiqueta, solo cuando yo los pida |
| Formato de salida | La evidencia 1.0, su PDF en `Asesor_Técnico/Sesión_24/` y los documentos actualizados |
| Criterios de aceptación | Las comprobaciones de la sección 4 pasan y el PDF se revisa página por página |

**Comprobaciones y resultado:** sección 4.

## 6. Pendientes y próximo paso

| Pendiente | Responsable | Fecha |
|---|---|---|
| F-05, F-06, F-07 (la migración del correo en minúsculas) y F-10 | Ivan decide | Después de la entrega |
| Pasar Railway al plan Free o al Hobby | Ivan | Antes del 6 de enero de 2027 |

**Próximo paso:** por definir. La entrega del proyecto sería la primera semana de febrero de 2027.

## Historial de versiones

| Versión | Fecha | Cambios |
|---|---|---|
| 0.1 | 9 de diciembre de 2026 | Apertura: la guía de arquitectura, la revisión del diagnóstico, F-01 y F-04 programados y probados, la licencia MIT y las notas de F-02 y F-03 en la guía de desarrollo |
| 1.0 | 9 de diciembre de 2026 | Cierre: la consulta de F-07, los commits y el push con la app publicada comprobada, las pruebas del cierre, los cinco prompts y los pendientes |
