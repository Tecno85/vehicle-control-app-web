# Guía de desarrollo de Control Vehicular

Cómo ejecutar y probar el proyecto en mi equipo. El [README](../README.md) tiene lo esencial para empezar; aquí está el detalle. Las rutas y los contratos de core-service están en la [API de core-service](api-core-service.md).

## Ejecutar el monorepo

**Requisitos:** Node.js 24 LTS, desde la 24.15, y npm 12. Node 24 trae npm 11; para pasar a npm 12, ejecuta `npm install -g npm@12` con Node 24. Con npm 11 el proyecto también se instala igual.
- **fnm.** El archivo `.node-version` indica la 24. Si usas fnm, `fnm use` toma esa versión en esta carpeta, y `fnm install` la instala la primera vez.

1. Instala las dependencias desde la raíz: `npm install`. Para una instalación limpia, igual al lockfile, usa `npm ci`.
2. Crea el archivo de entorno de la web: `cp apps/web-app/.env.example apps/web-app/.env`.
3. En una terminal, arranca core-service: `npm run dev:api`. Queda en http://localhost:3000/api.
4. En otra terminal, arranca la web: `npm run dev:web`. Queda en http://localhost:5173.
5. Abre http://localhost:5173. Sin sesión, la web muestra la página de ingreso. Para entrar necesitas una cuenta de prueba con contraseña (ver «Ingresar con las cuentas de prueba»). Con la sesión abierta, la web muestra «Mis vehículos», con los vehículos de esa cuenta.

Para comprobar core-service sin la web, abre http://localhost:3000/api/health. Debe responder:

```json
{ "status": "ok", "service": "core-service" }
```

**Comandos útiles,** desde la raíz:

| Comando | Qué hace |
|---|---|
| `npm run build` | Compila las dos apps |
| `npm test` | Pruebas unitarias de core-service (acceso, vehículos, ingresos, gastos, categorías y documentos) y de la web (las reglas de los formularios de vehículos, ingresos, gastos, categorías y documentos, las del acceso y el cliente HTTP). Las de la web van junto a su archivo, en `*.spec.ts` dentro de `apps/web-app/src/` |
| `npm run test:e2e` | Pruebas de core-service con un Hasura simulado: salud, ingreso, renovación, cierre, vehículos, ingresos, gastos, categorías y documentos con sus reglas |
| `npm run lint` | Revisión de estilo con oxlint en las dos apps |
| `npm run check` | El lint, los tipos y las pruebas unitarias juntos, en unos 4 segundos: la comprobación rápida después de cada cambio. La compilación y las e2e se corren aparte |
| `npm run typecheck` | Revisa los tipos de core-service, incluidas sus pruebas, los de la web (`tsc -b`, como en su compilación) y los del recorrido del navegador, que la compilación no revisa |
| `npm run test:navegador` | El recorrido del navegador con Playwright: el ingreso, los registros y lo que se conserva al escribir. Ver «Recorrido del navegador y revisión automática» |

**Notas:**
- **core-service** lee `apps/core-service/.env` si existe. Sin ese archivo arranca igual, pero no se conecta con Hasura ni permite ingresar. En desarrollo usa el puerto 3000; publicado, el que le asigna la plataforma en `PORT`.
- **web-app** lee `VITE_API_URL` de `apps/web-app/.env`.
- **Archivos `.env`.** No se suben al repositorio; solo se suben los `.env.example`.
- **CORS.** En desarrollo, core-service solo acepta peticiones del navegador desde http://localhost:5173, así que la web se abre con `localhost` y no con `127.0.0.1`. Publicado, acepta las de la dirección que tenga en `WEB_APP_ORIGIN`, y sin ella no arranca.
- **Puerto de Vite.** Usa `strictPort`: si el 5173 está ocupado, se detiene en lugar de pasar a otro puerto.

### Solución de problemas

