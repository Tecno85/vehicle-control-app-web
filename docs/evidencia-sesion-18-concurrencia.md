# Evidencia de sesión 18: reglas y concurrencia

| Proyecto | Integrantes y versión |
|---|---|
| VehicleControlApp Web · DazaDev | Ivan Dario Madrid Daza, trabajo individual. Versión 1.0 del 1 de diciembre de 2026. Cerrada el 1 de diciembre de 2026. |

**Por qué hago este trabajo.** Antes de publicar la app le pedí a Claude Code revisar si convenía otra actividad que la complementara, y qué dice la cartilla del instructor sobre cómo y dónde publicarla. La cartilla no recomienda ningún proveedor: pide publicar la web y core-service con HTTPS, dejar a Hasura solo para core-service con su secreto privado, configurar los secretos por entorno, revisar los costos y ensayar el respaldo y la restauración (semana 11). El 1 de diciembre de 2026 decidí hacer antes la semana 8 de la cartilla, reglas y concurrencia, en esta sesión, y la semana 10, pruebas y CI, en la sesión 19. Después sigue publicar.

**Concurrencia**, en palabras sencillas: dos acciones que llegan casi al mismo tiempo, por ejemplo desde dos pestañas. Si la app revisa una regla y después guarda, en dos pasos, la otra acción puede colarse en medio y dejar un dato que rompe la regla.

**Mis decisiones del 1 de diciembre de 2026:**
- Hacer primero la semana 8 y después la 10, antes de publicar.
- Aprobé el plan de esta sesión, que incluye una migración nueva con reglas que la base revisa al guardar.
- A5, dos renovaciones de la sesión al mismo tiempo, sigue para después de entregar el proyecto en el SENA, como el límite de la recarga doble: aquí se documenta como comportamiento conocido (sección 2).
- Apliqué la migración en Neon y probé la app: todo OK.
- Sin capturas en esta sesión: el cambio no tiene pantallas nuevas, y el aviso de una carrera no se puede reproducir a mano. El resultado lo muestran las pruebas: PostgreSQL con dos transacciones a la vez, las unitarias, las e2e y mi prueba con Neon.
- Cerré la sesión el 1 de diciembre de 2026.

**Alcance.**
- **Se hace:** una migración con tres reglas que la base revisa al guardar; core-service traduce sus rechazos a los avisos de siempre; la renovación de la sesión (A1) en una sola petición; pruebas de cada caso, también con dos transacciones reales a la vez.
- **No cambia:** las tablas, los datos, la metadata de Hasura Cloud, los `.env` y la web-app. Las pantallas se ven igual.
- **No se hace en esta sesión:** A5 y la recarga doble (después del SENA), la revisión automática y las pruebas de la semana 10 (sesión 19) y publicar (semana 11).

**Autoría.** Escribo en primera persona lo que decidí, pedí o hice. Claude Code (Claude Opus 5.5) revisó la cartilla y el código, propuso el plan, escribió la migración, el código, las pruebas y el script de PostgreSQL, ejecutó las comprobaciones y redactó esta evidencia a partir de las notas tomadas durante la sesión. La migración en Neon la apliqué yo, guiado por Claude Code, que no tiene acceso a Neon ni a los `.env`.

## 1. Registro de trabajo real

