# Evidencia de sesión 13: ingresos completos

| Proyecto | Integrantes y versión |
|---|---|
| VehicleControlApp Web · DazaDev | Ivan Dario Madrid Daza, trabajo individual. Versión 1.0 del 27 de noviembre de 2026. Cerrada el 27 de noviembre de 2026. |

**Por qué hago este trabajo.** El 27 de noviembre de 2026 decidí completar la primera versión antes de la semana 8 de la cartilla, en tres sesiones: ingresos completos (13), categorías y gastos (14) y documentos (15). Primero cerré las sesiones 11 y 12. La [sesión 12](evidencia-sesion-12-ingresos.md) dejó listos el registro y la consulta de ingresos de un vehículo; esta sesión completa la historia HU-02 con la edición, la eliminación y el filtro por mes.

**Mis decisiones del 27 de noviembre de 2026:**
- Los ingresos, gastos y documentos de un vehículo desactivado se pueden editar y eliminar; el vehículo sigue sin recibir registros nuevos. Así lo permitía el prototipo, y cierra el «Por definir» de la [evidencia de sesión 4](evidencia-sesion-4-modelo-datos-servicios.md).
- La edición de un ingreso va en una página aparte, como «Editar vehículo».
- La lista de ingresos de un vehículo abre en el mes actual.
- La lista de ingresos de toda la cuenta (pantalla 33 de la [evidencia de sesión 3](evidencia-sesion-3-diseno-pantallas.md)) se hace después, junto con las de gastos y documentos, para que las tres se vean iguales.
- Se arregla el encabezado de la página de ingresos, que a 360 px ocupa dos líneas (observación del prompt 3 de la [sesión 11](evidencia-sesion-11-identidad-visual.md)).

**Alcance.**
- **Se hace:**
  - editar y eliminar un ingreso (S10 de la evidencia 4; pantallas 31 y 32 de la evidencia 3);
  - filtrar por mes los ingresos de un vehículo, con el total del mes (parte de S06);
  - errores debajo de cada campo y la cuota de referencia en el formulario del taxi;
  - el vehículo desactivado: sus ingresos se consultan, editan y eliminan, pero no se registran nuevos.
- **No cambia:** el esquema de la base (la tabla `ingresos` ya tiene sus reglas), Neon, Hasura Cloud, el acceso ni la identidad visual.
- **No se hace en esta sesión:**
  - la pantalla 33 y los totales del mes en el detalle del vehículo (sesión 14, con gastos);
  - los documentos y los próximos vencimientos (sesión 15);
  - el registro automático del ahorro para la prima y el resumen mensual (fase posterior);
  - A1 y A5 (semana 8) y el límite de la recarga doble (después del SENA).

**Autoría.** Escribo en primera persona lo que decidí, aprobé o pedí hacer. Claude Code redactó el plan, los prompts y esta evidencia, y ejecuta los prompts y las comprobaciones a medida que se los envío.

## 1. Relación con la primera versión

Este trabajo no corresponde a una semana de la cartilla. Completa lo que el instructor priorizó para la primera versión: ingresos con su edición y eliminación, y la consulta por vehículo.

| Lo acordado | Dónde se ve | Resultado comprobado |
|---|---|---|
| S10: editar o eliminar un ingreso, con las reglas de S03 y la cuota de referencia conservada | `PATCH` y `DELETE /api/ingresos/:id`; página «Editar ingreso» y diálogo de confirmación | core-service: 157 pruebas unitarias y 42 e2e, todas correctas (prompt 1). Web-app: editar, cancelar y eliminar correctos en Chrome, en la prueba de 65 de 65 (prompt 2) |
| S06: las listas filtran los ingresos por el mes de su fecha | Filtro «Mes» en la página de ingresos del vehículo | El mes actual, otro mes, todos los meses, un mes vacío y la recarga, correctos en Chrome (prompt 2) |

## 2. Registro de trabajo real

| Fecha real | Trabajo realizado | Comprobación o resultado | Archivos |
|---|---|---|---|
| 27 nov 2026 | Le pedí a Claude Code seguir con la sesión 13. Me hizo tres preguntas, y elegí: editar en una página aparte, abrir la lista en el mes actual y dejar la pantalla 33 para después. Aprobé el plan | Plan copiado en `Asesor_Técnico/Sesión_13/plan-ingresos-completos.md` | Esta evidencia |
| 27 nov 2026 | Le pedí a Claude Code ejecutar el prompt 1 | Compilación, 157 pruebas unitarias, 42 e2e y lint correctos | Ver el prompt 1 |
| 27 nov 2026 | Le pedí a Claude Code ejecutar el prompt 2 | Compilación, pruebas y lint correctos; en Chrome, 65 de 65 comprobaciones correctas | Ver el prompt 2 y `docs/evidencia-sesion-13/capturas/` |
| 27 nov 2026 | Probé en mi navegador, con mi cuenta de prueba en Neon y Hasura Cloud, sobre un ingreso nuevo: registrar un taxi con otro valor y motivo, el filtro por mes con la recarga, editar (volver a la cuota sin motivo y una fecha repetida) y eliminar con confirmación | Le respondí a Claude Code «Si todo OK» | — |
| 27 nov 2026 | Cerré la sesión en su versión 1.0 | Commit `21dd630` (`feat`) con el código de los dos prompts, y después el commit `docs` con esta evidencia y la documentación | README, contexto, AGENTS.md, guía de desarrollo y API de core-service |

