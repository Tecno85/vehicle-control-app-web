# Evidencia de sesión 15: categorías y gastos

| Proyecto | Integrantes y versión |
|---|---|
| VehicleControlApp Web · DazaDev | Ivan Dario Madrid Daza, trabajo individual. Versión 1.0 del 28 de noviembre de 2026. Cerrada el 28 de noviembre de 2026. |

**Por qué hago este trabajo.** El 27 de noviembre de 2026 decidí completar la primera versión antes de la semana 8 de la cartilla: ingresos completos (sesión 13), el estilo «Bitácora de ruta» (sesión 14), categorías y gastos (esta sesión) y documentos (sesión 16). Ese día cerré la [sesión 14](evidencia-sesion-14-bitacora-de-ruta.md) y escribí: «hay cosas visuales que mejorar, Pero eso lo dejamos para mas adelante. Sigamos con el resto de funcionalidades.»

Esta sesión completa HU-03, registrar gastos y gestionar categorías. Usa los servicios de la [evidencia de sesiones 4 y 5](evidencia-sesion-4-modelo-datos-servicios.md):
- S04, registrar un gasto;
- S09, administrar las categorías;
- S11, editar o eliminar un gasto;
- de S06, los totales del mes de un vehículo.

Las pantallas son la 19 a la 25 de la [evidencia de sesión 3](evidencia-sesion-3-diseno-pantallas.md).

**Mis decisiones del 27 de noviembre de 2026:**
- **Cerrar antes la sesión 14.**
- **Categorías:** se pueden crear desde el mismo formulario del gasto, como pidió Katerin en la prueba del prototipo del 20 de octubre de 2026 («Seguros»), y administrar en una página propia.
- **Totales:** el detalle del vehículo muestra los totales del mes: ingresos, gastos y neto.
- **Listas de toda la cuenta** (pantallas 33 y 34): quedan para otra sesión.
- **Categoría desactivada:** se puede volver a activar. Esto es nuevo respecto a S09.

**Alcance.**
- **Se hace:**
  - en core-service, las categorías, los gastos y los totales del mes;
  - en la web-app, los gastos de cada vehículo (registrar, consultar por mes, editar y eliminar), la página de categorías, «+ Nueva categoría» en el formulario y los totales en el detalle.
- **No cambia:**
  - el esquema, porque las tablas `gastos` y `categorias_gasto` ya existen en Neon y Hasura las expone;
  - las reglas de vehículos e ingresos, Neon, la metadata de Hasura Cloud y los `.env`;
  - las dependencias.
- **No se hace en esta sesión:**
  - las listas de la cuenta y un menú de navegación;
  - los documentos y los próximos vencimientos (sesión 16);
  - el ahorro automático para la prima del conductor y el resumen mensual (fase posterior);
  - las mejoras visuales que vi al probar la sesión 14.

**El ahorro para la prima.** Los $5.000 diarios del taxi siguen siendo un gasto más de la categoría «Ahorro prima conductor», registrado a mano. No es el sueldo del conductor.

**Autoría.** Escribo en primera persona lo que decidí, aprobé o pedí hacer. Claude Code redactó el plan, los prompts y esta evidencia, y ejecuta los prompts y las comprobaciones a medida que se los envío.

## 1. Registro de trabajo real

| Fecha real | Trabajo realizado | Comprobación o resultado | Archivos |
|---|---|---|---|
| 27 nov 2026 | Después de cerrar la sesión 14, le pedí a Claude Code seguir con las funciones que faltan. Respondí cuatro preguntas de alcance: categorías desde el formulario y en su página, totales del mes en el detalle, listas de la cuenta después, y que una categoría desactivada se pueda activar | Aprobé el plan, copiado en `Asesor_Técnico/Sesión_15/plan-categorias-gastos.md` | Esta evidencia |
| 27 y 28 nov 2026 | Envié el prompt 1. Claude Code agregó a core-service las categorías, los gastos y los totales del mes, y corrigió la lista de ingresos de un vehículo de otra cuenta, que respondía 503 | Compilación, lint y `npm audit` sin errores; 198 pruebas unitarias y 61 e2e pasan (sección 5) | `apps/core-service/`, `docs/api-core-service.md` |
| 28 nov 2026 | Envié el prompt 2. Claude Code agregó a la web-app los gastos de cada vehículo: registrar, filtrar por mes, editar y eliminar, y sacó a piezas comunes lo que comparten con los ingresos | Compilación, pruebas, lint y `npm audit` sin errores; en Chrome, 88 de 88 comprobaciones de gastos, y los recorridos de ingresos (65), vehículos (21), ingreso a la cuenta (47) y estilo (709) siguen pasando (sección 5) | `apps/web-app/`, `docs/guia-desarrollo.md`, `docs/evidencia-sesion-15/capturas/` |
| 28 nov 2026 | Envié el prompt 3. Claude Code agregó «Nueva categoría» en el formulario del gasto, la página de categorías y los totales del mes en el detalle | Compilación, pruebas, lint y `npm audit` sin errores; en Chrome, 107 de 107 comprobaciones de categorías y totales, y los recorridos de gastos (88), ingresos (65), vehículos (21), ingreso a la cuenta (47) y estilo (865) siguen pasando (sección 5) | `apps/web-app/`, `docs/guia-desarrollo.md`, `docs/evidencia-sesion-15/capturas/` |
| 28 nov 2026 | Probé en mi navegador con mi cuenta de prueba en Neon y Hasura Cloud: agregué una categoría, intenté repetir su nombre, registré un gasto, revisé los totales del detalle, y edité y eliminé el gasto | El nombre repetido mostró «Ya tienes una categoría con ese nombre.»; lo demás funcionó bien (sección 5, «Mi prueba con Neon») | — |
| 28 nov 2026 | Vi que el detalle de un vehículo con un registro decía «se puede desactivar para conservarlos» y pedí corregirlo en el cierre. Claude Code cambió la frase a «conservarlo» con un registro | En Chrome, 108 de 108 comprobaciones de categorías (una nueva para esta frase); los demás recorridos siguen pasando | `apps/web-app/src/features/vehiculos/PaginaVehiculo.tsx` |
| 28 nov 2026 | Cerré la sesión en su versión 1.0 | Commit `fe10a73` (`feat`) con el código de los tres prompts, y después el commit `docs` con esta evidencia y la documentación | README, contexto, AGENTS.md, guía de desarrollo y API de core-service |

## 2. Reglas

| Situación | Resultado |
|---|---|
| Datos del gasto | Fecha, valor entero mayor que 0, descripción obligatoria (hasta 120 caracteres) y categoría. Se pueden registrar varios gastos el mismo día |
| Fecha posterior a hoy (hora de Bogotá) | 422 `FECHA_FUTURA` |
| Categoría inexistente, de otra cuenta o desactivada | 422 `CATEGORIA_NO_VALIDA`. Al editar, el gasto puede conservar su categoría aunque esté desactivada; si cambia de categoría, la nueva debe estar activa (S11) |
| Vehículo desactivado | No registra gastos nuevos (409 `VEHICULO_INACTIVO`). Sus gastos se ven, se editan y se eliminan, por mi decisión del 27 de noviembre de 2026 |
| Gasto de otra cuenta o inexistente | 404 `GASTO_NO_ENCONTRADO` |
| Eliminar un gasto | Es definitivo, después de confirmar: 204 |
| Nombre de categoría | Obligatorio, hasta 40 caracteres y sin espacios sobrantes. Repetido en la cuenta, sin distinguir mayúsculas: 409 `CATEGORIA_REPETIDA` |
| Renombrar | Los gastos anteriores muestran el nombre nuevo |
| Desactivar | Pide confirmación. Deja de aparecer al registrar gastos y se conserva en los anteriores. Las categorías no se eliminan |
| Activar | La categoría vuelve a aparecer al registrar gastos |
| Totales del mes | Ingresos, gastos y neto (ingresos − gastos) del vehículo en el mes, calculados al consultar |

## 3. Contrato de core-service

| Ruta | Respuesta |
|---|---|
| `GET /api/categorias` | 200 con todas las categorías de la cuenta, activas e inactivas, por nombre |
| `POST /api/categorias` | 201 con la categoría creada |
| `PATCH /api/categorias/:id` | `{ "nombre" }` → 200; `{ "activo": false }` → 204; `{ "activo": true }` → 200 |
| `GET /api/vehiculos/:id/gastos` | 200 con los gastos del vehículo y el nombre de su categoría, del más reciente al más antiguo |
| `POST /api/vehiculos/:id/gastos` | 201 con el gasto creado |
| `GET /api/gastos/:id` | 200 con el gasto, su categoría y la placa y el estado de su vehículo |
| `PATCH /api/gastos/:id` | 200 con el gasto actualizado |
| `DELETE /api/gastos/:id` | 204 |
| `GET /api/vehiculos/:id?mes=AAAA-MM` | Como antes, más `"totales": { "mes", "ingresos", "gastos", "neto" }`. Sin `mes`, el mes actual de Bogotá. Un mes mal escrito: 400 |

