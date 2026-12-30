# API de core-service

core-service es la única puerta de la web-app a los datos: la web-app le habla por HTTP y core-service consulta la base de datos a través de Hasura. En desarrollo responde en http://localhost:3000/api. Para publicarlo, la plataforma le indica con variables de entorno el puerto (`PORT`) y la dirección de la web (`WEB_APP_ORIGIN`); con `NODE_ENV=production` no arranca si faltan `JWT_SECRET` o las variables de Hasura (sesión 22), ni sin `WEB_APP_ORIGIN` (sesión 24). Están explicadas en `apps/core-service/.env.example`. Cómo ejecutarlo y probarlo está en la [guía de desarrollo](guia-desarrollo.md).

## Salud

`GET /api/health` responde a cualquiera, sin sesión, con `{ "status": "ok", "service": "core-service" }`. Sirve para comprobar que core-service está en marcha. La ruta de prueba `GET /api/health/hasura` se retiró en la sesión 10, porque las rutas de vehículos ya comprueban la conexión.

## Sesión

- **Token de acceso.** Dura 15 minutos y vive solo en la memoria de la página, no en el almacenamiento del navegador.
- **Renovación.** Va en la cookie `sesion_renovacion`, que la página no puede leer. Al recargar, la web-app la usa para seguir sin pedir la contraseña, y cambia en cada uso. Marcar la anterior como usada y guardar la nueva van en una sola petición a Hasura, que las hace juntas o ninguna: si guardar la nueva falla, la anterior sigue sirviendo (sesión 18).
- **Cuándo se vuelve a pedir la contraseña.** Después de 7 días sin usar la web-app, o a los 30 días del ingreso aunque se siga usando.
- **Cerrar sesión.** Revoca todo ese ingreso: la renovación de la cookie y las demás de su familia (sesión 21). Si core-service no confirma el cierre, la sesión no se da por cerrada: la web avisa y deja intentarlo otra vez. Un token de acceso ya entregado sigue sirviendo hasta que vence, como máximo 15 minutos: por eso otra pestaña abierta puede seguir mostrando la flota hasta entonces.
- **Cuenta desactivada.** Deja de recibir datos en 1 minuto como máximo, aunque su token siga vigente: core-service comprueba en cada petición que la cuenta siga activa y recuerda la respuesta durante un minuto.
- **Tiempo límite.** La web-app espera hasta 15 segundos cada respuesta. Si core-service no responde al abrir la página o al cargar una, la web repite la consulta cada 2 segundos, hasta 30 segundos, y a los 3 explica la demora; así espera a un servidor dormido. Si no responde, o si el equipo no tiene internet, pasa a `/ingresar?volver=…` con «Reintentar» en lugar del formulario, que vuelve a esa página sin pedir la contraseña si la sesión sigue vigente. Guardar nunca se repite solo: si no responde al guardar, el formulario se queda con lo escrito.
- **Margen de gracia (sesión 21).** Si vuelve una renovación que se cambió hace menos de 10 segundos y la siguiente todavía no se usó, core-service entrega otra vez esa misma renovación siguiente, sin crear otra. Cubre la recarga doble: la primera recarga cambia la cookie, pero el navegador no alcanza a recibirla. Fuera del margen, o si la siguiente ya se usó, se trata como reutilización: core-service cierra ese ingreso y responde 401. La renovación siguiente se calcula a partir de la anterior con una clave derivada de `JWT_SECRET`, así que no hace falta otra variable.
- **Varias pestañas.** Las renovaciones se hacen una por una con `navigator.locks`, para que dos pestañas no envíen la misma renovación a la vez.

## Qué permite cada ruta