## 3. Reglas y contrato

### Reglas de la edición y la eliminación

| Situación | Resultado |
|---|---|
| Editar | Se pueden cambiar la fecha, el valor, el motivo y la nota. El tipo y la cuota de referencia no cambian: un ingreso viejo se compara con la cuota que tenía ese día |
| Taxi con un valor distinto de su cuota de referencia | Exige motivo: 422 `MOTIVO_REQUERIDO` |
| Fecha posterior a hoy (hora de Bogotá) | 422 `FECHA_FUTURA` |
| Mover el ingreso a una fecha que ya tiene otro | 409 `INGRESO_DUPLICADO` |
| Vehículo desactivado | Sus ingresos se ven, se editan y se eliminan. No se registran nuevos: sigue el 409 `VEHICULO_INACTIVO` |
| Ingreso de otra cuenta o inexistente | 404 `INGRESO_NO_ENCONTRADO`, sin revelar si existe |
| Eliminar | Es definitivo, después de confirmar en un diálogo |
| Motivo y nota vacíos al editar | Se borran |
| Ingreso de inDrive | El formulario no muestra el motivo, como en el prototipo |

### Contrato nuevo de core-service

| Ruta | Respuesta |
|---|---|
| `GET /api/ingresos/:id` | 200 con el ingreso y la placa y el estado de su vehículo |
| `PATCH /api/ingresos/:id` | 200 con el ingreso actualizado |
| `DELETE /api/ingresos/:id` | 204 |

La evidencia 4 definió `PATCH` y `DELETE`. Agrego `GET /api/ingresos/:id` porque la edición va en una página aparte, que debe poder abrirse o recargarse sola.

El filtro por mes se hace en el navegador, sobre la lista que ya trae `GET /api/vehiculos/:id/ingresos`: un vehículo tiene pocos ingresos al año, y así la lista de meses sale de los mismos datos. El `?mes=` de S06 queda para las listas de la cuenta.

## 4. Pruebas previstas

| Qué se prueba | Cómo |
|---|---|
| Compilación, pruebas, lint y dependencias | `npm run build`, `npm test`, `npm run test:e2e`, `npm run lint` y `npm audit` desde la raíz, con Node 24 y npm 12 |
| Reglas de core-service | Pruebas unitarias y e2e con el Hasura simulado: editar un taxi con y sin motivo, la fecha futura, el duplicado, otra cuenta, un vehículo desactivado y un id inválido |
| Pantallas a 1280 × 800 y 360 × 800, en claro y oscuro | Chrome sin pantalla con un Hasura falso, sin Neon: registrar, editar, cancelar, eliminar con confirmación, el filtro por mes, la recarga, la lista vacía y un vehículo desactivado |
| Teclado y foco | El diálogo, los errores y el regreso desde la edición |
| Ancho | El encabezado en una línea a 360 px y sin desplazamiento horizontal |
| Mi prueba en el navegador | Con mi cuenta de prueba en Neon y Hasura Cloud, sobre un ingreso nuevo, no el de los datos ficticios |

La vista de celular se comprueba en emulación del navegador, no en un dispositivo real.

## 5. Registro de prompts

| Rol | Quién o qué herramienta |
|---|---|
| Redacción y ejecución | Claude Code (Claude Opus 5.5) |
| Revisión y envío | Ivan Dario Madrid Daza revisa cada texto del documento y pide ejecutarlo |

### Prompt 1 · Leer, editar y eliminar un ingreso en core-service (27 de noviembre de 2026)

**Antes de enviarlo:** revisé el borrador y le escribí a Claude Code «Listo, sigamos. Gracias», sin pegar el prompt. Claude Code ejecutó este texto, sin cambios.

Texto exacto enviado:

```text
[Rol] Actúa como desarrollador backend con experiencia en NestJS, TypeScript, GraphQL y pruebas con Vitest. Explícame las decisiones en lenguaje sencillo.

[Objetivo] Agrega a core-service las rutas para leer, editar y eliminar un ingreso de la cuenta con sesión: GET, PATCH y DELETE /api/ingresos/:id.

[Contexto]
- La sesión 12 implementó GET y POST /api/vehiculos/:id/ingresos. La evidencia de sesión 4 definió S10: editar o eliminar un ingreso, con las reglas de S03 salvo la del vehículo activo, conservando la cuota de referencia.
- El 27 de noviembre de 2026 decidí que los ingresos de un vehículo desactivado se puedan editar y eliminar, y que la edición vaya en una página aparte; por eso hace falta GET /api/ingresos/:id.
- La tabla ingresos ya tiene sus reglas: una fecha por vehículo (ingresos_vehiculo_id_fecha_key), valor desde 0 y motivo obligatorio en el taxi cuando el valor difiere de su cuota de referencia. No hay migración.
- core-service habla con Hasura con el rol de administración; la web-app solo habla con core-service.

[Datos o archivos]
- apps/core-service/src/vehiculos: ingresos.service.ts, ingresos.graphql.ts, ingresos.service.spec.ts, vehiculos.controller.ts, vehiculos.module.ts y dto/crear-ingreso.dto.ts
- apps/core-service/src/common (errores e ids) y src/hasura/hasura.errors.ts
- apps/core-service/test: vehiculos.e2e-spec.ts y hasura-simulado.ts
- docs/api-core-service.md y la sección 3 de docs/evidencia-sesion-13-ingresos-completos.md

[Restricciones]
- Crea ingresos.controller.ts con la ruta base «ingresos» y regístralo en vehiculos.module.ts. Usa leerId, CuentaActual y errorApi como el controlador de vehículos.
- GET /api/ingresos/:id responde 200 con los campos del ingreso y su vehículo: id, placa, tipo y activo.
- PATCH acepta fecha, valor, motivo y nota, todos opcionales, con los mismos mensajes que crear-ingreso.dto.ts. Un motivo o una nota vacíos se guardan como null. Junta lo que llega con el ingreso guardado y aplica las reglas de fecha futura y motivo con la cuota de referencia guardada; no cambia el tipo ni la cuota de referencia. Comparte esas reglas con crear, sin duplicarlas.
- DELETE responde 204 y elimina el ingreso de forma definitiva.
- Las tres rutas filtran por la cuenta de la sesión. Un ingreso inexistente o de otra cuenta responde 404 INGRESO_NO_ENCONTRADO con el mismo mensaje. Un id inválido responde 400 DATOS_INVALIDOS.
- Pasar a una fecha que ya tiene ingreso responde 409 INGRESO_DUPLICADO, reconocido con esRechazoPor.
- Crear un ingreso en un vehículo desactivado sigue respondiendo 409 VEHICULO_INACTIVO.
- En hasura-simulado.ts, las operaciones nuevas aplican las mismas reglas que la tabla y, al eliminar, descuentan el ingreso de los registros del vehículo.
- Actualiza docs/api-core-service.md con las tres rutas, sus reglas y sus errores.
- No cambies la web-app, el esquema, la metadata de Hasura, Neon, Hasura Cloud ni los .env. No hagas commits ni push.

[Formato de salida] Archivos creados o cambiados, con una frase cada uno; los comandos ejecutados, y una tabla con cada comprobación y su resultado real.

[Criterios de aceptación]
- npm run build, npm test, npm run test:e2e y npm run lint terminan bien desde la raíz.
- Hay pruebas unitarias y e2e para: leer un ingreso propio; editar un taxi con el valor de la cuota sin motivo, con otro valor y motivo, y con otro valor sin motivo (422); quitar el motivo cuando el valor vuelve a la cuota; la fecha futura (422); el duplicado (409); otra cuenta (404 en las tres rutas); un vehículo desactivado (se edita y se elimina, pero no recibe uno nuevo); un id inválido (400), y que al eliminar baja el conteo de ingresos del vehículo.
```

**Archivos creados o cambiados** (todos en `apps/core-service/`, salvo la API)

| Archivo | Qué cambió |
|---|---|
| `src/vehiculos/ingresos.controller.ts` | Nuevo: `GET`, `PATCH` y `DELETE /api/ingresos/:id`. Un id mal escrito responde 400 sin consultar Hasura |
| `src/vehiculos/dto/actualizar-ingreso.dto.ts` | Nuevo: los campos de `crear-ingreso.dto.ts`, todos opcionales y con los mismos mensajes. La fecha y el valor no aceptan `null`; el motivo y la nota sí |
| `src/vehiculos/ingresos.service.ts` | `obtener`, `actualizar` y `eliminar`. Las reglas de fecha futura y motivo quedan en una función, `revisarReglas`, que también usa `crear`. Al editar, compara con la cuota de referencia guardada |
| `src/vehiculos/ingresos.graphql.ts` | `IngresoDeLaCuenta`, `ActualizarIngreso` y `EliminarIngreso`. Las tres filtran por la cuenta a través del vehículo, también al cambiar y al eliminar |
| `src/vehiculos/vehiculos.module.ts` | Registra el controlador nuevo |
| `src/vehiculos/ingresos.service.spec.ts` | 11 pruebas nuevas, y el arreglo de `beforeEach` (ver «Problemas encontrados») |
| `test/hasura-simulado.ts` | Las tres operaciones nuevas, con las reglas de la tabla: una fecha por vehículo, valor desde 0 y motivo del taxi. Al eliminar, baja el conteo de ingresos del vehículo |
| `test/vehiculos.e2e-spec.ts` | 8 pruebas nuevas. Las de «sin sesión» (401) y «desde otro sitio» (403) suman las rutas nuevas |
| `docs/api-core-service.md` | Las tres rutas, sus reglas y los errores `INGRESO_NO_ENCONTRADO` y el 400 del id |