| Fecha real | Trabajo realizado | Comprobación o resultado | Archivos |
|---|---|---|---|
| 1 dic 2026 | Le pedí a Claude Code validar si había otra actividad para complementar la app antes de publicarla y revisar qué dice la cartilla sobre publicar. Escogí hacer la semana 8 y después la 10, y aprobé el plan | La cartilla no nombra proveedor (páginas 26, 27 y anexo C); Hasura sin permisos para ningún rol; encontré cuatro casos de concurrencia en el código y uno ya resuelto | `Asesor_Técnico/Sesión_18/plan-concurrencia.md` |
| 1 dic 2026 | Claude Code escribió la migración `reglas_concurrencia`: tres funciones con disparadores que, al guardar, rechazan un registro en un vehículo desactivado, un ingreso que no corresponde al tipo del vehículo y un cambio de tipo con ingresos que dejarían de corresponder. Cada disparador bloquea la fila del vehículo, así que las dos operaciones se ordenan | Prueba en un PostgreSQL 15.18 temporal, con dos transacciones a la vez, en una base con la migración y otra sin ella: «20 correctas, 0 fallas». Sin la migración, el gasto entra en un vehículo desactivado y queda un ingreso de taxi en un particular | `infra/hasura/migrations/default/1796129473326_reglas_concurrencia/`, `Asesor_Técnico/Sesión_18/prueba-concurrencia/` |
| 1 dic 2026 | core-service traduce cada rechazo de la base al 409 que ya daba la lectura previa (`VEHICULO_INACTIVO`, `VEHICULO_CON_INGRESOS`) y al nuevo `VEHICULO_CAMBIO` en un ingreso. La renovación de la sesión (A1) marca la anterior y guarda la nueva en una sola petición a Hasura. El Hasura simulado de las pruebas aplica las mismas reglas | `npm run check`: 226 de 226 unitarias, con las nuevas de cada rechazo y de A1; `npm run test:e2e`: 71 de 71, con las carreras simuladas (el vehículo cambia entre la lectura y la inserción) y A1 (si guardar la nueva falla, la anterior sigue sirviendo); `npm run build` sin errores; `npm audit`: «found 0 vulnerabilities». `tsc` solo muestra el error de tipos de `vehiculos.spec.ts` que ya existía antes de esta sesión | `apps/core-service/src/`, `apps/core-service/test/`, `docs/api-core-service.md`, `docs/guia-desarrollo.md` |
| 1 dic 2026 | Recorridos de Chrome de la sesión 17 (`correr-todo.mjs`, con Node 24). En la primera corrida fallaron 11 de 14 porque el Hasura falso de los recorridos no conocía la petición nueva de la renovación; Claude Code le agregó `RotarSesion` (fuera del repositorio) | Segunda corrida: 9 de 14 sin fallas. `ingreso` falló una vez porque la letra en peso 600 no había cargado en la primera captura; lo repetí una vez con el código anterior y dos con los cambios, y pasó las tres (335 OK). `estilo`, `gastos`, `categorias` e `ingresos` fallan porque sus datos ficticios suponen que hoy es de noviembre de 2026 y hoy es 1 de diciembre: no se pudieron comprobar en esta fecha | `Asesor_Técnico/Sesión_17/scripts-prueba-visual/hasura-falso.mjs` |
| 1 dic 2026 | Apliqué la migración `reglas_concurrencia` en Neon (rama production, base neondb), en el editor SQL, dentro de `begin;` y `commit;`, guiado por Claude Code | Sin errores. La consulta a `information_schema.triggers` devolvió las 5 reglas esperadas | `infra/hasura/migrations/default/1796129473326_reglas_concurrencia/up.sql` |
| 1 dic 2026 | Probé la app en local, conectada a Neon con la migración aplicada: ingresar y recargar la página, registrar un gasto en un vehículo activo y desactivar un vehículo de prueba con un registro | Todo OK: la recarga siguió dentro sin pedir la contraseña, el gasto se guardó y el vehículo desactivado ya no dejó registrar | — |
| 1 dic 2026 | Commit `a76f7bd` con el código, la migración, las pruebas, la API, la guía y las notas de esta evidencia. Decidí no tomar capturas | — | — |
| 1 dic 2026 | Cierre: evidencia 1.0, documentos al día, revisión del orden del repositorio, comprobaciones y PDF | Resultados en el apartado «El cierre» de la sección 4 | `docs/`, `README.md`, `AGENTS.md` |

## 2. Las reglas y la concurrencia

### Las reglas que la base revisa al guardar

core-service ya revisaba estas reglas antes de guardar, para responder con un mensaje claro. Desde esta sesión, la base las vuelve a revisar en el mismo momento en que guarda, dentro de la misma transacción (un grupo de cambios que se guardan todos juntos o ninguno). Cada regla es una función de PostgreSQL con un disparador, es decir, una revisión que la base ejecuta sola antes de guardar.