**Diferencias con la evidencia 4:**
- `{ "activo": true }` es nuevo, por mi decisión de poder activar una categoría.
- `GET /api/vehiculos/:id/gastos` y `GET /api/gastos/:id` se agregan, como se agregaron sus equivalentes de ingresos en las sesiones 12 y 13.
- La lista de gastos de un vehículo se filtra por mes en el navegador, igual que la de ingresos.

## 4. Pruebas previstas

| Qué se prueba | Cómo |
|---|---|
| Compilación, pruebas, lint y dependencias | `npm run build`, `npm test`, `npm run test:e2e`, `npm run lint` y `npm audit` desde la raíz, con Node 24 y npm 12 |
| Reglas de core-service | Pruebas unitarias y e2e con el Hasura simulado: las reglas de la sección 2, otra cuenta, el nombre repetido con otras mayúsculas, desactivar y activar, conservar una categoría desactivada, los totales y un mes mal escrito |
| Pantallas a 360, 768 y 1280 px, en claro y oscuro | Chrome sin pantalla con un Hasura falso, sin Neon: registrar y filtrar gastos, crear una categoría desde el formulario, editar, eliminar con confirmación, administrar categorías, los totales del detalle y un vehículo desactivado |
| Que nada se rompa | Los recorridos de vehículos (sesión 10) e ingresos (sesión 13) y la medición de estilo de la sesión 14 |
| Teclado y foco | Los formularios, los diálogos, «+ Nueva categoría» y los regresos |
| Mi prueba en el navegador | Con mi cuenta de prueba en Neon y Hasura Cloud, sobre un gasto y una categoría nuevos. Una categoría no se puede borrar: decido su nombre antes |

La vista de celular se comprueba en emulación del navegador, no en un dispositivo real.

## 5. Registro de prompts

| Rol | Quién o qué herramienta |
|---|---|
| Redacción y ejecución | Claude Code (Claude Opus 5.5) |
| Revisión y envío | Ivan Dario Madrid Daza revisa cada texto del documento y pide ejecutarlo |

### Prompt 1 · core-service: categorías, gastos y totales del mes (27 y 28 de noviembre de 2026)

**Antes de enviarlo:** revisé el borrador y el 27 de noviembre le escribí a Claude Code «Listo, sigmos con el prompt 1. Gracias», sin pegar el prompt. Claude Code ejecutó este texto, sin cambios, y terminó el 28 de noviembre.

Texto exacto enviado:

```text
[Rol] Actúa como desarrollador backend con experiencia en NestJS, TypeScript, GraphQL con Hasura y pruebas con Jest. Explícame las decisiones en lenguaje sencillo.

[Objetivo] Agrega a core-service las categorías de gasto, los gastos de cada vehículo y los totales del mes de un vehículo, con el contrato de la sección 3 de docs/evidencia-sesion-15-categorias-gastos.md.

[Contexto]
- Las tablas gastos y categorias_gasto ya existen en Neon y Hasura las expone con sus relaciones; no hace falta migración.
- El nombre de categoría es único en la cuenta sin distinguir mayúsculas (índice categorias_gasto_usuario_nombre_key).
- Los ingresos ya siguen este patrón: ingresos.controller.ts, ingresos.service.ts, ingresos.graphql.ts y sus DTO.
- Las reglas están en la sección 2 de la evidencia 15.

[Datos o archivos]
- apps/core-service/src/vehiculos: ingresos.*, vehiculos.controller.ts, vehiculos.service.ts, graphql/vehiculos.graphql.ts, vehiculos.module.ts y dto/
- apps/core-service/src/common: errores.ts, ids.ts y validacion.ts; src/hasura/hasura.errors.ts
- apps/core-service/test: hasura-simulado.ts y vehiculos.e2e-spec.ts
- docs/api-core-service.md

[Restricciones]
- Categorías: GET, POST y PATCH /api/categorias. El PATCH acepta nombre o activo, no los dos: renombrar responde 200, desactivar 204 y activar 200. CATEGORIA_REPETIDA (409) se reconoce con esRechazoPor y el índice único.
- Gastos: GET y POST /api/vehiculos/:id/gastos, y GET, PATCH y DELETE /api/gastos/:id, filtrando siempre por la cuenta a través del vehículo. La lista trae el nombre de la categoría y va del más reciente al más antiguo.
- Al editar, el gasto puede conservar su categoría desactivada; si cambia de categoría, la nueva debe estar activa y ser de la cuenta (CATEGORIA_NO_VALIDA, 422).
- Un vehículo desactivado no registra gastos (VEHICULO_INACTIVO, 409), pero sus gastos se editan y se eliminan.
- Totales: GET /api/vehiculos/:id acepta ?mes=AAAA-MM (sin él, el mes actual de Bogotá) y devuelve totales con mes, ingresos, gastos y neto, sumados con _aggregate en Hasura. Un mes mal escrito responde 400.
- La fecha de hoy y la regla de la fecha futura se comparten con ingresos en un archivo común; no las copies.
- Reutiliza leerId, CuentaActual, errorApi y formatoInesperado. Mensajes en español sencillo, sin datos de la sesión ni secretos.
- Agrega las operaciones nuevas al Hasura simulado de las pruebas. Actualiza docs/api-core-service.md.
- No cambies el esquema, la metadata, Neon, Hasura Cloud, los .env ni la web-app. No agregues dependencias. No hagas commits ni push.

[Formato de salida] Archivos creados o cambiados, con una frase cada uno; los comandos ejecutados; una tabla con cada comprobación y su resultado real.

[Criterios de aceptación]
- npm run build, npm test, npm run test:e2e y npm run lint terminan bien desde la raíz.
- Las pruebas cubren las reglas de la sección 2: otra cuenta (404), el nombre repetido con otras mayúsculas, desactivar y activar, conservar una categoría desactivada al editar, cambiar a una desactivada (422), la fecha futura, el vehículo desactivado, los totales de un mes con y sin registros, un mes mal escrito y que eliminar un gasto lo descuente de los registros del vehículo.
- Las pruebas que ya existían siguen pasando.
```

**Una diferencia con el texto.** El rol habla de pruebas con Jest, pero el proyecto usa Vitest desde la sesión 6. Claude Code escribió las pruebas con Vitest, como las que ya existían.

**Archivos creados o cambiados** (todos en `apps/core-service/`, salvo la API)

| Archivo | Qué cambió |
|---|---|
| `src/common/fechas.ts` | Nuevo: la fecha de hoy y el mes actual en Bogotá, la regla de la fecha futura, que ahora comparten ingresos y gastos, y `leerMes`, que convierte `AAAA-MM` en el primer día del mes y el primero del siguiente |
| `src/vehiculos/ingresos.service.ts` | Usa la regla común de la fecha futura. La lista de un vehículo de otra cuenta responde 404 (ver «Problemas encontrados») |
| `src/vehiculos/categorias.controller.ts`, `categorias.service.ts` y `categorias.graphql.ts` | Nuevos: `GET`, `POST` y `PATCH /api/categorias`. Desactivar responde 204; renombrar y activar, 200. El nombre repetido se reconoce por el índice `categorias_gasto_usuario_nombre_key` y responde 409 |
| `src/vehiculos/dto/crear-categoria.dto.ts` y `actualizar-categoria.dto.ts` | Nuevos: el nombre, sin espacios sobrantes y hasta 40 caracteres; al editar, `nombre` o `activo`, uno a la vez |
| `src/vehiculos/gastos.controller.ts`, `gastos.service.ts` y `gastos.graphql.ts` | Nuevos: `GET`, `PATCH` y `DELETE /api/gastos/:id`. Todas las consultas filtran por la cuenta a través del vehículo. Al editar, el gasto conserva su categoría desactivada; si cambia de categoría, la nueva se revisa |
| `src/vehiculos/dto/crear-gasto.dto.ts` y `actualizar-gasto.dto.ts` | Nuevos: fecha, valor entero mayor que 0, descripción hasta 120 caracteres y categoría. Al editar, todos opcionales y ninguno en `null` |
| `src/vehiculos/vehiculos.controller.ts` | `GET` y `POST /api/vehiculos/:id/gastos`, y `?mes=AAAA-MM` en el detalle. Un mes mal escrito responde 400 sin consultar Hasura |
| `src/vehiculos/vehiculos.service.ts` y `graphql/vehiculos.graphql.ts` | `TotalesDelMes`: suma con `_aggregate` el valor de los ingresos y los gastos del mes. Acepta la suma como número, como texto de dígitos o `null` (un mes sin registros, que cuenta como 0) |
| `src/vehiculos/vehiculos.module.ts` | Registra los controladores y servicios nuevos |
| `src/common/fechas.spec.ts`, `src/vehiculos/categorias.service.spec.ts` y `gastos.service.spec.ts` | Nuevos: 30 pruebas unitarias (11 de meses, 8 de categorías y 11 de gastos) |
| `src/vehiculos/vehiculos.spec.ts` y `ingresos.service.spec.ts` | Las pruebas del detalle esperan los totales; 10 pruebas de totales y meses, y una del 404 de la lista de ingresos |
| `test/hasura-simulado.ts` | Las operaciones nuevas, con las reglas de las tablas: nombre único sin distinguir mayúsculas, valor mayor que 0 y la clave foránea de la categoría. Los gastos suben y bajan el conteo del vehículo, y los totales se suman de las filas guardadas, con `null` en un mes vacío, como PostgreSQL |
| `test/vehiculos.e2e-spec.ts` | 19 pruebas nuevas y 2 casos de la lista de ingresos. Las de «sin sesión» (401) y «desde otro sitio» (403) suman las rutas nuevas, y el recorrido completo espera los totales |
| `docs/api-core-service.md` | Las rutas en «Qué permite cada ruta», los totales en «Vehículos», y las secciones «Gastos» y «Categorías de gasto» con sus reglas y errores |