**Comandos ejecutados**, desde la raíz, con Node 24.22.2 y npm 12.2.3: `npm run build`, `npm test`, `npm run test:e2e`, `npm run lint` y `npm audit`.

**Comprobaciones en el repositorio:**

| Comprobación | Comando | Resultado real |
|---|---|---|
| Compilación | `npm run build` | Código de salida 0. Vite repite el aviso conocido de los 500 kB; la web-app no cambió |
| Pruebas unitarias | `npm test` | 157 pruebas en 14 archivos, sin errores (antes, 146) |
| Pruebas e2e | `npm run test:e2e` | 42 pruebas en 3 archivos, sin errores (antes, 34) |
| Lint | `npm run lint` | Código de salida 0 en core-service y en la web-app |
| Dependencias | `npm audit` | «found 0 vulnerabilities». No agregué dependencias |

**Qué cubren las pruebas nuevas:**

| Caso | Resultado esperado y comprobado |
|---|---|
| Leer un ingreso propio | 200 con el ingreso y la placa, el tipo y el estado de su vehículo |
| Editar la fecha, el valor, el motivo y la nota de un taxi cuya cuota cambió después | 200. Vuelve a la cuota de ese día ($60.000), así que el motivo vacío se acepta y se guarda como `null`; la cuota nueva ($70.000) no cuenta |
| Otro valor sin motivo, o un motivo solo con espacios | 422 `MOTIVO_REQUERIDO`, con el mensaje en `campos.motivo` |
| Fecha futura | 422 `FECHA_FUTURA`, con el mensaje en `campos.fecha` |
| Mover a una fecha que ya tiene ingreso | 409 `INGRESO_DUPLICADO`, y el ingreso no cambia |
| Fecha en `null`, valor negativo, o enviar `tipo`, `cuota_referencia` o `vehiculo_id` | 400 con un mensaje por campo, sin llegar a Hasura |
| Vehículo desactivado | No recibe ingresos nuevos (409 `VEHICULO_INACTIVO`), pero los suyos se leen, se editan y se eliminan |
| Eliminar | 204 sin cuerpo; el conteo de ingresos del vehículo baja de 3 a 2, y después leer, editar o eliminar ese ingreso responde 404 |
| Otra cuenta | 404 `INGRESO_NO_ENCONTRADO` al leer, editar o eliminar, y el ingreso no cambia |
| Id mal escrito (`abc`, `0`, `1.5`, `99999999999`) | 400 en las tres rutas, sin consultar Hasura |
| Eliminado en otra pestaña entre la lectura y el cambio | 404 `INGRESO_NO_ENCONTRADO` (prueba unitaria) |
| Sin sesión o desde otro sitio | 401 `SESION_REQUERIDA` y 403 `ORIGEN_NO_PERMITIDO`, también en las rutas nuevas |

Estas pruebas usan el Hasura simulado; no tocan Neon ni Hasura Cloud. La comprobación con Neon será mi prueba en el navegador, al terminar el prompt 2.

**Decisiones durante el prompt.** Claude Code no me hizo preguntas. Decidió filtrar por la cuenta también al cambiar y al eliminar (`update_ingresos` y `delete_ingresos` con la cuenta en el `where`), y no solo al leer: así, aunque algo fallara entre la lectura y el cambio, nunca se toca un ingreso de otra cuenta.

**Observaciones:**
- `GET /api/ingresos/:id` también responde el tipo y el estado del vehículo, además de la placa: la página de edición los necesita para mostrar el motivo solo en el taxi y para el regreso.
- `PATCH` responde el ingreso sin el vehículo, igual que el registro.

### Prompt 2 · Lista por mes, edición y eliminación en la web-app (27 de noviembre de 2026)

**Antes de enviarlo:** revisé el borrador y le escribí a Claude Code «Listo, sigamos. Graicas», sin pegar el prompt. Claude Code ejecutó este texto, sin cambios.

Texto exacto enviado:

```text
[Rol] Actúa como desarrollador frontend con experiencia en React, TypeScript, Material UI y accesibilidad. Explícame las decisiones en lenguaje sencillo.

[Objetivo] Completa los ingresos de la web-app: filtrar la lista de un vehículo por mes, editar un ingreso en una página aparte y eliminarlo después de confirmar.

[Contexto]
- El prompt 1 agregó GET, PATCH y DELETE /api/ingresos/:id en core-service.
- PaginaIngresos.tsx, de la sesión 12, registra y lista los ingresos, pero muestra los errores solo arriba, no usa los componentes de carga de la sesión 10 y repite «Volver al vehículo» en el encabezado, que a 360 px queda en dos líneas.
- El 27 de noviembre de 2026 decidí: editar en una página aparte, abrir la lista en el mes actual con la opción «Todos los meses», y que un vehículo desactivado muestre sus ingresos para editarlos o eliminarlos, pero sin formulario para registrar.
- Las pantallas 31 (editar ingreso) y 32 (confirmar eliminación) están en la evidencia de sesión 3. El prototipo filtraba por mes con una lista «Filtrar por mes».
- Material UI y la identidad visual de las sesiones 8 y 11 mandan sobre cualquier guía.

[Datos o archivos]
- apps/web-app/src/features/vehiculos: PaginaIngresos.tsx, PaginaVehiculo.tsx, vehiculo-formulario.ts, FormularioVehiculo.tsx, DialogoQuitarVehiculo.tsx, AvisoExito.tsx, EstadoDeCarga.tsx, useDatosRemotos.ts y vehiculo-formato.ts
- apps/web-app/src/api/vehiculos.api.ts, src/types/vehiculo.ts y src/app/routes/AppRoutes.tsx
- La sección 3 de docs/evidencia-sesion-13-ingresos-completos.md

[Restricciones]
- Crea features/ingresos con ingreso-formulario.ts, siguiendo el patrón de vehiculo-formulario.ts: valor entero desde 0, que acepta «60.000»; fecha no posterior a hoy en Bogotá; motivo obligatorio en el taxi si el valor difiere de la cuota; motivo y nota de hasta 500 caracteres. Los mensajes son los mismos de core-service.
- Crea un FormularioIngreso que usen registrar y editar: Fecha (con max de hoy), Valor recibido (texto con inputMode="numeric"), Motivo (solo en el taxi) y Nota. En el taxi, el texto «Cuota de referencia: $60.000. Guardar un valor distinto no cambia la cuota.», con la cuota de referencia del ingreso al editar. Los errores van debajo de cada campo y el foco pasa al primer campo con error, como en el formulario de vehículos.
- Rehaz PaginaIngresos con useVehiculo, useDatosRemotos, EstadoDeCarga y AvisoExito. Título «Ingresos de» y la placa. Quita el botón «Volver al vehículo» del encabezado y deja el BackButton.
- Si el vehículo está desactivado, en lugar del formulario muestra: «Este vehículo está desactivado: puedes consultar, editar y eliminar sus ingresos, pero no registrar nuevos.»
- Agrega el filtro «Mes»: el mes actual, los meses que tienen ingresos (del más reciente al más antiguo) y «Todos los meses». El mes va en la dirección de la página (?mes=2026-11) y se conserva al recargar y al volver de editar; AvisoExito no debe borrarlo. Debajo, un resumen como «Noviembre de 2026: 3 ingresos · $180.000», que se anuncia al lector de pantalla cuando cambia. Si no hay ingresos: «No hay ingresos en noviembre de 2026.».
- Cada ingreso muestra la fecha legible, el valor y el tipo; en el taxi con un valor distinto de su cuota, la cuota de ese día y el motivo; la nota, y los botones «Editar» (enlace a /ingresos/:id/editar) y «Eliminar».
- Crea PaginaEditarIngreso en /ingresos/:id/editar, con el título «Editar ingreso de» y la placa. Al guardar vuelve a la lista del vehículo, en el mes del ingreso, con el aviso «Ingreso actualizado.». Cancelar vuelve sin cambiar nada.
- Crea DialogoEliminarIngreso como DialogoQuitarVehiculo: «¿Eliminar el ingreso del 26 de noviembre de 2026?» y «Se borra para siempre y cambia los totales del vehículo.», con el foco inicial en «Cancelar». Al eliminar, la lista se recarga y aparece «Eliminaste el ingreso del 26 de noviembre de 2026.».
- En PaginaVehiculo, el botón dice «Registrar ingreso» si el vehículo está activo y «Ver ingresos» si está desactivado.
- Consulta Modern Web Guidance (telemetría apagada, búsquedas sin nombres del proyecto) sobre formularios, validar después de interactuar, diálogos de confirmación y avisos para lectores de pantalla.
- Si a 360 px el filtro, la lista o el diálogo no caben, detente y muéstrame la captura con opciones antes de cambiar el CSS.
- No cambies core-service, Neon, Hasura Cloud ni los .env. No hagas commits ni push.

[Formato de salida] Archivos creados o cambiados, con una frase cada uno; los comandos ejecutados; las guías consultadas y lo que apliqué; una tabla con cada comprobación y su resultado real, y capturas para esta evidencia.

[Criterios de aceptación]
- npm run build, npm test, npm run test:e2e y npm run lint terminan bien desde la raíz.
- En Chrome, con un Hasura falso y sin Neon, a 1280 × 800 y 360 × 800, en claro y oscuro: registrar, editar (incluidos la fecha repetida y quitar el motivo del taxi), cancelar y eliminar con confirmación funcionan; el filtro por mes se conserva al recargar y al volver de editar; un vehículo desactivado no muestra el formulario, pero sus ingresos se editan y se eliminan.
- El foco y el teclado funcionan en el formulario, el diálogo y el regreso desde la edición.
- A 360 px el encabezado queda en una línea y no hay desplazamiento horizontal. La consola no muestra errores.
```

