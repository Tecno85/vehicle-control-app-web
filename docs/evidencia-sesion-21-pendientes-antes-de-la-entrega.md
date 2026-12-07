# Evidencia de sesión 21: pendientes antes de la entrega

| Proyecto | Integrantes y versión |
|---|---|
| VehicleControlApp Web · DazaDev | Ivan Dario Madrid Daza, trabajo individual. Versión 0.1 del 7 de diciembre de 2026. |

**Por qué hago este trabajo.** El 7 de diciembre de 2026 recibí nueva información del instructor: la entrega del proyecto sería la primera semana de febrero de 2027, no el 17 de diciembre de 2026 (el día exacto está por definir). Con más tiempo, le pedí a Claude Code revisar qué pendientes se pueden hacer ya, sin esperar las indicaciones del instructor sobre la publicación. Después de cerrar la [sesión 20](evidencia-sesion-20-manual-de-uso.md) en su versión 1.1, abrí esta sesión para hacerlos, empezando por la recarga doble (A5), el único defecto conocido que Katerin se puede encontrar.

**Mis decisiones del 7 de diciembre de 2026**, después de la propuesta de Claude Code:
- Adelantar algunos pendientes que había dejado para después de entregar en el SENA, empezando por la recarga doble. Lo que depende de publicar sigue esperando la recomendación del instructor.
- Para la recarga doble, entre las dos opciones de la [evidencia de sesión 9](evidencia-sesion-9-acceso.md) (apartado 6) y de su revisión (hallazgo A11): **repetir el mismo token siguiente**, no crear un token hermano. Así un token robado no abre una segunda cadena de renovaciones que la detección no encuentre.
- **Margen de gracia de 10 segundos.**
- **La clave del token siguiente sale de `JWT_SECRET`**, con un uso distinto, para no tener otro secreto que manejar en mi equipo ni al publicar.

## 1. Registro de trabajo real