**Comandos ejecutados**, desde la raíz, con Node 24.22.2 y npm 12.2.3: `npm run build`, `npm test`, `npm run test:e2e`, `npm run lint` y `npm audit`.

**Comprobaciones en el repositorio:**

| Comprobación | Comando | Resultado real |
|---|---|---|
| Compilación | `npm run build` | Código de salida 0. Vite repite el aviso conocido de los 500 kB; la web-app no cambió |
| Pruebas unitarias | `npm test` | 198 pruebas en 17 archivos, sin errores (antes, 157 en 14) |
| Pruebas e2e | `npm run test:e2e` | 61 pruebas en 3 archivos, sin errores (antes, 42) |
| Lint | `npm run lint` | Código de salida 0 en core-service y en la web-app |
| Dependencias | `npm audit` | «found 0 vulnerabilities». No agregué dependencias |
| Que las pruebas detectan un error | Claude Code quitó a propósito la regla «si cambia de categoría, revisar la nueva» y corrió las e2e | Falló la prueba «conserva su categoría desactivada, pero no cambia a una desactivada ni a una de otra cuenta» (1 de 61). Después dejó el archivo como estaba |

**Qué cubren las pruebas nuevas:**

| Caso | Resultado esperado y comprobado |
|---|---|
| Lista de categorías | 200 con las de la cuenta por nombre, activas e inactivas; la otra cuenta solo ve las suyas |
| Crear «  Seguros  » | 201 con `Seguros`, activa |
| Crear «COMBUSTIBLE» o renombrar a «repuestos» | 409 `CATEGORIA_REPETIDA`, con el mensaje en `campos.nombre`. En la otra cuenta el nombre está libre, y una categoría puede cambiar solo las mayúsculas de su nombre |
| Nombre vacío, en `null`, de 41 caracteres, o enviar `usuario_id` o `activo` al crear | 400 con un mensaje por campo, sin llegar a Hasura |
| Desactivar y activar | 204 sin cuerpo, y 200 con la categoría. `nombre` y `activo` a la vez, o ninguno, responden 400 |
| Renombrar una categoría usada | 200, y el gasto anterior muestra el nombre nuevo |
| Categoría de otra cuenta, o id mal escrito | 404 `CATEGORIA_NO_ENCONTRADA`, y 400 sin consultar Hasura |
| Registrar gastos | 201, varios el mismo día, la descripción sin espacios sobrantes; la lista va del más reciente al más antiguo, con su categoría, y el conteo de gastos del vehículo sube |
| Fecha futura | 422 `FECHA_FUTURA`, con el mensaje en `campos.fecha` |
| Categoría desactivada, de otra cuenta o inexistente | 422 `CATEGORIA_NO_VALIDA`, con el mensaje en `campos.categoria_id` |
| Vehículo de otra cuenta o inexistente | 404 `VEHICULO_NO_ENCONTRADO` al registrar y al listar |
| Vehículo desactivado | 409 `VEHICULO_INACTIVO` al registrar; sus gastos se leen, se editan y se eliminan |
| Fecha mal escrita, valor con decimales o en 0, descripción vacía o de 121 caracteres, sin categoría, o enviar `vehiculo_id` o `usuario_id` | 400 con un mensaje por campo, sin llegar a Hasura |
| Editar un gasto | 200 con los cuatro campos cambiados. Con `null` en un campo, o con `vehiculo_id`, responde 400 |
| Editar un gasto cuya categoría se desactivó | 200: conserva la categoría. Cambiar a una desactivada o de otra cuenta responde 422; activada otra vez, se puede elegir |
| Eliminar un gasto | 204, definitivo; el conteo de gastos del vehículo baja y después las tres rutas responden 404 `GASTO_NO_ENCONTRADO` |
| La otra cuenta lee, edita o elimina un gasto | 404, y el gasto no cambia |
| Totales de noviembre de 2026 con $60.000 de ingresos y $155.000 de gastos | `{ "mes": "2026-11", "ingresos": 60000, "gastos": 155000, "neto": -95000 }`. Los registros de octubre no se suman; al eliminar un gasto, los totales cambian en la siguiente consulta |
| Un mes sin registros, y el detalle sin `?mes=` | Ceros; sin `?mes=`, el mes actual de Bogotá |
| `2026-13`, `2026-1`, `noviembre`, vacío o dos meses | 400 con `campos.mes`, sin consultar Hasura |
| Una suma que llega de Hasura como texto o con otro formato | El texto de dígitos se acepta; `-5`, `1.5` o un objeto responden 503, como cualquier formato inesperado |
| Sin sesión o desde otro sitio | 401 y 403 en todas las rutas nuevas, sin tocar los gastos ni las categorías |

**Lo que comprobará mi prueba con Neon.** Las pruebas usan un Hasura simulado. Con el real falta confirmar dos cosas:
- que el nombre repetido llega con el nombre del índice `categorias_gasto_usuario_nombre_key`. Si no, respondería 503 en lugar de 409;
- que las sumas llegan como número o como texto de dígitos.

Las dos quedaron confirmadas en mi prueba del 28 de noviembre de 2026 (ver «Mi prueba con Neon y el cierre»).

### Prompt 2 · web-app: gastos del vehículo (28 de noviembre de 2026)

**Antes de enviarlo:** revisé el borrador y el 28 de noviembre le escribí a Claude Code «Perfecto sigamos. Gracias», sin pegar el prompt. Claude Code ejecutó este texto, sin cambios.

Texto exacto enviado:

