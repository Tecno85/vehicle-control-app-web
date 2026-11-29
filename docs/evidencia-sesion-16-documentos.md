# Evidencia de sesión 16: documentos

| Proyecto | Integrantes y versión |
|---|---|
| VehicleControlApp Web · DazaDev | Ivan Dario Madrid Daza, trabajo individual. Versión 1.0 del 29 de noviembre de 2026. Cerrada el 29 de noviembre de 2026. |

**Por qué hago este trabajo.** El 27 de noviembre de 2026 decidí completar la primera versión antes de la semana 8 de la cartilla: ingresos completos (sesión 13), el estilo «Bitácora de ruta» (sesión 14), categorías y gastos (sesión 15) y documentos (esta sesión). El 28 de noviembre cerré la [sesión 15](evidencia-sesion-15-categorias-gastos.md) y pedí seguir con esta.

Esta sesión completa HU-04, registrar y consultar documentos, y la parte de HU-05 que faltaba: ver los documentos de cada vehículo. Usa los servicios de la [evidencia de sesiones 4 y 5](evidencia-sesion-4-modelo-datos-servicios.md):
- S05, registrar un documento;
- S12, editarlo o eliminarlo;
- de S06, los próximos vencimientos de la flota y los documentos del detalle.

Las pantallas son las de la [evidencia de sesión 3](evidencia-sesion-3-diseno-pantallas.md):
- la 08, «Mis vehículos», con los próximos vencimientos;
- la 11 y la 12, el detalle, con su zona de documentos;
- las 13, 14, 29 y 30, para registrar, ver el documento guardado, editarlo y eliminarlo, sin archivo.

**Mis decisiones del 28 de noviembre de 2026:**
- **Dónde:** cada vehículo tiene su página de documentos, como la de ingresos y la de gastos. Además, el detalle muestra cómo está el SOAT y cómo está la tecnomecánica.
- **Renovar:** se registra un documento nuevo y el anterior queda como historial. Los avisos solo miran el más reciente de cada tipo, para que un SOAT ya renovado no aparezca como vencido.
- **Próximos vencimientos:** la flota muestra primero los documentos ya vencidos y después los que vencen en los próximos 15 días. Así cierro el «Por definir» de la evidencia 4 sobre cuántos mostrar y con cuánta anticipación. El 27 de noviembre había decidido los 15 días de forma tentativa.

**Alcance.**
- **Se hace:**
  - en core-service, los documentos (registrar, consultar, editar y eliminar), su estado y los próximos vencimientos;
  - en la web-app, la página de documentos de cada vehículo, la tarjeta «Documentos» del detalle y los próximos vencimientos en «Mis vehículos».
- **No cambia:**
  - el esquema, porque la tabla `documentos` ya existe en Neon y Hasura la expone;
  - las reglas de vehículos, ingresos y gastos, Neon, la metadata de Hasura Cloud y los `.env`;
  - las dependencias.
- **No se hace en esta sesión:**
  - **en una fase posterior:** adjuntar, ver o descargar archivos (pantallas 15, 16 y 26) y los avisos o recordatorios fuera de la app;
  - **«Por definir»:**
    - la lista de documentos de toda la cuenta (pantalla 35) y las listas de ingresos y gastos (pantallas 33 y 34);
    - las mejoras visuales que vi al probar la sesión 14.

**Autoría.** Escribo en primera persona lo que decidí, aprobé o pedí hacer. Claude Code redactó el plan, los prompts y esta evidencia, y ejecuta los prompts y las comprobaciones a medida que se los envío.

## 1. Registro de trabajo real

| Fecha real | Trabajo realizado | Comprobación o resultado | Archivos |
|---|---|---|---|
| 28 nov 2026 | Después de cerrar la sesión 15, le pedí a Claude Code seguir con la 16. Respondí tres preguntas: documentos en su página y su estado en el detalle, renovar con un documento nuevo, y en la flota los vencidos más los que vencen en 15 días | Aprobé el plan, copiado en `Asesor_Técnico/Sesión_16/plan-documentos.md` | Esta evidencia |
| 28 nov 2026 | Envié el prompt 1. Claude Code agregó a core-service los documentos, su estado, los documentos del detalle y los próximos vencimientos de la flota | Compilación, lint y `npm audit` sin errores; 219 pruebas unitarias y 66 e2e pasan (sección 5) | `apps/core-service/`, `docs/api-core-service.md` |
| 28 nov 2026 | Envié el prompt 2. Claude Code agregó a la web-app la página de documentos de cada vehículo, su edición y la confirmación para eliminar | Compilación, lint y `npm audit` sin errores; 219 pruebas unitarias y 66 e2e pasan; en Chrome, documentos 73 de 73 y estilo 1045 de 1045 (sección 5) | `apps/web-app/`, `docs/guia-desarrollo.md` |
| 28 nov 2026 | Envié el prompt 3. Claude Code agregó la tarjeta «Documentos» al detalle, los «Próximos vencimientos» a «Mis vehículos» y sus piezas a la guía visual | Compilación, lint y `npm audit` sin errores; 219 pruebas unitarias y 66 e2e pasan; en Chrome, vencimientos 61 de 61 y estilo 1045 de 1045 (sección 5) | `apps/web-app/`, `docs/guia-desarrollo.md` |
| 29 nov 2026 | Probé en mi navegador con mi cuenta de prueba en Neon y Hasura Cloud lo que me pidió Claude Code: registrar un documento nuevo, verlo en el detalle y en «Próximos vencimientos», editarlo y eliminarlo | Todo funcionó bien (sección 5, «Mi prueba con Neon y el cierre») | — |
| 29 nov 2026 | Le pedí a Claude Code el cierre | Comprobaciones repetidas sin errores; commit del código y documentación actualizada | README, contexto, AGENTS.md, evidencia 4 y esta evidencia |

## 2. Reglas

| Situación | Resultado |
|---|---|
| Datos del documento | Tipo (SOAT o tecnomecánica), nombre obligatorio (hasta 80 caracteres y sin espacios sobrantes) y vencimiento (una fecha válida) |
| Vencimiento ya pasado | Se acepta, para poder anotar un documento que ya venció |
| Vehículo desactivado | No registra documentos nuevos (409 `VEHICULO_INACTIVO`). Sus documentos se ven, se editan y se eliminan, por mi decisión del 27 de noviembre de 2026 |
| Documento de otra cuenta o inexistente | 404 `DOCUMENTO_NO_ENCONTRADO` |
| Eliminar un documento | Es definitivo, después de confirmar: 204. En la primera versión no hay archivo que eliminar |
| Estado de cada documento, calculado al consultar con la fecha de hoy en Bogotá | **Vencido:** el vencimiento es anterior a hoy. **Por vencer:** vence entre hoy y dentro de 15 días. **Vigente:** vence después. **Renovado:** el vehículo tiene otro del mismo tipo con un vencimiento posterior |
| Detalle del vehículo | El documento más reciente de cada tipo, con su estado. Si un tipo no tiene ninguno, dice «Sin registrar», sin tono de alarma, porque un carro nuevo puede no necesitar tecnomecánica todavía |
| Próximos vencimientos de la flota | Solo el documento más reciente de cada tipo, y solo de vehículos activos, como los conteos. Entran los vencidos y los que vencen en 15 días o menos, ordenados por vencimiento: el más atrasado primero |

## 3. Contrato de core-service

