# Evidencia de sesión 22: despliegue

| Proyecto | Integrantes y versión |
|---|---|
| VehicleControlApp Web · DazaDev | Ivan Dario Madrid Daza, trabajo individual. Versión 0.1 del 7 de diciembre de 2026. En curso. |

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

**Autoría.** Escribo en primera persona lo que decidí, aprobé, pedí hacer o probé. Claude Code (Claude Opus 5.5) redactó esta evidencia y el plan, y ejecutó los cambios de código y las comprobaciones. Los pasos en Railway, Vercel, Neon y Hasura Cloud los hago yo, porque usan mis cuentas y mis secretos, que no pasan por el chat.

## 1. Registro de trabajo real

| Fecha real | Trabajo realizado | Comprobación o resultado | Archivos |
|---|---|---|---|
| 7 dic 2026 | Le conté a Claude Code la indicación del instructor y le pedí analizar el proceso y guiarme. Claude Code revisó el código y la semana 11 de la cartilla. Encontró el problema de la cookie entre `vercel.app` y `railway.app` y lo que falta en core-service (el puerto, la dirección de la web, los proxies y el arranque sin `JWT_SECRET`). Me preguntó cómo resolver la cookie y qué base usar. Escogí que Vercel reenvíe `/api` a Railway, y una base y un Hasura de producción desde el inicio | Plan en cinco partes: el código, la base y Hasura de producción, Railway, Vercel y la dirección de Vercel en Railway. Incluye cómo verificar, la tabla de cumplimiento de la semana 11 y qué cambiaría si el instructor pide otra cosa | Fuera del repositorio, `Asesor_Técnico/plan-despliegue-railway-vercel.md` |
| 7 dic 2026 | Le pregunté si la cuenta de demostración podía ser la que ya tenemos o era mejor crear una nueva. Claude Code recomendó conservar `titular.prueba@example.com`: `datos_ficticios.sql` la crea con el taxi XYZ789 y sus registros, así que el instructor ve una flota con datos y no hay un script nuevo. Con una contraseña nueva en producción, porque el correo es público en el repositorio. Aprobé el plan con ese cambio | — | — |
| 7 dic 2026 | Claude Code empezó la Parte A en core-service. El puerto sale de `PORT` (3000 si no está). La dirección de la web sale de `WEB_APP_ORIGIN` (`http://localhost:5173` si no está): si trae barra o ruta al final, core-service no arranca. `PROXIES_DE_CONFIANZA` dice cuántos proxies hay delante (0 si no está), para que el límite de intentos cuente por persona (A12). Con `NODE_ENV=production`, core-service no arranca si faltan `JWT_SECRET`, `HASURA_GRAPHQL_URL` o `HASURA_ADMIN_SECRET`, y el mensaje dice cuál falta, sin mostrar valores (A13). En desarrollo todo sigue igual | Antes de terminar, le pasé a Claude Code unas sugerencias de revisión (fila siguiente) | `apps/core-service/src/configure-app.ts`, `main.ts`, `auth/auth.config.ts`, `hasura/hasura.config.ts` |
| 7 dic 2026 | Le pasé a Claude Code unas sugerencias de revisión del plan y de la Parte A. Las revisó contra el código: el typecheck sí fallaba, por el tipo del servidor Express, y lo corrigió. El `.env.example` de la web sigue con `http://localhost:3000/api`, porque Vite no reenvía `/api` en desarrollo; `/api` va solo en las variables de Vercel. El de core-service explica las variables nuevas, sin valores. Node 24.7 o más quedó fijado en `engines` de la raíz (`^24.7.0`), que necesita argon2. Agregó las pruebas: unitarias de la configuración y del arranque estricto, y e2e de la app publicada. Las e2e prueban el origen de la web publicada, con y sin `Sec-Fetch-Site`, y que un `X-Forwarded-For` inventado no salta el límite. Sobre `PROXIES_DE_CONFIANZA`, recomendó empezar en 1 y no en 2: con las e2e se ve que un número de más deja saltar el límite. También corrigió el README (las pruebas unitarias ya son de las dos apps) y el encabezado del contexto, que seguía en la sesión 17. Las demás sugerencias (respaldo y restauración, costos, verificación en dos pasos, volver a una versión anterior, validación con dos usuarios, guion y manual) pasaron al plan como Parte F | `npm run check`: 243 pruebas de core-service (6 nuevas) y 40 de la web. `npm run build`, `npm run test:e2e` (79 pruebas, 3 nuevas) y el recorrido de Playwright (1 prueba): todo pasó. Las e2e nuevas fallan como deben con 0 proxies (la otra persona queda bloqueada) y con 2 (el `X-Forwarded-For` inventado salta el límite). Lo compilado, sin `.env`: con `NODE_ENV=production` no arranca («Falta JWT_SECRET…»); con `WEB_APP_ORIGIN` con barra final tampoco; sin variables y con `PORT=3999`, `/api/health` respondió bien en ese puerto | `apps/core-service/src/configure-app.ts` y `configure-app.spec.ts`, `auth/auth.config.spec.ts`, `hasura/hasura.config.spec.ts`, `test/acceso.e2e-spec.ts`, `apps/core-service/.env.example`, `apps/web-app/.env.example`, `package.json`, `package-lock.json`, `docs/api-core-service.md`, `docs/backlog-futuro.md`, `README.md`, `docs/contexto-proyecto.md`; fuera del repositorio, `Asesor_Técnico/Sesión_22/sugerencias-revision-parte-a.md` y el plan |

## 2. Mis mensajes

Texto exacto de cada mensaje, en orden. Con ellos se redactan los prompts al cerrar la sesión.

1. «El instructor me comentó que para el despliegue lo hagmos con railway en la cuenta gratuita, me dice que lo conecte con el GitGub, pero que solo conecte al despliegue del core, en este debo subir las variables de entorno, cuando ya esté desplegado ahi, me indica que vaya a versel y en versel desplego solo el front, configurando las variables de entorno. Luego debo tomar la URL que genera y cambiarla en el railway en las variables de entorno de la web que está consultando. Esto es lo que el me indico. Ahora necesito que me ayudes a realizar paso a paso el proceso, el me dio esta idea general. Pero quiero que analises bien el proceso y me guies paso a paso. Qué te parece. Gracias»
2. Respuestas a las dos preguntas de Claude Code: «Vercel reenvía /api a Railway (Recomendado)» y «Una de producción desde el inicio».
3. «El punto 4 de la parte B, la cuenta de demostración, podemos dejar la que tenemos actualmente o es mejor crear una nueva. Gracias»
4. «Quiero que veas estas sugerencias que se nos dan. Gracias», con una lista de sugerencias pegada (texto completo en `Asesor_Técnico/Sesión_22/sugerencias-revision-parte-a.md`).
5. «Sigamos, analiza lo que te pasé. gracias»

## Historial de versiones

| Versión | Fecha | Cambios |
|---|---|---|
| 0.1 | 7 de diciembre de 2026 | Apertura: la indicación del instructor, mis decisiones sobre la cookie, la base de producción y la cuenta de demostración, y el registro de mis mensajes. Después, la Parte A en core-service con sus pruebas y las sugerencias de revisión. |