| Síntoma | Causa probable | Qué hacer |
|---|---|---|
| La terminal no encuentra `npm` o `node` | Node no está instalado o la terminal no se actualizó | Comprueba con `node --version` y `npm --version`, y reinicia la terminal |
| `npm run dev:api` o `npm run build` fallan con `ERR_REQUIRE_CYCLE_MODULE` | Se está usando una versión anterior de Node, como la 22.13 | Cambia a Node 24 (`fnm use`) y vuelve a ejecutar el comando |
| `npm error Unknown cli flags` al agregar opciones, como en `npm run dev:web -- --port 5199` | Las opciones llegan al `npm run` interno del script de la raíz, no a Vite ni a NestJS. npm 12 ya no acepta opciones que no conoce | Pásalas directamente al workspace: `npm run dev --workspace apps/web-app -- --port 5199` |
| La web muestra «Falta configurar VITE_API_URL…» | No existe `apps/web-app/.env` | Copia `.env.example` como `.env` y reinicia `npm run dev:web` |
| 404 en `/api/health` | Falta el prefijo `api` o el módulo de salud no está registrado | Revisa `apps/core-service/src/configure-app.ts` y `AppModule` |
| La API responde, pero la web dice «No se pudo conectar…» | CORS o `VITE_API_URL` | Revisa que `.env` diga `http://localhost:3000/api` y abre la web en http://localhost:5173 |
| Puerto ocupado (`EADDRINUSE` o «Port 5173 is already in use») | Otra instancia sigue abierta | Ciérrala, o búscala con `lsof -i :3000` o `lsof -i :5173` y termina ese proceso |
| core-service no arranca: «HASURA_GRAPHQL_URL no es una dirección válida…» o «HASURA_TIMEOUT_MS debe ser un número entero…» | Un valor mal escrito en `apps/core-service/.env` | Corrige el valor que indica el mensaje |
| Al ingresar: «El ingreso no está configurado: falta JWT_SECRET en apps/core-service/.env.» | Falta `JWT_SECRET` en `apps/core-service/.env` | Agrégala como indica «Ingresar con las cuentas de prueba» y reinicia core-service |
| core-service no arranca: «JWT_SECRET debe tener al menos 32 caracteres…» | La clave es demasiado corta | Créala otra vez con `openssl rand -base64 32` y reinicia core-service |
| «Hiciste demasiados intentos. Espera un minuto y vuelve a intentarlo.» | Hubo 5 intentos de ingreso en un minuto con el mismo correo, desde cualquier equipo. Cuentan también los ingresos correctos | Espera un minuto. El contador vive en la memoria de core-service, así que reiniciarlo también lo borra |
| «Hay demasiados intentos de ingreso en este momento. Espera un minuto y vuelve a intentarlo.» | Hubo 30 intentos de ingreso en un minuto entre todos los correos. Cada intento calcula un hash, aunque el correo no exista, y este tope evita que alguien cambie de correo para calcular sin límite. Las sesiones abiertas no se afectan | Espera un minuto. Si se repite sin que nadie esté probando, alguien puede estar intentando ingresar: revisa en Railway las peticiones a `/api/sesion` |
| «Hay demasiadas solicitudes en este momento. Espera un minuto y vuelve a intentarlo.» | Hubo 60 renovaciones o cierres de sesión en un minuto entre todas las cuentas. Cualquier token inventado hace consultar la base, y este tope evita que un script la consulte sin límite. Al abrir la página, la web muestra «Hay demasiadas solicitudes en este momento. Espera un minuto y pulsa «Reintentar».»; la sesión no se pierde | Espera un minuto. Si se repite, revisa en Railway las peticiones a `/api/sesion/renovar` y `DELETE /api/sesion` |
| «El correo o la contraseña no coinciden.» con la contraseña correcta | La cuenta no tiene su hash, tiene el de otra cuenta, está desactivada o el correo es otro | En Neon, revisa `select correo, activo, contrasena_hash like '$argon2id$%' as contrasena_lista from usuarios;`. Si hace falta, crea otra vez el hash y guárdalo con el `update` |
| La página de ingreso, la flota o un vehículo dicen «No pudimos consultar tus datos en este momento…» | core-service no pudo consultar Hasura. Con sesión, lo consulta en cada petición, también para comprobar que la cuenta siga activa | En la terminal de core-service, la línea «Falló una consulta a Hasura:» dice el tipo de falla. `NOT_CONFIGURED`: falta `apps/core-service/.env` o una de sus variables de Hasura; créalo desde `.env.example` y reinicia. `GRAPHQL (access-denied)`: el secreto no es el correcto; cópialo otra vez desde la pestaña General del proyecto. `GRAPHQL` con otro código: Hasura rechazó la consulta, por ejemplo porque la tabla `sesiones` no está registrada. `TIMEOUT`: Hasura tardó más que `HASURA_TIMEOUT_MS`; vuelve a intentarlo y, si se repite, revisa el proyecto en Hasura Cloud o aumenta ese valor. `UNAVAILABLE`: sin internet o con `HASURA_GRAPHQL_URL` mal escrita, que debe terminar en `/v1/graphql` |
| «Algo falló en core-service. Intenta de nuevo en unos minutos.» | Un error que core-service no esperaba | En la terminal de core-service, o en Railway en los registros del despliegue, busca la línea «Error inesperado:». Dice el tipo de error y, debajo, las líneas `at …` con el archivo y la línea donde pasó. El mensaje del error no se registra, porque podría llevar datos de la solicitud |
| La web dice «El servidor está despertando» y, después de unos 30 segundos, pasa a `/ingresar?volver=…` con «No pudimos conectarnos» | core-service no respondió al abrir o recargar la web, o al cargar una página, aunque la web insistió: está detenido. Sin internet, pasa de una vez. Si core-service responde pero no pudo consultar Hasura, el aviso es «No pudimos consultar tus datos en este momento. Espera un momento y pulsa «Reintentar».» La sesión puede seguir vigente, por eso no hace falta la contraseña | Arranca core-service (`npm run dev:api`) y pulsa «Reintentar»: vuelve a la página donde estabas |
| Al guardar un formulario: «No se pudo conectar con el servidor. Vuelve a intentarlo.» | core-service se detuvo mientras llenabas el formulario. La página se queda con lo que escribiste | Arranca core-service (`npm run dev:api`) y vuelve a guardar |
| «El servidor no respondió a tiempo. Vuelve a intentarlo.» | core-service tardó más de 15 segundos en responder | Vuelve a intentarlo. Si se repite, revisa la terminal de core-service: Hasura puede estar tardando |
| Al cerrar sesión: «No pudimos cerrar tu sesión. Revisa la conexión y vuelve a intentarlo.» | core-service no respondió. La sesión sigue abierta: si recargas, continúa | Arranca core-service y pulsa otra vez «Cerrar sesión» |
| Al recargar, la web vuelve a pedir la contraseña | El navegador no guardó o no envía la cookie de renovación. Chrome, Edge y Safari la aceptan en http://localhost | Abre la web en http://localhost:5173. En las herramientas para desarrolladores, Application → Cookies debe mostrar `sesion_renovacion` |
| La web vuelve a la página de ingreso con «Tu sesión terminó. Vuelve a ingresar.» | Pasaron 7 días sin uso o 30 desde el ingreso, cerraste la sesión en otra pestaña, o core-service recibió una renovación ya usada fuera del margen de gracia de 10 segundos | Vuelve a ingresar: la web regresa a la página donde estabas y, si estabas guardando, con lo escrito |
| La web vuelve a la página de ingreso con «En otra pestaña se ingresó con otra cuenta. Vuelve a ingresar.» | La cookie de renovación es una sola para todo el navegador, y en otra pestaña ingresó otra cuenta. La web no repite la petición, para no guardar en esa cuenta lo que se escribió en esta | Vuelve a ingresar. Para usar dos cuentas a la vez, abre cada una en un navegador distinto |
| Al guardar un gasto o un documento: «Lo que enviaste antes sí se guardó y ya está en la lista…» | El envío anterior se guardó, pero la respuesta no llegó, y el formulario ya tenía otros datos | Si era una corrección, edita el registro de la lista. Si es otro registro, vuelve a guardar |

## Recorrido del navegador y revisión automática

**El recorrido** (`apps/web-app/e2e/`) abre Chromium y hace lo que haría Katerin. Comprueba:

- **El flujo principal:** ingresar, recargar sin volver a escribir la contraseña y registrar el ingreso del día del taxi.
- **El acceso:** un destino de otro sitio en `volver` lleva a «Mis vehículos», y lo escrito en una cuenta no se guarda ni aparece en otra.
- **Lo escrito se conserva:** al ir a «Administrar» categorías, al salir sin guardar y volver, al vencer la sesión y si las categorías no cargan.
- **Nada se repite ni se pisa:** si se pierde la respuesta de un gasto o de un documento, reintentar no lo repite, tampoco después de salir y volver; y editar un vehículo no devuelve una cuota que cambió en otra pestaña.
- **Las fechas:** una página abierta desde ayer propone la fecha de hoy, y un día atrasado propuesto no se cambia por hoy.
- **Los avisos y los nombres:** el día que ya tiene ingreso muestra su valor y lleva a editarlo; el nombre propuesto del documento sigue al año del vencimiento, y pedir la tecnomecánica no trae un SOAT a medias.
- **La pantalla no estorba:** la lista de gastos no se mueve mientras cargan las categorías, lo que se escribe apenas se guarda no se borra, los avisos salen junto a lo que se tocó y un error que aparece no hace perder el clic.
- **La ficha y el límite:** un particular sin inDrive muestra solo sus gastos, y si se llega al límite de solicitudes al recargar, el aviso lo dice y «Reintentar» recupera la sesión.
- **El servidor dormido:** si la primera respuesta es un 502, al abrir o con la app abierta, la web espera y sigue sola; sin internet, ofrece «Reintentar» y vuelve a la página.

Como core-service acepta 5 ingresos por minuto y por correo, una prueba nueva debe usar una cuenta ficticia con cupo o agregar otra en `hasura-falso.ts`. El recorrido no usa Neon ni los `.env`:
- enciende un Hasura falso en el puerto 8099, con el Hasura simulado de las pruebas de core-service, datos ficticios y una contraseña nueva en cada corrida;
- compila y arranca core-service desde `apps/web-app/e2e/`, una carpeta sin `.env`;
- compila la web y la sirve en el puerto 5173.

La primera vez, descarga su Chromium (unos 100 MB, en la caché de tu usuario, no en el repositorio): `npx playwright install chromium` desde `apps/web-app`. Después: `npm run test:navegador`, desde la raíz.

Si los puertos 3000, 5173 u 8099 están ocupados, por ejemplo por `npm run dev:api` o `npm run dev:web`, el recorrido se detiene sin usarlos: apaga esos servidores antes. No guarda capturas; si algo falla, deja la captura y el rastro en `apps/web-app/test-results/`, que Git no sube. Para ver el rastro: `npx playwright show-trace <archivo>.zip` desde `apps/web-app`.

**La revisión automática** (`.github/workflows/revision.yml`) corre en GitHub en cada push a `main` y en cada pull request: instala con `npm ci`, y corre el lint, los tipos, las pruebas unitarias, las e2e de core-service, la compilación y el recorrido del navegador. En paralelo, otro trabajo aplica las migraciones en un PostgreSQL 18 vacío y corre `infra/hasura/prueba-reglas.sql`, que comprueba que la base rechace cada regla con el nombre que espera core-service. No usa secretos. Si el recorrido falla, su captura y su rastro quedan 7 días en la pestaña **Actions** de GitHub, en la corrida que falló.

Para correr esa prueba en tu equipo, en una base vacía y con un usuario administrador: aplica cada `up.sql` en orden y después `psql -v ON_ERROR_STOP=1 -f infra/hasura/prueba-reglas.sql`. Termina con «Las reglas de la base rechazaron los 17 casos con el nombre que espera core-service.» Nunca la corras en Neon: crea datos de prueba.

## Conectar core-service con Hasura

core-service consulta la base de datos de Neon a través de Hasura Cloud, con el secreto de administración. La web-app nunca habla con Hasura ni conoce ese secreto: solo habla con core-service.