| Ruta | Respuesta |
|---|---|
| `GET /api/vehiculos/:id/documentos` | 200 con todos los documentos del vehículo, cada uno con `estado` y `dias` (los días que faltan para el vencimiento; negativo si ya pasó), del vencimiento más lejano al más cercano |
| `POST /api/vehiculos/:id/documentos` | 201 con el documento creado |
| `GET /api/documentos/:id` | 200 con el documento, su estado y la placa y el estado de su vehículo |
| `PATCH /api/documentos/:id` | 200 con el documento actualizado |
| `DELETE /api/documentos/:id` | 204 |
| `GET /api/vehiculos/:id` | Como antes, más `"documentos": { "SOAT": {…} \| null, "TECNOMECANICA": {…} \| null }`, con el más reciente de cada tipo |
| `GET /api/vehiculos` | Como antes, más `"vencimientos": [ { id, tipo, nombre, vencimiento, estado, dias, vehiculo: { id, placa } } ]` |

**Diferencias con la evidencia 4:**
- `GET /api/vehiculos/:id/documentos` y `GET /api/documentos/:id` se agregan, como se agregaron sus equivalentes de ingresos y gastos en las sesiones 12, 13 y 15.
- `estado` y `dias` son nuevos. Los calcula core-service para que la web no dependa del reloj del navegador.

## 4. Pruebas previstas

| Qué se prueba | Cómo |
|---|---|
| Compilación, pruebas, lint y dependencias | `npm run build`, `npm test`, `npm run test:e2e`, `npm run lint` y `npm audit` desde la raíz, con Node 24 y npm 12 |
| Reglas de core-service | Pruebas unitarias y e2e con el Hasura simulado: las reglas de la sección 2, otra cuenta, el vehículo desactivado, los cuatro estados con sus bordes (hoy, dentro de 15 días y dentro de 16), un documento renovado y los documentos de un vehículo desactivado, que no salen en la flota |
| Pantallas a 360, 768 y 1280 px, en claro y oscuro | Chrome sin pantalla con un Hasura falso, sin Neon: registrar con y sin errores, editar, eliminar con confirmación, un vehículo desactivado, la tarjeta del detalle y los próximos vencimientos de la flota |
| Que nada se rompa | Los recorridos de gastos, categorías, ingresos, vehículos e ingreso a la cuenta, y la medición de estilo de la sesión 14 |
| Teclado y foco | Los formularios, el diálogo y los regresos |
| Mi prueba en el navegador | Con mi cuenta de prueba en Neon y Hasura Cloud, sobre un documento nuevo: verlo en el detalle y en la flota, editarlo y eliminarlo |

La vista de celular se comprueba en emulación del navegador, no en un dispositivo real.

## 5. Registro de prompts

| Rol | Quién o qué herramienta |
|---|---|
| Redacción y ejecución | Claude Code (Claude Opus 5.5) |
| Revisión y envío | Ivan Dario Madrid Daza revisa cada texto del documento y pide ejecutarlo |

### Prompt 1 · core-service: documentos, su estado y los vencimientos (28 de noviembre de 2026)

**Antes de enviarlo:** revisé el borrador y el 28 de noviembre le escribí a Claude Code «Listo, hagamos el primpt 1. Gracias», sin pegar el prompt. Claude Code ejecutó este texto, sin cambios.

Texto exacto enviado:

```text
[Rol] Actúa como desarrollador backend con experiencia en NestJS, TypeScript, GraphQL con Hasura y pruebas con Vitest. Explícame las decisiones en lenguaje sencillo.

[Objetivo] Agrega a core-service los documentos de cada vehículo (SOAT y tecnomecánica), su estado y los próximos vencimientos de la flota, con el contrato de la sección 3 de docs/evidencia-sesion-16-documentos.md.

[Contexto]
- La tabla documentos ya existe en Neon y Hasura la expone con su relación al vehículo; no hace falta migración.
- Los gastos ya siguen este patrón: gastos.controller.ts, gastos.service.ts, gastos.graphql.ts y sus DTO.
- Las reglas, con los cuatro estados (vencido, por vencer, vigente y renovado), están en la sección 2 de la evidencia 16.

[Datos o archivos]
- apps/core-service/src/vehiculos: gastos.*, vehiculos.controller.ts, vehiculos.service.ts, graphql/vehiculos.graphql.ts, vehiculos.module.ts y dto/
- apps/core-service/src/common: fechas.ts, errores.ts, ids.ts y validacion.ts
- apps/core-service/test: hasura-simulado.ts y vehiculos.e2e-spec.ts
- docs/api-core-service.md

[Restricciones]
- Documentos: GET y POST /api/vehiculos/:id/documentos, y GET, PATCH y DELETE /api/documentos/:id, filtrando siempre por la cuenta a través del vehículo. Tipo SOAT o TECNOMECANICA, nombre obligatorio sin espacios sobrantes y hasta 80 caracteres, vencimiento con forma AAAA-MM-DD; un vencimiento pasado se acepta.
- Un vehículo desactivado no registra documentos (VEHICULO_INACTIVO, 409), pero sus documentos se editan y se eliminan. Uno de otra cuenta o inexistente: DOCUMENTO_NO_ENCONTRADO (404).
- Cada documento sale con estado y dias, calculados con la fecha de hoy en Bogotá (fechaHoy). El estado se calcula en una sola función pura; los 15 días van en una constante con nombre, y sumar días a una fecha va en src/common/fechas.ts.
- GET /api/vehiculos/:id suma documentos con el más reciente de cada tipo, o null. GET /api/vehiculos suma vencimientos: el más reciente de cada tipo de los vehículos activos, vencidos o que vencen en 15 días o menos, con la placa y ordenados por vencimiento. Calcula «el más reciente» en core-service, sin consultas especiales de Hasura.
- Los conteos de la flota y las demás respuestas no cambian.
- Reutiliza leerId, CuentaActual, errorApi y formatoInesperado. Mensajes en español sencillo, sin datos de la sesión ni secretos.
- Agrega las operaciones nuevas al Hasura simulado de las pruebas. Actualiza docs/api-core-service.md.
- No cambies el esquema, la metadata, Neon, Hasura Cloud, los .env ni la web-app. No agregues dependencias. No hagas commits ni push.

[Formato de salida] Archivos creados o cambiados, con una frase cada uno; los comandos ejecutados; una tabla con cada comprobación y su resultado real.

[Criterios de aceptación]
- npm run build, npm test, npm run test:e2e y npm run lint terminan bien desde la raíz.
- Las pruebas cubren las reglas de la sección 2: otra cuenta (404), el vehículo desactivado, los datos inválidos (400), los cuatro estados con sus bordes (hoy, dentro de 15 días y dentro de 16) sin depender del día en que se corren, un documento renovado que no sale en los vencimientos, los documentos de un vehículo desactivado que no salen en la flota y que eliminar un documento lo descuente de los registros del vehículo.
- Las pruebas que ya existían siguen pasando.
```

**Archivos creados o cambiados** (todos en `apps/core-service/`, salvo la API)

