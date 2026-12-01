# Evidencia de sesión 18: reglas y concurrencia

| Proyecto | Integrantes y versión |
|---|---|
| VehicleControlApp Web · DazaDev | Ivan Dario Madrid Daza, trabajo individual. Versión 0.1 del 1 de diciembre de 2026. Fecha de cierre: Por definir. |

**Por qué hago este trabajo.** Antes de publicar la app le pedí a Claude Code revisar si convenía otra actividad que la complementara, y qué dice la cartilla del instructor sobre cómo y dónde publicarla. La cartilla no recomienda ningún proveedor: pide publicar la web y core-service con HTTPS, dejar a Hasura solo para core-service con su secreto privado, configurar los secretos por entorno, revisar los costos y ensayar el respaldo y la restauración (semana 11). El 1 de diciembre de 2026 decidí hacer antes la semana 8 de la cartilla, reglas y concurrencia, en esta sesión, y la semana 10, pruebas y CI, en la sesión 19. Después sigue publicar.

**Mis decisiones del 1 de diciembre de 2026:**
- Hacer primero la semana 8 y después la 10, antes de publicar.
- Aprobé el plan de esta sesión, que incluye una migración nueva con reglas que la base revisa al guardar.
- A5, dos renovaciones de la sesión al mismo tiempo, sigue para después de entregar el proyecto en el SENA, como el límite de la recarga doble: aquí se documenta como comportamiento conocido.

## 1. Registro de trabajo real

| Fecha real | Trabajo realizado | Comprobación o resultado | Archivos |
|---|---|---|---|
| 1 dic 2026 | Le pedí a Claude Code validar si había otra actividad para complementar la app antes de publicarla y revisar qué dice la cartilla sobre publicar. Escogí hacer la semana 8 y después la 10, y aprobé el plan | La cartilla no nombra proveedor (páginas 26, 27 y anexo C); Hasura sin permisos para ningún rol; encontré cuatro casos de concurrencia en el código y uno ya resuelto | `Asesor_Técnico/Sesión_18/plan-concurrencia.md` |
| 1 dic 2026 | Claude Code escribió la migración `reglas_concurrencia`: tres funciones con disparadores que, al guardar, rechazan un registro en un vehículo desactivado, un ingreso que no corresponde al tipo del vehículo y un cambio de tipo con ingresos que dejarían de corresponder. Cada disparador bloquea la fila del vehículo, así que las dos operaciones se ordenan | Prueba en un PostgreSQL 15.18 temporal, con dos transacciones a la vez, en una base con la migración y otra sin ella: «20 correctas, 0 fallas». Sin la migración, el gasto entra en un vehículo desactivado y queda un ingreso de taxi en un particular | `infra/hasura/migrations/default/1796129473326_reglas_concurrencia/`, `Asesor_Técnico/Sesión_18/prueba-concurrencia/` |
| 1 dic 2026 | core-service traduce cada rechazo de la base al 409 que ya daba la lectura previa (`VEHICULO_INACTIVO`, `VEHICULO_CON_INGRESOS`) y al nuevo `VEHICULO_CAMBIO` en un ingreso. La renovación de la sesión (A1) marca la anterior y guarda la nueva en una sola petición a Hasura. El Hasura simulado de las pruebas aplica las mismas reglas | `npm run check`: 226 de 226 unitarias, con las nuevas de cada rechazo y de A1; `npm run test:e2e`: 71 de 71, con las carreras simuladas (el vehículo cambia entre la lectura y la inserción) y A1 (si guardar la nueva falla, la anterior sigue sirviendo); `npm run build` sin errores; `npm audit`: «found 0 vulnerabilities». `tsc` solo muestra el error de tipos de `vehiculos.spec.ts` que ya existía antes de esta sesión | `apps/core-service/src/`, `apps/core-service/test/`, `docs/api-core-service.md`, `docs/guia-desarrollo.md` |
| 1 dic 2026 | Recorridos de Chrome de la sesión 17 (`correr-todo.mjs`, con Node 24). En la primera corrida fallaron 11 de 14 porque el Hasura falso de los recorridos no conocía la petición nueva de la renovación; Claude Code le agregó `RotarSesion` (fuera del repositorio) | Segunda corrida: 9 de 14 sin fallas. `ingreso` falló una vez porque la letra en peso 600 no había cargado en la primera captura; lo repetí una vez con el código anterior y dos con los cambios, y pasó las tres (335 OK). `estilo`, `gastos`, `categorias` e `ingresos` fallan porque sus datos ficticios suponen que hoy es de noviembre de 2026 y hoy es 1 de diciembre: no se pudieron comprobar en esta fecha | `Asesor_Técnico/Sesión_17/scripts-prueba-visual/hasura-falso.mjs` |
| 1 dic 2026 | Apliqué la migración `reglas_concurrencia` en Neon (rama production, base neondb), en el editor SQL, dentro de `begin;` y `commit;`, guiado por Claude Code | Sin errores. La consulta a `information_schema.triggers` devolvió las 5 reglas esperadas | `infra/hasura/migrations/default/1796129473326_reglas_concurrencia/up.sql` |
| 1 dic 2026 | Probé la app en local, conectada a Neon con la migración aplicada: ingresar y recargar la página, registrar un gasto en un vehículo activo y desactivar un vehículo de prueba con un registro | Todo OK: la recarga siguió dentro sin pedir la contraseña, el gasto se guardó y el vehículo desactivado ya no dejó registrar | — |

## 7. Registro de prompts

### Prompt 1 · notas: la semana 8, reglas y concurrencia (1 de diciembre de 2026)

Notas, según la regla de AGENTS.md; la redacción completa se hace al cerrar la sesión.

Texto exacto enviado:

```text
Antes de trabajar en publicar la app, quiero que valides si podemos realizar otra actividad que nos complemente la app antes de publicarla. La idea es que revices también en la cartilla si el instructor nos da alguna recomendación de como y donde publicar la app. Gracias
```

Mi respuesta en el cuadro de opciones: «Las dos, la 8 y después la 10 (Recomendado)». Después aprobé el plan.

### Prompt 2 · notas: aplicar la migración en Neon (1 de diciembre de 2026)

Texto exacto enviado:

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

## Historial de versiones

| Versión | Fecha | Cambios |
|---|---|---|
| 0.1 | 1 de diciembre de 2026 | Apertura: mi pedido, lo que dice la cartilla sobre publicar, mi decisión y el plan aprobado. |