**Archivos creados o cambiados** (todos en `apps/web-app/src/`)

| Archivo | Qué cambió |
|---|---|
| `features/ingresos/ingreso-formulario.ts` | Nuevo: los valores del formulario, las reglas de cada campo con los mismos mensajes de core-service, el primer campo con error, los errores que devuelve core-service y los datos que se envían. En inDrive no se envía el motivo |
| `features/ingresos/ingreso-formato.ts` | Nuevo: la fecha de hoy y el mes actual en Bogotá, y las fechas y los meses legibles («26 de noviembre de 2026», «Jueves, 26 de noviembre», «Noviembre de 2026») |
| `features/ingresos/FormularioIngreso.tsx` | Nuevo: el formulario que usan registrar y editar, con los errores debajo de cada campo y la cuota de referencia en el taxi |
| `features/ingresos/PaginaIngresos.tsx` | Rehecha y movida desde `features/vehiculos/`: el formulario, el filtro «Mes» con su resumen y la lista con «Editar» y «Eliminar» |
| `features/ingresos/PaginaEditarIngreso.tsx` | Nueva: la página «Editar ingreso de» y la placa, en `/ingresos/:id/editar` |
| `features/ingresos/DialogoEliminarIngreso.tsx` | Nuevo: la confirmación antes de eliminar, con el foco inicial en «Cancelar» |
| `features/vehiculos/vehiculo-formulario.ts` | Comparte con el formulario de ingresos el valor máximo de un entero y la función que quita los puntos de «60.000» |
| `features/vehiculos/AvisoExito.tsx` | Al borrar el aviso de la dirección, conserva el `?mes=` |
| `features/vehiculos/PaginaVehiculo.tsx` | El botón dice «Registrar ingreso» o «Ver ingresos», según el vehículo esté activo o desactivado |
| `api/vehiculos.api.ts` | `obtenerIngreso`, `actualizarIngreso` y `eliminarIngreso`, que revisan la forma de la respuesta |
| `types/vehiculo.ts` | El ingreso con los datos de su vehículo y los datos que envía el formulario |
| `app/routes/AppRoutes.tsx` | La ruta `/ingresos/:id/editar` y las páginas desde su carpeta nueva |

**Comandos ejecutados**, desde la raíz, con Node 24.22.2 y npm 12.2.3: `npm run build`, `npm test`, `npm run test:e2e`, `npm run lint`, `npm audit` y la prueba en Chrome (`node navegador/prueba-ingresos.mjs`, desde `Asesor_Técnico/Sesión_13/scripts-prueba-ingresos/`).

**Guías de Modern Web Guidance consultadas** (telemetría apagada, búsquedas genéricas): `forms`, `validate-input-after-interaction`, `dialog` y `accessible-error-announcement`.

| Guía | Lo que se aplicó | Lo que no se aplicó, y por qué |
|---|---|---|
| `forms` | El filtro «Mes» va dentro de un elemento `<search>`. Cada formulario toma su nombre de su título. El valor usa un campo de texto con teclado numérico, no `type=number`. El botón de guardar no se desactiva antes de enviar, solo mientras se guarda | — |
| `validate-input-after-interaction` | Un campo se revisa al salir de él, solo si se editó; el mensaje se borra mientras se corrige; al guardar con errores, el foco pasa al primer campo con error | `:user-invalid`: Material UI ya marca el error con el estado del formulario, como en el formulario de vehículos |
| `dialog` | En el diálogo de eliminar, el foco empieza en «Cancelar», la opción segura | El elemento `<dialog>` nativo: se mantiene el diálogo de Material UI, como en la sesión 10 |
| `accessible-error-announcement` | Al guardar con errores, el foco va al primer campo con error, que el lector lee con su mensaje. El resumen del mes es una región de estado que se anuncia al cambiar | Una región que anuncie el error al salir de un campo: el mensaje queda ligado al campo y se lee al volver a él, igual que en el formulario de vehículos |

**Comprobaciones en el repositorio:**

| Comprobación | Comando | Resultado real |
|---|---|---|
| Compilación | `npm run build` | Código de salida 0. El paquete principal de la web-app pasó de 562,40 kB a 573,83 kB; Vite repite el aviso conocido de los 500 kB |
| Pruebas unitarias | `npm test` | 157 pruebas en 14 archivos, sin errores, las mismas del prompt 1. La web-app no tiene pruebas unitarias; sus reglas se comprobaron en Chrome |
| Pruebas e2e | `npm run test:e2e` | 42 pruebas en 3 archivos, sin errores |
| Lint | `npm run lint` | Código de salida 0 en core-service y en la web-app |
| Dependencias | `npm audit` | «found 0 vulnerabilities». No agregué dependencias |

**Comprobación en Chrome.** Claude Code copió el Chrome sin pantalla y el Hasura falso de la sesión 10 a `Asesor_Técnico/Sesión_13/scripts-prueba-ingresos/`. Le agregó al Hasura falso las operaciones nuevas, dos vehículos (uno de inDrive y un particular sin inDrive) e ingresos de octubre y noviembre de 2026. No tocó Neon, Hasura Cloud ni los `.env`. Resultado: «65 de 65 correctas».