| Archivo | Qué cambió |
|---|---|
| `src/common/fechas.ts` | Nueva `diasEntre`: los días de una fecha a otra, contados en UTC para que ningún cambio de hora mueva el resultado |
| `src/vehiculos/dto/crear-documento.dto.ts` y `actualizar-documento.dto.ts` | Nuevos: tipo `SOAT` o `TECNOMECANICA`; nombre sin espacios sobrantes y hasta 80 caracteres; vencimiento solo con la forma `AAAA-MM-DD` y una fecha que exista. Al editar, los mismos campos, todos opcionales y ninguno en `null` |
| `src/vehiculos/documentos.graphql.ts` | Nuevo: las siete operaciones de documentos, todas filtradas por la cuenta a través del vehículo. La de la flota pide solo los vehículos activos |
| `src/vehiculos/documentos.service.ts` | Nuevo: registrar, listar, leer, editar y eliminar; los documentos actuales del detalle; los próximos vencimientos; `estadoDelDocumento`, la única función que decide el estado, y la constante `DIAS_DE_AVISO = 15` |
| `src/vehiculos/documentos.controller.ts` | Nuevo: `GET`, `PATCH` y `DELETE /api/documentos/:id` |
| `src/vehiculos/vehiculos.controller.ts` | `GET` y `POST /api/vehiculos/:id/documentos` |
| `src/vehiculos/vehiculos.service.ts` | El detalle suma `documentos` y la flota suma `vencimientos`, con consultas aparte para no cambiar las que ya existían |
| `src/vehiculos/vehiculos.module.ts` | Registra el controlador y el servicio de documentos |
| `src/common/fechas.spec.ts` y `src/vehiculos/documentos.service.spec.ts` | Nuevas: 21 pruebas unitarias |
| `src/vehiculos/vehiculos.spec.ts` | Las pruebas de la flota y el detalle responden también la consulta de documentos y esperan los campos nuevos |
| `test/hasura-simulado.ts` | Las operaciones de documentos, con la restricción del tipo y el conteo de registros del vehículo |
| `test/vehiculos.e2e-spec.ts` | Cinco pruebas e2e de documentos; las rutas nuevas en las pruebas de 401 y 403; XYZ789 empieza con su «SOAT de ejemplo», como en los datos ficticios |
| `docs/api-core-service.md` | Las rutas, el estado, los próximos vencimientos, las reglas y los errores de documentos |

**Comandos ejecutados**, desde la raíz, con Node 24.22.2 y npm 12.2.3: `npm test`, `npm run test:e2e`, `npm run build`, `npm run lint` y `npm audit`.

**Comprobaciones en el repositorio:**

| Comprobación | Comando | Resultado real |
|---|---|---|
| Compilación | `npm run build` | Código de salida 0 |
| Pruebas unitarias | `npm test` | 219 pruebas en 18 archivos, sin errores (antes, 198 en 17) |
| Pruebas e2e | `npm run test:e2e` | 66 pruebas en 3 archivos, sin errores (antes, 61) |
| Lint | `npm run lint` | Código de salida 0 en core-service y en la web-app |
| Dependencias | `npm audit` | «found 0 vulnerabilities». No agregué dependencias |

**Qué cubren las pruebas nuevas.** Fijan «hoy» en el 28 de noviembre de 2026 en Bogotá, para no depender del día en que se corren.

| Caso | Resultado esperado y comprobado |
|---|---|
| Los cuatro estados y sus bordes | Vence ayer: `VENCIDO`, −1 día. Hoy: `POR_VENCER`, 0. Dentro de 15 días: `POR_VENCER`. Dentro de 16: `VIGENTE` |
| Renovado | Un SOAT con otro más reciente queda `RENOVADO`, aunque haya vencido; uno de otro tipo no cuenta. Si dos vencen el mismo día, el último registrado es el actual |
| Registrar | 201 con el estado; el nombre llega sin espacios sobrantes. Un vencimiento ya pasado se acepta y sale `VENCIDO` o, si hay uno más reciente, `RENOVADO` |
| Detalle | `documentos` trae el más reciente de cada tipo, o `null`; el conteo de registros sube al registrar y baja al eliminar |
| Próximos vencimientos | Solo el más reciente de cada tipo, vencido o dentro de 15 días, el más atrasado primero, con la placa. Un renovado no aparece; uno que vence en 16 días tampoco |
| Vehículo desactivado | No recibe documentos (409 `VEHICULO_INACTIVO`) y sus documentos dejan de salir en la flota, pero se leen, se editan y se eliminan |
| Editar | El estado sale con los datos nuevos; si pasa a un tipo que ya tiene uno más reciente, queda `RENOVADO`. Si se eliminó entre la lectura y el cambio, 404 |
| Eliminar | 204, y después leer, editar o eliminar responden 404 `DOCUMENTO_NO_ENCONTRADO` |
| Datos inválidos | Tipo `PASE`, nombre vacío o de 81 caracteres, `2027-02-30`, `15/01/2027`, una fecha con hora, `vehiculo_id` en el body o un nombre en `null`: 400 con el mensaje en su campo, sin guardar nada |
| Otra cuenta | 404 al leer, editar, eliminar, listar o registrar; la flota de la otra cuenta no ve los vencimientos; el documento no cambia |
| Id mal escrito | 400 «El número del documento no es válido.», sin consultar Hasura |
| Sin sesión o desde otro sitio | 401 y 403 en las rutas nuevas, sin tocar los documentos |
| Formato inesperado | Una respuesta de Hasura sin la forma esperada, o un vencimiento que no es `AAAA-MM-DD`, responde 503 |

**Decisiones durante el prompt.** Claude Code no me hizo preguntas. Decidió:
- Si dos documentos del mismo tipo vencen el mismo día, el último registrado es el actual. Así cada tipo tiene uno solo y nunca hay dos avisos del mismo documento.
- Pedir los documentos del detalle y de la flota en consultas aparte, en paralelo con las que ya existían, para no cambiar las consultas de vehículos ni sus pruebas.
- Devolver también `vehiculo_id` en cada vencimiento, además de lo que pedía el contrato, porque es parte del documento.
- Ordenar los vencimientos del mismo día por placa y después por tipo, para que el orden no cambie entre consultas.

**Una diferencia con el texto.** El prompt pedía una función para sumar días a una fecha en `src/common/fechas.ts`. Claude Code agregó en su lugar `diasEntre`, que cuenta los días entre dos fechas: con ese número se decide el estado (menor que 0, hasta 15, o más) y se responde `dias`, así que sumar días no hizo falta.

**Observaciones:**
- Agregar campos a la flota y al detalle obligó a cambiar las pruebas que comparaban esas respuestas completas: ahora esperan `vencimientos` y `documentos`. La web-app no se afectó: revisa solo los campos que conoce.
- `vehiculos.spec.ts` tiene un error de tipos que ya estaba en el último commit, en la prueba de los id mal escritos. La compilación no revisa los archivos de prueba y las pruebas pasan; no lo cambié, porque no era parte del prompt.

### Prompt 2 · web-app: documentos del vehículo (28 de noviembre de 2026)

**Antes de enviarlo:** revisé el borrador y el 28 de noviembre le escribí a Claude Code «Listo, sigamos con el prompt 2. graicas», sin pegar el prompt. Claude Code ejecutó este texto, sin cambios.

Texto exacto enviado:

```text
[Rol] Actúa como desarrollador frontend con experiencia en React, TypeScript, Material UI y accesibilidad. Explícame las decisiones en lenguaje sencillo.

[Objetivo] Agrega a la web-app los documentos de cada vehículo: registrar, consultar, editar y eliminar su SOAT y su tecnomecánica.

[Contexto]
- El prompt 1 dejó las rutas de documentos en core-service (sección 3 de docs/evidencia-sesion-16-documentos.md).
- Los gastos ya tienen la misma forma: PaginaGastos, FormularioGasto, PaginaEditarGasto y DialogoEliminarGasto.
- Las pantallas son la 13, 14, 29 y 30 de la evidencia 3, sin archivo.

[Datos o archivos]
- apps/web-app/src/features/gastos (todo) y features/vehiculos/PaginaVehiculo.tsx
- apps/web-app/src/api/gastos.api.ts, src/types, src/app/routes/AppRoutes.tsx
- apps/web-app/src/components (StatusChip, Placa, BackButton) y src/utils/fechas.ts

[Restricciones]
- /vehiculos/:id/documentos: el título «Documentos de» con la placa; desde 900 px, el formulario a la izquierda y la lista a la derecha. Cada documento muestra el tipo, el nombre, la fecha de vencimiento, su estado en texto («Vigente», «Por vencer», «Vencido», «Renovado») y los botones Editar y Eliminar, que dicen de qué documento son. Sin filtro por mes: todos, del vencimiento más lejano al más cercano. Si no hay ninguno, un mensaje que invite a registrar el SOAT o la tecnomecánica.
- Formulario: tipo (SOAT o Tecnomecánica), nombre y vencimiento, con las etiquetas fijas encima, los errores debajo de cada campo y el foco en el primero con error.
- /documentos/:id/editar y el diálogo de eliminar: el foco empieza en «Cancelar», el diálogo no menciona archivos, y al guardar o eliminar se vuelve a la lista con un aviso.
- Un vehículo desactivado no muestra el formulario, pero sus documentos se editan y se eliminan.
- api/documentos.api.ts revisa la forma de cada respuesta, como gastos.api.ts.
- PaginaVehiculo: un botón «Registrar documento», o «Ver documentos» si el vehículo está desactivado, junto a los de ingresos y gastos.
- Estilo «Bitácora de ruta»: el amarillo solo rellena el botón principal, la línea de ruta y los marcadores; nunca es texto ni borde.
- Si a 360 px algo no cabe, detente y muéstrame la captura con opciones antes de cambiar el CSS.
- No cambies core-service, Neon, Hasura Cloud ni los .env. No agregues dependencias. No hagas commits ni push.

[Formato de salida] Archivos creados o cambiados, con una frase cada uno; los comandos ejecutados; las guías consultadas y lo que apliqué; una tabla con cada comprobación y su resultado real, y capturas para esta evidencia.

[Criterios de aceptación]
- npm run build, npm test, npm run test:e2e y npm run lint terminan bien desde la raíz.
- En Chrome, a 360, 768 y 1280 px, en claro y oscuro: registrar con y sin errores, editar, eliminar con confirmación y un vehículo desactivado funcionan; no hay desplazamiento horizontal.
- Los recorridos de gastos, categorías, ingresos, vehículos e ingreso a la cuenta siguen pasando.
- El foco y el teclado funcionan en el formulario, el diálogo y los regresos. La consola no muestra errores.
```

**Archivos creados o cambiados** (todos en `apps/web-app/src/`)

| Archivo | Qué cambió |
|---|---|
| `types/documento.ts` | Nuevo: el tipo y el estado de un documento, el documento, el documento con los datos de su vehículo y los datos que envía el formulario |
| `api/documentos.api.ts` | Nuevo: listar, registrar, leer, editar y eliminar documentos. Cada función revisa la forma de la respuesta |
| `features/documentos/documento-formato.ts` | Nuevo: el nombre de cada tipo y de cada estado, cómo se nombra un documento en los botones y el diálogo («el SOAT «SOAT 2027»», «la tecnomecánica «Revisión 2026»») y «Vence el…» o «Venció el…» |
| `features/documentos/documento-formulario.ts` | Nuevo: los valores del formulario y las reglas de cada campo, con los mismos mensajes de core-service. Un vencimiento ya pasado es válido |
| `features/documentos/FormularioDocumento.tsx` | Nuevo: el formulario que usan registrar y editar, con el tipo (una lista nativa), el nombre y el vencimiento, y los errores debajo de cada campo |
| `features/documentos/AsientoDocumento.tsx` | Nuevo: un documento en la bitácora, con el tipo, su estado en texto, el nombre y el vencimiento |
| `features/documentos/PaginaDocumentos.tsx` | Nueva: «Documentos de» y la placa, el formulario o el aviso del vehículo desactivado, y la bitácora con «Editar» y «Eliminar» |
| `features/documentos/PaginaEditarDocumento.tsx` | Nueva: «Editar documento de» y la placa, en `/documentos/:id/editar` |
| `features/documentos/DialogoEliminarDocumento.tsx` | Nuevo: la confirmación antes de eliminar, con el foco inicial en «Cancelar» y sin hablar de archivos |
| `app/routes/AppRoutes.tsx` | Las rutas `/vehiculos/:id/documentos` y `/documentos/:id/editar` |
| `features/vehiculos/PaginaVehiculo.tsx` | El botón «Registrar documento», o «Ver documentos» si el vehículo está desactivado, junto a los de ingresos y gastos |

Fuera de la web-app, actualicé `docs/guia-desarrollo.md` con las dos direcciones nuevas, cómo probar los documentos en Neon y lo que cubren ahora las pruebas de core-service.

**Comandos ejecutados**, desde la raíz, con Node 24.22.2 y npm 12.2.3: `npm run build`, `npm test`, `npm run test:e2e`, `npm run lint` y `npm audit`. Las pruebas en Chrome se ejecutaron desde `Asesor_Técnico/Sesión_16/scripts-prueba-documentos/navegador/`: `node prueba-documentos.mjs`, `node prueba-gastos.mjs`, `node prueba-categorias.mjs`, `node prueba-ingresos.mjs`, `node estilo.mjs`, y con `DATOS=sesion10`, `node recorrido-vehiculos.mjs` y `node prueba-ingreso.mjs`.

**Guías de Modern Web Guidance consultadas** (telemetría apagada, búsquedas genéricas): `select-menu-interaction`, `accessible-error-announcement` y `color`.

| Guía | Lo que se aplicó | Lo que no se aplicó, y por qué |
|---|---|---|
| `select-menu-interaction` | La lista del tipo empieza en «Elige el tipo», con valor vacío y sin poder elegirse, y no muestra error hasta que se usa o se intenta guardar | `:user-invalid`: Material UI ya marca el error con el estado del formulario, como en gastos |
| `accessible-error-announcement` | Cada campo con error se marca con `aria-invalid` y su mensaje queda ligado a él; al guardar con errores, el foco pasa al primero | El código de ejemplo que agrega el mensaje a `aria-describedby` solo mientras hay error: Material UI ya liga el texto de ayuda o de error que se muestra en ese momento |
| `color` | El estado se lee en texto («Vigente», «Por vencer», «Vencido», «Renovado»), no solo por el color. «Renovado» lleva además el borde punteado de la etiqueta apagada | — |

**Comprobaciones en el repositorio:**

| Comprobación | Comando | Resultado real |
|---|---|---|
| Compilación | `npm run build` | Código de salida 0. El paquete principal de la web-app mide 603,77 kB; Vite repite el aviso conocido de los 500 kB |
| Pruebas unitarias | `npm test` | 219 pruebas en 18 archivos, sin errores, las mismas del prompt 1. La web-app no tiene pruebas unitarias; sus reglas se comprobaron en Chrome |
| Pruebas e2e | `npm run test:e2e` | 66 pruebas en 3 archivos, sin errores |
| Lint | `npm run lint` | Código de salida 0 en core-service y en la web-app |
| Dependencias | `npm audit` | «found 0 vulnerabilities». No agregué dependencias |

