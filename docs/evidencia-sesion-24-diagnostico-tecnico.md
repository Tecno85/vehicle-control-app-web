# Evidencia de sesión 24: diagnóstico técnico y guía de arquitectura

| Proyecto | Integrantes y versión |
|---|---|
| VehicleControlApp Web · DazaDev | Ivan Dario Madrid Daza, trabajo individual. Versión 0.1 del 9 de diciembre de 2026. Cierre: por definir. |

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
| 9 dic 2026 | F-07: Claude Code me dejó en el portapapeles la consulta `select id, correo from usuarios where correo <> lower(correo);` y la corrí en el SQL Editor de Neon, en producción | «Statement executed successfully», sin filas: ningún correo tiene mayúsculas. Le pasé la captura a Claude Code | — |
| 9 dic 2026 | Claude Code actualizó la guía de arquitectura a la versión 1.1: `strict` en las dos apps, el arranque estricto, 244 pruebas, dos preguntas más (las versiones de TypeScript y la licencia) y dos secciones nuevas, con las fortalezas y las decisiones intencionales del diagnóstico | PDF de 10 páginas; la revisión del generador salió limpia y revisé las páginas nuevas | Fuera del repositorio: `Asesor_Técnico/Guia_de_arquitectura/` |
| 9 dic 2026 | Comprobaciones después de los cambios | `npm run check`: 244 pruebas de core-service (1 nueva) y 40 de la web. `npm run build`, `npm run test:e2e` (78 pruebas) y `npm run test:navegador` (1 recorrido): todo pasó | — |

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
| F-13 a F-15, F-17, F-18 | Peso del repositorio, paquete único, límite en memoria, `engines` sin npm, pruebas por pantalla | — | Descartados, como recomienda el diagnóstico |
| F-16 | Sin licencia | — | Licencia MIT |

## 3. Notas para el registro de prompts

Los mensajes exactos que envié, para redactar los prompts al cerrar la sesión:

1. «Quiero que me ayudes, necesito entender la parte de arquitectura que desarrollamos, la ides es poder entender la parte relacionado al código del proyecto. Esto te lo digo con el objetivo de cuando tenga que presentar el proyecto delante el instructor tenga los argumentos tecnicos para expresarme. Quiero que lo hagas si es posible en un lenguaje sencillo, para poder comprender lo máximo posible. Qué me dices. Gracias»
2. «Analiza este informe y dime que podemos tomar de el. Gracias». Con el mensaje pegué el resumen del diagnóstico (qué contiene, los hallazgos que importan, lo verificado y sus límites). El diagnóstico completo está en `Asesor_Técnico/Sesión_24/`.
3. «Si, hagamos lo que me sugieres. Con referencia a la licencia utilicemos la MIT. Gracias»
4. «Copia nuevamente al portapapeles»
5. Sin texto: la captura del SQL Editor de Neon con el resultado de la consulta de F-07.
6. «Si, gracias», para hacer los tres commits.

## 4. Pendientes

| Pendiente | Responsable | Fecha |
|---|---|---|
| F-05, F-06, F-07 (la migración del correo en minúsculas) y F-10 | Ivan decide | Después de la entrega |
| Pasar Railway al plan Free o al Hobby | Ivan | Antes del 6/1/2027 |

## Historial de versiones

| Versión | Fecha | Cambios |
|---|---|---|
| 0.1 | 9 de diciembre de 2026 | Apertura: la guía de arquitectura, la revisión del diagnóstico, F-01 y F-04 programados y probados, la licencia MIT y las notas de F-02 y F-03 en la guía de desarrollo |