```text
[Rol] Actúa como desarrollador frontend con experiencia en React, TypeScript, Material UI y accesibilidad. Explícame las decisiones en lenguaje sencillo.

[Objetivo] Agrega a la web-app los gastos de cada vehículo: registrar, consultar por mes, editar y eliminar, con el estilo «Bitácora de ruta».

[Contexto]
- El prompt 1 dejó en core-service las rutas de gastos y categorías (sección 3 de docs/evidencia-sesion-15-categorias-gastos.md).
- Los ingresos ya tienen la misma forma: PaginaIngresos, FormularioIngreso, PaginaEditarIngreso y DialogoEliminarIngreso, con el filtro «Mes» y ?mes= en la dirección.
- Las pantallas de gastos son la 19, 21, 22 y 23 de la evidencia 3.

[Datos o archivos]
- apps/web-app/src/features/ingresos (todo) y features/vehiculos/PaginaVehiculo.tsx
- apps/web-app/src/api/vehiculos.api.ts, src/types/ y app/routes/AppRoutes.tsx
- apps/web-app/src/components: Bitacora, Cifra, Placa y los demás

[Restricciones]
- /vehiculos/:id/gastos: el título «Gastos de» con la placa grande; desde unos 900 px, el formulario a la izquierda y la bitácora a la derecha; el total del mes en grande en una sola región role="status" que se lea completa, y el filtro «Mes» dentro de <search>, con ?mes= en la dirección.
- Cada asiento: la fecha, el monto alineado a la derecha, la categoría, la descripción y los botones Editar y Eliminar, con nombres que digan de qué gasto son.
- Formulario: fecha (hoy por defecto), valor, categoría (solo las activas, más la del gasto que se edita aunque esté desactivada) y descripción. Errores debajo de cada campo y el foco en el primero, como en ingresos.
- /gastos/:id/editar y el diálogo para eliminar, como los de ingresos: el foco empieza en «Cancelar» y, al guardar o eliminar, se vuelve a la lista en el mes del gasto con un aviso.
- Un vehículo desactivado no muestra el formulario, pero sus gastos se editan y se eliminan.
- En el detalle del vehículo, un botón «Registrar gasto», o «Ver gastos» si está desactivado.
- No dupliques lo que comparten ingresos y gastos: pasa a src/components/ el resumen del mes, el filtro y el texto oculto para el lector, y a un archivo común las utilidades de fechas. Ingresos no debe cambiar de comportamiento.
- Si a 360 px algo no cabe, detente y muéstrame la captura con opciones antes de cambiar el CSS.
- No cambies core-service, Neon, Hasura Cloud ni los .env. No agregues dependencias. No hagas commits ni push.

[Formato de salida] Archivos creados o cambiados, con una frase cada uno; los comandos ejecutados; las guías consultadas y lo que apliqué; una tabla con cada comprobación y su resultado real, y capturas para esta evidencia.

[Criterios de aceptación]
- npm run build, npm test, npm run test:e2e y npm run lint terminan bien desde la raíz.
- En Chrome, a 360, 768 y 1280 px, en claro y oscuro: registrar, filtrar, editar y eliminar gastos funcionan; el resumen del mes se anuncia completo; las cifras quedan alineadas; los contrastes se cumplen; no hay desplazamiento horizontal.
- Los recorridos de ingresos de la sesión 13 y de vehículos de la sesión 10 siguen pasando.
- El foco y el teclado funcionan en el formulario, el filtro, el diálogo y el regreso desde la edición. La consola no muestra errores.
```

**Archivos creados o cambiados** (todos en `apps/web-app/src/`)

| Archivo | Qué cambió |
|---|---|
| `utils/fechas.ts` | Nuevo, movido desde `features/ingresos/ingreso-formato.ts`: la fecha de hoy y el mes actual en Bogotá, las fechas y los meses legibles, y dos funciones que ahora comparten ingresos y gastos: el mes que pide la dirección y las opciones del filtro «Mes» |
| `components/ResumenDelMes.tsx` | Nuevo, sacado de `PaginaIngresos.tsx`: el total del mes en grande, en una sola región `role="status"` |
| `components/FiltroMes.tsx` | Nuevo, sacado de `PaginaIngresos.tsx`: el filtro «Mes» dentro de `<search>` |
| `components/visualmente-oculto.ts` | Nuevo, sacado de `PaginaIngresos.tsx`: el estilo del texto que solo lee el lector de pantalla |
| `features/ingresos/PaginaIngresos.tsx` | Usa las tres piezas compartidas, sin cambiar lo que muestra ni lo que lee el lector de pantalla |
| `features/ingresos/` (el formulario, la edición, el diálogo y las reglas) | Solo cambia de dónde importan las fechas. `ingreso-formato.ts` se borró al moverse |
| `api/api-client.ts` y `api/vehiculos.api.ts` | Las dos funciones que revisan la forma de una respuesta pasan a `api-client.ts`, para que las usen vehículos y gastos |
| `types/gasto.ts` | Nuevo: la categoría, el gasto, el gasto con los datos de su vehículo y los datos que envía el formulario |
| `api/gastos.api.ts` | Nuevo: listar, registrar, leer, editar y eliminar gastos, y listar las categorías. Cada función revisa la forma de la respuesta |
| `features/gastos/gasto-formulario.ts` | Nuevo: los valores del formulario, las reglas de cada campo con los mismos mensajes de core-service, las categorías que se pueden elegir y los errores que devuelve core-service |
| `features/gastos/FormularioGasto.tsx` | Nuevo: el formulario que usan registrar y editar, con fecha, valor, categoría (una lista nativa) y descripción, y los errores debajo de cada campo |
| `features/gastos/gasto-formato.ts` | Nuevo: el nombre de un gasto para los botones y el diálogo («el gasto «Tanqueada» del 20 de noviembre de 2026») |
| `features/gastos/PaginaGastos.tsx` | Nueva: «Gastos de» y la placa, el formulario, el filtro «Mes» con su resumen y la bitácora con «Editar» y «Eliminar» |
| `features/gastos/PaginaEditarGasto.tsx` | Nueva: «Editar gasto de» y la placa, en `/gastos/:id/editar`. Si la categoría del gasto está desactivada, lo dice en un aviso |
| `features/gastos/DialogoEliminarGasto.tsx` | Nuevo: la confirmación antes de eliminar, con el foco inicial en «Cancelar» |
| `app/routes/AppRoutes.tsx` | Las rutas `/vehiculos/:id/gastos` y `/gastos/:id/editar` |
| `features/vehiculos/PaginaVehiculo.tsx` | El botón «Registrar gasto», o «Ver gastos» si el vehículo está desactivado, junto al de ingresos |

Fuera de la web-app, actualicé `docs/guia-desarrollo.md` con las dos direcciones nuevas y cómo probar los gastos en Neon.

**Comandos ejecutados**, desde la raíz, con Node 24.22.2 y npm 12.2.3: `npm run build`, `npm test`, `npm run test:e2e`, `npm run lint` y `npm audit`. Las pruebas en Chrome se ejecutaron desde `Asesor_Técnico/Sesión_15/scripts-prueba-gastos/`: `node navegador/prueba-gastos.mjs`, `node navegador/prueba-ingresos.mjs`, `node navegador/estilo.mjs`, y con `DATOS=sesion10`, `node navegador/recorrido-vehiculos.mjs` y `node navegador/prueba-ingreso.mjs`.

**Guías de Modern Web Guidance consultadas** (telemetría apagada, búsquedas genéricas): `forms`, `select-menu-interaction`, `dialog` y `form-factor-adaptation`. Confirmaron lo que ya hacía el patrón de ingresos; no cambié código por ellas.

| Guía | Lo que se aplicó | Lo que no se aplicó, y por qué |
|---|---|---|
| `forms` | Las etiquetas van encima de cada campo. El mensaje de error o de ayuda queda ligado al campo. El valor usa teclado numérico, no `type=number`. Un campo se revisa al salir de él si se editó, y al guardar con errores el foco pasa al primero. Elegir una categoría no envía el formulario | La guía sugiere botones de opción cuando hay menos de seis opciones. Las categorías ya son cinco, y crecerán en el prompt 3, así que va una lista |
| `select-menu-interaction` | La lista de categorías empieza en «Elige una categoría», con valor vacío, y no muestra error hasta que se usa o se intenta guardar | `:user-invalid`: Material UI ya marca el error con el estado del formulario, como en ingresos |
| `dialog` | En el diálogo de eliminar, el foco empieza en «Cancelar», la opción segura, y Esc lo cierra | El elemento `<dialog>` nativo: se mantiene el diálogo de Material UI, como en las sesiones 10 y 13 |
| `form-factor-adaptation` | A 360 px los campos, el filtro y los botones ocupan el ancho de la tarjeta, sin desplazamiento horizontal | — |

**Comprobaciones en el repositorio:**

| Comprobación | Comando | Resultado real |
|---|---|---|
| Compilación | `npm run build` | Código de salida 0. El paquete principal de la web-app pasó de 575,07 kB a 580,90 kB; Vite repite el aviso conocido de los 500 kB |
| Pruebas unitarias | `npm test` | 198 pruebas en 17 archivos, sin errores, las mismas del prompt 1. La web-app no tiene pruebas unitarias; sus reglas se comprobaron en Chrome |
| Pruebas e2e | `npm run test:e2e` | 61 pruebas en 3 archivos, sin errores |
| Lint | `npm run lint` | Código de salida 0 en core-service y en la web-app |
| Dependencias | `npm audit` | «found 0 vulnerabilities». No agregué dependencias |

**Comprobación en Chrome.** Claude Code copió los scripts de la sesión 14 a `Asesor_Técnico/Sesión_15/scripts-prueba-gastos/`. Le agregó al Hasura falso las categorías (cinco activas y «Parqueadero» desactivada), gastos de octubre y noviembre de 2026 y las operaciones nuevas. Los recorridos de las sesiones 10 y 9 arrancan con sus datos de entonces (`DATOS=sesion10`). No tocó Neon, Hasura Cloud ni los `.env`.