**Comprobación en Chrome.** Claude Code copió los scripts de la sesión 15 a `Asesor_Técnico/Sesión_16/scripts-prueba-documentos/`. Al Hasura falso le agregó las operaciones de documentos; los documentos dejaron de ser un conteo y pasaron a ser una lista. Sin datos especiales, XYZ789 tiene solo su «SOAT de ejemplo», como en Neon. Con `DATOS=sesion16` hay un documento en cada estado, con fechas contadas desde hoy en Bogotá para que la prueba no dependa del día. Esos datos son: en XYZ789, uno vigente, uno renovado y uno por vencer; en QWE456, uno vencido; en ABC123, ninguno; y un vehículo desactivado, DEF321, con uno por vencer. Antes de probar, revisó que los puertos estuvieran libres; lo estaban. No tocó Neon, Hasura Cloud ni los `.env`.

| Prueba | Resultado real |
|---|---|
| Documentos (`prueba-documentos.mjs`, nueva) | «73 de 73 correctas» |
| Gastos de la sesión 15 (`prueba-gastos.mjs`) | «88 de 88 correctas», después de actualizar una comprobación: el detalle de un vehículo desactivado muestra ahora también «Ver documentos» |
| Categorías de la sesión 15 (`prueba-categorias.mjs`) | «108 de 108 correctas» |
| Ingresos de la sesión 13 (`prueba-ingresos.mjs`) | «65 de 65 correctas» |
| Vehículos de la sesión 10 (`recorrido-vehiculos.mjs`) | «Todas las comprobaciones salieron bien.» |
| Ingreso a la cuenta de la sesión 9 (`prueba-ingreso.mjs`) | Todas las comprobaciones correctas, la consola sin errores |
| Estilo «Bitácora de ruta» (`estilo.mjs`, con las pantallas de documentos y `DATOS=sesion16`) | «1045 de 1045 correctas» |

| Qué se probó en documentos | Resultado |
|---|---|
| Detalle del vehículo | Muestra «Registrar documento» junto a «Registrar ingreso» y «Registrar gasto»; desactivado, «Ver documentos». El conteo de documentos baja al eliminar |
| Lista | «3 documentos, del que vence más tarde al que vence primero.» Cada asiento trae el tipo, su estado en texto, el nombre y «Vence el…» o «Venció el…». Sin filtro por mes. Los botones dicen de qué documento son: «Editar el SOAT «SOAT de ejemplo»» |
| Registrar | El formulario empieza vacío; la lista del tipo empieza en «Elige el tipo», que no se puede elegir. Vacío: un mensaje por campo, los campos marcados para el lector de pantalla y el foco en el tipo. Un nombre de 81 caracteres: su mensaje y el foco; el campo no deja escribir más de 80. Al guardar, el aviso «Documento guardado.», el formulario vacío y el nombre sin espacios sobrantes |
| Renovar | Un SOAT nuevo con un vencimiento posterior queda «Vigente», y el anterior pasa a «Renovado». Al eliminar el nuevo, el anterior vuelve a ser el vigente |
| Vencimiento pasado | Se acepta y queda «Vencido», con «Venció el…» |
| Sin documentos | «Este vehículo aún no tiene documentos. Registra el SOAT o la tecnomecánica.» |
| Teclado | El tabulador recorre el tipo, el nombre, el vencimiento, «Guardar documento» y los botones de la lista |
| Editar | Abre con los datos del documento y revisa los campos. Cancelar vuelve sin guardar. Al cambiar el vencimiento a 20 días, pasa de «Por vencer» a «Vigente» y vuelve a la lista con «Documento actualizado.». Después, «Atrás» no vuelve al formulario guardado |
| Eliminar | El diálogo dice «¿Eliminar el SOAT «SOAT 2027»?» y «Se borra para siempre y no se puede deshacer.», y empieza en «Cancelar». Esc lo cierra sin borrar y devuelve el foco al botón. Al confirmar, el aviso «Eliminaste el SOAT «SOAT 2027».» y el foco en el título de la lista |
| Otra cuenta y números mal escritos | El documento de otra cuenta dice «No encontramos ese documento en tu cuenta.», sin «Reintentar»; `/documentos/abc/editar`, «El número del documento no es válido.»; el vehículo de otra cuenta, «No encontramos ese vehículo en tu cuenta.» |
| Vehículo desactivado | La página muestra el aviso y no tiene formulario, pero sus documentos se editan y se eliminan |
| Anchos y modos | La lista, la edición y el diálogo a 1280, 768 y 360 px, en claro y oscuro: sin desplazamiento horizontal, el encabezado en una línea y el diálogo dentro de la pantalla. Desde 900 px, el formulario y la bitácora van lado a lado; por debajo, uno debajo del otro |
| Estilo | Contrastes, ningún texto amarillo, bordes de los campos y foco visible en la página de documentos (también la de un vehículo desactivado), la edición, el formulario con errores y el diálogo de eliminar |
| Consola | Sin errores ni advertencias |

Esta comprobación fue en emulación del navegador, no en un dispositivo real. Una cosa no se pudo provocar desde la pantalla: que core-service rechace un documento nuevo porque el vehículo se desactivó en otra pestaña (`VEHICULO_INACTIVO`). La cubren las pruebas de core-service; la web-app muestra el mensaje en el aviso del formulario.

**Decisiones durante el prompt.** Claude Code no me hizo preguntas. Decidió:
- Que la etiqueta de estado no cambie de color entre «Vigente», «Por vencer» y «Vencido»: se distinguen por el texto. Solo «Renovado» se ve apagado, porque ya es historial. El ícono para lo vencido llega con los avisos de la flota en el prompt 3.
- Contar en la lista cuántos documentos hay y en qué orden van, en la misma región que anuncia los cambios, como en ingresos y gastos.

**Capturas.** Datos ficticios, con el Hasura falso; los anchos de 1280 y 360 px son emulación del navegador. Las ocho están en `docs/evidencia-sesion-16/capturas/`. En `Asesor_Técnico/Sesión_16/scripts-prueba-documentos/navegador/capturas-documentos/` quedan con sus nombres originales.

**Captura 01.** El detalle de XYZ789 con el botón «Registrar documento» junto a los de ingresos y gastos, a 1280 × 800.

![Detalle de XYZ789 en modo claro a 1280 px: «Registrar ingreso», «Registrar gasto», «Registrar documento», «Editar» y «Desactivar», y la tarjeta Registros con 3 ingresos, 3 gastos y 3 documentos](evidencia-sesion-16/capturas/01-detalle-1280-claro.png)

**Captura 02.** Documentos de XYZ789 después de renovar el SOAT, a 1280 × 800: el formulario a la izquierda y la bitácora a la derecha, con el SOAT nuevo «Vigente» y los anteriores «Renovado».

![Documentos de XYZ789 a 1280 px: el aviso «Documento guardado.», el formulario «Registrar documento» con tipo, nombre y vencimiento, y cuatro documentos: SOAT 2027 vigente, SOAT de ejemplo renovado, Tecnomecánica 2026 por vencer y SOAT 2025 renovado](evidencia-sesion-16/capturas/02-lista-renovado-1280-claro.png)

**En el celular.**

**Captura 03.** La misma página en modo oscuro, a 360 × 800: el formulario arriba y la bitácora debajo.

![La página de documentos en modo oscuro a 360 px, con el encabezado en una línea, el formulario y debajo tres documentos con su estado](evidencia-sesion-16/capturas/03-lista-360-oscuro.png)

**Errores, lista vacía y edición.**

**Captura 04.** Guardar sin datos: cada error queda debajo de su campo, y el foco, en el tipo.

![El formulario con tres errores: «Elige SOAT o tecnomecánica.», «Escribe el nombre del documento.» y «Escribe una fecha válida.»](evidencia-sesion-16/capturas/04-errores-1280-claro.png)

**Captura 05.** Un vehículo sin documentos.