| Ruta | Quién puede usarla |
|---|---|
| `GET /api/health` | Cualquiera |
| `POST /api/sesion` | Cualquiera, con un máximo de 5 intentos por minuto para cada correo, vengan de donde vengan, y de 30 por minuto entre todos los correos |
| `POST /api/sesion/renovar` y `DELETE /api/sesion` | El navegador con la cookie de renovación, y solo desde la web-app, con un máximo de 60 por minuto entre las dos rutas y todas las cuentas |
| `GET /api/perfil` | Quien tiene sesión. Responde solo con los datos de su cuenta |
| `GET /api/vehiculos` y `POST /api/vehiculos` | Quien tiene sesión. Lista y crea solo en su cuenta |
| `GET`, `PATCH` y `DELETE /api/vehiculos/:id` | Quien tiene sesión, si el vehículo es de su cuenta. Si no, responde 404 |
| `GET` y `POST /api/vehiculos/:id/ingresos` | Quien tiene sesión, si el vehículo es de su cuenta. Lista y registra sus ingresos |
| `GET`, `PATCH` y `DELETE /api/ingresos/:id` | Quien tiene sesión, si el ingreso es de un vehículo de su cuenta. Si no, responde 404 |
| `GET` y `POST /api/vehiculos/:id/gastos` | Quien tiene sesión, si el vehículo es de su cuenta. Lista y registra sus gastos |
| `GET`, `PATCH` y `DELETE /api/gastos/:id` | Quien tiene sesión, si el gasto es de un vehículo de su cuenta. Si no, responde 404 |
| `GET` y `POST /api/categorias` | Quien tiene sesión. Lista y crea solo en su cuenta |
| `PATCH /api/categorias/:id` | Quien tiene sesión, si la categoría es de su cuenta. Si no, responde 404 |
| `GET` y `POST /api/vehiculos/:id/documentos` | Quien tiene sesión, si el vehículo es de su cuenta. Lista y registra sus documentos |
| `GET`, `PATCH` y `DELETE /api/documentos/:id` | Quien tiene sesión, si el documento es de un vehículo de su cuenta. Si no, responde 404 |