| Prueba | Resultado real |
|---|---|
| Gastos (`prueba-gastos.mjs`, nueva) | «88 de 88 correctas» |
| Ingresos de la sesión 13 (`prueba-ingresos.mjs`) | «65 de 65 correctas» |
| Vehículos de la sesión 10 (`recorrido-vehiculos.mjs`) | 21 comprobaciones; «Todas las comprobaciones salieron bien.» |
| Ingreso a la cuenta de la sesión 9 (`prueba-ingreso.mjs`) | 47 comprobaciones correctas |
| Estilo «Bitácora de ruta» (`estilo.mjs`, con las pantallas de gastos) | «709 de 709 correctas» |

| Qué se probó en gastos | Resultado |
|---|---|
| Detalle del vehículo | Muestra «Registrar ingreso» y «Registrar gasto»; desactivado, «Ver ingresos» y «Ver gastos». El conteo de gastos sube al registrar |
| Filtro por mes | Abre en el mes actual, con «Todos los meses», noviembre y octubre de 2026. El resumen cambia con el mes («Noviembre de 2026: 2 gastos · $ 90.000»); el mes se conserva al recargar; con todos los meses las fechas llevan el año; un mes vacío dice «No hay gastos en septiembre de 2026.» y un `?mes=` mal escrito abre el mes actual |
| Bitácora | Cada asiento trae la fecha, el monto, la categoría y la descripción. Los botones dicen de qué gasto son: «Editar el gasto «Tanqueada» del 20 de noviembre de 2026». Una categoría desactivada se ve como «Parqueadero (desactivada)» |
| Registrar | El formulario empieza con la fecha de hoy y solo ofrece las categorías activas. Vacío: un mensaje por campo, los campos marcados para el lector de pantalla y el foco en el valor. Valor en cero, con decimales («12,5») y fecha futura: su mensaje debajo del campo. Al guardar, la lista pasa al mes del gasto y el formulario queda vacío. Se registran dos gastos el mismo día |
| Teclado | El tabulador recorre fecha, valor, categoría, descripción, «Guardar gasto» y el filtro «Mes» |
| Editar | Abre con los datos del gasto. Al guardar vuelve al mes del gasto con el total nuevo. Cancelar vuelve a la lista en el mes del gasto. Si la fecha pasa a octubre, la lista muestra octubre |
| Categoría desactivada | Al editar un gasto de «Parqueadero», un aviso explica que está desactivada; la lista la ofrece, elegida, y se guarda conservándola. Al cambiarla por una activa, ya no se ofrece |
| Eliminar | El diálogo dice «¿Eliminar el gasto «Llantas delanteras» del 26 de noviembre de 2026?» y empieza en «Cancelar». Esc lo cierra sin borrar y devuelve el foco al botón. Al confirmar, baja el resumen y el foco pasa al título de la lista |
| Otra cuenta | El gasto de otra cuenta dice «No encontramos ese gasto en tu cuenta.», sin «Reintentar», y el vehículo de otra cuenta, «No encontramos ese vehículo en tu cuenta.» |
| Vehículo desactivado | La página muestra el aviso y no tiene formulario, pero sus gastos se editan y se eliminan |
| Anchos y modos | La lista, la edición y el diálogo a 1280, 768 y 360 px, en claro y oscuro: sin desplazamiento horizontal, el encabezado en una línea y el diálogo dentro de la pantalla. Desde 900 px, el formulario (380 px) y la bitácora van lado a lado; por debajo, uno debajo del otro |
| Estilo | Contraste mínimo de los textos de gastos 5,72:1; ningún texto amarillo; borde de los campos desde 3,5:1; los montos con números de ancho fijo y alineados a la derecha (diferencia de 0,00 px); una sola región de resumen; foco con contorno de 2 px |
| Consola | Sin errores ni advertencias |

Esta comprobación fue en emulación del navegador, no en un dispositivo real. Una cosa no se pudo provocar desde la pantalla: que core-service rechace la categoría al guardar (`CATEGORIA_NO_VALIDA`), por ejemplo si se desactivó en otra pestaña. La cubren las pruebas de core-service; la web-app muestra el mensaje debajo de la categoría y vuelve a cargar la lista.

**Capturas.** Datos ficticios, con el Hasura falso; los anchos de 1280 y 360 px son emulación del navegador. Las siete están en `docs/evidencia-sesion-15/capturas/`. En `Asesor_Técnico/Sesión_15/scripts-prueba-gastos/navegador/capturas-gastos/` quedan con sus nombres originales.

**Captura 01.** El detalle de XYZ789 con el botón «Registrar gasto» junto a «Registrar ingreso», a 1280 × 800.

![Detalle de XYZ789 en modo claro a 1280 px: «Registrar ingreso», «Registrar gasto», «Editar» y «Desactivar», y la tarjeta Registros con 3 ingresos, 3 gastos y 1 documento](evidencia-sesion-15/capturas/01-detalle-1280-claro.png)

**Captura 02.** Gastos de XYZ789 en modo claro, a 1280 × 800: el formulario a la izquierda y la bitácora de noviembre a la derecha.

![Gastos de XYZ789 a 1280 px: el formulario «Registrar gasto» con fecha, valor, categoría y descripción; a la derecha, «Noviembre de 2026: 2 gastos», $ 25.000, el filtro «Mes» y dos gastos con «Editar» y «Eliminar»](evidencia-sesion-15/capturas/02-lista-1280-claro.png)

**En el celular.**

**Captura 03.** La misma página en modo oscuro, a 360 × 800: el formulario arriba y la bitácora debajo.

![La página de gastos en modo oscuro a 360 px, con el encabezado en una línea, el formulario y debajo el resumen, el filtro y los dos gastos](evidencia-sesion-15/capturas/03-lista-360-oscuro.png)

**Errores y edición.**

**Captura 04.** Guardar con el valor «12,5», sin categoría y sin descripción: cada error queda debajo de su campo, y el foco, en el valor.

![El formulario con tres errores: «Escribe el valor en pesos, sin decimales.», «Elige una categoría.» y «Escribe la descripción del gasto.»](evidencia-sesion-15/capturas/04-errores-1280-claro.png)

**Captura 05.** Editar un gasto cuya categoría está desactivada: el aviso y la categoría elegida, marcada como desactivada.

![Editar gasto de XYZ789: el aviso «La categoría «Parqueadero» está desactivada. Puedes conservarla en este gasto, pero no elegirla en otros.» y la lista con «Parqueadero (desactivada)»](evidencia-sesion-15/capturas/05-editar-desactivada-1280-claro.png)

**Eliminar.**

**Captura 06.** El diálogo para eliminar un gasto, a 360 × 800.

![El diálogo «¿Eliminar el gasto «Lavado completo» del 26 de noviembre de 2026?» a 360 px, con «Cancelar» y «Eliminar»](evidencia-sesion-15/capturas/06-dialogo-eliminar-360-claro.png)

**Vehículo desactivado.**

**Captura 07.** Un vehículo desactivado: el aviso en lugar del formulario, y sus gastos con «Editar» y «Eliminar».

![Un vehículo desactivado: el aviso «Este vehículo está desactivado: puedes consultar, editar y eliminar sus gastos, pero no registrar nuevos.» y sus gastos con «Editar» y «Eliminar»](evidencia-sesion-15/capturas/07-desactivado-1280-claro.png)

**Decisiones durante el prompt.** Claude Code no me hizo preguntas. Decidió:
- Poner las utilidades de fechas en `src/utils/fechas.ts`, porque no son una pieza visual, y las piezas visuales compartidas en `src/components/`.
- Mostrar «(desactivada)» junto al nombre de una categoría desactivada, en la bitácora y en la lista del formulario, para que no dependa de un color.
- Si core-service rechaza la categoría al guardar, volver a cargar la lista de categorías, para que deje de ofrecer la que ya no se puede elegir.
- Dejar el botón «Registrar gasto» con contorno, para que el único botón relleno de amarillo del detalle siga siendo «Registrar ingreso».

**Observaciones:**
- A 360 px todo cupo sin cambiar el CSS. La fecha larga del asiento («Jueves, 26 de noviembre») pasa a dos líneas y el monto sigue arriba a la derecha, igual que en ingresos.
- Faltan dos cosas del plan que van en el prompt 3: «+ Nueva categoría» en el formulario y los totales del mes en el detalle.

### Prompt 3 · web-app: categorías y totales del mes (28 de noviembre de 2026)

**Antes de enviarlo:** revisé el borrador y el 28 de noviembre le escribí a Claude Code «Listo, sigamos con el prompt 3. Gracias», sin pegar el prompt. Claude Code ejecutó este texto, sin cambios.