![Documentos de ABC123: el formulario y la lista con «Este vehículo aún no tiene documentos. Registra el SOAT o la tecnomecánica.»](evidencia-sesion-16/capturas/05-vacio-1280-claro.png)

**Captura 06.** Editar un documento, a 1280 × 800.

![Editar documento de XYZ789: tipo Tecnomecánica, nombre «Tecnomecánica 2026», el vencimiento, «Guardar cambios» y «Cancelar»](evidencia-sesion-16/capturas/06-editar-1280-claro.png)

**Eliminar.**

**Captura 07.** El diálogo para eliminar un documento, a 360 × 800.

![El diálogo «¿Eliminar el SOAT «SOAT 2025»?» a 360 px, con «Se borra para siempre y no se puede deshacer.», «Cancelar» y «Eliminar»](evidencia-sesion-16/capturas/07-dialogo-eliminar-360-claro.png)

**Vehículo desactivado.**

**Captura 08.** Un vehículo desactivado: el aviso en lugar del formulario, y su documento con «Editar» y «Eliminar».

![Documentos de DEF321, desactivado: el aviso «Este vehículo está desactivado: puedes consultar, editar y eliminar sus documentos, pero no registrar nuevos.» y su tecnomecánica por vencer con «Editar» y «Eliminar»](evidencia-sesion-16/capturas/08-desactivado-1280-claro.png)

### Prompt 3 · web-app: documentos en el detalle y próximos vencimientos en la flota (28 de noviembre de 2026)

**Antes de enviarlo:** revisé el borrador y el 28 de noviembre le escribí a Claude Code «Listo, sigamos con el prompt 3. gracias», sin pegar el prompt. Claude Code ejecutó este texto, con las diferencias que se explican después de las comprobaciones.

Texto exacto enviado:

```text
[Rol] Actúa como desarrollador frontend con experiencia en React, TypeScript, Material UI y accesibilidad. Explícame las decisiones en lenguaje sencillo.

[Objetivo] Muestra en el detalle de cada vehículo cómo están su SOAT y su tecnomecánica, y en «Mis vehículos» los próximos vencimientos de la flota.

[Contexto]
- core-service ya devuelve documentos en el detalle y vencimientos en la flota (sección 3 de docs/evidencia-sesion-16-documentos.md).
- El prompt 2 dejó la página de documentos de cada vehículo.
- Las pantallas son la 08, la 11 y la 12 de la evidencia 3.

[Datos o archivos]
- apps/web-app/src/features/vehiculos: PaginaVehiculo.tsx, PaginaFlota.tsx y TotalesDelMes.tsx
- apps/web-app/src/api/vehiculos.api.ts y src/types/vehiculo.ts
- apps/web-app/src/components y src/guia/GuiaVisual.tsx

[Restricciones]
- Detalle: una tarjeta «Documentos» con dos filas, SOAT y Tecnomecánica. Cada una dice su estado y su fecha: «Vigente hasta el 15 ene 2027», «Vence en 9 días», «Venció hace 3 días» o «Sin registrar». «Sin registrar» no lleva tono de alarma.
- Flota: una sección «Próximos vencimientos» arriba de las tarjetas. Cada aviso dice la placa, el tipo y «Venció hace 3 días» o «Vence en 9 días», y lleva a los documentos de ese vehículo. Si no hay ninguno: «Ningún documento vence en los próximos 15 días.»
- El estado se entiende por el texto, no solo por el color; lo vencido lleva además un ícono. El amarillo nunca es texto ni borde.
- vehiculos.api.ts revisa la forma de documentos y vencimientos.
- Agrega a la guía visual las etiquetas de estado, la tarjeta de documentos y un aviso de vencimiento, con datos ficticios.
- Si a 360 px algo no cabe, detente y muéstrame la captura con opciones antes de cambiar el CSS.
- No cambies core-service, Neon, Hasura Cloud ni los .env. No agregues dependencias. No hagas commits ni push.

[Formato de salida] Archivos creados o cambiados, con una frase cada uno; los comandos ejecutados; las guías consultadas y lo que apliqué; una tabla con cada comprobación y su resultado real, y capturas para esta evidencia.

[Criterios de aceptación]
- npm run build, npm test, npm run test:e2e y npm run lint terminan bien desde la raíz.
- En Chrome, a 360, 768 y 1280 px, en claro y oscuro: la tarjeta muestra cada estado y «Sin registrar»; la flota muestra los vencimientos en orden, su enlace funciona y el estado vacío aparece cuando no hay ninguno; los conteos de la flota no cambian; no hay desplazamiento horizontal.
- Ningún texto amarillo; los contrastes cumplen lo que pide la sesión 14.
- Los recorridos de documentos, gastos, categorías, ingresos, vehículos e ingreso a la cuenta siguen pasando. La consola no muestra errores.
```

**Archivos creados o cambiados** (todos en `apps/web-app/src/`)

| Archivo | Qué cambió |
|---|---|
| `types/documento.ts` | Los documentos actuales del detalle (el SOAT y la tecnomecánica, o `null`) y el aviso de vencimiento, con la placa de su vehículo |
| `types/vehiculo.ts` | El detalle suma `documentos` y la flota suma `vencimientos` |
| `api/vehiculos.api.ts` | Revisa la forma de `documentos` en el detalle y de `vencimientos` en la flota, con la misma revisión de cada documento que usa `documentos.api.ts` |
| `features/documentos/documento-formato.ts` | Las frases de plazo («Vence hoy», «Vence mañana», «Vence en 9 días», «Venció ayer», «Venció hace 3 días») y lo que dice el detalle para cada tipo, con «Vigente hasta el…» y «Sin registrar» |
| `features/documentos/EstadoConIcono.tsx` | Nuevo: la frase del estado con un ícono distinto para vigente, por vencer y vencido. Lo vencido va además en rojo y en negrita; «Sin registrar» va en gris y sin ícono |
| `features/documentos/TarjetaDocumentos.tsx` | Nueva: la tarjeta «Documentos» del detalle, con una fila para el SOAT y otra para la tecnomecánica |
| `features/documentos/ProximosVencimientos.tsx` | Nueva: la sección «Próximos vencimientos» de la flota. Cada aviso es un enlace a los documentos de su vehículo, con la placa, el tipo y el plazo; sin avisos, «Ningún documento vence en los próximos 15 días.» |
| `features/vehiculos/PaginaVehiculo.tsx` | La tarjeta «Documentos» va debajo de «Datos del vehículo», en la columna izquierda |
| `features/vehiculos/PaginaFlota.tsx` | Los próximos vencimientos van entre los conteos y las tarjetas de los vehículos |
| `guia/GuiaVisual.tsx` | Una sección «Documentos» con las frases de estado, dos tarjetas de documentos y los vencimientos con y sin avisos; las etiquetas suman «Vigente», «Por vencer», «Vencido» y «Renovado» |

Fuera de la web-app, actualicé `docs/guia-desarrollo.md`: qué muestran ahora la flota y el detalle, y qué revisar en la prueba con Neon.

**Comandos ejecutados**, desde la raíz, con Node 24.22.2 y npm 12.2.3: `npm run build`, `npm test`, `npm run test:e2e`, `npm run lint` y `npm audit`. Las pruebas en Chrome se ejecutaron desde `Asesor_Técnico/Sesión_16/scripts-prueba-documentos/navegador/`: `node prueba-vencimientos.mjs` (nueva), `node prueba-documentos.mjs`, `node prueba-gastos.mjs`, `node prueba-categorias.mjs`, `node prueba-ingresos.mjs`, `node estilo.mjs`, y con `DATOS=sesion10`, `node recorrido-vehiculos.mjs` y `node prueba-ingreso.mjs`.