| Regla | Cuándo la revisa la base | Aviso de core-service si la rechaza |
|---|---|---|
| `vehiculo_activo_al_registrar`: un vehículo desactivado no recibe ingresos, gastos ni documentos nuevos | Antes de insertar un ingreso, un gasto o un documento | 409 `VEHICULO_INACTIVO`, el mismo de la lectura previa |
| `ingreso_segun_tipo_de_vehiculo`: un ingreso TAXI es de un taxi, y uno INDRIVE, de un particular habilitado para inDrive | Antes de insertar un ingreso | 409 `VEHICULO_CAMBIO`: «El vehículo cambió mientras guardabas. Vuelve a cargar la página e inténtalo otra vez.» |
| `tipo_con_ingresos`: un vehículo no cambia de tipo ni deja de estar habilitado para inDrive si alguno de sus ingresos dejaría de corresponderle | Antes de cambiar `tipo` o `habilitado_indrive` | 409 `VEHICULO_CON_INGRESOS`, el mismo de la lectura previa |

**Cómo se ordenan dos acciones a la vez.** Al guardar un registro, la regla lee la fila del vehículo con un bloqueo compartido (`for share`). Desactivar el vehículo o cambiarle el tipo necesita un bloqueo que choca con ese, así que espera, y al revés. Por eso las dos acciones nunca se mezclan: una termina primero y la otra ve el resultado.

**Cómo llega el rechazo a core-service.** La regla rechaza con el código de PostgreSQL de una restricción de revisión y el nombre de la regla en el mensaje. Hasura muestra el mensaje de PostgreSQL en ese tipo de error, y core-service toma de él el nombre de la regla para escoger el aviso. Lo confirmé con la documentación y el código de Hasura y con mi prueba en Neon, pero no se provocó una carrera contra el Hasura real.

### Los casos, uno por uno

| Caso | Antes | Qué pasa a la vez | Resultado | Aviso |
|---|---|---|---|---|
| 1. Registrar mientras se desactiva el vehículo | Vehículo activo | Una pestaña lo desactiva; otra registra un ingreso, un gasto o un documento | Si la desactivación va primero, el registro espera y se rechaza. Si el registro va primero, entra y después se desactiva | 409 `VEHICULO_INACTIVO` |
| 2. Registrar un ingreso de taxi mientras el vehículo pasa a particular | Taxi sin ingresos | Una pestaña lo cambia a particular; otra registra su ingreso | Si el cambio va primero, el ingreso se rechaza. Si el ingreso va primero, el cambio se rechaza y sigue siendo taxi con su ingreso | 409 `VEHICULO_CAMBIO` o 409 `VEHICULO_CON_INGRESOS` |
| 3. Eliminar un vehículo mientras se registra algo | Vehículo sin registros | Una pestaña lo elimina; otra registra un gasto | Ya estaba resuelto por la clave foránea, que impide borrar un vehículo con registros. Si el registro va primero, eliminar se rechaza; si eliminar va primero, el registro se rechaza | 409 `VEHICULO_CON_REGISTROS` al eliminar |
| 4. A1: renovar la sesión | Una renovación vigente | Marcar la renovación usada y guardar la nueva | Van en una sola petición a Hasura, que hace sus dos cambios en una transacción. Si guardar la nueva falla, la anterior no queda marcada y sigue sirviendo | El error de siempre si Hasura falla; la sesión no se pierde |

### Qué va en una sola transacción

- Cada registro nuevo, junto con las reglas que lo revisan.
- Cada cambio de un vehículo, junto con la regla `tipo_con_ingresos`.
- La renovación de la sesión: marcar la anterior y crear la nueva.

### Cuando un cambio afecta cero filas

Editar o eliminar un ingreso, un gasto, un documento o un vehículo se hace con un filtro por la cuenta. Si el cambio no afecta ninguna fila, porque se eliminó en otra pestaña entre la lectura y el cambio, core-service responde 404 con el código de ese registro (`INGRESO_NO_ENCONTRADO`, por ejemplo). En la renovación, si la anterior ya estaba usada cuando llegó la petición, core-service cierra todo ese ingreso, también la renovación recién creada, y responde 401 `SESION_VENCIDA`.

### Lo que ya estaba bien

