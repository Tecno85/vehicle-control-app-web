# Evidencia de sesión 22: despliegue

| Proyecto | Integrantes y versión |
|---|---|
| VehicleControlApp Web · DazaDev | Ivan Dario Madrid Daza, trabajo individual. Versión 1.0 del 8 de diciembre de 2026. Cerrada el 8 de diciembre de 2026. |

**Por qué hago este trabajo.** Es la semana 11 de la cartilla, «Validación, despliegue y operación». El 7 de diciembre de 2026 el instructor me indicó cómo publicar la app:
- core-service en Railway, con la cuenta gratuita, conectado a GitHub y con sus variables de entorno;
- la web en Vercel, también con sus variables;
- y la dirección que genera Vercel, en las variables de Railway.

Le pedí a Claude Code analizar el proceso y guiarme paso a paso.

**Lo que encontró Claude Code antes de empezar.**
- **La cookie de la sesión.** La cookie que mantiene la sesión al recargar (`sesion_renovacion`) solo se guarda si la web y core-service están en el mismo sitio. `…vercel.app` y `…railway.app` son sitios distintos, así que cada recarga pediría la contraseña. Aflojar la cookie no sirve en Safari ni en el iPhone, que la bloquean.
- **Lo que hay que preparar en core-service:**
  - core-service escucha siempre en el puerto 3000, y Railway asigna el suyo;
  - la dirección de la web está escrita en el código (`http://localhost:5173`);
  - el límite de intentos de ingreso necesita saber que hay proxies delante (A12);
  - sin `JWT_SECRET`, core-service arranca y dice que está bien aunque el ingreso falle (A13).

**Mis decisiones del 7 de diciembre de 2026**, después de la propuesta de Claude Code:
- **Vercel reenvía `/api` a Railway.** El navegador ve un solo sitio, así que la cookie sigue igual de protegida. Se mantiene lo que indicó el instructor: core-service en Railway, la web en Vercel y la dirección de Vercel en las variables de Railway.
- **Una base y un Hasura de producción desde el inicio**, separados de los de desarrollo: un proyecto nuevo de Neon y uno de Hasura Cloud, con la cuenta real de Katerin.
- **La cuenta de demostración** para el instructor es la que ya existe, `titular.prueba@example.com`, con los datos ficticios del taxi XYZ789. En producción lleva una contraseña nueva, distinta de la de desarrollo: su correo es público en el repositorio.

**Mis decisiones del 8 de diciembre de 2026:**
- **El límite de intentos de ingreso cuenta por correo:** 5 intentos por minuto para cada correo, vengan de donde vengan. Cambia la regla de la sesión 9 («desde cada dirección»), porque publicada core-service no puede saber la dirección de cada persona: Railway la reemplaza, y detrás de Vercel llegaría la de Vercel. Acepté el costo: si alguien prueba contraseñas con el correo de Katerin, ella también espera un minuto.
- **Crear la cuenta de Katerin con ella presente**, para que escribiera su propia contraseña sin que yo la viera.

**Lo que probé yo.** Todos los pasos en Neon, Hasura Cloud, Railway, Vercel y GitHub, y la app en la dirección pública: en Chrome, Safari y el celular, guardar y eliminar, el límite de intentos desde el celular, el ensayo de restauración y la validación con Katerin (sección 1). La app quedó publicada en https://vehicle-control-flax.vercel.app.

**Autoría.** Escribo en primera persona lo que decidí, aprobé, pedí hacer o probé. Claude Code (Claude Opus 5.5) redactó esta evidencia, el plan, los scripts SQL y los documentos, y ejecutó los cambios de código, las capturas y las comprobaciones, incluidas las de `curl` contra la dirección pública. Los pasos en Railway, Vercel, Neon y Hasura Cloud los hago yo, porque usan mis cuentas y mis secretos, que no pasan por el chat.

## 1. Registro de trabajo real