**Guías de Modern Web Guidance consultadas** (telemetría apagada, búsquedas genéricas): `calculate-event-differentials`, `accessibility` y `color`.

| Guía | Lo que se aplicó | Lo que no se aplicó, y por qué |
|---|---|---|
| `calculate-event-differentials` | — | Explica cómo calcular días entre fechas con `Temporal`, que todavía no está disponible en todos los navegadores y pide un complemento. Aquí no hace falta: los días los calcula core-service y la web solo los escribe |
| `accessibility` | Los avisos van en una lista con `role="list"`, porque Safari quita el significado de lista a un `<ul>` sin viñetas. Cada enlace se nombra con su texto visible (placa, tipo y plazo), sin una etiqueta distinta | — |
| `color` | Lo vencido se distingue por la frase, por un ícono propio y por el rojo, no solo por el color. El amarillo no se usa en los avisos | — |

**Comprobaciones en el repositorio:**

| Comprobación | Comando | Resultado real |
|---|---|---|
| Compilación | `npm run build` | Código de salida 0. El paquete principal de la web-app mide 607,31 kB (603,77 kB después del prompt 2); Vite repite el aviso conocido de los 500 kB |
| Pruebas unitarias | `npm test` | 219 pruebas en 18 archivos, sin errores |
| Pruebas e2e | `npm run test:e2e` | 66 pruebas en 3 archivos, sin errores |
| Lint | `npm run lint` | Código de salida 0 en core-service y en la web-app |
| Dependencias | `npm audit` | «found 0 vulnerabilities». No agregué dependencias |

**Comprobación en Chrome.** Con los mismos scripts y el mismo Hasura falso del prompt 2 (`DATOS=sesion16`). Los puertos estaban libres. No se tocó Neon, Hasura Cloud ni los `.env`.

| Prueba | Resultado real |
|---|---|
| Vencimientos (`prueba-vencimientos.mjs`, nueva) | «61 de 61 correctas» |
| Documentos del prompt 2 (`prueba-documentos.mjs`) | «73 de 73 correctas» |
| Gastos (`prueba-gastos.mjs`) | «88 de 88 correctas» |
| Categorías (`prueba-categorias.mjs`) | «108 de 108 correctas» |
| Ingresos (`prueba-ingresos.mjs`) | «65 de 65 correctas» |
| Vehículos de la sesión 10 (`recorrido-vehiculos.mjs`) | 21 comprobaciones; «Todas las comprobaciones salieron bien.» |
| Ingreso a la cuenta de la sesión 9 (`prueba-ingreso.mjs`) | 47 comprobaciones correctas |
| Estilo «Bitácora de ruta» (`estilo.mjs`) | «1045 de 1045 correctas», con la flota, el detalle y la guía visual que ahora traen documentos |

Cuatro pruebas anteriores tomaban la tarjeta «Registros» como la segunda sección del detalle, y la medición de estilo tomaba la primera lista de la flota como la rejilla de las tarjetas. Ahora la tarjeta «Documentos» y la lista de vencimientos ocupan esos lugares. Claude Code cambió esos scripts para que busquen la tarjeta por su título y la rejilla por su lugar; lo que comprueban no cambió.

| Qué se probó | Resultado |
|---|---|
| Avisos de la flota | Con los datos ficticios salen dos: «QWE456 · SOAT · Venció hace 3 días» y «XYZ789 · Tecnomecánica · Vence en 9 días», en ese orden. No salen el SOAT renovado, el que vence en 48 días ni el documento del vehículo desactivado |
| Íconos y color | El vencido lleva un ícono de alerta y el texto en rojo; el que está por vencer, un reloj y el texto en tinta |
| Lugar y conteos | La sección va arriba de las tarjetas, y los conteos siguen en 3 vehículos, 1 taxi y 2 particulares |
| Enlaces y teclado | Cada aviso lleva a los documentos de su vehículo. El tabulador pasa de «Agregar vehículo» a los dos avisos y después a la primera tarjeta; el aviso con el foco muestra el contorno de 2 px, y Enter lo abre |
| Detalle | XYZ789: «SOAT de ejemplo · Vigente hasta el…» y «Tecnomecánica 2026 · Vence en 9 días». QWE456: «Venció hace 3 días» y «Sin registrar», sin ícono de alarma. ABC123: dos veces «Sin registrar». DEF321, desactivado: su tecnomecánica sigue en la tarjeta |
| Cambios | Una tecnomecánica que vence hoy dice «Vence hoy» y entra en su lugar en la flota. Al renovar el SOAT vencido, su aviso desaparece. «Vence mañana» con 1 día; a 15 días todavía avisa, y a 16 ya no: el detalle pasa a «Vigente hasta el…» |
| Sin avisos | «Ningún documento vence en los próximos 15 días.», con los conteos iguales |
| Anchos y modos | La flota y el detalle a 1280, 768 y 360 px, en claro y oscuro: sin desplazamiento horizontal y con el encabezado en una línea. Desde 600 px, la columna de datos y documentos va junto a la de registros; por debajo, una debajo de la otra |
| Estilo | Contraste mínimo de 6,3:1 en la flota y el detalle en modo claro y de 7,56:1 a 360 px en oscuro. En la guía visual, 4,62:1 en claro y 5,78:1 en oscuro. Ningún texto amarillo |
| Consola | Sin errores ni advertencias |

Esta comprobación fue en emulación del navegador, no en un dispositivo real.

**Diferencias con el texto del prompt y decisiones.** Claude Code no me hizo preguntas. Decidió:
- **La fecha del detalle:** la escribe completa, «Vigente hasta el 15 de enero de 2027», y no «15 ene 2027» como decía el prompt. En español de Colombia, la fecha corta del navegador sale «15 de ene de 2027», y la página de documentos ya usa la fecha completa.
- **Las frases de plazo:** las escribe la web-app y no `Intl.RelativeTimeFormat`, porque este dice «dentro de 9 días» y «pasado mañana», que se leen menos directo en un aviso. Los días los sigue calculando core-service.
- **El tipo de vehículo de cada aviso:** el aviso trae solo la placa. El tipo, que da el punto de la placa, lo toma de la lista de vehículos de la flota, para no cambiar core-service, como pedía el prompt.
- **Sin enlace en la tarjeta:** la tarjeta «Documentos» del detalle no tiene enlace propio, porque el botón «Registrar documento» o «Ver documentos» está arriba, junto a los de ingresos y gastos.
- **La guía visual:** sus avisos de ejemplo van dentro de un enrutador en memoria, porque son enlaces y la guía no tiene direcciones.

**Capturas.** Datos ficticios, con el Hasura falso; los anchos de 1280 y 360 px son emulación del navegador. Las seis están en `docs/evidencia-sesion-16/capturas/`. En `Asesor_Técnico/Sesión_16/scripts-prueba-documentos/navegador/capturas-vencimientos/` quedan con sus nombres originales.

**La flota.**

**Captura 09.** «Mis vehículos» con los próximos vencimientos entre los conteos y las tarjetas, a 1280 × 800.

![Mis vehículos a 1280 px: los conteos, la sección «Próximos vencimientos» con «QWE456 SOAT Venció hace 3 días» en rojo con ícono de alerta y «XYZ789 Tecnomecánica Vence en 9 días» con un reloj, y debajo las tarjetas de los vehículos](evidencia-sesion-16/capturas/09-flota-vencimientos-1280-claro.png)