Texto exacto enviado:

```text
[Rol] Actúa como desarrollador frontend con experiencia en React, TypeScript, Material UI y accesibilidad. Explícame las decisiones en lenguaje sencillo.

[Objetivo] Agrega a la web-app la administración de categorías, la creación de una categoría desde el formulario del gasto y los totales del mes en el detalle del vehículo.

[Contexto]
- El prompt 1 dejó las rutas de categorías y los totales en core-service; el prompt 2, los gastos en la web-app.
- Katerin pidió en la prueba del prototipo crear una categoría («Seguros») sin salir del formulario del gasto.
- Las pantallas de categorías son la 20, 24 y 25 de la evidencia 3.

[Datos o archivos]
- apps/web-app/src/features/gastos (del prompt 2) y features/vehiculos/PaginaVehiculo.tsx
- apps/web-app/src/api, app/routes/AppRoutes.tsx y src/guia/GuiaVisual.tsx

[Restricciones]
- En el formulario del gasto, «+ Nueva categoría» abre un campo con su botón «Agregar categoría»; al guardarla queda elegida y el foco vuelve a la lista de categorías. Un nombre repetido muestra su error debajo del campo.
- /gastos/categorias: la lista con el estado de cada categoría; «Agregar»; «Renombrar» en el mismo lugar; «Desactivar» con un diálogo que explica que deja de aparecer en gastos nuevos y se conserva en los anteriores, y «Activar». Se llega desde un enlace del formulario del gasto, y «Volver» regresa a los gastos de donde vino.
- En el detalle del vehículo, la tarjeta «Registros» suma los totales del mes actual: ingresos, gastos y neto, con Cifra. Un neto negativo lleva el signo menos escrito, no solo un color.
- Agrega a la guía visual el asiento de un gasto y los totales, con datos ficticios.
- Si a 360 px algo no cabe, detente y muéstrame la captura con opciones antes de cambiar el CSS.
- No cambies core-service, Neon, Hasura Cloud ni los .env. No agregues dependencias. No hagas commits ni push.

[Formato de salida] Archivos creados o cambiados, con una frase cada uno; los comandos ejecutados; las guías consultadas y lo que apliqué; una tabla con cada comprobación y su resultado real, y capturas para esta evidencia.

[Criterios de aceptación]
- npm run build, npm test, npm run test:e2e y npm run lint terminan bien desde la raíz.
- En Chrome, a 360, 768 y 1280 px, en claro y oscuro: crear una categoría desde el formulario, agregar, renombrar, el nombre repetido, desactivar con su diálogo y activar funcionan; los totales del detalle coinciden con los gastos e ingresos del mes, incluido un neto negativo; los contrastes se cumplen; no hay desplazamiento horizontal.
- Los recorridos de ingresos, vehículos y gastos siguen pasando.
- El foco y el teclado funcionan en «+ Nueva categoría», la página de categorías y su diálogo. La consola no muestra errores.
```

**Archivos creados o cambiados** (todos en `apps/web-app/src/`)

| Archivo | Qué cambió |
|---|---|
| `features/gastos/NuevaCategoria.tsx` | Nuevo: «Nueva categoría» dentro del formulario del gasto, con el campo, «Agregar categoría» y «Cancelar», y el enlace «Administrar categorías». Enter agrega la categoría sin guardar el gasto, y Esc cierra el campo |
| `features/gastos/FormularioGasto.tsx` | Muestra «Nueva categoría». La categoría creada queda elegida y el foco vuelve a la lista de categorías |
| `features/gastos/gasto-formulario.ts` | Junta las categorías cargadas con las creadas en el formulario y las ordena por nombre |
| `features/gastos/categoria-formulario.ts` | Nuevo: las reglas del nombre con los mensajes de core-service, el orden por nombre y el texto «la categoría «X»» para los botones y los avisos |
| `features/gastos/PaginaCategorias.tsx` | Nueva: `/gastos/categorias`, con «Agregar categoría», la lista con el estado de cada categoría, «Renombrar» en la misma fila, «Desactivar» y «Activar», y una sola región de estado para los avisos |
| `features/gastos/DialogoDesactivarCategoria.tsx` | Nuevo: la confirmación antes de desactivar, que explica qué pasa con los gastos. El foco empieza en «Cancelar» |
| `features/gastos/AsientoGasto.tsx` | Nuevo, sacado de `PaginaGastos.tsx`: el asiento de un gasto sin sus botones, para usarlo en la lista y en la guía visual |
| `features/gastos/PaginaGastos.tsx` | Usa `AsientoGasto` |
| `features/vehiculos/TotalesDelMes.tsx` | Nuevo: los ingresos, los gastos y el neto del mes, con los montos alineados a la derecha |
| `features/vehiculos/PaginaVehiculo.tsx` | La tarjeta «Registros» suma los totales del mes actual |
| `components/Cifra.tsx` | Un valor negativo se ve «−$ 95.000», con el signo menos escrito, y el lector de pantalla oye «menos $ 95.000» |
| `types/vehiculo.ts` y `api/vehiculos.api.ts` | Los totales del mes en el detalle del vehículo, con la revisión de su forma |
| `api/gastos.api.ts` | Crear, renombrar, desactivar y activar una categoría |
| `app/routes/AppRoutes.tsx` | La ruta `/gastos/categorias` |
| `guia/GuiaVisual.tsx` | El asiento de un gasto (con una categoría activa y una desactivada) y los totales con el neto negativo, con datos ficticios |

Fuera de la web-app, actualicé `docs/guia-desarrollo.md` con la página de categorías y los totales del detalle.

**Comandos ejecutados**, desde la raíz, con Node 24.22.2 y npm 12.2.3: `npm run build`, `npm test`, `npm run test:e2e`, `npm run lint` y `npm audit`. Las pruebas en Chrome se ejecutaron desde `Asesor_Técnico/Sesión_15/scripts-prueba-gastos/`: `node navegador/prueba-categorias.mjs` (nueva), `node navegador/guia-prompt3.mjs` (nueva), `node navegador/prueba-gastos.mjs`, `node navegador/prueba-ingresos.mjs`, `node navegador/estilo.mjs` y, con `DATOS=sesion10`, `node navegador/recorrido-vehiculos.mjs` y `node navegador/prueba-ingreso.mjs`.

**Guías de Modern Web Guidance consultadas** (telemetría apagada, búsquedas genéricas): `forms`, `dialog` y `accessibility`. Busqué una guía para editar en el mismo lugar y no encontré una específica.

| Guía | Lo que se aplicó | Lo que no se aplicó, y por qué |
|---|---|---|
| `forms` | Cada campo de nombre tiene su etiqueta encima y su error debajo, ligado al campo. Al fallar, el foco vuelve al campo. «Renombrar» es un formulario propio: Enter guarda | — |
| `dialog` | En el diálogo de desactivar, el foco empieza en «Cancelar», la opción segura, y Esc lo cierra | El elemento `<dialog>` nativo: se mantiene el diálogo de Material UI, como en ingresos y gastos |
| `accessibility` | «Nueva categoría» dice si está abierto con `aria-expanded`. La página de categorías tiene una sola región de estado. El aviso de desactivar espera a que el diálogo termine de cerrarse, porque mientras está abierto el resto de la página queda oculto para el lector de pantalla | — |

**Comprobaciones en el repositorio:**

| Comprobación | Comando | Resultado real |
|---|---|---|
| Compilación | `npm run build` | Código de salida 0. El paquete principal de la web-app pasó de 580,90 kB a 592,78 kB; Vite repite el aviso conocido de los 500 kB |
| Pruebas unitarias | `npm test` | 198 pruebas en 17 archivos, sin errores. La web-app no tiene pruebas unitarias; sus reglas se comprobaron en Chrome |
| Pruebas e2e | `npm run test:e2e` | 61 pruebas en 3 archivos, sin errores |
| Lint | `npm run lint` | Código de salida 0 en core-service y en la web-app |
| Dependencias | `npm audit` | «found 0 vulnerabilities». No agregué dependencias |

**Comprobación en Chrome.** Con el mismo Hasura falso del prompt 2, que ya conocía las operaciones de categorías. No se tocó Neon, Hasura Cloud ni los `.env`.