| Qué se probó | Resultado |
|---|---|
| Filtro por mes | Abre en el mes actual, con «Todos los meses», noviembre y octubre de 2026. El resumen cambia con el mes («Noviembre de 2026: 2 ingresos · $ 100.000»); el mes se conserva al recargar; con todos los meses las fechas llevan el año; un mes vacío dice «No hay ingresos en septiembre de 2026.» y un `?mes=` mal escrito abre el mes actual |
| Registrar | Valor vacío, taxi con otro valor sin motivo y fecha futura: mensaje debajo del campo y foco en él. Al guardar, la lista pasa al mes del ingreso y el formulario queda vacío. La fecha repetida muestra el aviso de core-service arriba, con el foco en él |
| Editar | Abre con los datos del ingreso. Al volver a la cuota, se puede borrar el motivo y la lista dice «Taxi · Cuota completa». Pasar a una fecha repetida muestra el aviso y se queda en la página. Cancelar vuelve al mes del ingreso; si la fecha pasa a octubre, la lista muestra octubre |
| Eliminar | El diálogo dice «¿Eliminar el ingreso del 15 de octubre de 2026?» y empieza en «Cancelar». Esc lo cierra sin borrar y devuelve el foco al botón. Al confirmar, baja el resumen y el foco pasa al título de la lista |
| Otros casos | El ingreso de otra cuenta muestra «No encontramos ese ingreso en tu cuenta.», sin «Reintentar». inDrive no muestra el motivo. El particular sin inDrive muestra su aviso y no tiene formulario |
| Vehículo desactivado | El vehículo dice «Ver ingresos». La página muestra el aviso y no tiene formulario, pero sus ingresos se editan y se eliminan |
| Anchos y modos | La lista, el diálogo y la edición, a 1280 y 360 px, en claro y oscuro: sin desplazamiento horizontal, el diálogo cabe y el encabezado queda en una línea (58 px de alto a 360 px) |
| Consola | Sin errores ni advertencias |

Esta comprobación fue en emulación del navegador, no en un dispositivo real. No recorrí la página completa con el tabulador: comprobé el foco después de los errores, en el diálogo y al eliminar.

**Capturas.** Datos ficticios, con el Hasura falso; los anchos de 1280 y 360 px son emulación del navegador. Las seis están en `docs/evidencia-sesion-13/capturas/`. En `Asesor_Técnico/Sesión_13/scripts-prueba-ingresos/navegador/capturas-ingresos/` quedan con sus nombres originales.

**Captura 01.** Ingresos de XYZ789 en modo claro, a 1280 × 800: el formulario, el filtro «Mes» y la lista de noviembre.

![Ingresos de XYZ789 en modo claro a 1280 px: el formulario «Registrar ingreso» con la cuota de referencia, el filtro «Mes» en noviembre de 2026, el resumen y dos ingresos con «Editar» y «Eliminar»](evidencia-sesion-13/capturas/01-lista-1280-claro.png)

**En el celular.**

**Captura 02.** La misma página en modo oscuro, a 360 × 800, con el encabezado en una línea.

![La misma página en modo oscuro a 360 px, con el encabezado en una línea](evidencia-sesion-13/capturas/02-lista-360-oscuro.png)

**Errores y edición.**

**Captura 03.** Un taxi con un valor distinto de la cuota y sin motivo: el error queda debajo del campo.

![Un taxi con $ 50.000 y sin motivo: el campo Motivo en rojo con «Escribe el motivo porque el valor recibido es distinto de la cuota.»](evidencia-sesion-13/capturas/03-motivo-requerido-1280-claro.png)

**Captura 04.** Editar un ingreso, en modo oscuro, a 1280 × 800.

![Editar ingreso de XYZ789 en modo oscuro a 1280 px, con «Guardar cambios» y «Cancelar»](evidencia-sesion-13/capturas/04-editar-1280-oscuro.png)

**Eliminar.**

**Captura 05.** El diálogo para eliminar un ingreso, a 360 × 800.

![El diálogo «¿Eliminar el ingreso del 26 de noviembre de 2026?» a 360 px, con «Cancelar» y «Eliminar»](evidencia-sesion-13/capturas/05-dialogo-eliminar-360-claro.png)

**Vehículo desactivado.**

**Captura 06.** Un vehículo desactivado: el aviso en lugar del formulario, y sus ingresos con «Editar» y «Eliminar».

![Un vehículo desactivado: el aviso en lugar del formulario y sus ingresos con «Editar» y «Eliminar»](evidencia-sesion-13/capturas/06-desactivado-1280-claro.png)