**Captura 10.** La flota en modo oscuro, a 360 × 800, después de registrar una tecnomecánica que vence hoy y de renovar el SOAT vencido.

![Mis vehículos en modo oscuro a 360 px: «Próximos vencimientos» con «ABC123 Tecnomecánica Vence hoy» y «XYZ789 Tecnomecánica Vence en 9 días», cada placa sobre su frase](evidencia-sesion-16/capturas/10-flota-vencimientos-360-oscuro.png)

**Captura 11.** Sin avisos: el mensaje del estado vacío.

![La sección «Próximos vencimientos» con «Ningún documento vence en los próximos 15 días.»](evidencia-sesion-16/capturas/11-flota-sin-vencimientos-1280-claro.png)

**El detalle.**

**Captura 12.** El detalle de XYZ789 con la tarjeta «Documentos»: el SOAT vigente y la tecnomecánica por vencer.

![Detalle de XYZ789 a 1280 px: la tarjeta «Documentos» con «SOAT · SOAT de ejemplo · Vigente hasta el 15 de enero de 2027» y «Tecnomecánica · Tecnomecánica 2026 · Vence en 9 días», junto a la tarjeta Registros](evidencia-sesion-16/capturas/12-detalle-documentos-1280-claro.png)

**Captura 13.** El detalle de QWE456: el SOAT vencido, en rojo con su ícono, y la tecnomecánica «Sin registrar», en gris.

![Detalle de QWE456: «SOAT · SOAT 2026 · Venció hace 3 días» en rojo con ícono de alerta y «Tecnomecánica · Sin registrar» en gris](evidencia-sesion-16/capturas/13-detalle-vencido-1280-claro.png)

**Captura 14.** El detalle de QWE456 en modo oscuro, a 360 × 800, después de renovar su SOAT: la tarjeta «Documentos» entre los datos y los registros.

![Detalle de QWE456 en modo oscuro a 360 px: los botones, «Datos del vehículo», la tarjeta «Documentos» con el SOAT vigente y la tecnomecánica sin registrar, y «Registros»](evidencia-sesion-16/capturas/14-detalle-documentos-360-oscuro.png)

### Mi prueba con Neon y el cierre (29 de noviembre de 2026)

**Mi prueba en el navegador.** Con mi cuenta de prueba en Neon y Hasura Cloud, encendí core-service y la web-app en mi computador y probé lo que me pidió Claude Code: registrar un documento nuevo, verlo en el detalle y en «Próximos vencimientos», editarlo y eliminarlo. Todo funcionó bien. Esta prueba fue en desarrollo local, no en producción.

**Antes de las comprobaciones.** Mi core-service y mi web-app seguían encendidos en los puertos 3000 y 5173. Claude Code revisó que fueran los del proyecto y los detuvo, con el permiso que le di el 28 de noviembre, y me avisó. Las pruebas en Chrome no llegaron a Neon.

**Comprobaciones del cierre:**

| Comprobación | Resultado real |
|---|---|
| `npm run build` | Código de salida 0 |
| `npm test` | 219 pruebas en 18 archivos, sin errores |
| `npm run test:e2e` | 66 pruebas en 3 archivos, sin errores |
| `npm run lint` | Código de salida 0 |
| `npm audit` | «found 0 vulnerabilities» |
| Vencimientos y documentos en Chrome | «61 de 61» y «73 de 73 correctas» |
| Gastos, categorías e ingresos en Chrome | «88 de 88», «108 de 108» y «65 de 65 correctas» |
| Estilo en Chrome | «1045 de 1045 correctas» |
| Vehículos e ingreso a la cuenta en Chrome | 21 comprobaciones, «Todas las comprobaciones salieron bien.»; 47 comprobaciones correctas |

Las capturas de esta evidencia son de las pruebas del 28 de noviembre. Las del cierre quedaron en `Asesor_Técnico/Sesión_16/scripts-prueba-documentos/navegador/`, con fechas contadas desde el 29.

## 6. Problemas encontrados

- **Una falla de la prueba, no de core-service.** En la primera vuelta, la prueba e2e del id mal escrito contó una consulta de más. core-service revisa en cada petición que la cuenta siga activa y recuerda la respuesta durante un minuto; en esa prueba la cuenta 1 todavía no había hecho ninguna petición, así que la primera hizo esa revisión. Claude Code agregó una petición de la cuenta 1 antes de contar, como ya hace la prueba de categorías, y las 66 pruebas e2e pasaron.
- **Una lista vacía que se quedaba cargando (prompt 2).** La primera vuelta de la prueba en Chrome mostró que, en un vehículo sin documentos, «Cargando los documentos…» no desaparecía, junto al mensaje de lista vacía. La pieza que muestra la carga espera algún contenido, y con la lista vacía la página no le pasaba nada. Claude Code le pasó un contenido vacío, como ya hace la página de gastos, y la prueba pasó.

## 7. Pendientes y próximo paso

| Pendiente | Responsable | Fecha |
|---|---|---|
| Revisar y enviar el prompt 1 | Ivan | Hecho el 28 de noviembre de 2026 |
| Revisar y enviar el prompt 2 | Ivan | Hecho el 28 de noviembre de 2026 |
| Revisar y enviar el prompt 3 | Ivan | Hecho el 28 de noviembre de 2026 |
| Mi prueba en el navegador con Neon y Hasura Cloud, sobre un documento nuevo | Ivan | Hecho el 29 de noviembre de 2026 |
| Commits `feat` y `docs`, la documentación de cierre y el PDF | Ivan, con Claude Code | Hecho el 29 de noviembre de 2026 |
| Las listas de ingresos, gastos y documentos de toda la cuenta (pantallas 33 a 35) | Ivan, con Claude Code | Por definir |
| Adjuntar, ver y descargar archivos | Ivan, con Claude Code | Fase posterior a la primera versión |
| Las mejoras visuales que vi al probar la sesión 14 | Ivan, con Claude Code | Por definir |
| La semana 8 de la cartilla, después de completar la primera versión | Ivan, con Claude Code | Por definir |

## Fuentes

- [Evidencia de sesión 3](evidencia-sesion-3-diseno-pantallas.md): las pantallas 08, 11 a 14, 29 y 30.
- [Evidencia de sesiones 4 y 5](evidencia-sesion-4-modelo-datos-servicios.md): la tabla `documentos` y los servicios S05, S06 y S12.
- [Evidencia de sesión 15](evidencia-sesion-15-categorias-gastos.md): el patrón de gastos que siguen los documentos.
- [Evidencia de sesión 14](evidencia-sesion-14-bitacora-de-ruta.md): el estilo «Bitácora de ruta».

## Historial de versiones

| Versión | Fecha | Cambios |
|---|---|---|
| 0.1 | 28 de noviembre de 2026 | Borrador: decisiones del 28 de noviembre, alcance, reglas, contrato, pruebas previstas y los tres prompts propuestos. |
| 0.2 | 28 de noviembre de 2026 | Prompt 1 ejecutado: archivos, comandos, comprobaciones y casos cubiertos. |
| 0.3 | 28 de noviembre de 2026 | Prompt 2 ejecutado: archivos, guías, comprobaciones en el repositorio y en Chrome, y ocho capturas. |
| 0.4 | 28 de noviembre de 2026 | Prompt 3 ejecutado: archivos, guías, comprobaciones en el repositorio y en Chrome, decisiones y seis capturas. |
| 1.0 | 29 de noviembre de 2026 | Cierre: mi prueba con Neon y Hasura Cloud, las comprobaciones repetidas, el commit del código y la documentación actualizada (README, contexto, AGENTS.md y una nota en la evidencia 4). |