Las rutas que exigen sesión también exigen que la cuenta siga activa. Los `POST`, `PATCH` y `DELETE` solo se aceptan desde la web-app (en desarrollo, http://localhost:5173; publicada, la dirección de `WEB_APP_ORIGIN`): desde otro sitio responden 403 `ORIGEN_NO_PERMITIDO`.

## Errores

Desde la sesión 10, toda respuesta de error de `/api` trae `{ "codigo", "mensaje" }`, con un mensaje listo para mostrar. Los errores de validación (400 `DATOS_INVALIDOS`) suman `campos`, con un mensaje por campo; no los trae un cuerpo que no se puede leer, con más de 10 niveles o con el carácter nulo, que responde «Los datos enviados no tienen el formato esperado.». Todas las respuestas llevan `Cache-Control: no-store`, para que nadie guarde datos privados en caché. Una ruta de `/api` que no existe responde 404 `RUTA_NO_ENCONTRADA`; fuera de `/api` responde Express, con su página en HTML.

Los de cada recurso están en su apartado. Estos son los del acceso y los generales:

| Estado y código | Cuándo |
|---|---|
| 401 `CREDENCIALES_INVALIDAS` | El correo o la contraseña no coinciden, o la cuenta está desactivada. El mensaje es el mismo, para no decir qué correos existen |
| 401 `SESION_VENCIDA` | La renovación venció, ya se usó o se cerró: hay que volver a ingresar |
| 429 `DEMASIADOS_INTENTOS` | Se pasó uno de los límites por minuto de «Qué permite cada ruta» |
| 503 `ACCESO_NO_CONFIGURADO` | Falta `JWT_SECRET`. Solo pasa en desarrollo, porque publicado core-service no arranca sin ella |
| 403 `ACCESO_DENEGADO` y otros 4xx `SOLICITUD_RECHAZADA` | Rechazos de NestJS o de Express que no tienen un código propio |
| 500 `ERROR_INTERNO` | Un error que core-service no esperaba. El detalle queda en sus registros, no en la respuesta |

Si Hasura falla, core-service responde 503 con `{ "codigo": "SERVICIO_NO_DISPONIBLE", "mensaje": "No pudimos consultar tus datos en este momento. Intenta de nuevo en unos minutos." }`, y la causa queda en su terminal. Las consultas a Hasura son fijas, están en el código de core-service y reciben los datos como variables: el navegador no puede enviar otras.

**Reglas que la base revisa al guardar (sesión 18).** core-service lee el vehículo antes de guardar, y la base lo vuelve a revisar en el momento de guardar. Así, si en otra pestaña se desactiva el vehículo o se le cambia el tipo justo en medio, no se guarda nada y la respuesta es el 409 de las tablas: `VEHICULO_INACTIVO`, `VEHICULO_CAMBIO` o `VEHICULO_CON_INGRESOS`.

## Vehículos

Desde la sesión 10, core-service guarda en la base, a través de Hasura, los vehículos de la cuenta con sesión. Las pantallas de la web-app que los usan están en la [guía de desarrollo](guia-desarrollo.md).

**Contrato de core-service.** Todas las rutas exigen sesión. La cuenta sale de la sesión, nunca del body.

| Método y ruta | Body | Respuesta |
|---|---|---|
| `GET /api/vehiculos` | — | 200 `{ "vehiculos": [...], "conteos": { "vehiculos", "taxis", "particulares" }, "vencimientos": [...] }`. Primero los activos, por placa. Los conteos solo cuentan los activos. Los vencimientos, desde la sesión 16, se explican en «Documentos» |
| `GET /api/vehiculos/:id` | — | 200 con el vehículo, `"registros": { "ingresos", "gastos", "documentos" }` y, desde la sesión 15, `"totales": { "mes", "ingresos", "gastos", "neto" }`; desde la sesión 27, los totales suman `"registros": { "ingresos", "gastos" }`, cuántos tiene el mes (uno de $0 cuenta). Los totales son los del mes que pide `?mes=AAAA-MM`; sin él, los del mes actual en Bogotá. Desde la sesión 16 suma `"documentos": { "SOAT", "TECNOMECANICA" }`, con el más reciente de cada tipo o `null`. Desde la sesión 32 suma `"ahorro_prima"`, explicado abajo |
| `POST /api/vehiculos` | `placa`, `marca`, `modelo`, `tipo` (`TAXI` o `PARTICULAR`), `habilitado_indrive`, `conductor` y `cuota_diaria` | 201 con el vehículo |
| `PATCH /api/vehiculos/:id` | Los mismos campos, todos opcionales, o `"activo": false` para desactivarlo y `"activo": true` para volver a activarlo. Solo cambian los campos que llegan; los demás se quedan como estén guardados | 200 con el vehículo |
| `DELETE /api/vehiculos/:id` | — | 204, sin cuerpo |

Un vehículo, como lo devuelve core-service:

```json
{ "id": 1, "placa": "XYZ789", "marca": "Vehículo de ejemplo", "modelo": "Taxi", "tipo": "TAXI", "habilitado_indrive": false, "conductor": "Conductor de ejemplo", "cuota_diaria": 60000, "activo": true }
```

**Reglas:**
- **Placa:** obligatoria. core-service le quita los espacios y la pasa a mayúsculas. Lleva solo letras y números, hasta 10, y no se repite en la misma cuenta.
- **Marca y modelo:** obligatorios, hasta 60 caracteres cada uno.
- **Taxi:** lleva la cuota diaria, un número entero de pesos, de 0 en adelante. Puede llevar conductor, hasta 80 caracteres. No se habilita para inDrive.
- **Particular:** puede estar habilitado para inDrive. No lleva cuota ni conductor.
- **Con ingresos:** el vehículo no cambia de tipo ni deja de estar habilitado para inDrive.
- **Con ingresos, gastos o documentos:** no se elimina; se desactiva para conservarlos. Un vehículo desactivado no recibe registros nuevos y se puede volver a activar (desde el 3 de diciembre de 2026).
- **Campos reservados:** `usuario_id`, `id` o cualquier campo que no sea del vehículo responden 400, y el vehículo no cambia.

**Totales del mes:** suman el `valor` de los ingresos y de los gastos del vehículo con fecha en ese mes, al momento de consultar: no se guardan. El neto es ingresos menos gastos y puede ser negativo. Un mes sin registros suma 0.

**Ahorro para la prima en el detalle:** en un taxi, `ahorro_prima` trae lo ahorrado en el semestre de hoy en Bogotá y en el anterior; en un particular es `null`. `2026-1` es de enero a junio y `2026-2`, de julio a diciembre. Suma los gastos de la categoría del ahorro, automáticos y a mano, aunque esté desactivada; `dias` cuenta las fechas distintas. No cambia con `?mes=`.

```json
{ "semestre": "2026-2", "valor": 15000, "dias": 3, "anterior": { "semestre": "2026-1", "valor": 0, "dias": 0 } }
```

**Errores de vehículos:**

| Estado y código | Cuándo |
|---|---|
| 400 `DATOS_INVALIDOS` | Un dato no cumple las reglas o llega un campo reservado. Trae `campos`, con un mensaje por campo. Si el id de la dirección no es un número, el mensaje es «El número del vehículo no es válido.», sin `campos`. Si el mes no tiene la forma `AAAA-MM`, trae `campos.mes`: «Escribe el mes como AAAA-MM.» |
| 404 `VEHICULO_NO_ENCONTRADO` | El vehículo no existe o es de otra cuenta |
| 409 `PLACA_REPETIDA` | Ya hay un vehículo con esa placa en la cuenta. Trae `campos.placa`: «Ya tienes un vehículo con esa placa.» |
| 409 `VEHICULO_CON_INGRESOS` | Se intenta cambiar el tipo, o quitar inDrive, a un vehículo con ingresos, también si el ingreso entra mientras se guarda el cambio |
| 409 `VEHICULO_CON_REGISTROS` | Se intenta eliminar un vehículo con ingresos, gastos o documentos |
| 422 `TIPO_INCOHERENTE` | Los datos no corresponden al tipo, por ejemplo un taxi sin cuota. Trae `campos` |
| 401 `SESION_REQUERIDA`, 403 `ORIGEN_NO_PERMITIDO` y 503 `SERVICIO_NO_DISPONIBLE` | Sin sesión, desde otro sitio o cuando Hasura falla |

## Ingresos

Desde la sesión 12, core-service registra y consulta los ingresos de un vehículo de la cuenta con sesión, y desde la sesión 13 también los lee, edita y elimina uno por uno. No recibe el tipo ni la cuota desde el navegador: los toma del vehículo para conservar las reglas acordadas.

| Método y ruta | Body | Respuesta |
|---|---|---|
| `GET /api/vehiculos/:id/ingresos` | — | 200 con los ingresos del vehículo, del más reciente al más antiguo |
| `POST /api/vehiculos/:id/ingresos` | `fecha` (`AAAA-MM-DD`, sin hora y que exista en el calendario), `valor` entero en pesos, de 0 a 2.147.483.647, `motivo` opcional y `nota` opcional | 201 con el ingreso guardado |
| `GET /api/ingresos/:id` | — | 200 con el ingreso y `"vehiculo": { "id", "placa", "tipo", "activo" }` |
| `PATCH /api/ingresos/:id` | Los mismos campos que al registrar, todos opcionales. `motivo` y `nota` aceptan `null` o texto vacío para borrarlos | 200 con el ingreso actualizado |
| `DELETE /api/ingresos/:id` | — | 204, sin cuerpo. La eliminación es definitiva |

**Reglas:**

- Solo hay un ingreso por vehículo y fecha.
- La fecha no puede ser posterior al día actual.
- El taxi usa el tipo `TAXI` y copia su cuota vigente como `cuota_referencia`. Si el valor recibido es distinto —incluido cero— el motivo es obligatorio.
- Un particular solo recibe `INDRIVE` si está habilitado para inDrive. No lleva cuota de referencia.
- Un vehículo desactivado no recibe ingresos nuevos, pero sus ingresos se pueden leer, editar y eliminar (decisión del 27 de noviembre de 2026).
- Al editar, el tipo y la cuota de referencia no cambian: el valor se compara con la cuota que tenía el taxi ese día, aunque su cuota haya cambiado después. Se revisan las mismas reglas de fecha y motivo que al registrar.

**Ahorro automático para la prima (sesión 32).** Cada ingreso trae `ahorro_prima`: el valor del ahorro que se guardó con él, o `null` si no tiene.

- Al registrar un ingreso de taxi de $5.000 o más, core-service crea en la misma operación un gasto de $5.000, con esa fecha, en la categoría del ahorro de la cuenta. El ingreso conserva su valor completo. Si algo falla, no se guarda ninguno de los dos.
- No se crea si la cuenta no tiene esa categoría activa o si el vehículo ya tiene ese día un gasto en ella. La categoría se reconoce por `es_ahorro_prima`, no por su nombre.
- La respuesta al registrar trae además `ahorro_omitido`: `CATEGORIA_DESACTIVADA` o `YA_REGISTRADO` si el valor alcanzaba y no se creó el ahorro, o `null`.
- Al editar el ingreso, el ahorro sigue su fecha. Se elimina si el valor baja de $5.000 o si pasa a un día con el ahorro ya registrado a mano, y se crea si el valor pasa de menos de $5.000 a $5.000 o más, o si un ingreso que no lo tiene cambia a un día sin ahorro, salvo en un vehículo desactivado.
- Al eliminar el ingreso se elimina su ahorro. Los ingresos anteriores a esta función no reciben uno al corregir su fecha, su motivo o su nota.

| Estado y código | Cuándo |
|---|---|
| 400 `DATOS_INVALIDOS` | Falta un campo, llega un campo no permitido, la fecha no existe o no tiene la forma `AAAA-MM-DD`, o el valor no es un entero entre 0 y 2.147.483.647. Trae `campos` |
| 400 `DATOS_INVALIDOS` sin `campos` | El número del ingreso en la ruta no es válido |
| 404 `VEHICULO_NO_ENCONTRADO` | El vehículo no existe o es de otra cuenta, al registrar o al listar. Hasta la sesión 15, la lista respondía 503 en este caso |
| 404 `INGRESO_NO_ENCONTRADO` | El ingreso no existe o es de un vehículo de otra cuenta |
| 409 `INGRESO_DUPLICADO` | Ya hay un ingreso para el vehículo en esa fecha, al registrar o al cambiar la fecha |
| 409 `VEHICULO_INACTIVO` | Se intenta registrar en un vehículo desactivado, también si se desactiva mientras se guarda |
| 409 `VEHICULO_CAMBIO` | El vehículo cambió de tipo, o dejó de estar habilitado para inDrive, mientras se guardaba el ingreso: «El vehículo cambió mientras guardabas. Vuelve a cargar la página e inténtalo otra vez.» |
| 409 `INGRESO_CAMBIO` | El ingreso recibió su ahorro en otra pestaña mientras se guardaba: «El ingreso cambió mientras guardabas. Vuelve a cargar la página e inténtalo otra vez.» |
| 422 `MOTIVO_REQUERIDO` | El valor de un taxi no coincide con su cuota y no llega motivo |
| 422 `VEHICULO_SIN_INDRIVE` | Se intenta registrar inDrive en un particular no habilitado |
| 422 `FECHA_FUTURA` | La fecha es posterior al día actual |

## Gastos

Desde la sesión 15, core-service registra, consulta, edita y elimina los gastos de un vehículo de la cuenta con sesión. Cada gasto trae su categoría con su nombre actual.

| Método y ruta | Body | Respuesta |
|---|---|---|
| `GET /api/vehiculos/:id/gastos` | — | 200 con los gastos del vehículo, del más reciente al más antiguo |
| `POST /api/vehiculos/:id/gastos` | `fecha` (`AAAA-MM-DD`, sin hora y que exista en el calendario), `valor` entero en pesos, de 1 a 2.147.483.647, `descripcion` y `categoria_id` | 201 con el gasto guardado |
| `GET /api/gastos/:id` | — | 200 con el gasto y `"vehiculo": { "id", "placa", "tipo", "activo" }` |
| `PATCH /api/gastos/:id` | Los mismos campos que al registrar, todos opcionales. Ninguno acepta `null` | 200 con el gasto actualizado |
| `DELETE /api/gastos/:id` | — | 204, sin cuerpo. La eliminación es definitiva |

Un gasto, como lo devuelve core-service:

```json
{ "id": 1, "vehiculo_id": 1, "categoria_id": 1, "fecha": "2026-11-20", "valor": 85000, "descripcion": "Tanqueada", "ingreso_id": null, "categoria": { "id": 1, "nombre": "Combustible", "activo": true } }
```

**Reglas:**

- **Valor:** entero en pesos, mayor que cero.
- **Descripción:** obligatoria, hasta 120 caracteres, sin espacios sobrantes.
- **Fecha:** no puede ser posterior al día actual en Bogotá. Puede haber varios gastos el mismo día.
- **Categoría:** al registrar, debe ser de la cuenta y estar activa. Al editar, el gasto puede conservar su categoría aunque esté desactivada; si cambia de categoría, la nueva debe ser de la cuenta y estar activa.
- **Vehículo desactivado:** no recibe gastos nuevos, pero sus gastos se pueden leer, editar y eliminar (decisión del 27 de noviembre de 2026).
- **Ahorro automático:** `ingreso_id` es el ingreso que creó el gasto, o `null` si se registró a mano. El que creó un ingreso no se edita ni se elimina aquí: se cambia desde su ingreso.
- **Campos reservados:** `vehiculo_id`, `usuario_id` o cualquier campo que no sea del gasto responden 400.

| Estado y código | Cuándo |
|---|---|
| 400 `DATOS_INVALIDOS` | Falta un campo, llega uno no permitido o un dato no tiene el formato esperado. Trae `campos` |
| 400 `DATOS_INVALIDOS` sin `campos` | El número del gasto en la ruta no es válido |
| 404 `VEHICULO_NO_ENCONTRADO` | El vehículo no existe o es de otra cuenta, al registrar o al listar |
| 404 `GASTO_NO_ENCONTRADO` | El gasto no existe o es de un vehículo de otra cuenta |
| 409 `VEHICULO_INACTIVO` | Se intenta registrar en un vehículo desactivado, también si se desactiva mientras se guarda |
| 409 `GASTO_DE_UN_INGRESO` | Se intenta editar o eliminar el ahorro que creó un ingreso: «Este ahorro se creó con un ingreso. Para cambiarlo, edita o elimina ese ingreso.» |
| 422 `CATEGORIA_NO_VALIDA` | La categoría no existe, es de otra cuenta o está desactivada. Trae `campos.categoria_id` |
| 422 `FECHA_FUTURA` | La fecha es posterior al día actual. Trae `campos.fecha` |

## Categorías de gasto

Desde la sesión 15, core-service administra las categorías de gasto de la cuenta con sesión. Las categorías no se eliminan: una que ya no se usa se desactiva para que los gastos anteriores la conserven, y se puede volver a activar (decisión del 27 de noviembre de 2026).

| Método y ruta | Body | Respuesta |
|---|---|---|
| `GET /api/categorias` | — | 200 con todas las categorías de la cuenta, activas e inactivas, por nombre |
| `POST /api/categorias` | `nombre` | 201 con la categoría, activa |
| `PATCH /api/categorias/:id` | `nombre` para renombrarla | 200 con la categoría |
| `PATCH /api/categorias/:id` | `"activo": false` para desactivarla | 204, sin cuerpo |
| `PATCH /api/categorias/:id` | `"activo": true` para volver a activarla | 200 con la categoría |

Una categoría, como la devuelve core-service:

```json
{ "id": 1, "nombre": "Combustible", "activo": true, "es_ahorro_prima": false }
```

`es_ahorro_prima` marca la categoría del ahorro para la prima. No se cambia desde la API, y la categoría dentro de un gasto no la trae.

**Reglas:**

- **Nombre:** obligatorio, hasta 40 caracteres, sin espacios sobrantes. No se repite en la cuenta, sin distinguir mayúsculas: «combustible» choca con «Combustible». En otra cuenta sí se puede usar.
- **Renombrar:** los gastos anteriores muestran el nombre nuevo.
- **Una cosa a la vez:** `PATCH` recibe `nombre` o `activo`, no los dos.
- **Desactivada:** no se puede elegir al registrar un gasto, y se conserva en los gastos que ya la tienen.

| Estado y código | Cuándo |
|---|---|
| 400 `DATOS_INVALIDOS` | El nombre no cumple las reglas, llega un campo no permitido, o llegan `nombre` y `activo` a la vez o ninguno de los dos |
| 400 `DATOS_INVALIDOS` sin `campos` | El número de la categoría en la ruta no es válido |
| 404 `CATEGORIA_NO_ENCONTRADA` | La categoría no existe o es de otra cuenta |
| 409 `CATEGORIA_REPETIDA` | Ya hay una categoría con ese nombre en la cuenta. Trae `campos.nombre`: «Ya tienes una categoría con ese nombre.» |

## Documentos

Desde la sesión 16, core-service registra, consulta, edita y elimina el SOAT y la tecnomecánica de un vehículo de la cuenta con sesión. En la primera versión no hay archivos: solo el tipo, el nombre y el vencimiento.

| Método y ruta | Body | Respuesta |
|---|---|---|
| `GET /api/vehiculos/:id/documentos` | — | 200 con todos los documentos del vehículo, del vencimiento más lejano al más cercano |
| `POST /api/vehiculos/:id/documentos` | `tipo` (`SOAT` o `TECNOMECANICA`), `nombre` y `vencimiento` (`AAAA-MM-DD`) | 201 con el documento guardado |
| `GET /api/documentos/:id` | — | 200 con el documento y `"vehiculo": { "id", "placa", "tipo", "activo" }` |
| `PATCH /api/documentos/:id` | Los mismos campos que al registrar, todos opcionales. Ninguno acepta `null` | 200 con el documento actualizado |
| `DELETE /api/documentos/:id` | — | 204, sin cuerpo. La eliminación es definitiva |

Un documento, como lo devuelve core-service:

```json
{ "id": 1, "vehiculo_id": 1, "tipo": "SOAT", "nombre": "SOAT de ejemplo", "vencimiento": "2027-01-15", "estado": "VIGENTE", "dias": 48 }
```

**Estado.** No se guarda: core-service lo calcula al consultar, con la fecha de hoy en Bogotá. `dias` son los días que faltan para el vencimiento, negativo si ya pasó.

| `estado` | Cuándo |
|---|---|
| `VENCIDO` | El vencimiento es anterior a hoy |
| `POR_VENCER` | Vence hoy o dentro de 15 días como máximo |
| `VIGENTE` | Vence en 16 días o más |
| `RENOVADO` | El vehículo tiene otro documento del mismo tipo que vence más tarde (si vencen el mismo día, el último registrado). Queda como historial y no avisa |

**Próximos vencimientos.** `GET /api/vehiculos` trae `"vencimientos"`: el documento más reciente de cada tipo de los vehículos activos, si está `VENCIDO` o `POR_VENCER`. Van por vencimiento, el más atrasado primero, y cada uno trae `"vehiculo": { "id", "placa" }`. Los documentos de un vehículo desactivado no aparecen, igual que el vehículo no cuenta en los conteos.

**Reglas:**

- **Nombre:** obligatorio, hasta 80 caracteres, sin espacios sobrantes.
- **Vencimiento:** una fecha válida, sin hora. Se acepta una fecha ya pasada, para anotar un documento que ya venció.
- **Renovar:** se registra un documento nuevo; el anterior queda como historial con estado `RENOVADO` (decisión del 28 de noviembre de 2026).
- **Vehículo desactivado:** no recibe documentos nuevos, pero sus documentos se pueden leer, editar y eliminar (decisión del 27 de noviembre de 2026).
- **Campos reservados:** `vehiculo_id`, `usuario_id` o cualquier campo que no sea del documento responden 400.

| Estado y código | Cuándo |
|---|---|
| 400 `DATOS_INVALIDOS` | Falta un campo, llega uno no permitido o un dato no tiene el formato esperado. Trae `campos` |
| 400 `DATOS_INVALIDOS` sin `campos` | El número del documento en la ruta no es válido |
| 404 `VEHICULO_NO_ENCONTRADO` | El vehículo no existe o es de otra cuenta, al registrar o al listar |
| 404 `DOCUMENTO_NO_ENCONTRADO` | El documento no existe o es de un vehículo de otra cuenta |
| 409 `VEHICULO_INACTIVO` | Se intenta registrar en un vehículo desactivado, también si se desactiva mientras se guarda |