| Prueba | Resultado real |
|---|---|
| Categorías y totales (`prueba-categorias.mjs`, nueva) | «107 de 107 correctas» |
| Gastos (`prueba-gastos.mjs`) | «88 de 88 correctas», con dos comprobaciones ajustadas (ver abajo) |
| Ingresos de la sesión 13 (`prueba-ingresos.mjs`) | «65 de 65 correctas» |
| Vehículos de la sesión 10 (`recorrido-vehiculos.mjs`) | 21 comprobaciones; «Todas las comprobaciones salieron bien.» |
| Ingreso a la cuenta de la sesión 9 (`prueba-ingreso.mjs`) | 47 comprobaciones correctas |
| Estilo «Bitácora de ruta» (`estilo.mjs`, con las pantallas nuevas) | «865 de 865 correctas» |
| Guía visual (`guia-prompt3.mjs`, nueva) | El asiento de un gasto y los totales se ven en claro y oscuro; «consola sin errores ni advertencias» |

Dos comprobaciones de `prueba-gastos.mjs` cambiaron porque la pantalla cambió a propósito. El orden con el tabulador suma «Nueva categoría» y «Administrar categorías» después de la categoría, y la tarjeta «Registros» del detalle suma los totales, así que la prueba revisa solo los conteos.

| Qué se probó | Resultado |
|---|---|
| Totales del detalle | «Totales de noviembre de 2026» de XYZ789: ingresos $ 100.000, gastos $ 90.000 y neto $ 10.000. QWE456, sin ingresos y con un gasto de $ 120.000: neto «−$ 120.000», con el «−» oculto al lector y «menos» para él. Los tres montos alineados a la derecha (diferencia de 0,00 px) |
| «Nueva categoría» | Empieza cerrado. Al abrirlo, el foco pasa al campo, y Esc lo cierra y devuelve el foco al botón. Con el campo vacío, Enter muestra «Escribe el nombre de la categoría.» y no envía el gasto. «combustible» muestra «Ya tienes una categoría con ese nombre.» debajo del campo. «Seguros» queda elegida, el foco vuelve a la lista de categorías y el gasto se guarda con ella |
| Página de categorías | Las categorías por nombre, con «Activa» o «Desactivada»; cada botón nombra su categoría («Renombrar la categoría «Lavado»») |
| Agregar | Vacío o «LAVADO»: su mensaje debajo del campo. El campo no deja escribir más de 40 caracteres. «  Peajes  » se agrega sin los espacios, el aviso dice «Agregaste la categoría «Peajes».» y el campo queda vacío y con el foco |
| Renombrar | El campo abre con el nombre seleccionado. Esc cancela y el foco vuelve a «Renombrar». Un nombre repetido muestra su error en la fila. Al guardar, el aviso dice «Ahora se llama «Peajes y parqueos». Los gastos que ya la usan muestran el nombre nuevo.» y el foco vuelve a «Renombrar» de la misma fila. Después de renombrar «Combustible» a «Gasolina», la tanqueada muestra «Gasolina» |
| Desactivar | El diálogo dice «¿Desactivar la categoría «Seguros»?» y empieza en «Cancelar»; Esc lo cierra sin cambiar nada. Al confirmar, el aviso llega después de cerrarse el diálogo, la fila dice «Desactivada» y el foco queda en el mismo botón, que ahora dice «Activar». El formulario ya no ofrece «Seguros», y el gasto que la usa muestra «Seguros (desactivada)» |
| Activar | «Parqueadero» vuelve a «Activa», el aviso lo dice y el formulario la ofrece otra vez |
| Región de estado | Una sola en la página de categorías |
| «Volver» | Regresa a los gastos o a la edición del gasto desde donde se abrió la página. Si la página se abrió sola, lleva a la flota |
| Anchos y modos | La página de categorías, renombrar, el diálogo, el formulario con «Nueva categoría» abierto y el detalle con los totales, a 1280, 768 y 360 px, en claro y oscuro: sin desplazamiento horizontal, el encabezado en una línea y el diálogo dentro de la pantalla. Desde 900 px, «Agregar categoría» y la lista van lado a lado |
| Estilo | En las pantallas nuevas: ningún texto amarillo, contrastes de texto, bordes y foco dentro de lo que pide la sesión 14, y en el diálogo de desactivar el foco inicial en «Cancelar» |
| Consola | Sin errores ni advertencias |

Esta comprobación fue en emulación del navegador, no en un dispositivo real.

**Capturas.** Datos ficticios, con el Hasura falso; los anchos de 1280 y 360 px son emulación del navegador. Están en `docs/evidencia-sesion-15/capturas/`, de la 08 a la 15. En `Asesor_Técnico/Sesión_15/scripts-prueba-gastos/navegador/capturas-categorias/` quedan con sus nombres originales.

**Captura 08.** El detalle de XYZ789 con los totales de noviembre en la tarjeta «Registros», a 1280 × 800.

![Detalle de XYZ789: en la tarjeta Registros, «Totales de noviembre de 2026» con ingresos $ 100.000, gastos $ 90.000 y neto $ 10.000](evidencia-sesion-15/capturas/08-totales-1280-claro.png)

**Captura 09.** «Nueva categoría» abierto en el formulario del gasto, con un nombre repetido.

![El formulario del gasto con el campo «Nombre de la categoría nueva» en «combustible» y el error «Ya tienes una categoría con ese nombre.»](evidencia-sesion-15/capturas/09-nueva-categoria-repetida-1280-claro.png)

**Captura 10.** La página de categorías a 1280 × 800, después de activar «Parqueadero» y con «Seguros» desactivada.

![Categorías de gasto a 1280 px: el aviso «Activaste la categoría «Parqueadero». Ya aparece al registrar gastos.», el formulario para agregar y la lista con «Renombrar» y «Desactivar» o «Activar»](evidencia-sesion-15/capturas/10-categorias-1280-claro.png)

**En el celular.**

**Captura 11.** La página de categorías en modo oscuro, a 360 × 800.

![Categorías de gasto en modo oscuro a 360 px: agregar arriba y la lista debajo, con «Seguros» desactivada](evidencia-sesion-15/capturas/11-categorias-360-oscuro.png)

**Captura 12.** Renombrar en la misma fila, a 360 × 800.

![La fila de «Ahorro prima conductor» con el campo «Nombre nuevo» y los botones «Guardar nombre» y «Cancelar»](evidencia-sesion-15/capturas/12-renombrar-360-claro.png)

**Captura 13.** El diálogo para desactivar una categoría, a 360 × 800.

![El diálogo «¿Desactivar la categoría «Lavado»?», que explica que deja de aparecer en gastos nuevos y se conserva en los anteriores, con «Cancelar» y «Desactivar»](evidencia-sesion-15/capturas/13-dialogo-desactivar-360-claro.png)

**Captura 14.** Un neto negativo en el detalle de QWE456, a 360 × 800.

![Los totales de QWE456: ingresos $ 0, gastos $ 120.000 y neto −$ 120.000, con el signo menos escrito](evidencia-sesion-15/capturas/14-neto-negativo-360-claro.png)

**Guía visual.**

**Captura 15.** La guía visual en modo oscuro: el asiento de un gasto y los totales con el neto negativo, con datos ficticios.

![La guía visual: dos asientos de gasto, uno con «Parqueadero (desactivada)», y los totales con neto −$ 95.000](evidencia-sesion-15/capturas/15-guia-visual-oscuro.png)

**Decisiones durante el prompt.** Claude Code no me hizo preguntas. Decidió:
- Mostrar los totales en filas (nombre a la izquierda, monto a la derecha) y no en tres columnas, para que quepan a 360 px y los montos queden alineados.
- Escribir el neto negativo con el signo menos tipográfico («−»), más visible que el guion, y sin color: el amarillo no va como texto y el rojo se confundiría con un error.
- Poner el enlace «Administrar categorías» junto a «Nueva categoría», y guardar desde dónde se abrió la página para que «Volver» regrese allí.
- Activar una categoría sin pedir confirmación, porque no cambia ningún gasto y se puede deshacer con «Desactivar».
- Usar un solo botón que cambia de «Desactivar» a «Activar», para que el foco no se pierda al cerrar el diálogo.
- Si el nombre no cambia, cerrar «Renombrar» sin enviar nada a core-service.
- Dejar el campo de «Agregar categoría» vacío y con el foco después de agregar, para poder agregar otra.

**Observaciones:**
- A 360 px todo cupo sin cambiar el CSS de las pantallas que ya existían.
- El enlace «Administrar categorías» sale del formulario del gasto: lo que se había escrito se pierde. Para no perderlo está «Nueva categoría», que crea la categoría sin salir.
- Los totales del detalle son siempre del mes actual; el detalle no tiene filtro por mes, como pedía el prompt.
- En el detalle de un vehículo con un solo registro, el texto decía «Tiene 1 registro: se puede desactivar para conservarlos». Venía de la sesión 10 y no lo cambié en el prompt, porque no era parte de él. Lo corregí en el cierre (ver «Mi prueba con Neon y el cierre»).