- El ingreso único por vehículo y fecha (`unique (vehiculo_id, fecha)`) y la placa única por cuenta (`unique (usuario_id, placa)`), que la base revisa sola.
- Las actualizaciones y los borrados condicionados por la cuenta, que dicen cuántas filas cambiaron.

### Comportamiento conocido: A5, dos renovaciones a la vez

Si la misma renovación llega dos veces casi al mismo tiempo, por ejemplo al recargar dos veces en menos de un segundo, la segunda la ve como usada y core-service cierra ese ingreso, como protección por si alguien robó el token: la app vuelve a pedir la contraseña. Ningún dato se pierde. Es el límite de la recarga doble de la [sesión 9](evidencia-sesion-9-acceso.md), que decidí resolver después de entregar el proyecto en el SENA, con un margen de gracia en core-service. Fecha: Por definir.

## 3. Pruebas

| Qué se prueba | Cómo | Resultado real |
|---|---|---|
| Las reglas con dos transacciones reales a la vez | `prueba-concurrencia.sh` en `Asesor_Técnico/Sesión_18/prueba-concurrencia/`: un PostgreSQL 15.18 temporal, en otra carpeta y en el puerto 5499, sin tocar el que tengo instalado. Una base con las tres migraciones y otra sin la nueva, las dos con los datos ficticios. Cada caso abre una transacción que espera 2 segundos y lanza la otra a los 0,5 segundos | «20 correctas, 0 fallas» (detalle abajo) |
| La traducción de cada rechazo y A1 | Pruebas unitarias de core-service (`npm run check`) | 226 de 226 |
| Las carreras de punta a punta | e2e con el Hasura simulado, que cambia el vehículo justo entre la lectura de core-service y la inserción, y que hace fallar la inserción de la renovación (`npm run test:e2e`) | 71 de 71 |
| Que nada se rompa en la web | Los 14 recorridos de Chrome de la sesión 17 | 10 de 14; los otros cuatro dependen de que hoy sea de noviembre (sección 1) |
| En Neon | Mi prueba en la app después de aplicar la migración | Todo OK |

**Detalle de la prueba en PostgreSQL** (`resultado.txt`, texto de la herramienta):

| Caso | Comprobación | Resultado |
|---|---|---|
| 1 | 1a. Desactivar primero: el gasto espera y se rechaza | OK |
| 1 | 1a. No quedó ningún gasto en el vehículo desactivado | OK |
| 1 | 1b. Registrar primero: desactivar espera y después se aplica | OK |
| 1 | 1b. El gasto entró antes de desactivar | OK |
| 1 | 1c. Sin la migración de la sesión 18, el gasto entra en un vehículo desactivado | OK |
| 1 | 1d. Un vehículo desactivado tampoco recibe ingresos | OK |
| 1 | 1d. Un vehículo desactivado tampoco recibe documentos | OK |
| 2 | 2a. Cambiar el tipo primero: el ingreso espera y se rechaza | OK |
| 2 | 2b. Registrar primero: el cambio de tipo espera y se rechaza | OK |
| 2 | 2b. El vehículo sigue siendo taxi, con su ingreso de taxi | OK |
| 2 | 2c. Sin la migración de la sesión 18, queda un ingreso de taxi en un particular | OK |
| 3 | 3a. Registrar primero: eliminar espera y se rechaza por la clave foránea | OK |
| 3 | 3b. Eliminar primero: el gasto espera y se rechaza por la clave foránea | OK |
| 3 | 3b. El vehículo se eliminó sin dejar gastos sueltos | OK |
| 4 | 4a. Un taxi activo recibe su ingreso, su gasto y su documento | OK |
| 4 | 4b. Su marca y su conductor se pueden cambiar | OK |
| 4 | 4c. Con ingresos de taxi no pasa a particular | OK |
| 4 | 4d. Desactivarlo sigue permitido | OK |
| 4 | 4e. Un particular sin inDrive no recibe ingresos de inDrive | OK |
| 4 | 4f. down.sql quita las reglas sin error | OK |

Las pruebas 1c y 2c, en la base sin la migración, muestran el problema que la migración corrige.

## 4. Registro de prompts