**Decisiones durante el prompt.** Claude Code no me hizo preguntas. Decidió:
- Mover la página de ingresos a una carpeta propia, `features/ingresos/`, junto con su formulario, su diálogo y la página de edición.
- Poner «Cerrar sesión» en el encabezado de las dos páginas, como en las demás, en lugar de «Volver al vehículo». Así el encabezado cabe en una línea a 360 px, y para volver queda el botón «Volver».
- Que al guardar un ingreso la lista pase al mes de su fecha, para que se vea aunque sea de otro mes.
- Mostrar la cuota de ese día en la lista solo cuando el valor fue distinto; si fue igual, dice «Cuota completa».

**Observaciones:**
- A 360 px el filtro, la lista y el diálogo cupieron sin cambiar el CSS.
- El aviso de éxito borraba el `?mes=` de la dirección al quitarse, porque así lo hacía en la sesión 10, cuando no había filtro. Ahora lo conserva.
- Los precios se ven como «$ 60.000», con un espacio después del signo: así los da el formato de pesos colombianos del navegador, como en las demás pantallas.

## 6. Problemas encontrados

- **Una prueba de la sesión 12 llamaba al simulador sin datos.** Al agregar las pruebas del prompt 1, siete fallaron con «Cannot read properties of undefined». La causa estaba en `ingresos.service.spec.ts`, de la sesión 12: `beforeEach(() => request.mockReset())` devuelve el simulador, y Vitest ejecuta como limpieza la función que devuelva `beforeEach`, así que lo llamaba sin datos después de cada prueba. Antes no se notaba, porque las respuestas simuladas no usaban esos datos. Claude Code lo encontró y le puso llaves para que no devuelva nada, con un comentario. Las pruebas de la sesión 12 siguen igual.
- **La prueba en Chrome falló varias veces por el propio guion, no por la aplicación.** Comparaba los precios con un espacio normal, y el navegador pone uno que no se corta (por eso se normaliza); leía el resumen antes de que la página terminara de dibujarlo (ahora espera); buscaba los avisos con nombres de clase de una versión anterior de Material UI; medía la línea del encabezado comparando bordes superiores, no si los elementos se cruzan, y no le daba el foco al botón antes de pulsarlo, así que no podía comprobar a dónde volvía al cerrar el diálogo. Claude Code corrigió el guion, sin cambiar la web-app por esos fallos.

## 7. Pendientes y próximo paso

| Pendiente | Responsable | Fecha |
|---|---|---|
| Revisar y enviar el prompt 1 | Ivan | Hecho el 27 de noviembre de 2026 |
| Revisar y enviar el prompt 2 | Ivan | Hecho el 27 de noviembre de 2026 |
| Mi prueba en el navegador con Neon y Hasura Cloud | Ivan | Hecho el 27 de noviembre de 2026 |
| Commits `feat` y `docs`, la documentación de cierre y el PDF | Ivan, con Claude Code | Hecho el 27 de noviembre de 2026 |
| Una prueba completa con el teclado y una en un celular real | Ivan | Por definir |
| Sesión 14: el estilo «Bitácora de ruta» que Katerin y yo vimos en una maqueta | Ivan, con Claude Code | Por definir |
| Sesión 15: categorías y gastos, con la pantalla 33 y los totales del mes | Ivan, con Claude Code | Por definir |
| Sesión 16: documentos y próximos vencimientos | Ivan, con Claude Code | Por definir |

**Cambio de numeración (27 de noviembre de 2026).** Antes de cerrar esta sesión, Claude Code me hizo una maqueta de un estilo visual nuevo, «Bitácora de ruta»: tinta, papel y amarillo de ruta. Katerin y yo la vimos ese día y nos gustó mucho, así que decidí implementarla como sesión 14, para que gastos y documentos se diseñen una sola vez con ese estilo. Categorías y gastos pasan a la sesión 15, y documentos a la 16. No es el diseño visual definitivo: lo seguiremos mejorando. Esta sesión no cambió la parte visual.

## Fuentes

- [Evidencia de sesión 3](evidencia-sesion-3-diseno-pantallas.md): pantallas 31 a 33 y el filtro por mes del prototipo.
- [Evidencia de sesión 4](evidencia-sesion-4-modelo-datos-servicios.md): S03, S06 y S10.
- [Evidencia de sesión 12](evidencia-sesion-12-ingresos.md): el registro y la consulta de ingresos.
- [API de core-service](api-core-service.md).

## Historial de versiones

| Versión | Fecha | Cambios |
|---|---|---|
| 0.1 | 27 de noviembre de 2026 | Borrador: decisiones del 27 de noviembre, alcance, reglas, contrato, pruebas previstas y los dos prompts propuestos. |
| 0.2 | 27 de noviembre de 2026 | El prompt 1 ejecutado: las rutas para leer, editar y eliminar un ingreso, con sus comprobaciones, y el arreglo de una prueba de la sesión 12. |
| 0.3 | 27 de noviembre de 2026 | El prompt 2 ejecutado: el filtro por mes, la edición y la eliminación en la web-app, con la prueba en Chrome y seis capturas. |
| 1.0 | 27 de noviembre de 2026 | Cierre: mi prueba con Neon y Hasura Cloud, los pendientes con la nueva numeración de las sesiones 14 a 16 y la documentación actualizada. |