| Fecha real | Trabajo realizado | Comprobación o resultado | Archivos |
|---|---|---|---|
| 7 dic 2026 | Le conté a Claude Code la indicación del instructor y le pedí analizar el proceso y guiarme. Claude Code revisó el código y la semana 11 de la cartilla. Encontró el problema de la cookie entre `vercel.app` y `railway.app` y lo que falta en core-service (el puerto, la dirección de la web, los proxies y el arranque sin `JWT_SECRET`). Me preguntó cómo resolver la cookie y qué base usar. Escogí que Vercel reenvíe `/api` a Railway, y una base y un Hasura de producción desde el inicio | Plan en cinco partes: el código, la base y Hasura de producción, Railway, Vercel y la dirección de Vercel en Railway. Incluye cómo verificar, la tabla de cumplimiento de la semana 11 y qué cambiaría si el instructor pide otra cosa | Fuera del repositorio, `Asesor_Técnico/plan-despliegue-railway-vercel.md` |
| 7 dic 2026 | Le pregunté si la cuenta de demostración podía ser la que ya tenemos o era mejor crear una nueva. Claude Code recomendó conservar `titular.prueba@example.com`: `datos_ficticios.sql` la crea con el taxi XYZ789 y sus registros, así que el instructor ve una flota con datos y no hay un script nuevo. Con una contraseña nueva en producción, porque el correo es público en el repositorio. Aprobé el plan con ese cambio | — | — |
| 7 dic 2026 | Claude Code empezó la Parte A en core-service. El puerto sale de `PORT` (3000 si no está). La dirección de la web sale de `WEB_APP_ORIGIN` (`http://localhost:5173` si no está): si trae barra o ruta al final, core-service no arranca. `PROXIES_DE_CONFIANZA` dice cuántos proxies hay delante (0 si no está), para que el límite de intentos cuente por persona (A12). Con `NODE_ENV=production`, core-service no arranca si faltan `JWT_SECRET`, `HASURA_GRAPHQL_URL` o `HASURA_ADMIN_SECRET`, y el mensaje dice cuál falta, sin mostrar valores (A13). En desarrollo todo sigue igual | Antes de terminar, le pasé a Claude Code unas sugerencias de revisión (fila siguiente) | `apps/core-service/src/configure-app.ts`, `main.ts`, `auth/auth.config.ts`, `hasura/hasura.config.ts` |
| 7 dic 2026 | Le pasé a Claude Code unas sugerencias de revisión del plan y de la Parte A. Las revisó contra el código: el typecheck sí fallaba, por el tipo del servidor Express, y lo corrigió. El `.env.example` de la web sigue con `http://localhost:3000/api`, porque Vite no reenvía `/api` en desarrollo; `/api` va solo en las variables de Vercel. El de core-service explica las variables nuevas, sin valores. Node 24.7 o más quedó fijado en `engines` de la raíz (`^24.7.0`), que necesita argon2. Agregó las pruebas: unitarias de la configuración y del arranque estricto, y e2e de la app publicada. Las e2e prueban el origen de la web publicada, con y sin `Sec-Fetch-Site`, y que un `X-Forwarded-For` inventado no salta el límite. Sobre `PROXIES_DE_CONFIANZA`, recomendó empezar en 1 y no en 2: con las e2e se ve que un número de más deja saltar el límite. También corrigió el README (las pruebas unitarias ya son de las dos apps) y el encabezado del contexto, que seguía en la sesión 17. Las demás sugerencias (respaldo y restauración, costos, verificación en dos pasos, volver a una versión anterior, validación con dos usuarios, guion y manual) pasaron al plan como Parte F | `npm run check`: 243 pruebas de core-service (6 nuevas) y 40 de la web. `npm run build`, `npm run test:e2e` (79 pruebas, 3 nuevas) y el recorrido de Playwright (1 prueba): todo pasó. Las e2e nuevas fallan como deben con 0 proxies (la otra persona queda bloqueada) y con 2 (el `X-Forwarded-For` inventado salta el límite). Lo compilado, sin `.env`: con `NODE_ENV=production` no arranca («Falta JWT_SECRET…»); con `WEB_APP_ORIGIN` con barra final tampoco; sin variables y con `PORT=3999`, `/api/health` respondió bien en ese puerto | `apps/core-service/src/configure-app.ts` y `configure-app.spec.ts`, `auth/auth.config.spec.ts`, `hasura/hasura.config.spec.ts`, `test/acceso.e2e-spec.ts`, `apps/core-service/.env.example`, `apps/web-app/.env.example`, `package.json`, `package-lock.json`, `docs/api-core-service.md`, `docs/backlog-futuro.md`, `README.md`, `docs/contexto-proyecto.md`; fuera del repositorio, `Asesor_Técnico/Sesión_22/sugerencias-revision-parte-a.md` y el plan |
| 7 dic 2026 | Al crear la base de producción en Neon, la creé por error dentro del proyecto de desarrollo (`vehicle-control-app-web`, cuya rama principal Neon llama `production`), y al corregirlo eliminé la base de desarrollo. Claude Code revisó en la documentación de Neon cómo recuperarla: un proyecto eliminado se recupera durante 7 días, y una base eliminada, con la restauración de la rama dentro de la ventana de historia, de 6 horas en el plan gratuito. Con mis capturas vio que era el segundo caso. En **Backup & Restore**, restauré la rama `production` a las 12:30 p. m. del 7 de diciembre (hora de Colombia), antes de mis cambios de hoy y después del último uso de la base (9:24), revisando primero con **Preview data** | Reporté que salió como Claude Code lo indicó: la vista previa mostró la base, la restauración la devolvió y la base nueva, creada después de esa hora, desapareció. No anoté los números de la consulta de comprobación. Es el primer ensayo real de restauración: quién recupera es Ivan, desde la consola de Neon | — |
| 7 dic 2026 | Creé el proyecto de producción en Neon, `control-vehicular-produccion` (Postgres 18, AWS US East 2, Ohio). Claude Code armó un solo script con las tres migraciones y `datos_ficticios.sql`, «todo o nada», con una protección al comienzo que se detiene si la base ya tiene tablas, y la comprobación al final. Antes de pasármelo por el portapapeles, lo probó en un Postgres 15 desechable en su equipo: la primera vez dio 7 tablas y 5 reglas, con la cuenta de demostración, sus 5 categorías y el XYZ789; la segunda, la protección lo detuvo sin cambiar nada. Lo ejecuté en el SQL Editor del proyecto nuevo | Neon: «Connected (31 queries)» y «Statement executed successfully». La comprobación dio lo esperado: base `neondb`, 7 tablas, 5 reglas, 1 cuenta, 5 categorías y la placa XYZ789 (lo confirmé yo). La cuenta de demostración sigue sin contraseña válida | — |
| 7 dic 2026 | En **Backup & Restore** del proyecto de producción creé la copia manual (*snapshot*) de la base recién cargada, antes de la cuenta de Katerin: es el punto al que se puede volver si algo sale mal | Neon la muestra como «production at 2026-12-08 00:20:11 UTC (manual)», que en Colombia es el 7 de diciembre a las 7:20 p. m., sin fecha de vencimiento («Expires on: never»). Es la única copia manual del plan gratuito («1 snapshot created»); las programadas y otras más piden pagar | — |
| 7 dic 2026 | Creé el proyecto de producción en Hasura Cloud, en el plan gratuito, siguiendo los pasos de Claude Code: la variable `PG_DATABASE_URL` con la cadena de **Connect** del proyecto `control-vehicular-produccion` de Neon (sin *connection pooling*) y la metadata del repositorio (`infra/hasura/metadata/metadata.json`) importada desde la consola. Guardé la dirección GraphQL y el Admin Secret en mi gestor de contraseñas; no pasaron por el chat. En Neon vi que tengo tres proyectos: los dos de esta app (producción y desarrollo) y uno de otro proyecto | Lo confirmé yo: la región es Ohio, **Metadata Status** salió sin inconsistencias y en **Data** aparecen las 7 tablas. Hasura permitió el segundo proyecto en el plan gratuito | — |
| 7 dic 2026 | Le puse una contraseña nueva a la cuenta de demostración (`titular.prueba@example.com`) en la base de producción, distinta de la de desarrollo, y la guardé en mi gestor de contraseñas. Creé el hash con `npm run -s contrasena --workspace apps/core-service \| tr -d '\n' \| pbcopy`, que lo deja en el portapapeles sin mostrarlo; antes, Claude Code comprobó con una contraseña de prueba que con `-s` la salida es solo el hash. Lo guardé con el `update` en el SQL Editor de `control-vehicular-produccion` y limpié el portapapeles. Ni la contraseña ni el hash pasaron por el chat | Reporté que todo salió como estaba indicado: el `update` cambió 1 fila y la comprobación dio la cuenta con `activo` y `contrasena_lista` en `true`. La contraseña se comprueba al ingresar en la URL pública, que todavía no existe | — |
| 7 dic 2026 | Le pedí a Claude Code el push del commit de la Parte A, que Railway necesita en GitHub. El modo automático de Claude Code lo bloqueó dos veces, aunque se lo había pedido: su revisor de seguridad decide cada comando con la configuración y no toma AGENTS.md ni las skills como permisos. Me ofreció agregar `Bash(git push)` a mi configuración local; preferí seguir así, y lo hice yo con `! git push` | `origin/main` quedó en `61cd50f`. La revisión de GitHub de ese commit pasó (*success*, 1 min 15 s) | — |
| 7 dic 2026 | Parte C en Railway, guiado por Claude Code con mis capturas. Entré con GitHub; la cuenta quedó en la prueba (*Trial*) de 30 días o 5 dólares. Al crear el proyecto desde el repositorio, Railway detectó el monorepo y propuso dos servicios; quité `web-app`, porque la web va en Vercel, y dejé solo `core-service`. Ajustes: Root Directory vacío, rama `main`, «Wait for CI» activado, Railpack, build `npm run build --workspace apps/core-service`, start `npm run start:prod --workspace apps/core-service`, Watch Paths `/apps/core-service/**`, `/package.json`, `/package-lock.json` y `/.node-version`, healthcheck `/api/health`, Serverless apagado, reinicio «On Failure» (10 veces) y región US East (Virginia), la más cercana a Ohio. En GitHub, Railway App tiene acceso solo a los repositorios seleccionados. Variables: `NODE_ENV`, `HASURA_GRAPHQL_URL`, `HASURA_ADMIN_SECRET`, `HASURA_TIMEOUT_MS`, `PROXIES_DE_CONFIANZA` y un `JWT_SECRET` nuevo, creado con `openssl rand -base64 32` y pegado desde el portapapeles; `WEB_APP_ORIGIN` queda para la Parte E. Ningún valor pasó por el chat | El despliegue del commit `feat: preparar core-service para publicarlo` quedó **ACTIVE**, «Deployment successful» (el healthcheck `/api/health` respondió), con `node@24.23.0` (necesita 24.7 o más), en US East y 1 réplica. El servicio todavía no tiene dirección pública («Unexposed service») | — |
| 7 dic 2026 | En **Settings → Networking → Generate Domain**, Railway le dio a core-service la dirección pública `https://core-service-production-a6286f80.up.railway.app`, con el puerto 8080 que asignó en `PORT`. En los registros del arranque hubo un `healthcheck failed … connection refused` antes de que Nest terminara de arrancar, y una advertencia de npm en rojo (`npm warn config production Use --omit=dev instead.`) que no afecta: después vino «replica 1: healthcheck succeeded». Con esa dirección, Claude Code creó `apps/web-app/vercel.json`, con dos reglas: `/api/:ruta*` se reenvía a core-service en Railway, y cualquier otra ruta sirve `index.html`, para que recargar una página como `/vehiculos/1` no dé 404 | Abrí `/api/health` en el navegador: `{"status":"ok","service":"core-service"}`. Claude Code lo probó con `curl`: 200 con HTTPS; un ingreso desde otro sitio (`Sec-Fetch-Site: cross-site`) dio 403 `ORIGEN_NO_PERMITIDO`; y uno con una cuenta que no existe, sin navegador, dio 401 «El correo o la contraseña no coinciden.», lo que muestra que core-service ya consulta el Hasura y el Neon de producción. La respuesta todavía dice `access-control-allow-origin: http://localhost:5173`, porque `WEB_APP_ORIGIN` va en la Parte E. El reenvío de `vercel.json` se prueba al publicar en Vercel | `apps/web-app/vercel.json` |
| 7 y 8 dic 2026 | Hice el push del commit de `vercel.json` con `! git push`. Al entrar a Vercel con GitHub, me pidió la verificación en dos pasos y la activé con mi app de autenticación; guardé los códigos de recuperación en mi gestor de contraseñas, sin pasarlos por el chat | La revisión de GitHub de `c43219d feat: reenviar /api de Vercel a core-service en Railway` pasó (*success*, 1 min 40 s). Reporté el 8 de diciembre que terminé la verificación en dos pasos de Vercel | — |
| 8 dic 2026 | Parte D en Vercel, guiado por Claude Code con mis capturas. Conecté Vercel con GitHub, con acceso solo a `vehicle-control-app-web`. Vercel detectó tres apps en el repositorio y proponía publicarlas juntas («Services»); elegí «Import single project» en `web-app`: Root Directory `apps/web-app`, preset Vite, los comandos que propone Vercel, `VITE_API_URL` = `/api` para producción y vistas previas, y el nombre `vehicle-control`, en el plan Hobby. La compilación pasó sin el ajuste previsto para el monorepo | La web quedó en `https://vehicle-control-flax.vercel.app`. Claude Code lo comprobó con `curl`: `/`, `/ingresar` y `/vehiculos/1` responden 200 con la página de la web (recargar una ruta no da 404), y `/api/health` responde 200 `{"status":"ok","service":"core-service"}` a través del reenvío (encabezados `server: Vercel` y `x-railway-edge`), con HTTPS y `strict-transport-security`. En los archivos que sirve Vercel (el HTML, el CSS y el JavaScript de 615.767 bytes) no aparecen `hasura`, `railway`, `admin secret` ni `localhost:3000`, y la web llama a `/api`. La API todavía responde `access-control-allow-origin: http://localhost:5173`: falta la Parte E | — |
| 8 dic 2026 | Parte E, el paso del instructor: en Railway agregué `WEB_APP_ORIGIN` = `https://vehicle-control-flax.vercel.app` a core-service y desplegué | A las 12:49 UTC la API todavía respondía `access-control-allow-origin: http://localhost:5173`: el despliegue nuevo no había terminado. A las 12:50, Claude Code volvió a probar con `curl`: la API, directa y a través de Vercel, responde `access-control-allow-origin: https://vehicle-control-flax.vercel.app`. Un ingreso con el origen de Vercel y sin `Sec-Fetch-Site` llegó a core-service (401 con una cuenta inventada), y uno con `http://localhost:5173` y `Sec-Fetch-Site: cross-site` dio 403 `ORIGEN_NO_PERMITIDO` | — |
| 8 dic 2026 | Primera prueba en la dirección pública, en Chrome del Mac, con la cuenta de demostración: ingresar, recargar la flota, recargar dentro del taxi (`/vehiculos/…`), recargar dos veces seguidas, registrar un ingreso y un gasto de prueba y volver a abrirlos, revisar la consola y cerrar sesión | Reporté «Todo OK», sin errores de CORS en la consola. Después, en el ensayo de restauración, la base de producción seguía con 1 ingreso y 1 gasto, y recordé que en esta prueba no registré el ingreso ni el gasto; ese punto se hizo aparte (fila «Prueba de guardar») | — |
| 8 dic 2026 | Prueba del límite de intentos: desde el celular, con datos móviles, intenté ingresar 6 veces o más con una contraseña equivocada. Claude Code repitió la prueba con `curl` desde mi Mac, 7 intentos seguidos directo a Railway y 7 a través de Vercel, y buscó cómo pasa Railway la dirección de quien llama. En el foro de Railway (Central Station), su personal dice que su proxy reemplaza `X-Forwarded-For` y `X-Real-IP` en cada petición, que la cadena de `X-Forwarded-For` no tiene un número fijo de entradas, que un número fijo como `trust proxy = 1` no garantiza llegar a la dirección de quien llama, y recomienda contar por `X-Real-IP`. Detrás de Vercel, esa dirección sería la de Vercel y no la de cada persona | **El límite no funciona publicado:** en el celular, el mensaje «Hiciste demasiados intentos…» no apareció nunca; con `curl`, los 7 intentos dieron 401, directo y a través de Vercel, sin ningún 429. Las e2e de la Parte A suponían que cada proxy agrega una dirección al final de `X-Forwarded-For`, y Railway no se comporta así. Queda pendiente decidir cómo contar los intentos (A12) | — |
| 8 dic 2026 | Repetí la prueba de la dirección pública en Safari del Mac (ingresar, recargar la flota, recargar dentro del taxi y recargar dos veces seguidas) y en el celular con datos móviles (ingresar, recargar y recargar dentro del taxi) | Reporté que en Safari y en el celular todo funcionó bien: la cookie de renovación funciona también en Safari, gracias al reenvío de Vercel | — |
| 8 dic 2026 | Claude Code me preguntó cómo contar los intentos de ingreso, ya que publicada no se puede saber la dirección de cada persona, y recomendó contarlos por correo. Escogí «Por correo». Esto cambia la regla aprobada en la sesión 9 («5 intentos por minuto desde cada dirección»): ahora son 5 intentos por minuto para cada correo, vengan de donde vengan. El costo: si alguien prueba contraseñas con el correo de una titular, ella también espera un minuto para ingresar. Claude Code hizo el cambio: `LimiteIngresoGuard` cuenta por el correo normalizado (sin espacios y en minúsculas, con la misma función que usa el ingreso) y se retiró `PROXIES_DE_CONFIANZA`, porque nada más usa la dirección de quien llama (la cookie exige HTTPS siempre) | `npm run check`: 243 pruebas de core-service y 40 de la web. `npm run build`, `npm run test:e2e` (78 pruebas: la de los proxies se reemplazó por una que cuenta por correo, y se retiró la de «sin proxies») y el recorrido de Playwright (1 prueba): todo pasó. La e2e nueva falla, como debe, si el guard vuelve a contar por dirección: la otra cuenta queda bloqueada | `apps/core-service/src/auth/limite-ingreso.guard.ts`, `sesion.reglas.ts`, `sesion.controller.ts`, `src/configure-app.ts` y `configure-app.spec.ts`, `test/acceso.e2e-spec.ts`, `apps/core-service/.env.example`, `docs/api-core-service.md`, `docs/guia-desarrollo.md`, `docs/backlog-futuro.md` |
| 8 dic 2026 | Subí el commit del límite por correo con `! git push`; Railway lo desplegó después de la revisión de GitHub. Borré `PROXIES_DE_CONFIANZA` de las variables de Railway y volví a desplegar | La revisión de GitHub de `7737998` pasó (*success*, 1 min 31 s). Claude Code repitió la prueba con `curl` en la dirección de Vercel, con un correo que no existe: los intentos 1 a 5 dieron 401 y el 6 y el 7, 429 `DEMASIADOS_INTENTOS`. En ese minuto, otro correo siguió recibiendo 401 (no quedó bloqueado), y el mismo correo directo a Railway, sin pasar por Vercel, también dio 429: cambiar de camino no salta el límite. El origen aceptado sigue siendo `https://vehicle-control-flax.vercel.app` | — |
| 8 dic 2026 | F1, ensayo de restauración. En **Backup & Restore** de `control-vehicular-produccion`, restauré la copia de la noche anterior con **Restore → Multi-step restore**, que crea una rama nueva y deja `production` sin cambios («Your `production` branch will remain unchanged»); no usé «Finalize». Claude Code preparó una consulta que solo lee conteos y me la pasó por el portapapeles; la ejecuté en la rama restaurada y en `production`, eligiendo la rama en el selector de arriba a la izquierda. Al terminar borré la rama restaurada | Las dos dieron 7 tablas, 5 reglas, 1 cuenta, 5 categorías, 1 vehículo, 1 ingreso y 1 gasto (los de `datos_ficticios.sql`). La diferencia: la restaurada tiene 0 cuentas con contraseña y `production`, 1. La copia devolvió la base como estaba el 7 de diciembre a las 7:20 p. m., antes de la contraseña de la cuenta de demostración. Quién recupera: yo, desde la consola de Neon; el plan gratuito permite una sola copia manual | — |
| 8 dic 2026 | Prueba de guardar en la dirección pública (Chrome, `vehicle-control-flax.vercel.app/vehiculos/1`, con la cuenta de demostración): registré un ingreso y un gasto de hoy en el taxi XYZ789, los revisé y los eliminé. Confirmé que las pruebas de Chrome, Safari y el celular fueron en `vehicle-control-flax.vercel.app` | Reporté «Todo OK». En mi captura, con la barra de direcciones a la vista, «Registros» pasó a 2 ingresos y 2 gastos, y los totales de diciembre de 2026, a $ 65.000 de ingresos, $ 50.000 de gastos y $ 15.000 de neto. Guardar y eliminar funcionan a través del reenvío de Vercel | — |
| 8 dic 2026 | F2, costos: Claude Code consultó la página de planes de Railway y buscó los límites de Hasura Cloud, y me pidió revisar en cada panel el plan y el consumo reales | Railway (docs.railway.com, *Pricing Plans*): la prueba da una sola vez 5 dólares de crédito; el plan Free cuesta 0 dólares, incluye 5 dólares de uso al mes sin tarjeta, es «para apps pequeñas que pueden dormir cuando no se usan» y limita cada servicio a 1 réplica, 0,5 GB de RAM y 1 vCPU; Hobby cuesta 5 dólares al mes con 5 de uso incluidos. Hasura Cloud: las fuentes que encontró no coinciden (el plan gratuito antiguo era de 60 peticiones por minuto y 1 GB de datos al mes), así que se toma lo que muestre mi panel. Le pasé la página de precios de Hasura v2 (`https://hasura.io/pricing/v2`): el plan Free es gratis «Forever», para experimentar y aprender, con hasta 3 proyectos por cuenta, 100 MB de datos al mes, 3 millones de peticiones al mes, 10 conexiones websocket a la vez y 60 segundos por petición; la página no dice qué pasa al superarlos. Mi panel de Hasura Cloud no tiene facturas («No invoices generated yet») y pide actualizar los datos de facturación por impuestos. En Neon, el uso de mi cuenta desde el 1 de diciembre: 2,05 CU-horas de cómputo, 0,17 GB de almacenamiento y 0,01 GB de historia; `control-vehicular-produccion` ocupa 32,69 MB, con 1 rama, y `vehicle-control-app-web`, 109,85 MB, con 3 ramas. Vercel está en Hobby («Ivan's projects», al crear el proyecto). Railway, en **Usage** del 7 al 8 de diciembre: consumo actual 0,02 dólares (0,0219 del proyecto), costo estimado del mes 0,01 dólares, 5 dólares de crédito disponible y «30 days or $4.98 left». Claude Code calculó, como estimación y no como medida, que a ese ritmo (unas 13 horas encendido) core-service gastaría cerca de 1,2 dólares al mes, por debajo de los 5 dólares de uso que incluye el plan Free. Pendiente: elegir el plan de Railway antes de que termine la prueba, hacia el 6 de enero de 2027 | — |
| 8 dic 2026 | F3, verificación en dos pasos. Le conté a Claude Code que me faltaba en GitHub, Railway, Neon y Hasura Cloud. Me explicó que en los servicios donde entro con GitHub o Google la protección viene de esa cuenta, y que GitHub va primero porque también protege Railway y Vercel. La activé en GitHub con mi app de autenticación y guardé los códigos de recuperación en mi gestor de contraseñas, sin pasarlos por el chat | Reporté que quedó activa en GitHub. Ya estaba en Vercel. A Railway entro con GitHub, y a Neon y Hasura Cloud con Google: Claude Code me guió para revisar la verificación en dos pasos y los códigos de respaldo de mi cuenta de Google, y reporté «Listo». No anoté si ya estaba activa o la activé en ese momento. Así quedan protegidas las cinco cuentas | — |
| 8 dic 2026 | Documentación de la publicación (F4, F6 y F7), redactada por Claude Code: en la guía de desarrollo, la sección «Publicar en Railway y Vercel» (publicar un cambio, configuración, volver a una versión anterior, respaldo y restauración, costos y cuentas) y dos notas puestas al día (el puerto y CORS); la dirección pública en el manual de uso; el estado en el README y en AGENTS.md, y la regla del secreto de Hasura, que ahora también vive en las variables de Railway; y el guion para el instructor, en el apartado 5 de esta evidencia. Volver a una versión anterior quedó escrito, sin ensayar | `git diff --check` sin problemas | `docs/guia-desarrollo.md`, `docs/manual-de-uso.md`, `README.md`, `AGENTS.md` |
| 8 dic 2026 | Creé la cuenta de Katerin en la base de producción, con ella presente. Claude Code preparó una plantilla SQL (la cuenta y sus 5 categorías: Combustible, Lavado, Mantenimiento, Repuestos y Ahorro prima conductor, en una sola instrucción que no crea nada si el hash o el correo no tienen la forma esperada) y la probó antes en un PostgreSQL desechable en mi equipo: con un hash válido creó la cuenta con 5 categorías y el correo en minúsculas; sin hash no creó nada; repetida, la rechazó por el correo único. Me la pasó por el portapapeles; en el SQL Editor de `control-vehicular-produccion` puse su nombre y su correo, Katerin escribió su contraseña en `npm run -s contrasena` sin que yo la viera, pegué el hash y la ejecuté. La plantilla, su correo y el hash no están en el repositorio ni pasaron por el chat | Reporté «Todo salió como me lo digistes»: la comprobación mostró la cuenta de demostración y la de Katerin, las dos activas, con contraseña y 5 categorías, y Katerin entró desde su celular en `vehicle-control-flax.vercel.app` y vio «Mis vehículos» vacío, sin el taxi de la cuenta de demostración | — |
| 8 dic 2026 | F5, validación con dos usuarios en la dirección pública, al mismo tiempo: Katerin en su celular con su cuenta (agregar un vehículo, registrar el ingreso del día, recargar y revisar sus 5 categorías en «Registrar gasto») y yo en el Mac con la cuenta de demostración (revisar y recargar «Mis vehículos») | Reporté que los 5 puntos salieron bien con los dos usuarios: cada cuenta vio solo sus vehículos y sus registros, y nada falló. **Observación de Katerin, contada por mí:** le gustó mucho la parte visual y lo organizada e intuitiva que es la app. Lo que ella registró son datos reales de su cuenta y no se copian aquí | — |
| 8 dic 2026 | Reemplacé la copia de respaldo de Neon, que era de antes de la cuenta de Katerin: borré la del 7 de diciembre y creé una nueva en **Backup & Restore** de `control-vehicular-produccion` (el plan gratuito permite una sola copia manual) | Neon muestra «production at 2026-12-08 15:46:56 UTC (manual)», es decir, el 8 de diciembre a las 10:46 a. m. en Colombia, sin vencimiento («Expires on: never»). Ya incluye la cuenta de Katerin | — |
| 8 dic 2026 | Le pedí cerrar la sesión. Claude Code tomó las capturas de la página de ingreso publicada, corrió las pruebas del cierre y la revisión del orden del repositorio, redactó los prompts de esta evidencia a partir de mis mensajes y puso al día los documentos: el índice de evidencias, el contexto y la nota de la sesión 9 sobre el límite de intentos | Sección 3 | `docs/evidencia-sesion-22/capturas/`, `docs/evidencias.md`, `docs/contexto-proyecto.md`, `docs/evidencia-sesion-9-acceso.md`, `docs/backlog-futuro.md`, `README.md`, `AGENTS.md`; fuera del repositorio, `Asesor_Técnico/Sesión_22/scripts-capturas/`, el PDF y el plan |

## 2. Capturas

### La página de ingreso publicada

| Ficha | Contenido |
|---|---|
| Objetivo | Mostrar la app en su dirección pública, la misma que usan Katerin y el instructor |
| Usuario / HU | Katerin y el instructor, en la página de ingreso (S01, el acceso de la sesión 9). No es una historia de usuario nueva |
| Acción principal | «Ingresar» |
| Regreso | Es la entrada de la app: después de ingresar va a «Mis vehículos», y al cerrar sesión vuelve aquí |
| Capturas | Las tomó Claude Code el 8 de diciembre de 2026 desde https://vehicle-control-flax.vercel.app/ingresar, con el script `Asesor_Técnico/Sesión_22/scripts-capturas/capturas.mjs`, sin ingresar: la contraseña de la cuenta de demostración no sale de mi gestor. En la consola solo apareció el 401 esperado de la renovación, porque no había sesión |

**Captura 01.** La página de ingreso publicada, a 1280 px en modo claro.

![La página de ingreso publicada, a 1280 px en modo claro.](evidencia-sesion-22/capturas/ingreso-publicado-1280-claro.webp)

**Captura 02.** La misma página a 360 px en modo oscuro, como en el celular.

![La misma página a 360 px en modo oscuro, como en el celular.](evidencia-sesion-22/capturas/ingreso-publicado-360-oscuro.webp)

**Sin capturas de lo demás.** La publicación no cambió ninguna pantalla: la app se ve igual que al cerrar la sesión 21. Lo que pasa después de ingresar lo comprobé yo en Chrome, Safari y el celular (sección 1). Las capturas de mis paneles de Neon, Hasura Cloud, Railway, Vercel y GitHub, y las de la app con mi sesión, no se guardan: muestran mis cuentas. Su contenido está descrito en los mensajes de la sección 4.

## 3. Pruebas del cierre

Con Node 24.22.2 y npm 12.2.3, el 8 de diciembre de 2026, sobre el commit `7737998`, con los documentos del cierre sin confirmar:

| Comprobación | Resultado |
|---|---|
| `npm run check` (lint, tipos y unitarias) | Código de salida 0; core-service, 20 archivos y 243 pruebas; la web, 5 archivos y 40 pruebas |
| `npm run build` | Código de salida 0. El paquete principal mide 615,78 kB (188,90 kB comprimido), con el aviso conocido de los 500 kB |
| `npm run test:e2e` | «78 passed (78)» |
| `npm run test:navegador` (el recorrido con Playwright) | «1 passed (5.3s)» |
| `npm audit` | «2 low severity vulnerabilities» en `minimatch`, el mismo pendiente de la sesión 20 |
| `git diff --check` | Sin errores |
| Revisión automática en GitHub | Las tres corridas de la sesión (`61cd50f`, `c43219d` y `7737998`) terminaron con «success». El commit del cierre correrá la suya con el push |
| Revisión del orden del repositorio (los comandos de la guía) | 57,3 MB confirmados (`docs/` 55,93 MB, `apps/` 0,87 MB, `infra/` 0,02 MB y el prototipo 0,23 MB). Sin citar: las mismas 31 capturas de las sesiones 3, 6 y 10, que sus evidencias describen como archivo; las 2 de esta sesión están citadas. Sin importadores: solo `main.tsx` y `guia/main.tsx`, que son entradas de la app |
| En la dirección pública | Lo de la sección 1: Chrome, Safari y el celular con la cuenta de demostración; guardar y eliminar; el límite de intentos; la validación con Katerin; el ensayo de restauración |

## 4. Registro de prompts

| Rol | Quién o qué herramienta |
|---|---|
| Redacción y ejecución | Claude Code (Claude Opus 5.5) |
| Revisión y envío | Ivan Dario Madrid Daza envía cada mensaje, escoge las opciones, hace los pasos en los paneles y aprueba cada paso |

**Cómo se trabajó:** sin borradores de prompt. Claude Code me guiaba paso a paso; yo hacía cada paso en Neon, Hasura Cloud, Railway, Vercel o GitHub y le contaba el resultado, muchas veces con una captura. Claude Code revisaba la captura antes del paso siguiente, comprobaba con `curl` lo que podía desde mi equipo y anotaba mis mensajes al momento. Los siete elementos se reconstruyen aquí a partir de esos mensajes y de la sección 1. Las capturas que mandé no se guardan en el repositorio: se describen junto al mensaje.

### Prompt 1 · la indicación del instructor y el plan de publicación (7 de diciembre de 2026)

Mensajes enviados, en orden (texto exacto entre comillas):

- «El instructor me comentó que para el despliegue lo hagmos con railway en la cuenta gratuita, me dice que lo conecte con el GitGub, pero que solo conecte al despliegue del core, en este debo subir las variables de entorno, cuando ya esté desplegado ahi, me indica que vaya a versel y en versel desplego solo el front, configurando las variables de entorno. Luego debo tomar la URL que genera y cambiarla en el railway en las variables de entorno de la web que está consultando. Esto es lo que el me indico. Ahora necesito que me ayudes a realizar paso a paso el proceso, el me dio esta idea general. Pero quiero que analises bien el proceso y me guies paso a paso. Qué te parece. Gracias»
- Respuestas a las dos preguntas de Claude Code: «Vercel reenvía /api a Railway (Recomendado)» y «Una de producción desde el inicio».
- «El punto 4 de la parte B, la cuenta de demostración, podemos dejar la que tenemos actualmente o es mejor crear una nueva. Gracias»

| Elemento | Contenido |
|---|---|
| Rol | Claude Code: quien revisa el código y la cartilla y arma el plan para publicar la app, paso a paso |
| Objetivo | Publicar core-service en Railway y la web en Vercel como lo indicó el instructor, con un plan que pueda seguir sin perder la sesión al recargar |
| Contexto | Semana 11 de la cartilla; nada publicado; la cookie de renovación es `SameSite=Strict`; los pendientes A12 y A13 de la revisión de las sesiones 8 y 9 |
| Datos o archivos | `main.ts`, `configure-app.ts`, `api-client.ts`, `cookie-renovacion.ts`, la semana 11 de la cartilla y «Reconstruir la base de datos y Hasura» de la guía |
| Restricciones | Seguir lo que indicó el instructor; los secretos no pasan por el chat; los pasos en Railway, Vercel, Neon y Hasura los hago yo; sin commits si no los pido |
| Formato de salida | Un plan en partes, con cómo verificar, la tabla de cumplimiento de la semana 11 y qué cambia si el instructor pide otra cosa; preguntas con opciones para lo que debo decidir |
| Criterios de aceptación | La sesión sigue al recargar, también en Safari y en el iPhone; el secreto de Hasura solo en core-service; la base de producción aparte de la de desarrollo |

**Comprobaciones y resultado:** filas 1 y 2 de la sección 1. Escogí el reenvío de `/api` y una base de producción desde el inicio, y aprobé el plan con la cuenta de demostración que ya existía.

### Prompt 2 · las sugerencias de revisión y la preparación de core-service (7 de diciembre de 2026)

Mensajes enviados, en orden (texto exacto entre comillas):

- «Quiero que veas estas sugerencias que se nos dan. Gracias», con una lista de sugerencias pegada (texto completo en `Asesor_Técnico/Sesión_22/sugerencias-revision-parte-a.md`).
- «Sigamos, analiza lo que te pasé. gracias»

| Elemento | Contenido |
|---|---|
| Rol | Claude Code: quien revisa unas sugerencias contra el código y prepara core-service para publicarlo |
| Objetivo | Que core-service tome de variables el puerto y la dirección de la web, cuente bien los intentos detrás de los proxies y no arranque publicado sin sus claves |
| Contexto | La Parte A del plan, empezada; unas sugerencias de revisión que pegué en el chat |
| Datos o archivos | Las sugerencias (`Asesor_Técnico/Sesión_22/sugerencias-revision-parte-a.md`), `configure-app.ts`, `main.ts`, `auth.config.ts`, `hasura.config.ts`, sus pruebas y los `.env.example` |
| Restricciones | En desarrollo todo sigue igual; los mensajes de error no muestran valores; sin dependencias nuevas |
| Formato de salida | El cambio con sus pruebas unitarias y e2e, los documentos al día y un commit `feat` |
| Criterios de aceptación | Las pruebas pasan; las e2e fallan si el número de proxies está mal; lo compilado no arranca en producción sin `JWT_SECRET` |

**Comprobaciones y resultado:** filas 3 y 4 de la sección 1. Commit `61cd50f feat: preparar core-service para publicarlo`. Lo que esas e2e suponían sobre los proxies resultó no valer en Railway (prompt 8).

### Prompt 3 · la verificación en dos pasos de Neon y la base que borré por error (7 de diciembre de 2026)

Mensajes enviados, en orden (texto exacto entre comillas):

- «Guíame paso a paso en lo referente a la verificación en dos pasos en Neon. graicas»
- «Una consulta para realizar la base de producción en Neon tengo necesariamente realizar la autenticación en dos pasos. Gracias»
- «Cometí un error al crear la base y al momento de eliminar eliminé la que teniamos. Hay forma de corregirlo. Gracias»
- «EN que parte será:», con una captura de Neon: el proyecto `vehicle-control-app-web`, rama `production`, con una sola base, `control-vehicular-pro…`, creada hacía 3 minutos. La captura no se guarda en el repositorio porque muestra la cuenta.
- Una captura de **Backup & Restore** en Neon, sin texto: «Restore from history» con la ventana de 6 horas, la rama `production` y la hora del momento (7/12/2026, 2:07 p. m., America/Bogota). Tampoco se guarda en el repositorio.
- «Super, como me dijiste»

| Elemento | Contenido |
|---|---|
| Rol | Claude Code: guía para Neon, que revisa su documentación y mis capturas |
| Objetivo | Saber cómo activar la verificación en dos pasos en Neon, si hace falta para crear la base, y recuperar la base de desarrollo que borré |
| Contexto | Creé la base de producción dentro del proyecto de desarrollo y, al corregirlo, borré la de desarrollo |
| Datos o archivos | La documentación de Neon y mis capturas de **Databases** y **Backup & Restore** |
| Restricciones | No adivinar la hora de restauración: antes del error y después del último uso; revisar con **Preview data** antes de restaurar |
| Formato de salida | Pasos cortos en la consola de Neon |
| Criterios de aceptación | La base de desarrollo vuelve con sus datos y la base creada por error desaparece |

**Comprobaciones y resultado:** fila 5 de la sección 1. La restauración a las 12:30 p. m. devolvió la base. No anoté los números de su comprobación.

### Prompt 4 · la base de producción en Neon y su primera copia (7 de diciembre de 2026)

Mensajes enviados, en orden (texto exacto entre comillas):

- Una captura, sin texto, del diálogo «Create project» de Neon: nombre `control-vehicular-produccion`, Postgres 18, región AWS US East 2 (Ohio), Neon Auth apagado. El diálogo dice que el plan gratuito incluye 1 GB de almacenamiento, apagado cuando no hay uso (*scales to zero*), hasta 2 CU y 10 ramas por proyecto.
- «Dame por favor el contenido del portapapeles para pegarlo. graicas»
- Una captura, sin texto, del SQL Editor del proyecto `control-vehicular-produccion` (base `neondb`): el script corrió con «Connected (31 queries)» y «Statement executed successfully»; las pestañas de resultados empiezan por BEGIN, DO y CREATE. Neon avisó que el historial de consultas guarda el script recortado (3270 caracteres), sin afectar la ejecución.
- «Si, coincide.»
- Una captura, sin texto, de **Backup & Restore** en el proyecto `control-vehicular-produccion`: la copia «production at 2026-12-08 00:20:11 UTC (manual)», sin vencimiento, y el aviso «1 snapshot created. No schedule set.». No se guarda en el repositorio.

| Elemento | Contenido |
|---|---|
| Rol | Claude Code: quien arma y prueba el script de la base de producción y me guía para ejecutarlo |
| Objetivo | Crear la base de producción con las tres migraciones y los datos de la cuenta de demostración, y guardar una copia |
| Contexto | El proyecto nuevo `control-vehicular-produccion` en Neon, vacío |
| Datos o archivos | Los tres `up.sql`, `datos_ficticios.sql` y la consulta de comprobación de la guía |
| Restricciones | Todo o nada; detenerse si la base ya tiene tablas; sin `segunda_cuenta_prueba.sql`; el SQL por el portapapeles |
| Formato de salida | Un solo script con la comprobación al final |
| Criterios de aceptación | 7 tablas, 5 reglas, 1 cuenta, 5 categorías y la placa XYZ789 |

**Comprobaciones y resultado:** filas 6 y 7 de la sección 1. Lo probó antes en un PostgreSQL desechable; en Neon dio lo esperado, y la copia quedó a las 7:20 p. m.

### Prompt 5 · Hasura de producción y la contraseña de la cuenta de demostración (7 de diciembre de 2026)

Mensajes enviados, en orden (texto exacto entre comillas):

- «EN este caso tengo tres proyectos cierto», con una captura del selector de proyectos de Neon: `control-vehicular-produccion`, `vehicle-control-app-web` y `artify-sena-postgresql` («Manage projects 3»). No se guarda en el repositorio.
- «Explicame mejor esta parte:», citando el paso de guardar en el gestor de contraseñas la dirección GraphQL y el Admin Secret.
- «Listo, que sigue»
- Respuestas a las tres preguntas de Claude Code sobre Hasura (región Ohio, Metadata Status y las 7 tablas): «1. Si», «2. Sin inconsistencias» y «3. Si, aparecen».
- «Todo como me lo dijiste, sigamos.»

| Elemento | Contenido |
|---|---|
| Rol | Claude Code: guía para Hasura Cloud y para la contraseña de la cuenta de demostración |
| Objetivo | Conectar un Hasura de producción a la base nueva y darle a la cuenta de demostración una contraseña de producción |
| Contexto | La base de producción lista; tres proyectos en Neon, uno de otro proyecto |
| Datos o archivos | `infra/hasura/metadata/metadata.json`, el script `npm run contrasena` y el `update` de «Ingresar con las cuentas de prueba» |
| Restricciones | La cadena de conexión, el secreto, la contraseña y el hash no pasan por el chat; la contraseña, distinta de la de desarrollo |
| Formato de salida | Pasos numerados y qué debe mostrar cada comprobación |
| Criterios de aceptación | Metadata sin inconsistencias, 7 tablas en Hasura, y la cuenta con `contrasena_lista` en `true` |

**Comprobaciones y resultado:** filas 8 y 9 de la sección 1. Claude Code comprobó antes que `npm run -s contrasena` solo imprime el hash.

### Prompt 6 · el push y core-service en Railway (7 de diciembre de 2026)

Mensajes enviados, en orden (texto exacto entre comillas):

- «Si, sigamos como me dices.», respondiendo a si Claude Code hacía el push del commit de la Parte A.
- «No entiendo porque claude no permite, si venimos trabajando asi. EL harnes no esta leyendo los skills y el AGENT.md. Gracias»
- «No, sigamos asi. Gracias por explicarme. Ya hice el git push»
- Una captura, sin texto, del proyecto nuevo de Railway (`victorious-possibility`, entorno `production`), antes de desplegar: Railway detectó el monorepo y propuso dos servicios, `web-app` (6 ajustes) y `core-service` (5 ajustes), con «Apply 13 changes» y el botón **Deploy**. Arriba, el saldo de la prueba: «30 days or $5.00 left». No se guarda en el repositorio.
- «No encuentro los pasos del paso 2.», con una captura de **Settings** de `core-service` en Railway: ya sin el servicio `web-app` («Apply 6 changes»), el repositorio `vehicle-control-app-web` conectado, sin Root Directory («Add Root Directory»), la rama `main` y «Wait for CI» apagado. No se guarda en el repositorio.
- Una captura, sin texto, de la sección **Deploy** de `core-service` en Railway: Healthcheck Path `/api/health`, Healthcheck Timeout de 300 s (el valor por defecto), Serverless apagado y Restart Policy «On Failure» con 10 reintentos («Your plan only supports up to 10 retries»). Railway avisa que Config as Code está obsoleto. No se guarda en el repositorio.
- Una captura, sin texto, de las secciones **Build** y **Deploy** de `core-service` en Railway: Builder Railpack (el que viene por defecto), Custom Build Command `npm run build --workspace apps/core-servic…` (cortado por el ancho de la casilla), las cuatro Watch Paths y Custom Start Command `npm run start:prod --workspace apps/core-s…`, con Teardown apagado. El servicio muestra «8 Settings». No se guarda en el repositorio.
- Una captura, sin texto, de **Source**, **Networking** y **Scale** de `core-service` en Railway: «Wait for CI» activado, con el aviso «Make sure you have accepted our updated GitHub permissions required for this feature»; «Generate Domain» todavía sin usar; región «US East (Virginia…)» con 1 réplica; límites por réplica de 2 vCPU y 1 GB, los máximos del plan. No se guarda en el repositorio.
- Dos capturas, sin texto, de GitHub: en **Installed GitHub Apps** están Netlify, Railway App, Render y Vercel; solo Vercel tiene una solicitud pendiente («Permission updates requested. Review request.»), y Railway App, ninguna. La otra captura es la lista de **Authorized GitHub Apps**. No se guardan en el repositorio.
- Una captura, sin texto, de **Settings** de `core-service` en Railway con «repso» escrito en el filtro, buscando el acceso a los repositorios: muestra Source (con «Wait for CI» activado) y Scale. No se guarda en el repositorio.
- Una captura, sin texto, de la lista de proyectos de Railway: la cuenta en plan «TRIAL», el aviso «30 days or $5.00 · Upgrade to keep your services online.» y un solo proyecto, `victorious-possibility`, con «No services». No se guarda en el repositorio.
- «Si, está seleccionado, cuando lo seleccione me abrio la pantalla que te mande.», sobre el acceso de Railway App en GitHub («Only select repositories»).
- «Como te mando los valores ocultos. No me dices que no puedo enviartelos. Gracias»
- Una captura, sin texto, de **Variables** de `core-service` en Railway, con los valores ocultos: `HASURA_ADMIN_SECRET`, `HASURA_GRAPHQL_URL`, `HASURA_TIMEOUT_MS`, `JWT_SECRET`, `NODE_ENV` y `PROXIES_DE_CONFIANZA` («6 Service Variables»), más «6 variables added by Railway», y el aviso «Apply 15 changes». No se guarda en el repositorio.
- Una captura, sin texto, de **Deployments** de `core-service` en Railway: el despliegue «feat: preparar core-service para publicarlo» en **ACTIVE**, «Deployment successful», `node@24.23.0`, US East, 1 Replica y «Unexposed service»; el cuadro del servicio dice «Online». No se guarda en el repositorio.
- «Veo un detalle en rojo», con una captura de **Deploy Logs** del despliegue `6ed0127a` en Railway: a las 20:52:33, «replica 1: healthcheck failed: healthcheck has not passed: server unavailable: Get "http://[…]:8080/api/health": […] connect: connection refused»; a las 20:52:37, en rojo, «npm warn config production Use `--omit=dev` instead.»; después, `> node dist/main` y, desde las 20:52:39, «[NestFactory] Starting Nest application...» y la carga de los módulos. No se guarda en el repositorio.
- «Respuestas: 1. No aparece. Aparece: replica 1: healthcheck succeeded shell session started 2. No se donde hacer lo que dice este punto. gracias»
- «https://core-service-production-a6286f80.up.railway.app/api/health {"status":"ok","service":"core-service"}»

| Elemento | Contenido |
|---|---|
| Rol | Claude Code: guía para Railway, que revisa cada captura antes del siguiente paso |
| Objetivo | Publicar core-service en Railway desde GitHub, con sus variables, y obtener su dirección pública |
| Contexto | El commit de la Parte A sin subir; Railway detectó el monorepo y propuso dos servicios |
| Datos o archivos | Mis capturas de Railway y de GitHub; las variables de core-service |
| Restricciones | En Railway solo core-service; acceso de Railway solo a este repositorio; «Wait for CI»; `WEB_APP_ORIGIN` al final; los valores ocultos en las capturas |
| Formato de salida | Una tabla por sección de Railway con el valor de cada campo |
| Criterios de aceptación | Despliegue en ACTIVE con Node 24.7 o más, y `/api/health` respondiendo por la dirección pública |

**Comprobaciones y resultado:** filas 10 a 12 de la sección 1. El push lo hice yo con `! git push`, porque el modo automático de Claude Code lo bloqueó. `/api/health` respondió `{"status":"ok","service":"core-service"}`, y Claude Code comprobó con `curl` que core-service ya consulta la base de producción. Con esa dirección, Claude Code hizo el commit `c43219d feat: reenviar /api de Vercel a core-service en Railway`.

### Prompt 7 · la web en Vercel y la dirección de Vercel en Railway (7 y 8 de diciembre de 2026)

Mensajes enviados, en orden (texto exacto entre comillas):

- «Me muestra esta ventana», con una captura de Vercel al entrar: «Secure Your Account with 2FA», con «Set Up Authenticator App» y «Remind Me in 1 Day», y el aviso «An authenticator app may be required in the future.». No se guarda en el repositorio.
- (8 de diciembre) «Ya termine la verificación en dos pasos. Guiame con el resto. Gracias»
- «Me sale esta ventana», con una captura de Vercel: «Start Building with Vercel», «Import Git Repository», con una casilla para la URL del repositorio y los botones GitHub, GitLab, Bitbucket y Origin, y arriba «Collaborate on a Pro Trial». No se guarda en el repositorio.
- «Si lo estaba,  no lo mostraba, regresque el navegador y ya aparace..»
- Una captura, sin texto, de «Import Git Repository» en Vercel: con la cuenta de GitHub elegida, la lista muestra un solo repositorio, `vehicle-control-app-web`, con su botón **Import**. No se guarda en el repositorio.
- Una captura, sin texto, de «New Project» en Vercel (equipo «Ivan's projects», plan Hobby): nombre propuesto `vehicle-control`, Root Directory `./` y Application Preset «Services». Vercel detectó tres apps (`apps/core-service`, `apps/web-app` y `prototipo-web-sesion-3`), cada una con «Import single project», y ofrecía «Import multi-service project» con un `vercel.json` en la raíz y un botón «Copy prompt». No se guarda en el repositorio.
- «Te muestro:», con una captura de «New Project» en Vercel después de «Import single project» en `web-app`: Root Directory `apps/web-app`, preset Vite, nombre `vehicle-control`, los comandos de compilación, salida e instalación sin cambiar (los que propone Vercel) y la variable `VITE_API_URL` = `/api` para «Production and Preview». No se guarda en el repositorio.
- «https://vehicle-control-flax.vercel.app/ingresar»
- «Listo», después de agregar `WEB_APP_ORIGIN` en Railway.
- «Vuelve a intentar. Graicas»

| Elemento | Contenido |
|---|---|
| Rol | Claude Code: guía para Vercel, que comprueba con `curl` lo publicado |
| Objetivo | Publicar solo la web en Vercel y poner su dirección en las variables de Railway, el último paso del instructor |
| Contexto | core-service publicado; `vercel.json` subido; Vercel detectó tres apps en el repositorio |
| Datos o archivos | Mis capturas de Vercel y de GitHub; `apps/web-app/vercel.json` |
| Restricciones | Solo la web en Vercel («Import single project»); `VITE_API_URL=/api`; `WEB_APP_ORIGIN` sin barra al final |
| Formato de salida | Los campos de **Configure Project** en una tabla; los resultados de cada comprobación |
| Criterios de aceptación | Las rutas de la web responden sin 404, `/api` llega a core-service, no hay credenciales en los archivos de la web y la API acepta el origen de Vercel |

**Comprobaciones y resultado:** filas 13 a 15 de la sección 1. La primera comprobación de `WEB_APP_ORIGIN` llegó antes de que terminara el despliegue; la segunda, un minuto después, salió bien.

### Prompt 8 · las pruebas en la dirección pública y el límite de intentos (8 de diciembre de 2026)

Mensajes enviados, en orden (texto exacto entre comillas):

- «Todo OK», sobre los siete puntos de la prueba en Chrome.
- «El mensaje no aparece nunca.», sobre la prueba del límite de intentos desde el celular.
- Respuesta a la pregunta de Claude Code sobre cómo contar los intentos de ingreso: «Por correo (Recomendado)».
- «En safari y en el celular todo funcionó bien.»
- `! git push` (subió `c43219d..7737998`).

| Elemento | Contenido |
|---|---|
| Rol | Claude Code: quien me propone las pruebas en el navegador, repite con `curl` lo que puede y corrige core-service |
| Objetivo | Comprobar en Chrome, Safari y el celular que la app funciona publicada, y que el límite de intentos se activa |
| Contexto | La primera prueba en la dirección pública; el límite de intentos no se activó desde el celular |
| Datos o archivos | La guía y el foro de Railway sobre las direcciones de quien llama; `limite-ingreso.guard.ts`, `configure-app.ts`, `sesion.reglas.ts`, sus pruebas y las e2e de acceso |
| Restricciones | No bajar la protección; cambiar la regla aprobada en la sesión 9 solo con mi decisión |
| Formato de salida | La explicación de por qué falla, una pregunta con opciones, el cambio con sus pruebas, un commit `fix` y la prueba repetida en la dirección pública |
| Criterios de aceptación | Al sexto intento con el mismo correo, «Hiciste demasiados intentos…», por cualquier camino; otro correo no queda bloqueado |

**Comprobaciones y resultado:** filas 16 a 20 de la sección 1. Commit `7737998 fix: contar los intentos de ingreso por correo`, subido por mí con `! git push`.

### Prompt 9 · cómo se publican los cambios desde ahora (8 de diciembre de 2026)

Mensajes enviados, en orden (texto exacto entre comillas):

- «Listo. Quiero hacerte una consulta, cuando realicemos un cambio en el front y en el back, tenemos que realizar siempre el deploy en railway. Te lo pregunto porque quiero seguir puliendo la app sobre todo en el tema visual y en lo que podamos mejorarla. Gracias.»

| Elemento | Contenido |
|---|---|
| Rol | Claude Code: quien explica cómo quedó el flujo de publicación |
| Objetivo | Saber si cada cambio de la web o de core-service exige desplegar a mano en Railway, porque quiero seguir puliendo la app |
| Contexto | Railway y Vercel conectados a `main`; las Watch Paths de Railway |
| Datos o archivos | La configuración de Railway y de Vercel de los prompts 6 y 7 |
| Restricciones | Sin cambios de configuración: solo explicar |
| Formato de salida | Una tabla de qué publica cada push y lo que sigue siendo a mano |
| Criterios de aceptación | Saber qué pasa con un cambio visual, uno de core-service y uno de los dos |

**Comprobaciones y resultado:** sin comprobaciones nuevas. La respuesta quedó en «Publicar en Railway y Vercel» de la guía de desarrollo: cada push a `main` publica solo, y son a mano las variables, las migraciones y la dirección de Railway.

### Prompt 10 · respaldo, costos, verificación en dos pasos y la prueba de guardar (8 de diciembre de 2026)

Mensajes enviados, en orden (texto exacto entre comillas):

- «Si, sigamos con la parte f. Gracias»
- Una captura, sin texto, de la confirmación «Multi-step restore» de Neon: «The restore operation occurs instantly», «Your `production` branch will remain unchanged» y «`branch_from_snapshot_Dec 8, 2026 9:09 AM GMT-5` will be created as a new branch». No se guarda en el repositorio.
- «Copia nuevamente en portapapeles»
- Dos capturas, sin texto, del SQL Editor de Neon con la consulta de comprobación (cómputo «Primary», base `neondb`): las dos dan `neondb`, 7 tablas, 5 reglas, 1 cuenta, 5 categorías y 1 vehículo; las columnas de ingresos, gastos y cuentas con contraseña quedaron fuera de la captura, y no se ve en cuál rama corrió cada una. No se guardan en el repositorio.
- Dos capturas, sin texto, del SQL Editor de Neon con la rama visible en el selector de arriba a la izquierda. En `branch_from_sn…` (la restaurada): `neondb`, 7 tablas, 5 reglas, 1 cuenta, 5 categorías, 1 vehículo, 1 ingreso, 1 gasto y 0 cuentas con contraseña. En `production`: lo mismo, pero con 1 cuenta con contraseña. No se guardan en el repositorio.
- «Que yo recuerde no realice ingresos y gastos en producción. Ya borre la rama. Gracias», con una captura de la página de ingreso de la web («Cerraste tu sesión.», con `segunda.prueba@example.com` en el correo), sin la barra de direcciones. No se guarda en el repositorio.
- «disculpa te mande la imagen que no era.», con una captura del detalle del taxi XYZ789 en modo oscuro: 1 ingreso, 1 gasto y 1 documento (el SOAT de ejemplo, vigente hasta el 15 de enero de 2027), y los totales de diciembre de 2026 en $ 0. Tampoco se ve la barra de direcciones. No se guarda en el repositorio.
- «Si, las pruebas fuero en vehicle-control-flax.vercel.app.» y «Todo OK», con una captura de `vehicle-control-flax.vercel.app/vehiculos/1`: 2 ingresos, 2 gastos y 1 documento, y los totales de diciembre en $ 65.000, $ 50.000 y $ 15.000. No se guarda en el repositorio.
- Tres capturas, sin texto, y el enlace `https://hasura.io/pricing/v2`: un recorte de Railway (la pestaña Variables, sin el consumo), **Billing** de Hasura Cloud («Update Billing Information» y «No invoices generated yet») y la lista de proyectos de Neon con su uso. No se guardan en el repositorio.
- Una captura, sin texto, de **Usage** de Railway: «Current Usage $0.02», «Estimated Month's Cost $0.01», «Credits Available $ 5.00», el proyecto `victorious-possibility` con «Current Cost $0.0219» y, arriba, «30 days or $4.98 left». No se guarda en el repositorio.
- «Faltan en las 4. Es necesario hacerlas en todos. Gracias», sobre la verificación en dos pasos en GitHub, Railway, Neon y Hasura Cloud.
- «Ya en GitHub»
- «Respuesta: Railways es con GitHub Hasura con google Neon con google»
- «Listo», después de revisar la verificación en dos pasos de mi cuenta de Google.

| Elemento | Contenido |
|---|---|
| Rol | Claude Code: guía para la Parte F, que prepara las consultas, busca los costos y escribe la documentación |
| Objetivo | Completar lo que la semana 11 pide además de publicar: respaldo y restauración, costos, verificación en dos pasos, volver atrás, guion y manual |
| Contexto | La app publicada; una sola copia manual en Neon, de antes de la contraseña de la demostración |
| Datos o archivos | Backup & Restore de Neon, las páginas de planes de Railway y de Hasura, los paneles de uso de cada servicio y una consulta que solo lee conteos |
| Restricciones | Restaurar sin tocar `production`; los códigos de recuperación, solo en mi gestor; costos con lo que muestran mis paneles, no supuestos |
| Formato de salida | Pasos por servicio, una tabla de costos y la sección de la guía |
| Criterios de aceptación | La copia se recupera y se distingue de `production`; la tabla dice qué vence antes de la entrega; las cinco cuentas tienen verificación en dos pasos |

**Comprobaciones y resultado:** filas 21 a 25 de la sección 1. En medio apareció que en la primera prueba no había registrado el ingreso y el gasto; los registré y eliminé aparte, y salió bien.

### Prompt 11 · la cuenta de Katerin y la validación con dos usuarios (8 de diciembre de 2026)

Mensajes enviados, en orden (texto exacto entre comillas):

- «Creemos la cuenta de katerin en producción. Ella está presente. Gracias»
- «Todo salió como me lo digistes.»
- «Valide que las 5 puntos son correctos en los dos usuarios. Nada falló hasta ahora Dice que le gusto mucho la parte visual y lo organizada e intuitiva que es la app Gracias»

| Elemento | Contenido |
|---|---|
| Rol | Claude Code: quien prepara y prueba la plantilla SQL de la cuenta y me guía en la validación |
| Objetivo | Crear la cuenta de Katerin en producción con ella presente y validar la app con dos usuarios a la vez |
| Contexto | Katerin presente; la primera versión no tiene «cambiar contraseña» ni «recuperar contraseña» |
| Datos o archivos | Una plantilla SQL con la cuenta y sus 5 categorías, y `npm run contrasena` |
| Restricciones | Katerin escribe su contraseña sin que yo la vea; su correo, la plantilla y el hash no van al repositorio ni al chat; lo que ella registre no se copia en la evidencia |
| Formato de salida | Pasos numerados y una tabla de la validación, con una columna por usuario |
| Criterios de aceptación | Su cuenta activa, con contraseña y 5 categorías; cada usuario ve solo lo suyo |

**Comprobaciones y resultado:** filas 26 a 28 de la sección 1. Claude Code probó antes la plantilla en un PostgreSQL desechable. Después reemplacé la copia de Neon por una que ya incluye la cuenta de Katerin.

### Prompt 12 · el cierre de la sesión (8 de diciembre de 2026)

Mensajes enviados, en orden (texto exacto entre comillas):

- «Cerremos hoy.», con una captura de **Backup & Restore** de Neon: la copia nueva «production at 2026-12-08 15:46:56 UTC (manual)», sin vencimiento. No se guarda en el repositorio.

| Elemento | Contenido |
|---|---|
| Rol | Claude Code: quien redacta la evidencia completa y los documentos, toma las capturas y corre las comprobaciones |
| Objetivo | Cerrar la sesión 22 en su versión 1.0 |
| Contexto | Todo el despliegue verificado; la evidencia en versión 0.1 con las notas de la sesión |
| Datos o archivos | Esta evidencia, la skill `cerrar-sesion` y los documentos de la sección 1 |
| Restricciones | No inventar lo que no quedó anotado; capturas desde la dirección pública sin la contraseña de la demostración; un solo commit `docs` |
| Formato de salida | La evidencia 1.0, los documentos al día, el PDF y el commit con su etiqueta cuando lo pida |
| Criterios de aceptación | Las pruebas del cierre pasan y todo lo que dice la evidencia se puede comprobar |

**Comprobaciones y resultado:** sección 3.

## 5. Guion para mostrarle la app al instructor

Con la cuenta de demostración, `titular.prueba@example.com`. La contraseña se la doy aparte; no va en el repositorio.

1. Abrir https://vehicle-control-flax.vercel.app en el computador e ingresar.
2. En «Mis vehículos», mostrar la flota con el taxi XYZ789 y los próximos vencimientos.
3. Recargar la página: la sesión sigue abierta.
4. Entrar al taxi: sus datos, los registros y los totales del mes.
5. Registrar el ingreso del día (la cuota del taxi) y un gasto, y ver cómo cambian los totales.
6. Ver los documentos del taxi: el SOAT de ejemplo y su estado.
7. Abrir la misma dirección en el celular para mostrar la versión móvil.
8. Cerrar sesión.

Después, eliminar el ingreso y el gasto de la demostración para dejar la cuenta como estaba.

## 6. Pendientes y próximo paso

| Pendiente | Responsable | Fecha |
|---|---|---|
| Pasar Railway de la prueba al plan Free (o a Hobby, 5 dólares al mes), o Railway apaga core-service | Ivan | Antes del 6 de enero de 2027 |
| Comentarle al instructor que Vercel Hobby es para uso personal y no comercial, y mostrarle la app con el guion del apartado 5 | Ivan | Por definir |
| Reemplazar la copia manual de Neon cada cierto tiempo, ahora que Katerin registra datos reales | Ivan | Por definir |
| Ensayar volver a una versión anterior en Vercel y en Railway | Ivan, con Claude Code | Por definir |
| Revisar a qué repositorios tienen acceso Netlify y Render en GitHub, o quitarlos si ya no se usan | Ivan | Por definir |
| Revisar y borrar, si sobran, las ramas del proyecto de desarrollo en Neon que dejó la restauración del 7 de diciembre | Ivan, con Claude Code | Por definir |
| `minimatch` en `npm audit` (de la sesión 20) | Claude Code | Por definir |

**Próximo paso:** seguir puliendo la app, sobre todo lo visual, con el flujo de siempre: cambio en local, capturas, pruebas, commit y push; Vercel y Railway publican solos.

## Fuentes

- Railway, «Pricing Plans»: https://docs.railway.com/reference/pricing/plans (consultada el 8 de diciembre de 2026).
- Railway Central Station, «Express rate limiting security»: https://station.railway.com/questions/express-rate-limiting-security-trusted-ad01e74d, y «Supported trust model for client IP headers behind Railway HTTP ingress»: https://station.railway.com/questions/supported-trust-model-for-client-ip-head-aafb68bc.
- Hasura, precios de Hasura Cloud v2: https://hasura.io/pricing/v2.
- Neon, «Backup & restore»: https://neon.com/docs/guides/backup-restore.

## Historial de versiones

| Versión | Fecha | Cambios |
|---|---|---|
| 0.1 | 7 de diciembre de 2026 | Apertura: la indicación del instructor, mis decisiones sobre la cookie, la base de producción y la cuenta de demostración, y el registro de mis mensajes. Después, la Parte A en core-service con sus pruebas y las sugerencias de revisión. |
| 1.0 | 8 de diciembre de 2026 | Cierre: la publicación completa en Railway y Vercel, el límite de intentos por correo, la Parte F (restauración, costos, verificación en dos pasos, guion y manual), la cuenta de Katerin y la validación con dos usuarios; las capturas, las pruebas del cierre, los doce prompts y los pendientes. |