| Rol | Quién o qué herramienta |
|---|---|
| Redacción y ejecución | Claude Code (Claude Opus 5.5) |
| Revisión y envío | Ivan Dario Madrid Daza envía cada mensaje y aprueba el plan |

**Cómo se trabajó:** sin borradores de prompt. Mis mensajes son el texto de cada prompt; Claude Code propuso el plan, lo aprobé y lo aplicó directo, anotando mis mensajes al momento. Los siete elementos de cada prompt se reconstruyen aquí a partir de esos mensajes y del plan aprobado.

### Prompt 1 · semana 8: reglas y concurrencia (1 de diciembre de 2026)

Texto exacto enviado:

```text
Antes de trabajar en publicar la app, quiero que valides si podemos realizar otra actividad que nos complemente la app antes de publicarla. La idea es que revices también en la cartilla si el instructor nos da alguna recomendación de como y donde publicar la app. Gracias
```

Claude Code revisó la cartilla y el código, y me preguntó qué actividad hacer antes de publicar. Mi respuesta en el cuadro de opciones: «Las dos, la 8 y después la 10 (Recomendado)». Después aprobé el plan, que guardé en `Asesor_Técnico/Sesión_18/plan-concurrencia.md`.

**Los siete elementos, según mi mensaje y el plan aprobado:**

| Elemento | Contenido |
|---|---|
| Rol | Claude Code: desarrollador con NestJS y PostgreSQL, que revisa la cartilla del instructor |
| Objetivo | Decir qué dice la cartilla sobre publicar y qué actividad conviene antes; después, hacer la semana 8: que dos acciones a la vez no rompan las reglas de los datos |
| Contexto | La primera versión completa en desarrollo local (sesión 16); la cartilla congela las funciones nuevas el 10 de diciembre de 2026 y la entrega es el 17; A1 y A5 pendientes desde la sesión 9 |
| Datos o archivos | La cartilla del instructor; `apps/core-service/src/`; las migraciones de `infra/hasura/migrations/default/`; la documentación de Hasura sobre varias mutaciones en una petición |
| Restricciones | Cambios del esquema solo en una migración nueva; no tocar Neon, la metadata de Hasura Cloud ni los `.env` (la migración en Neon la aplico yo); A5 queda para después del SENA; la prueba de PostgreSQL fuera del repositorio y sin tocar el PostgreSQL instalado; sin commits hasta que los pida |
| Formato de salida | El resumen de la cartilla y una pregunta para escoger; después, el plan, los cambios con sus comprobaciones y esta evidencia |
| Criterios de aceptación | Cada caso de dos acciones a la vez queda en orden, sin cambios a medias, y responde un aviso claro; lo que ya funcionaba sigue igual; pasan `npm run check`, la compilación, las e2e, `npm audit` y los recorridos de Chrome |

**Lo que dice la cartilla sobre publicar** (semana 11, páginas 26 y 27, y anexo C): no recomienda proveedor. Pide publicar la web y core-service con HTTPS; que solo core-service use Hasura, con su secreto privado; Neon y los secretos configurados por entorno; revisar costos; aplicar las migraciones y la metadata antes de la versión que las usa; ensayar el respaldo y la restauración con datos ficticios; revisar los registros sin secretos y comprobar la salud del servicio. Docker Compose aparece solo como ayuda local. Para la entrega pide la URL, las cuentas de demostración, una guía de despliegue y recuperación y los resultados de CI.

**Archivos creados o cambiados**