1. Crea el archivo de entorno de core-service: `cp apps/core-service/.env.example apps/core-service/.env`.
2. En [Hasura Cloud](https://cloud.hasura.io/projects), entra a `cv-desarrollo`, el proyecto de desarrollo, **nunca al de producción** (ver «Desarrollo y producción, separados»). En la pestaña **General** copia **GraphQL API** en `HASURA_GRAPHQL_URL` y **Admin Secret** en `HASURA_ADMIN_SECRET`. Si el secreto tiene espacios o `#`, escríbelo entre comillas dobles.
3. Arranca core-service: `npm run dev:api`.
4. Comprueba la conexión ingresando en la web, como explica «Ingresar con las cuentas de prueba»: el ingreso busca la cuenta en la base a través de Hasura. Si algo falla, la página de ingreso dice «No pudimos consultar tus datos en este momento…», y la terminal de core-service muestra el tipo de falla (ver «Solución de problemas»).

Si la conexión funciona, después de ingresar verás tu flota en «Mis vehículos». Si Hasura falla, core-service responde 503 `SERVICIO_NO_DISPONIBLE`, y la causa queda en su terminal (ver «Solución de problemas»). La respuesta completa está en la [API de core-service](api-core-service.md).

### Desarrollo y producción, separados

Cada ambiente tiene su propio proyecto de Hasura y de Neon:

| Ambiente | Proyecto de Hasura | Proyecto de Neon | Dónde está su secreto |
|---|---|---|---|
| Desarrollo | `cv-desarrollo` | `vehicle-control-app-web` | `apps/core-service/.env` |
| Producción | `vehicle-control-app` | `control-vehicular-produccion` | Variables de Railway |

Los nombres engañan: `vehicle-control-app` es el de producción, y la rama principal se llama `production` en los dos proyectos de Neon. Para ver a qué ambiente apunta tu equipo sin mostrar el secreto, ejecuta `grep '^HASURA_GRAPHQL_URL' apps/core-service/.env`: debe decir `cv-desarrollo`. Otra señal: `titular.prueba@example.com`, la cuenta de demostración, solo existe en producción, así que en `localhost` no debe poder ingresar.

**Dónde se cambia la dirección de Hasura:** en `HASURA_GRAPHQL_URL`, dentro de `apps/core-service/.env`. Después de cambiarla, reinicia core-service. En el mismo archivo están el secreto y `HASURA_TIMEOUT_MS`, el tiempo máximo que core-service espera a Hasura (5000 ms si no se indica).

**El secreto da acceso total a la base.** No lo pegues en el código, en una variable `VITE_` ni en un mensaje. El `.env` no se sube al repositorio.

### Reconstruir la base de datos y Hasura en un proyecto nuevo

`infra/hasura/` guarda lo necesario, con la estructura de carpetas de la CLI de Hasura. No hace falta instalar la CLI:

| Archivo | Qué contiene |
|---|---|
| `migrations/default/1794872424463_modelo_inicial/up.sql` | Crea las seis tablas |
| `migrations/default/1794872424463_modelo_inicial/down.sql` | Las borra, con sus datos; solo para bases de prueba |
| `migrations/default/1795392786279_sesiones/up.sql` y `down.sql` | Crea la tabla `sesiones`, donde core-service guarda las renovaciones de cada ingreso, y la borra |
| `migrations/default/1796129473326_reglas_concurrencia/up.sql` y `down.sql` | Agrega las reglas que la base revisa al guardar (un vehículo desactivado no recibe registros y un ingreso corresponde al tipo de su vehículo), y las quita. No cambia tablas, datos ni la metadata |
| `migrations/default/1798214400000_ahorro_prima/up.sql` y `down.sql` | Agrega la marca de la categoría del ahorro y el enlace del gasto con su ingreso, y los quita sin borrar gastos. Pide volver a importar la metadata, y va antes de publicar el core-service que la usa |
| `seeds/default/datos_ficticios.sql` | Datos de prueba ficticios: el taxi XYZ789 con un ingreso, un gasto y su SOAT |
| `seeds/default/segunda_cuenta_prueba.sql` | Una segunda cuenta ficticia con el particular KLM456, para comprobar que una cuenta no ve los datos de otra |
| `metadata/metadata.json` | Configuración de Hasura: las tablas que publica y sus relaciones |

Lo que no está en el repositorio, porque son claves, es la cadena de conexión de la base, el secreto de Hasura, `JWT_SECRET` y la contraseña de cada cuenta de prueba (con su hash); las dos últimas se crean como explica «Ingresar con las cuentas de prueba».

1. **Base de datos.** En Neon, crea una base vacía; para un ensayo sirve una rama nueva (Branches → New branch) con una base nueva dentro, que se borra al terminar. En su editor SQL, elige arriba esa rama y esa base, y fíjate en ellas antes de cada consulta: es fácil consultar la base de siempre sin darse cuenta. Ejecuta los cuatro `up.sql`, en el orden de sus carpetas, y después `datos_ficticios.sql` y `segunda_cuenta_prueba.sql`. Si prefieres psql, usa `psql "<cadena de conexión>" -v ON_ERROR_STOP=1 --single-transaction -f <archivo>` con cada uno, en ese orden. Carga los datos de prueba solo en una base nueva: la base actual ya tiene su propio caso ficticio. Al terminar deben quedar siete tablas y cinco reglas (*triggers*: avisos que hacen que la base revise los datos al guardar; usan tres funciones). Para comprobarlo, en la misma base: `select current_database() as base, (select count(*) from information_schema.tables where table_schema = 'public') as tablas, (select count(distinct trigger_name) from information_schema.triggers where trigger_schema = 'public') as reglas;`. `base` debe mostrar el nombre de la base nueva: la base de siempre, y su copia en cada rama nueva, también dan 7 y 5.
2. **Proyecto de Hasura.** Crea un proyecto en Hasura Cloud y, en **Env vars**, agrega `PG_DATABASE_URL` con la cadena de conexión de esa base. La cadena se copia con el botón **Connect** de Neon, eligiendo esa base; en el ensayo del 3 de diciembre de 2026 la copié sin *pooling*, según mi captura de ese diálogo (la opción de Neon que reparte las conexiones). No está comprobado cuál de las dos usa el proyecto de siempre. El nombre no está entre las sugerencias de Hasura: escríbelo a mano en **Key** y elige crearlo. La metadata usa ese nombre para conectarse. Antes de seguir, comprueba que `PG_DATABASE_URL` aparezca en la lista de Env vars: si no quedó guardada, la importación falla con «environment variable 'PG_DATABASE_URL' not found».
3. **Metadata.** En la consola del proyecto, entra a Settings → Metadata Actions → Import metadata y elige `infra/hasura/metadata/metadata.json`. Revisa en Settings → Metadata Status que no haya inconsistencias, y en Data que la base `default` tenga las siete tablas registradas. El aviso de que las tablas son solo para el administrador es el esperado: la metadata no da permisos a ningún rol.
4. **Comprobación.** Guarda la contraseña de `titular.prueba@example.com` como se explica en «Ingresar con las cuentas de prueba», con el editor SQL en la rama y la base nuevas: en la base de siempre cambiaría la contraseña de tu cuenta de prueba. Si `JWT_SECRET` falta o está vacía en tu `.env`, borra la línea vacía y créala como en el paso 3 de ese apartado; esa clave se queda al terminar. En `apps/core-service/.env`, pon `#` al comienzo de `HASURA_GRAPHQL_URL` y `HASURA_ADMIN_SECRET` para conservarlas, y agrega debajo esas dos variables con la dirección GraphQL y el secreto del proyecto nuevo; `HASURA_TIMEOUT_MS` se deja igual. Antes de reiniciar core-service, pulsa «Cerrar sesión» en la web: con la misma `JWT_SECRET`, una pestaña abierta seguiría entrando sin contraseña y la comprobación no probaría nada. Reinicia core-service, arranca la web e ingresa con esa cuenta: debe aparecer XYZ789, y no KLM456, que es de la segunda cuenta. Registra algo para comprobar que también guarda.
5. **Al terminar.** Pulsa «Cerrar sesión» en la web. Si fue un ensayo, borra del `.env` las dos variables de Hasura que agregaste (no `JWT_SECRET`), quita los `#` de las originales y reinicia core-service; después borra el proyecto de Hasura (Settings → General → Delete Project) y la rama de Neon, revisando bien el nombre de cada uno. Si el proyecto nuevo reemplaza al de siempre, borra en cambio las dos líneas con `#` y crea una `JWT_SECRET` nueva, para que no sirvan las sesiones del entorno anterior. Ten en cuenta que la base nueva empieza solo con los datos de prueba y lo que registraste en el paso 4: los registros de la base de siempre no pasan a ella, y cómo pasarlos está por definir.

El 20 de noviembre de 2026 seguí una versión anterior de estos pasos en una base y un proyecto nuevos, y funcionaron; entonces la comprobación era abrir `GET /api/health/hasura`, que todavía no exigía sesión y se retiró en la sesión 10, sin guardar un hash ni ingresar. Al terminar borré la base y el proyecto, aunque los pasos de entonces no lo decían. El detalle está en la evidencia de sesión 7. La migración de `sesiones` y la segunda cuenta se probaron en un PostgreSQL temporal (evidencia de sesión 9); la metadata con `sesiones` se importó en un proyecto nuevo el 3 de diciembre de 2026, cuando seguí, paso a paso con Claude Code, una versión anterior de estos pasos en una rama nueva de Neon con las tres migraciones; la app ingresó, consultó y guardó (evidencia de sesión 20). Esta versión se escribió a partir de ese ensayo y se ajustó el 4 de diciembre, después de tres revisiones de código. Ese día Claude Code ejecutó sus dos consultas de comprobación en un PostgreSQL temporal, no en Neon: la de las tablas dio 7 y 5; la del hash dio `false` en las dos cuentas, que en los datos de prueba no tienen contraseña, así que su resultado `true` no se ha visto. La migración de reglas se probó en un PostgreSQL temporal, con dos transacciones a la vez (evidencia de sesión 18). En la base actual de Neon basta con ejecutar su `up.sql` en el editor SQL, porque no cambia tablas ni la metadata.

## Ingresar con las cuentas de prueba

La web-app pide correo y contraseña. core-service busca la cuenta en la base a través de Hasura, revisa la contraseña y abre la sesión. No hay registro propio: las cuentas de prueba se crean con SQL, y su contraseña, con un script. Las contraseñas no se guardan en el repositorio; la base solo guarda su hash (una huella de la contraseña que no permite recuperarla).

**Antes de empezar:** core-service debe estar conectado con Hasura (ver «Conectar core-service con Hasura»), y la base debe tener la tabla `sesiones`, de la migración `1795392786279_sesiones`, registrada en Hasura. La metadata del repositorio ya la incluye.

1. **Contraseña de cada cuenta.** Ejecuta `npm run contrasena --workspace apps/core-service`. Pide la contraseña dos veces sin mostrarla, exige al menos 12 caracteres e imprime solo el hash, que empieza con `$argon2id$`. Guarda la contraseña en tu gestor de contraseñas: el hash no sirve para entrar.
2. **Hash en la base.** En el SQL Editor de Neon, consulta los correos con `select id, nombre, correo, activo from usuarios;` y guarda el hash de cada cuenta:

   ```sql
   update usuarios set contrasena_hash = '<hash>' where correo = '<correo de la cuenta>';
   ```

   Pega el hash entre las comillas, en lugar de `<hash>`. Para comprobar que quedó bien sin mostrarlo, `select correo, activo, contrasena_hash like '$argon2id$%' as contrasena_lista from usuarios;` debe dar `true` en `contrasena_lista` en cada cuenta a la que le guardaste el hash. Solo revisa el comienzo: un hash cortado al pegarlo también da `true`, y lo que confirma la contraseña es ingresar.

   La segunda cuenta ficticia, `segunda.prueba@example.com`, se crea con `infra/hasura/seeds/default/segunda_cuenta_prueba.sql`.
3. **Clave para firmar las sesiones.** Agrega `JWT_SECRET` a `apps/core-service/.env` sin verla en pantalla:

   ```sh
   printf '\nJWT_SECRET=%s\n' "$(openssl rand -base64 32)" >> apps/core-service/.env
   ```

   Debe tener al menos 32 caracteres. Si algún día la cambias, la web-app renueva la sesión sola y no hace falta volver a ingresar.
4. **Ingresar.** Reinicia core-service (`npm run dev:api`), arranca la web (`npm run dev:web`) y abre http://localhost:5173. Ingresa con el correo y la contraseña de una cuenta: verás un saludo según la hora («Buenos días», por ejemplo) con su nombre, y la página «Mis vehículos», con los vehículos de esa cuenta.

Cómo se comporta la sesión, qué permite cada ruta y qué errores responde core-service está en la [API de core-service](api-core-service.md).

## Publicar en Railway y Vercel

La app publicada está en https://vehicle-control-flax.vercel.app. La web vive en Vercel y core-service en Railway; los dos consultan una base de Neon y un proyecto de Hasura Cloud de producción, aparte de los de desarrollo (los nombres están en «Desarrollo y producción, separados»). Vercel reenvía `/api` a core-service (`apps/web-app/vercel.json`): para el navegador, la web y la API son un solo sitio, y así guarda la cookie de renovación, también en Safari. La publiqué y comprobé el 8 de diciembre de 2026 con la cuenta de demostración (evidencia de sesión 22).

**Publicar un cambio.** Cada push a `main` publica solo: Vercel compila la web, y Railway despliega core-service cuando cambian `apps/core-service/`, `package.json`, `package-lock.json` o `.node-version`, después de que pase la revisión de GitHub. Como `main` es la app que usa la gente, antes de subir corre `npm run check`, la compilación, las e2e y el recorrido del navegador. Hay cuatro cosas que no se publican solas:
- **Una variable que cambia.** En Railway, pulsa **Deploy** después de cambiarla. En Vercel, vuelve a publicar (**Redeploy**): `VITE_API_URL` queda fija al compilar.
- **El secreto de Hasura.** Se cambia en `HASURA_GRAPHQL_ADMIN_SECRET`, en Env vars del proyecto de producción, y enseguida en `HASURA_ADMIN_SECRET` de Railway, con **Deploy**. Entre los dos cambios la app no puede consultar datos.
- **Una migración.** Ejecuta su `up.sql` en el SQL Editor de Neon del proyecto `control-vehicular-produccion`, y si cambia la metadata, impórtala en el Hasura de producción, **antes** de subir el código que la necesita.
- **La dirección de Railway.** Está escrita en `vercel.json`; si cambia, hay que cambiarla ahí.

**Configuración.** Los valores secretos solo están en las variables de Railway y en mi gestor de contraseñas.

| Dónde | Qué |
|---|---|
| Railway, servicio `core-service` | Root Directory vacío (la raíz del repositorio); build `npm run build --workspace apps/core-service`; start `npm run start:prod --workspace apps/core-service`; Watch Paths `/apps/core-service/**`, `/package.json`, `/package-lock.json` y `/.node-version`; healthcheck `/api/health`; «Wait for CI» activado; región US East |
| Railway, variables | `NODE_ENV=production`, `HASURA_GRAPHQL_URL`, `HASURA_ADMIN_SECRET`, `HASURA_TIMEOUT_MS=5000`, `JWT_SECRET` (propia de producción) y `WEB_APP_ORIGIN=https://vehicle-control-flax.vercel.app`, sin barra al final. Con `NODE_ENV=production`, core-service no arranca si falta una de las demás ni si `HASURA_GRAPHQL_URL` o `WEB_APP_ORIGIN` no empiezan por `https://` |
| Vercel, proyecto `vehicle-control` | Importado con «Import single project» en `apps/web-app`: Root Directory `apps/web-app`, preset Vite y los comandos que propone. Variable `VITE_API_URL=/api`. Las cabeceras de seguridad están en `vercel.json`, con la que deja guardados los archivos de `/assets/`: el navegador los usa de una vez y los revisa por detrás. No se guardan para siempre porque Vercel pone la misma cabecera en los que no existen, y ese error quedaría guardado; `npm run dev` y el recorrido del navegador no las usan, así que un cambio en ellas se comprueba en la app publicada |
| GitHub | Railway y Vercel tienen acceso solo a este repositorio |

**Volver a una versión anterior.** Si un cambio publicado falla, en Vercel abre **Deployments**, elige el despliegue anterior y usa **Instant Rollback**; en Railway, en **Deployments** de core-service, abre el menú ⋮ del despliegue anterior y vuelve a desplegarlo. Después corrige en el código y sube el arreglo. Estos dos pasos no se han ensayado.

**Respaldo y restauración.** En Neon, **Backup & Restore** del proyecto `control-vehicular-produccion` guarda copias manuales: el plan gratuito permite una, así que para hacer otra se borra la anterior. La renuevo cada semana, y antes de cambiar la base: primero creo en **Branches** una rama desde `production` que venza en 7 días; después vuelvo a la rama `production`, borro la copia vieja y creo la nueva. Así nunca falta un respaldo. Para recuperar, **Restore → Multi-step restore** crea una rama con la copia sin tocar `production`; revísala en el SQL Editor (elige la rama arriba a la izquierda) y, si está bien, finaliza la restauración para que reemplace a `production`. **One-step restore** lo hace de una vez y guarda la base anterior como `production (old)`. Neon también guarda la historia de las últimas 6 horas, que se restaura desde la misma página. Quien recupera soy yo, desde la consola de Neon. Lo ensayé el 8 de diciembre de 2026 con Multi-step restore, sin finalizar.

**Sesiones viejas.** Cada renovación de la sesión agrega una fila a `sesiones` y anula la anterior, y nada las borra. Con el uso de la primera versión son pocas filas al día, así que no hay limpieza automática. Si algún día conviene limpiar, en el SQL Editor de Neon se borran las de los ingresos que ya no pueden renovarse, porque pasaron su límite de 30 días:

```sql
delete from sesiones where familia_vence_en < now() - interval '1 day';
```

**Costos** (revisados el 8 de diciembre de 2026, todos en plan gratuito):

| Servicio | Plan | Para tener en cuenta |
|---|---|---|
| Railway | Prueba: 5 dólares de crédito, una sola vez, o 30 días | Vence hacia el 6 de enero de 2027: antes hay que pasar al plan Free (0 dólares, 5 dólares de uso al mes, el servicio puede dormirse sin uso) o a Hobby (5 dólares al mes). Si no, Railway apaga core-service |
| Vercel | Hobby | Para uso personal, no comercial |
| Neon | Free | 1 GB de almacenamiento y una copia manual; la base se apaga sin uso y la primera consulta tarda un poco más |
| Hasura Cloud | Free | Hasta 3 proyectos, 100 MB de datos y 3 millones de peticiones al mes |

**Cuentas.** GitHub y Vercel tienen verificación en dos pasos; a Railway entro con GitHub, y a Neon y Hasura Cloud con Google, que también la tiene.

## Vehículos en la web

Desde la sesión 10, la titular maneja sus vehículos en la web-app, y core-service los guarda en la base a través de Hasura. Las pantallas siguen la evidencia de sesión 3 (08 a 12, 27 y 28). Desde la sesión 12 registra los ingresos de cada vehículo, y desde la sesión 13 los edita, los elimina y los filtra por mes. Desde la sesión 15 hace lo mismo con los gastos, administra sus categorías y ve los totales del mes en el detalle. Desde la sesión 16 registra, edita y elimina el SOAT y la tecnomecánica de cada vehículo, sin archivo, ve cómo están en el detalle y ve en «Mis vehículos» los documentos vencidos o que vencen en los próximos 15 días.

| Dirección | Qué muestra |
|---|---|
| `/vehiculos` | «Mis vehículos»: el saludo, los conteos de vehículos activos, los documentos por renovar (vencidos o que vencen en 15 días o menos; cada aviso lleva a los documentos de su vehículo, con el tipo ya escogido para renovar), una tarjeta por vehículo y «Agregar vehículo». Es el inicio: `/` lleva aquí. Una dirección desconocida muestra «No encontramos esa página.», con el camino de vuelta |
| `/vehiculos/nuevo` | El formulario para agregar un taxi o un particular |
| `/vehiculos/:id` | El detalle: sus datos, la cuota en pesos, cómo están su SOAT y su tecnomecánica, cuántos registros tiene, los totales del mes actual (ingresos, gastos y neto; si el mes todavía no tiene registros, los del anterior; con flechas para ver otros meses; un particular sin inDrive y sin ingresos guardados muestra solo los gastos), «Editar», y «Desactivar», «Activar» o «Eliminar» según su estado |
| `/vehiculos/:id/editar` | El mismo formulario, con los datos guardados |
| `/vehiculos/:id/ingresos` | Los ingresos del vehículo: el formulario para registrar uno (si el vehículo está activo y recibe ingresos) y la lista filtrada por mes, con su total. El mes va en la dirección (`?mes=2026-11` o `?mes=todos`); sin él, abre el mes actual |
| `/ingresos/:id/editar` | El formulario de un ingreso guardado. Al guardar o cancelar, vuelve a la lista en el mes del ingreso |
| `/vehiculos/:id/gastos` | Los gastos del vehículo: el formulario para registrar uno (si el vehículo está activo), con las categorías activas, y la lista filtrada por mes, con su total. El mes va en la dirección, como en los ingresos |
| `/gastos/:id/editar` | El formulario de un gasto guardado. Ofrece su categoría aunque esté desactivada. Al guardar o cancelar, vuelve a la lista en el mes del gasto |
| `/gastos/categorias` | Las categorías de gasto: agregar, renombrar, desactivar y volver a activar. Se abre desde «Administrar» en el formulario del gasto, y «Volver» regresa allí. En el formulario, «Nueva categoría» crea una sin salir del gasto |
| `/vehiculos/:id/documentos` | Los documentos del vehículo: el formulario para registrar un SOAT o una tecnomecánica (si el vehículo está activo) y todos sus documentos, agrupados por tipo, con su estado; arriba va el tipo cuyo documento actual vence primero. Los estados son «Vigente», «Por vencer», «Vencido» y «Renovado». Sin filtro por mes |
| `/documentos/:id/editar` | El formulario de un documento guardado. Al guardar o cancelar, vuelve a los documentos de su vehículo |

**Cómo probarlo:**

1. **Sin Neon:** `npm run test:e2e` recorre el CRUD con un Hasura simulado: crear, listar, ver, editar, desactivar, volver a activar y eliminar; campos reservados; la otra cuenta; placa repetida; tipo incoherente; editar con ingresos y eliminar con registros.
2. **En la web, con Neon:** con core-service conectado (ver «Conectar core-service con Hasura»), ingresa y pulsa «Agregar vehículo». Crea un vehículo de prueba, ábrelo, edítalo y recarga la página: los cambios deben seguir. Al terminar, elimínalo desde su detalle para dejar la base como estaba.
3. **Desactivar en Neon:** si desactivas un vehículo para probar, vuelve a activarlo con «Activar» en su detalle.
4. **Ingresos en Neon:** para probar editar y eliminar, registra primero un ingreso nuevo y úsalo a él. Así no cambias el ingreso de los datos ficticios.
5. **Gastos en Neon:** igual que con los ingresos, registra un gasto nuevo y úsalo para editar y eliminar. Una categoría creada no se puede borrar, solo desactivar: decide su nombre antes de crearla.
6. **Documentos en Neon:** registra un documento nuevo (por ejemplo, una tecnomecánica de XYZ789 que venza en pocos días) y úsalo para editar y eliminar, sin tocar el «SOAT de ejemplo». Si vence en 15 días o menos, debe salir en «Documentos por renovar» de «Mis vehículos», y su estado, en la tarjeta «Documentos» del detalle. Un SOAT nuevo con un vencimiento posterior deja al anterior como «Renovado»: si lo pruebas, elimina después el nuevo.

## Guía visual (solo en desarrollo)

Desde la sesión 14, la web-app usa el estilo «Bitácora de ruta»: tinta, papel y amarillo de ruta, en modo claro u oscuro, con la letra Saira desde la sesión 17 (antes, Barlow) y las imágenes de la sección «Marca e imágenes». La letra va dentro de la web-app con `@fontsource/saira`, así que no depende de internet. El amarillo solo rellena: el botón principal, la línea de ruta y los marcadores. Nunca va como texto ni como borde, porque sobre el papel claro no se lee. La guía visual reúne los colores y las piezas en una página, para revisarlos y mejorarlos antes de construir las pantallas.

1. Arranca la web: `npm run dev:web`. La guía no necesita core-service.
2. Abre http://localhost:5173/guia-visual.html.
3. Para ver el otro modo, usa el botón del sol o la luna en el encabezado.

- **Qué muestra:**
  - la marca: los carros sobre la vía y el ícono a 16, 32 y 48 px sobre el papel claro y el oscuro;
  - una tabla con cada color en los dos modos y su contraste, y la tipografía;
  - las piezas: la placa, las cifras alineadas y la bitácora;
  - botones, etiquetas, una tarjeta con título, el estado vacío, mensajes, campos de formulario y una tarjeta de vehículo de ejemplo.
- **Datos ficticios.** El taxi XYZ789 es el de los datos de prueba de `infra/hasura`. La guía no es una pantalla de la aplicación.
- **Solo en desarrollo.** `npm run build` compila solo `index.html`, así que la guía no queda en `apps/web-app/dist`.
- **Dónde está el código:**
  - el tema, en `apps/web-app/src/theme/`;
  - los componentes, en `src/components/`: entre ellos `Placa`, `Cifra`, `Bahia` y `Bitacora`;
  - la guía, en `guia-visual.html` y `src/guia/`.

### Marca e imágenes

Están en `apps/web-app/src/assets/marca/`:
- **`imagenes.ts`** reúne las imágenes con su tamaño y su proporción. Úsalo en lugar de importar los archivos sueltos.
- **`particular-200.webp` y `taxi-200.webp`, con `particular-400.webp` y `taxi-400.webp`:** el sedán y el taxi separados de la franja del ingreso, desde la sesión 17. Cada uno se ve a 132 px en el celular y a 200 px desde 600 px; el navegador elige el tamaño con `srcSet` y `sizes`. Hasta la sesión 16 la franja usaba una sola imagen con los dos carros juntos (`bienvenida-600.webp` y `bienvenida-900.webp`).
- **`taxi-` y `particular-` de 276, 340 y 510 px:** un carro por tipo, para la bahía. Se ve a 155 px en las tarjetas de «Mis vehículos» y a 170 px en la ficha del detalle. El navegador elige la versión según el tamaño y la densidad de la pantalla: en un celular de 3×, la de 510 px.
- **`icono.svg`:** el ícono de la pestaña y del encabezado desde la sesión 14 (la opción B de la maqueta): el carro de lado sobre la línea de ruta, en un cuadro de tinta. A 16 px pierde las ventanas. En modo oscuro lleva un borde fino gris para no perderse en el fondo (sesión 17): el borde está dentro del mismo archivo y sigue el modo de la página que lo muestra, así que el encabezado sigue el botón de modo y la pestaña, el tema del navegador. En la guía visual, cada muestra de papel tiene su propio modo para enseñarlo bien.

En `apps/web-app/public/` están los archivos que se piden por su nombre desde fuera del código, desde la sesión 34:
- **`manifest.webmanifest`**, con `icono-192.png`, `icono-512.png` e `icono-mascara-512.png` (el que Android recorta): permiten instalar la app en el computador. El ícono es la placa «CVH 001», que generé con IA; el original y `componer.py` están en `Asesor_Técnico/Sesión_27/icono-inicio/`. El aviso de la página de ingreso está en `src/features/auth/` (`AvisoInstalar.tsx` e `instalar.ts`).
- **`manifest-android.webmanifest`**, con los tres `icono-android-*.png`: el que `index.html` pone en Android. El ícono es el carrito de carga sobre la tinta, porque Android lo muestra quieto al abrir la app, y `CargandoSesion.tsx` lo pone a andar en el mismo lugar. Su `name` es un espacio invisible para que Android no lo escriba en esa pantalla; el nombre que se ve debajo del ícono es `short_name`. Los íconos los hace `componer.mjs`, en `Asesor_Técnico/Sesión_34/icono-carrito/`: si cambia el dibujo de `CarroEnRuta`, se vuelven a hacer.
- **`vista-previa.png`** (1200 × 630): la imagen que muestra WhatsApp al mandar el enlace. La hace `imagen-enlace.mjs`, en `Asesor_Técnico/Sesión_34/maqueta-acceso-directo/`. Sus datos están en `index.html`, con el dominio completo: si cambia el dominio, se cambian ahí.

Desde la sesión 17, la pantalla de bienvenida (el ingreso y «Comprobando tu sesión…») tiene además dos piezas que no son archivos de imagen, sino dibujos dentro del código, en `apps/web-app/src/components/layout/`:
- **`MapaDeRuta.tsx`:** las curvas de nivel del fondo, en el color del texto y casi transparentes. Se dibujan una vez al abrir la página y quedan quietas si el equipo pide reducir el movimiento.
- **`FirmaAlPie.tsx`:** mi firma al pie, adaptada de mi proyecto Artify, con sus íconos del corazón y de derechos de autor.

Las imágenes del sedán y el taxi las generé con IA (ChatGPT y Gemini) y no llevan logos ni nombres de fabricantes. Los originales y el script que prepara las WebP (`procesar-imagenes.py`) están fuera del repositorio, en `Asesor_Técnico/Sesión_11/imagenes-ia/`. Las versiones de 276 px las prepara `procesar-276.py`, en `Asesor_Técnico/Sesión_14/imagenes-bahia/`; las de 340 y 510 px, `procesar-340-510.py`, en `Asesor_Técnico/Sesión_20/imagenes-bahia/`, y las de 200 y 400 px de la bienvenida, `procesar.py`, en `Asesor_Técnico/Sesión_17/imagenes-bienvenida/`. El ícono sale de la maqueta «Bitácora de ruta», en `Asesor_Técnico/Sesión_14/maqueta-bitacora-de-ruta/project/img/icono-b.svg`. Las evidencias de las sesiones 11, 14 y 17 explican cómo se hicieron.

**Etiquetas de los campos.** El tema deja la etiqueta de cada campo fija encima de su casilla. No pases `slotProps.inputLabel.shrink` en un `TextField`: volvería a abrir el hueco del borde, aunque la etiqueta no esté allí. Un campo con `required` muestra un asterisco en la etiqueta. En el ingreso, donde los dos campos son obligatorios, se quita con `slotProps.inputLabel.required: false`: el campo sigue marcado como obligatorio para el lector de pantalla.

## Versiones y referencias

El monorepo se ejecuta con Node 24 LTS. Lo comprobé con Node 24.22.2, npm 12.2.3 y NestJS 12.6.3 (sesión 25). Las dos apps usan versiones distintas de TypeScript a propósito: la web, la 7, que es la estable recomendada; core-service, la 6, porque `@nestjs/cli`, que compila core-service, exige `~6.0.2`. Cuando una versión nueva del CLI acepte la 7, se puede unificar (sesión 24). Hasta el 19 de noviembre de 2026 usé npm 11.19.1. El 19 de noviembre de 2026, Hasura Cloud estaba en la versión v2.51.8-cloud.2 y Neon usaba PostgreSQL 18.7. Esos dos servicios actualizan sus versiones por su cuenta.

El modelo de datos está cargado en PostgreSQL en Neon, y Hasura Cloud lo expone. core-service se conecta a Hasura con su cliente interno: desde la sesión 9, para el ingreso y la sesión, desde la sesión 10, para leer y guardar vehículos, desde las sesiones 12 y 13, para los ingresos, desde la sesión 15, para los gastos y las categorías, y desde la sesión 16, para los documentos. La validación de los datos que llegan a core-service usa class-validator y class-transformer, y `@nestjs/mapped-types` para que editar reutilice las reglas de crear.

## Revisar el orden del repositorio

Al cerrar una sesión, o cuando se dude de si algo sigue en uso, estos comandos dan el estado real. Se ejecutan desde la raíz del repositorio. El peso se mide con `git ls-tree` sobre lo confirmado, en bytes; `du` cuenta bloques de disco y los archivos sin confirmar, y da cifras mayores.

Los comandos están escritos para zsh o bash. En fish, que no los entiende, primero escribe `bash`, pega los comandos y sal con `exit`.

```sh
# Peso de lo confirmado
git ls-tree -r -l HEAD | awk '{s+=$4} END {printf "%.1f MB\n", s/1e6}'

# Peso por carpeta
for d in docs apps infra; do
  git ls-tree -r -l HEAD -- "$d" | awk -v d="$d" '{s+=$4} END {printf "%s: %.2f MB\n", d, s/1e6}'
done

# Archivos de la web sin importadores: busca «/Nombre.tsx'», para no confundir Placa con OtraPlaca
for f in $(find apps/web-app/src \( -name '*.ts' -o -name '*.tsx' \) ! -name '*.d.ts' ! -name '*.spec.ts'); do
  n=$(basename "$f" | sed -E 's/\.tsx?$//')
  grep -rqE --include='*.ts' --include='*.tsx' "/$n\.tsx?'" apps/web-app/src || echo "$f"
done
```

Un archivo sin importadores no se borra sin más: primero se avisa, como pide AGENTS.md, y después se retira. No cuentan las entradas de la app (`main.tsx`, `guia/main.tsx`), las declaraciones de tipos (`.d.ts`), las pruebas (`*.spec.ts`, que el comando ya salta) ni los scripts que se ejecutan con `npm run`.