| Fecha real | Trabajo realizado | Comprobación o resultado | Archivos |
|---|---|---|---|
| 7 dic 2026 | Le conté a Claude Code la nueva fecha de entrega y le pedí revisar qué pendientes podemos hacer hoy, y subir primero lo que ya habíamos hecho. Claude Code los separó: los que no dependen del instructor ni de Katerin (la recarga doble, un aviso cuando una pantalla falla, sacar `EstadoDeCarga` y `useDatosRemotos` de `features/vehiculos/`, el ícono en Safari, las pruebas unitarias de la web y dividir el paquete) y los que esperan (publicar, la segunda prueba con Katerin, las fotos del manual en el celular, el dossier, la presentación, el caso rechazado y desde cuándo aplica un cambio de cuota). Recomendó abrir esta sesión y empezar por la recarga doble | Lista armada a partir del backlog futuro, el estado del proyecto y los pendientes de la sesión 20 | — |
| 7 dic 2026 | Aprobé. Claude Code subió los commits `e0a017e`, `72c9ab8` y `7cfbc94` con la etiqueta `sesion-20-v1.1` | La revisión automática de GitHub ([47829456487](https://github.com/Tecno85/vehicle-control-app-web/actions/runs/47829456487)) terminó con «success» | — |
| 7 dic 2026 | Claude Code me preguntó cómo resolver la recarga doble, con el diseño de la sesión 9 y su revisión. Escogí las tres opciones recomendadas: el mismo token siguiente, un margen de 10 segundos y la clave derivada de `JWT_SECRET`. Revisó cómo lo hacen otros servicios: Okta, Auth0, WorkOS y Ory tienen un margen parecido, y WorkOS también devuelve el mismo token nuevo | Fuentes al final de esta evidencia | — |
| 7 dic 2026 | Claude Code lo aplicó en `sesion.service.ts`. Al renovar, el token siguiente ya no es al azar: es un HMAC del anterior con una clave derivada de `JWT_SECRET` (HKDF), y la base sigue guardando solo su SHA-256. Si vuelve un token cambiado hace menos de 10 segundos y su token siguiente sigue abierto, core-service entrega ese mismo token, sin crear otro; si no, cierra todo ese ingreso, como antes. Si dos renovaciones con el mismo token llegan a la vez, la segunda choca con la regla de que `token_hash` es único y recibe el token que guardó la primera. Cerrar sesión ahora cierra todo el ingreso, no solo su token, para que el token anterior no lo reabra dentro del margen. El margen va en `sesion.reglas.ts`. No hace falta migración | `npm run check`: 237 pruebas (9 nuevas en `sesion.service.spec.ts`). `npm run test:e2e`: 76 pruebas (4 nuevas en `acceso.e2e-spec.ts`: la recarga doble, dos renovaciones a la vez, un token cuyo siguiente ya se usó y el cierre; la de la reutilización ahora adelanta el reloj 11 segundos). `npm run build` y el recorrido de Playwright (1 prueba): todo pasó. El Hasura simulado de las e2e ahora responde un `token_hash` repetido como Hasura, con `constraint-violation` | `apps/core-service/src/auth/sesion.service.ts`, `sesion.reglas.ts` y `sesion.service.spec.ts`, `apps/core-service/test/acceso.e2e-spec.ts` y `hasura-simulado.ts` |
| 7 dic 2026 | Claude Code repitió en Chrome la prueba de la recarga doble de la sesión 9, con el Hasura falso tardando 250 ms en cada consulta, como Hasura Cloud. Para comprobar que la prueba detecta la falla, la corrió también con el código de antes del cambio | Con el cambio: la sesión siguió en los seis casos (100, 300, 500, 700, 900 y 1200 ms), sin avisos de reutilización; a 300 y 500 ms core-service entregó el mismo token siguiente. Con el código anterior: se perdió la sesión a 300 y 500 ms, con un aviso de reutilización en cada caso | Fuera del repositorio, `Asesor_Técnico/Sesión_21/scripts-recarga-doble/` (`doble-recarga.mjs` y `resultado-con-margen.txt`) |
| 7 dic 2026 | Claude Code puso al día los documentos que daban la recarga doble como límite conocido: la API, la guía de desarrollo, el backlog futuro, AGENTS.md, el contexto y una nota en la evidencia de la sesión 9 | `git diff --check` sin errores | `docs/api-core-service.md`, `docs/guia-desarrollo.md`, `docs/backlog-futuro.md`, `AGENTS.md`, `docs/contexto-proyecto.md`, `docs/evidencia-sesion-9-acceso.md`, `docs/evidencias.md` |
| 7 dic 2026 | Le pedí seguir. Claude Code sacó de `features/vehiculos/` lo que usan todos los dominios: `EstadoDeCarga` pasó a `components/` y `useDatosRemotos` a `utils/`, los dos con `git mv` para conservar su historia; `comoApiError` pasó a `api/api-client.ts`, junto a `ApiError`; y `useVehiculo`, que es solo de vehículos, quedó en `features/vehiculos/useVehiculo.ts`. Cambiaron solo los imports de 21 archivos, no el comportamiento. Lo quitó del backlog futuro y de AGENTS.md | `npm run check` (237 pruebas), `npm run build`, `npm run test:e2e` (76 pruebas) y el recorrido de Playwright (1 prueba): todo pasó. En Chrome, con el Hasura falso, las 10 páginas que usan estos archivos cargaron con su título y `/vehiculos/999` con su aviso de error, sin errores en la consola (`Asesor_Técnico/Sesión_21/scripts-orden/`) | `apps/web-app/src/components/EstadoDeCarga.tsx`, `apps/web-app/src/utils/useDatosRemotos.ts`, `apps/web-app/src/api/api-client.ts`, `apps/web-app/src/features/vehiculos/useVehiculo.ts` y los imports de `features/`; `docs/backlog-futuro.md`, `AGENTS.md` |
| 7 dic 2026 | Para el aviso cuando una pantalla falla, Claude Code hizo una maqueta con dos opciones, armadas con las clases de la app real en Chrome con el Hasura falso: A, dentro de la app, con el encabezado, «Cerrar sesión», «Recargar la página» e «Ir a Mis vehículos»; y B, en la pantalla de bienvenida, como la de ingreso, con «Recargar la página». Recomendó A, con B de respaldo para lo que falle fuera de las páginas con sesión. Escogí esa recomendación | Comparación a 1280 px en modo claro y a 360 px en modo oscuro | Fuera del repositorio, `Asesor_Técnico/Sesión_21/maqueta-aviso-de-error/` |
| 7 dic 2026 | Claude Code lo aplicó. `AtraparError` es el componente que atrapa el error al dibujar (React solo lo permite con un componente de clase). En `RutaProtegida`, si una página con sesión falla, se ve el aviso A; cambia con cada dirección, así que al ir a otra página se vuelve a intentar. En la flota, el aviso no ofrece ir a la flota. En `App.tsx`, el aviso B atrapa lo demás, como la página de ingreso. Los errores de las peticiones no cambian: cada pantalla los sigue mostrando con su mensaje | `npm run check` (237 pruebas), `npm run build`, `npm run test:e2e` (76 pruebas) y el recorrido de Playwright (1 prueba): todo pasó. En Chrome, con el Hasura falso, el script intercepta el archivo de una página que sirve Vite y le agrega un error, sin tocar el código del repositorio: 14 comprobaciones bien a 1280 y a 360 px (los dos avisos, «Ir a Mis vehículos» que muestra la flota, «Recargar la página» que muestra la página, el aviso de la flota sin el botón a la flota) y sin otros errores en la consola | `apps/web-app/src/components/AtraparError.tsx`, `apps/web-app/src/features/auth/RutaProtegida.tsx`, `apps/web-app/src/App.tsx`; fuera del repositorio, `Asesor_Técnico/Sesión_21/prueba-aviso-de-error/prueba.mjs` |
| 7 dic 2026 | Le pedí subir los commits. Claude Code subió `0c0da03`, `b8d64ac` y `4652015` | La revisión automática de GitHub ([47835627820](https://github.com/Tecno85/vehicle-control-app-web/actions/runs/47835627820)) terminó con «success» | — |
| 7 dic 2026 | Le pedí seguir. Claude Code recomendó empezar por las pruebas unitarias de la web, porque no cambian nada que Katerin vea (dividir el paquete cambia la carga entre páginas y pide maqueta). Instaló Vitest 5.1.2, la versión estable recomendada (`latest` en npm; core-service sigue con la 4.1.12), y escribió 40 pruebas de las reglas de los cinco formularios: vehículos, ingresos, gastos, categorías y documentos. Las pruebas encontraron un desajuste: en ingresos y gastos, la web aceptaba una fecha que no existe, como «2026-02-30», que core-service rechaza desde la revisión de código del mismo día. La función que ya usaban los documentos pasó a `utils/fechas.ts` y ahora la usan los tres formularios, con el mismo mensaje, «Escribe una fecha válida.» | `npm run check`: 237 pruebas de core-service y 40 de la web, en unos 4 segundos. Con el código anterior de ingresos y gastos, fallan justo las dos pruebas de esa fecha. `npm run build` (sin las pruebas en el paquete), `npm run test:e2e` (76 pruebas) y el recorrido de Playwright (1 prueba): todo pasó. La revisión de GitHub corre `npm test`, así que también corre las nuevas | `apps/web-app/package.json`, `vite.config.ts`, `src/utils/fechas.ts`, los cinco `*-formulario.ts` con su `*-formulario.spec.ts`, `package-lock.json`; `docs/guia-desarrollo.md`, `docs/backlog-futuro.md` |
| 7 dic 2026 | Le pedí pasar core-service a Vitest 5. Claude Code lo actualizó de la 4.1.12 a la 5.1.2, la misma de la web; no hizo falta cambiar ninguna prueba ni la configuración | `npm run check` (237 pruebas de core-service y 40 de la web), `npm run build`, `npm run test:e2e` (76 pruebas) y el recorrido de Playwright (1 prueba): todo pasó. `npm audit` sigue con las mismas 2 vulnerabilidades bajas de `minimatch` en `@nestjs/cli`, ya anotadas como pendiente | `apps/core-service/package.json`, `package-lock.json` |

**Capturas del aviso cuando una pantalla falla.** Tomadas por el script de la fila anterior, con el error agregado solo en Chrome.

| Aviso | 1280 px, modo claro | 360 px, modo oscuro |
|---|---|---|
| A: una página con sesión (el detalle del taxi) | ![Aviso dentro de la app a 1280 px](evidencia-sesion-21/capturas/aviso-error-app-1280-claro.webp) | ![Aviso dentro de la app a 360 px](evidencia-sesion-21/capturas/aviso-error-app-360-oscuro.webp) |
| B: la página de ingreso | ![Aviso en la pantalla de bienvenida a 1280 px](evidencia-sesion-21/capturas/aviso-error-ingreso-1280-claro.webp) | ![Aviso en la pantalla de bienvenida a 360 px](evidencia-sesion-21/capturas/aviso-error-ingreso-360-oscuro.webp) |

**Sin capturas de la recarga doble.** La recarga doble no cambia ninguna pantalla: la prueba es el resultado de `doble-recarga.mjs` de la fila anterior.

## 2. Registro de prompts

Mensajes exactos, para redactar los prompts completos al cerrar la sesión.

```text
Quiero que miremos de los puntos que quedan pendientes que podríamos realizar hoy, según nueva información del instructor la entrega del proyecto seria para la primera semana de febrero del 2027. Creo que tenemos tiempo todavia. Es mejor hacer commits de los cambios que hicimos primero y después realizar los otros cambios. Qué me dices. Gracias.
```

```text
Si, gracias.
```

```text
Sigamos, gracias
```

En el cuadro de opciones escogí «Mismo token siguiente (Recomendado)», «10 segundos (Recomendado)» y «Derivada de JWT_SECRET (Recomendado)». Para el aviso cuando una pantalla falla, escogí «A, con B de respaldo (Recomendado)».

```text
Listo, sube los commits y seguimos. Gracias
```

```text
Pasemos el core-service a la 5, después sigamos con lo que me recomiendas. Gracias
```

## 3. Pendientes y próximo paso

| Pendiente | Responsable | Fecha |
|---|---|---|
| Probar la recarga doble con Neon y Hasura Cloud, en mi equipo | Ivan | Por definir |
| Revisar el ícono en Safari | Ivan | Por definir |
| La fecha exacta de la entrega, en la primera semana de febrero de 2027 | Instructor | Por definir |

## Fuentes

- [Evidencia de sesión 9](evidencia-sesion-9-acceso.md), apartado 6, y el diseño de la solución en `Asesor_Técnico/Sesión_9/pendiente-recarga-doble.md`, con el hallazgo A11 de la revisión del cierre de las sesiones 8 y 9.
- Okta, «Refresh access tokens and rotate refresh tokens»: https://developer.okta.com/docs/guides/refresh-tokens/main/
- Auth0, «Configure Refresh Token Rotation»: https://auth0.com/docs/secure/tokens/refresh-tokens/configure-refresh-token-rotation
- WorkOS, «Session resilience»: https://workos.com/docs/authkit/session-resilience
- Ory, «Graceful refresh token rotation»: https://www.ory.com/docs/hydra/guides/graceful-token-refresh

## Historial de versiones

| Versión | Fecha | Cambios |
|---|---|---|
| 0.1 | 7 de diciembre de 2026 | Apertura: la nueva fecha de entrega, mis decisiones sobre la recarga doble, el cambio con sus pruebas y el registro de mis mensajes. Después, el orden de `EstadoDeCarga` y `useDatosRemotos`, y el aviso cuando una pantalla falla, con su maqueta, sus pruebas y sus capturas. |