| Archivo | Qué cambió |
|---|---|
| `infra/hasura/migrations/default/1796129473326_reglas_concurrencia/up.sql` | Las tres funciones y sus cinco disparadores (sección 2) |
| `infra/hasura/migrations/default/1796129473326_reglas_concurrencia/down.sql` | Quita los disparadores y las funciones |
| `apps/core-service/src/vehiculos/reglas-de-la-base.ts` | Nuevo: los nombres de las tres reglas, en un solo lugar |
| `apps/core-service/src/vehiculos/ingresos.service.ts`, `gastos.service.ts` y `documentos.service.ts` | Traducen el rechazo de la base al 409 de cada caso |
| `apps/core-service/src/vehiculos/vehiculos.service.ts` | Traduce `tipo_con_ingresos` a 409 `VEHICULO_CON_INGRESOS` |
| `apps/core-service/src/auth/sesion.service.ts` | A1: la petición `RotarSesion`, que marca la renovación usada y crea la nueva |
| `apps/core-service/test/hasura-simulado.ts` | Aplica las mismas reglas y `RotarSesion`, con su transacción |
| Pruebas unitarias y e2e de sesión, ingresos, gastos, documentos y vehículos | Los rechazos de cada regla, las carreras y A1 |
| `docs/api-core-service.md` | Las reglas que la base revisa al guardar, el 409 `VEHICULO_CAMBIO` y la renovación en una sola petición |
| `docs/guia-desarrollo.md` | La tercera migración en la tabla de `infra/hasura/`, los tres `up.sql` y cómo aplicarla en la base actual |
| `Asesor_Técnico/Sesión_18/prueba-concurrencia/prueba-concurrencia.sh` | Fuera del repositorio: la prueba con dos transacciones reales a la vez |
| `Asesor_Técnico/Sesión_17/scripts-prueba-visual/hasura-falso.mjs` | Fuera del repositorio: conoce `RotarSesion` |

**Comandos ejecutados**, desde la raíz, con Node 24: `npm run check`, `npm run build`, `npm run test:e2e`, `npm audit` y `npx tsc --noEmit -p tsconfig.json` en `apps/core-service`; `bash prueba-concurrencia.sh <repositorio>`; en Chrome, `node correr-todo.mjs` y `node correr-todo.mjs ingreso`.

**Comprobaciones:** las de las secciones 1 y 3.

**Decisiones y problemas durante el prompt.**
- **Un error de Claude Code en la migración:** la primera versión buscaba el vehículo con la condición «desactivado» dentro de la consulta que lo bloquea. Así no bloquea un vehículo activo ni espera a quien lo está desactivando. Lo encontró la prueba de PostgreSQL y se corrigió bloqueando la fila solo por su id.
- **Cómo se rechaza:** un error común de PostgreSQL llega a core-service como «error de la base», sin detalle. Por eso las reglas rechazan como restricción de revisión, que Hasura sí muestra con su mensaje.
- **El Hasura falso de los recorridos** no conocía la petición nueva de la renovación, y al recargar la app volvía al ingreso. No era un error de la app, pero confirmó que había que probar la recarga en Neon.

### Prompt 2 · aplicar la migración en Neon, el commit y las capturas (1 de diciembre de 2026)

Texto exacto enviado, en orden:

```text
Guiame  para aplicar la migración en Neon. Gracias.
```

Después le pasé a Claude Code una captura del editor SQL de Neon y escribí:

```text
Te paso la imagen para que confirmemos que estoy en la ubicación adecuada. Gracias:
```

```text
Vuelve a ponerla en el portapapeles. gracias
```

```text
Si, me dio todo, todo OK. Gracias
```

```text
Listo, todo OK. Haz el commit. Gracias
```

```text
Explicame mejor el tema de las capturas. Gracias
```

```text
Pienso que la opción 1. Dado que me dices que es algo más interno. Gracias
```

**Los siete elementos, según mis mensajes:**

| Elemento | Contenido |
|---|---|
| Rol | Claude Code: guía paso a paso para aplicar la migración, sin acceso a Neon |
| Objetivo | Aplicar la migración en la base que usa Hasura, comprobar que quedó y probar la app; después, hacer el commit y decidir las capturas |
| Contexto | La migración probada en PostgreSQL local; nunca se probó contra el Hasura real |
| Datos o archivos | El `up.sql` de la migración, copiado al portapapeles; mi captura del editor SQL de Neon |
| Restricciones | Los secretos y las cadenas de conexión no pasan por el chat; aplico yo la migración; `begin;` y `commit;` para que no quede a medias |
| Formato de salida | Pasos numerados, una consulta para comprobar y qué probar en la app; para las capturas, las opciones con su costo y una recomendación |
| Criterios de aceptación | La migración sin errores; las 5 reglas en `information_schema.triggers`; la app recarga sin pedir la contraseña, registra y respeta el vehículo desactivado |