### Mi prueba con Neon y el cierre (28 de noviembre de 2026)

**Mi prueba en el navegador.** Con mi cuenta de prueba en Neon y Hasura Cloud, encendí core-service y la web-app en mi computador y probé lo que me pidió Claude Code. Lo que vi:
- Al repetir el nombre de una categoría, la app mostró «Ya tienes una categoría con ese nombre.». Eso confirma que Hasura Cloud devuelve el nombre del índice y core-service responde 409, no 503.
- Registré un gasto y los totales del detalle lo sumaron. Así quedó confirmado también que las sumas de Hasura llegan en un formato que core-service acepta.
- Edité y eliminé el gasto sin problemas.

Esta prueba fue en desarrollo local, no en producción.

**La frase del detalle.** Le pregunté a Claude Code qué me proponía para «Tiene 1 registro: se puede desactivar para conservarlos». Me propuso cambiarla en el cierre y acepté. Ahora dice «conservarlo» con un registro y «conservarlos» con dos o más, en `PaginaVehiculo.tsx`. Claude Code sumó a `prueba-categorias.mjs` una comprobación con QWE456, que tiene un solo registro.

**Comprobaciones del cierre**, después de ese cambio:

| Comprobación | Resultado real |
|---|---|
| `npm run build` | Código de salida 0 |
| `npm test` | 198 pruebas en 17 archivos, sin errores |
| `npm run test:e2e` | 61 pruebas en 3 archivos, sin errores |
| `npm run lint` | Código de salida 0, sin avisos |
| `npm audit` | «found 0 vulnerabilities» |
| Categorías y totales en Chrome | «108 de 108 correctas», con «con un solo registro, la frase dice «conservarlo»: "Tiene 1 registro: se puede desactivar para conservarlo, pero no eliminar."» |
| Gastos, ingresos y estilo en Chrome | «88 de 88», «65 de 65» y «865 de 865 correctas» |
| Vehículos e ingreso a la cuenta en Chrome | 21 comprobaciones, «Todas las comprobaciones salieron bien.»; 47 comprobaciones correctas |
| Guía visual | «consola sin errores ni advertencias» |

## 6. Problemas encontrados

- **La lista de ingresos de un vehículo de otra cuenta respondía 503.** Lo vio Claude Code al revisar el código de la sesión 12 para copiar su patrón. Con un vehículo inexistente o de otra cuenta, `GET /api/vehiculos/:id/ingresos` respondía 503 `SERVICIO_NO_DISPONIBLE` («No pudimos consultar tus datos…») en lugar de 404 `VEHICULO_NO_ENCONTRADO`. Los datos de la otra cuenta nunca se mostraron: el error estaba solo en el código de la respuesta. Claude Code lo confirmó con una prueba e2e antes de cambiarlo, lo corrigió en `ingresos.service.ts` y sumó pruebas unitarias y e2e. La lista de gastos se escribió desde el principio con el 404.
- **Un corte en el borde del campo «Categoría».** En la primera captura del prompt 2, el borde superior de la lista de categorías tenía un hueco junto a la etiqueta. Claude Code le había puesto a ese campo una opción de Material UI que deja espacio para la etiqueta dentro del borde, y en este proyecto las etiquetas van fijas encima de la casilla. Quitó esa opción, repitió las pruebas en Chrome (88 de 88) y revisó la captura: el borde quedó completo.
- **Tres fallas del script de prueba, no de la app.** En la primera vuelta de `prueba-gastos.mjs`, tres comprobaciones fallaron por errores del script: contaba una sola parada del tabulador en la fecha, pero Chrome da tres (día, mes y año); probaba los decimales con «12.5», que en pesos colombianos es un valor válido (125, porque el punto separa los miles), y se cambió a «12,5»; y comparaba un texto con espacios dobles. Claude Code corrigió el script, no la app.
- **Al renombrar una categoría, el foco se perdía.** En la primera vuelta de `prueba-categorias.mjs`, después de guardar el nombre nuevo el foco quedaba en la página y no en «Renombrar». La respuesta de core-service llega más tarde que el clic, y el foco se movía antes de que la fila volviera a pintarse. Claude Code movió el foco a un efecto de React, que corre después de pintar, y la prueba pasó.
- **La línea sobre el neto se cortaba en dos.** En la captura de los totales, la línea que separa el neto tenía un hueco entre el nombre y el monto. Claude Code agrupó cada fila de los totales para que la línea cruce la fila completa.
- **Tres fallas más del script de prueba, no de la app.** El script puso por código un nombre de 41 caracteres, pero `maxlength` solo limita lo que se escribe, así que ahora lo escribe como la usuaria. Una espera devolvía un elemento en lugar de verdadero o falso. Y para revisar el neto negativo leía `innerText`, que pone en otra línea el «menos» oculto para el lector. Claude Code corrigió el script.

- **Las pruebas en Chrome llegaron a mis servidores.** Al empezar el cierre, Claude Code lanzó las pruebas en Chrome sin revisar si los puertos 3000 y 5173 estaban libres, y mi core-service y mi web-app seguían encendidos después de mi prueba con Neon. Las pruebas usan cuentas ficticias que no existen en Neon, así que todos los ingresos a la cuenta fallaron y no se guardó ni cambió nada. Claude Code me lo contó, no detuvo mis servidores y agregó a `servicios.mjs` una revisión que detiene las pruebas si algún puerto (3000, 5173, 8099 o 9333) está ocupado. Comprobó que se detienen con el mensaje «Puertos ocupados: 3000, 5173.». Apagué mis servidores y repitió las pruebas. Desde ese día le permití detener mis servidores cuando necesite esos puertos.

## 7. Pendientes y próximo paso

| Pendiente | Responsable | Fecha |
|---|---|---|
| Revisar y enviar el prompt 1 | Ivan | Hecho el 27 de noviembre de 2026 |
| Revisar y enviar el prompt 2 | Ivan | Hecho el 28 de noviembre de 2026 |
| Revisar y enviar el prompt 3 | Ivan | Hecho el 28 de noviembre de 2026 |
| Mi prueba en el navegador con Neon y Hasura Cloud, con el nombre de la categoría nueva decidido antes. Confirma el 409 del nombre repetido y el formato de las sumas | Ivan | Hecho el 28 de noviembre de 2026 |
| Commits `feat` y `docs`, la documentación de cierre y el PDF | Ivan, con Claude Code | Hecho el 28 de noviembre de 2026 |
| Las listas de ingresos y gastos de toda la cuenta (pantallas 33 y 34) | Ivan, con Claude Code | Por definir |
| Sesión 16: documentos | Ivan, con Claude Code | Por definir |
| Las mejoras visuales que vi al probar la sesión 14 | Ivan, con Claude Code | Por definir |

## Fuentes

- [Evidencia de sesión 3](evidencia-sesion-3-diseno-pantallas.md): las pantallas 19 a 25 y el pedido de Katerin de crear una categoría desde el formulario.
- [Evidencia de sesiones 4 y 5](evidencia-sesion-4-modelo-datos-servicios.md): las tablas y los servicios S04, S06, S09 y S11.
- [Evidencia de sesión 13](evidencia-sesion-13-ingresos-completos.md): el patrón de ingresos que siguen los gastos.
- [Evidencia de sesión 14](evidencia-sesion-14-bitacora-de-ruta.md): el estilo «Bitácora de ruta».

## Historial de versiones

| Versión | Fecha | Cambios |
|---|---|---|
| 0.1 | 27 de noviembre de 2026 | Borrador: decisiones del 27 de noviembre, alcance, reglas, contrato, pruebas previstas y los tres prompts propuestos. |
| 0.2 | 28 de noviembre de 2026 | Prompt 1 ejecutado: archivos, comandos, comprobaciones y casos cubiertos. Se corrigió el 503 de la lista de ingresos de otra cuenta. |
| 0.3 | 28 de noviembre de 2026 | Prompt 2 ejecutado: archivos, comandos, guías consultadas, comprobaciones en Chrome y siete capturas. Se corrigió el corte del borde del campo «Categoría». |
| 0.4 | 28 de noviembre de 2026 | Prompt 3 ejecutado: archivos, comandos, guías consultadas, comprobaciones en Chrome y ocho capturas. Se corrigieron el foco al renombrar y la línea del neto. |
| 1.0 | 28 de noviembre de 2026 | Cierre: mi prueba con Neon y Hasura Cloud, la frase «conservarlo» con un registro, las comprobaciones repetidas, el commit del código y la documentación actualizada (README, contexto, guía de desarrollo y AGENTS.md). |