**Lo que hizo Claude Code:** confirmó con mi captura que estaba en el proyecto, la rama production, el cómputo Primary y la base neondb, y que el historial mostraba ahí las migraciones anteriores. Me pidió borrar la consulta vieja del editor y me copió al portapapeles la migración entre `begin;` y `commit;`. Hizo el commit `a76f7bd`. Para las capturas me dio dos opciones: sin capturas, o fotografiar el aviso simulando la carrera con el Hasura falso; recomendó la segunda y escogí la primera.

**Comprobaciones:** las filas de Neon y de mi prueba en la sección 1.

### El cierre (1 de diciembre de 2026)

Texto exacto enviado:

```text
Si, cerremos. Despues te paso unos sugerencia que nos hace el otro agente revisor. Gracias
```

Después aprobé el commit, el push y la etiqueta `sesion-18-v1.0` con este mensaje:

```text
Listo, gracias
```

Cerré la sesión el 1 de diciembre de 2026. Las sugerencias del otro agente revisor llegan después del cierre y no forman parte de esta sesión.

Con Node 24.22.2 y npm 12.2.3, desde la raíz:

| Comprobación | Resultado real |
|---|---|
| `npm run check` | Código de salida 0; 226 pruebas unitarias |
| `npm run build` | Código de salida 0. El paquete principal mide 613,56 kB, con el aviso conocido de los 500 kB |
| `npm run test:e2e` | 71 pruebas, sin errores |
| `npm audit` | «found 0 vulnerabilities» |
| Revisión del orden del repositorio (los comandos de la guía) | 54,8 MB confirmados (`docs/` 53,59 MB y `apps/` 0,72 MB); las mismas 31 capturas sin citar de la sesión 17, descritas como archivo; solo `main.tsx` y `guia/main.tsx` sin importadores, que son entradas de la app. Esta sesión no agregó capturas ni archivos sin uso |
| Recorridos de Chrome | Los de la sección 1; el cierre solo cambia documentos |

## 5. Pendientes y próximo paso

| Pendiente | Responsable | Fecha |
|---|---|---|
| Aplicar la migración en Neon y probar la app | Ivan | Hecho el 1 de diciembre de 2026 |
| Que los datos ficticios de los recorridos de Chrome usen fechas relativas a hoy, para que `estilo`, `gastos`, `categorias` e `ingresos` vuelvan a correr | Claude Code, con Ivan | Sesión 19; fecha por definir |
| Corregir el error de tipos de `vehiculos.spec.ts`, anterior a esta sesión | Claude Code | Sesión 19; fecha por definir |
| Sesión 19, semana 10: revisión automática en GitHub Actions, un recorrido e2e del navegador dentro del repositorio y las pruebas de permisos que falten | Ivan, con Claude Code | Por definir |
| Publicar la app (semana 11) | Ivan, con Claude Code | Por definir |
| A5 y el límite de la recarga doble | Claude Code, con Ivan | Después de entregar el proyecto en el SENA; fecha por definir |
| Revisar las sugerencias del otro agente revisor | Ivan, con Claude Code | Por definir |

## Fuentes

- La cartilla del instructor: semana 8 (reglas y concurrencia), semana 11 y anexo C (publicar).
- [Evidencia de sesión 9](evidencia-sesion-9-acceso.md): la sesión, la renovación y el límite de la recarga doble.
- [Evidencia de sesión 17](evidencia-sesion-17-mejoras-visuales.md): los recorridos de Chrome.
- [API de core-service](api-core-service.md) y [guía de desarrollo](guia-desarrollo.md).

## Historial de versiones

| Versión | Fecha | Cambios |
|---|---|---|
| 0.1 | 1 de diciembre de 2026 | Apertura: mi pedido, lo que dice la cartilla sobre publicar, mi decisión y el plan aprobado. Después, notas de la migración, las pruebas, Neon y la decisión de las capturas. |
| 1.0 | 1 de diciembre de 2026 | Cierre: las reglas y los casos, las pruebas, los prompts redactados completos, los pendientes y las comprobaciones del cierre. |
