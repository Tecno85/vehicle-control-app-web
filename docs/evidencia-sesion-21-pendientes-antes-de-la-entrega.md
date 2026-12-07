# Evidencia de sesión 21: pendientes antes de la entrega

| Proyecto | Integrantes y versión |
|---|---|
| VehicleControlApp Web · DazaDev | Ivan Dario Madrid Daza, trabajo individual. Versión 1.0 del 7 de diciembre de 2026. Cerrada el 7 de diciembre de 2026. |

**Por qué hago este trabajo.** El 7 de diciembre de 2026 recibí nueva información del instructor: la entrega del proyecto sería la primera semana de febrero de 2027, no el 17 de diciembre de 2026 (el día exacto está por definir). Con más tiempo, le pedí a Claude Code revisar qué pendientes se pueden hacer ya, sin esperar las indicaciones del instructor sobre la publicación. Después de cerrar la [sesión 20](evidencia-sesion-20-manual-de-uso.md) en su versión 1.1, abrí esta sesión para hacerlos, empezando por la recarga doble (A5), el único defecto conocido que Katerin se podía encontrar.

**Mis decisiones del 7 de diciembre de 2026**, cada una después de la propuesta de Claude Code o de ver una maqueta:
- Adelantar algunos pendientes que había dejado para después de entregar en el SENA, empezando por la recarga doble. Lo que depende de publicar sigue esperando la recomendación del instructor.
- Para la recarga doble, entre las dos opciones de la [evidencia de sesión 9](evidencia-sesion-9-acceso.md) (apartado 6) y de su revisión (hallazgo A11): **repetir el mismo token siguiente**, no crear un token hermano. Así un token robado no abre una segunda cadena de renovaciones que la detección no encuentre. **Margen de gracia de 10 segundos.** **La clave del token siguiente sale de `JWT_SECRET`**, con un uso distinto, para no tener otro secreto que manejar en mi equipo ni al publicar.
- **Un aviso cuando una pantalla falla**, en vez de dejar la app en blanco: dentro de la app para las páginas con sesión (opción A de la maqueta) y en la pantalla de bienvenida para lo demás (opción B, de respaldo).
- **Pruebas unitarias de la web**, empezando por las reglas de los formularios, con Vitest 5; y **core-service también en Vitest 5**, para tener una sola versión.
- **No dividir el paquete de la web por páginas.** Escogí cómo se vería la carga (seguir con «Comprobando tu sesión…»), pero al medirlo la primera carga bajaba solo unos 17 kB comprimidos, y lo descarté.
- **El ícono en Safari queda como límite conocido:** en modo oscuro, la pestaña lo muestra sin su borde gris.

**Lo que probé yo.** La recarga doble con Neon y Hasura Cloud, y el ícono en Safari, en mi equipo (filas finales de la sección 1).

**Autoría.** Escribo en primera persona lo que decidí, aprobé, pedí hacer o probé. Claude Code (Claude Opus 5.5) redactó esta evidencia y los documentos, hizo las maquetas y ejecutó los cambios, las pruebas de Chrome y las comprobaciones. No hubo borradores de prompt: mis mensajes son el texto de cada prompt.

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
| 7 dic 2026 | Claude Code siguió con dividir el paquete de la web por páginas. Midió primero con una compilación de prueba, sin commit, y vio que React Router 8 hace cada cambio de página en una transición de React: al navegar, la página anterior sigue en pantalla hasta que llega la nueva. La espera solo se vería al abrir o recargar una página con sesión. Para ese momento hizo una maqueta: A, el encabezado de la app con «Cargando la página…»; B, seguir con «Comprobando tu sesión…» hasta que llegue la página. Escogí B | Comparación a 1280 px en modo claro y a 360 px en modo oscuro | Fuera del repositorio, `Asesor_Técnico/Sesión_21/maqueta-carga-de-paginas/` |
| 7 dic 2026 | Claude Code lo aplicó y, al revisar la compilación, encontró que la página de ingreso carga desde el inicio, además del archivo principal, tres bloques compartidos con las piezas de Material UI que usa. Midió lo que descarga la primera carga: antes, un archivo de 615,8 kB (186,6 kB comprimido); dividido, cinco archivos con 522,6 kB (169,3 kB comprimido). La ganancia era de unos 17 kB comprimidos, cerca del 9 %, porque casi todo es React y Material UI. Me recomendó descartarlo y lo acepté: la ganancia no justifica cargar en dos pasos al recargar una página. El código quedó como estaba | `npm run check` (237 y 40 pruebas) y la compilación pasaron con el cambio, antes de descartarlo. Después, la compilación volvió al archivo de 615,78 kB | `docs/backlog-futuro.md` |
| 7 dic 2026 | Le dije a Claude Code que sí. Subió `a61db79` y `8d4037b` | La revisión automática de GitHub ([47840435422](https://github.com/Tecno85/vehicle-control-app-web/actions/runs/47840435422)) terminó con «success», con las pruebas unitarias de la web incluidas | — |
| 7 dic 2026 | Le pedí a Claude Code que me guiara en lo que faltaba: la recarga doble con Neon y Hasura Cloud, y el ícono en Safari. Me dio los pasos de las dos pruebas y me dejó en el portapapeles una consulta para Neon que cuenta las renovaciones abiertas de cada ingreso. Revisé el ícono en Safari: en modo claro se ve bien, como en Chrome y en Edge, pero en modo oscuro no sale el borde gris | Lo que vi en Safari, en mi equipo. La evidencia de sesión 17 ya lo había previsto como límite: Safari no sigue el modo de la página en el ícono de la pestaña | — |
| 7 dic 2026 | Claude Code me explicó que el borde va dentro del dibujo y solo aparece cuando el navegador le dice al ícono que está en modo oscuro, cosa que Safari no hace. Las dos formas de arreglarlo no eran sencillas y seguras a la vez: un borde siempre visible cambiaba el ícono que Katerin aprobó en modo claro, y dos íconos, uno por modo, dependían de algo que Safari quizá no respeta. Decidí dejarlo como límite conocido. También probé la recarga doble con Neon y Hasura Cloud, recargando varias veces seguidas el detalle de un vehículo: salió bien, sin volver a la página de ingreso | La consulta en Neon dio un solo ingreso de la última hora, con 9 renovaciones y 1 abierta, del 7 de diciembre de 2026 entre las 9:23 y las 9:24 (hora de Colombia): las recargas dobles no lo cerraron | `docs/backlog-futuro.md`, `AGENTS.md`, `docs/contexto-proyecto.md`, nota en `docs/evidencia-sesion-17-mejoras-visuales.md` |
| 7 dic 2026 | Le pedí cerrar la sesión. Claude Code corrió las comprobaciones del cierre (sección 3). El recorrido de Playwright no corrió la primera vez porque mis servidores de la prueba con Neon ocupaban los puertos 3000 y 5173; Claude Code los detuvo (solo vite, nest y su proceso compilado) y pasó. En la revisión del orden, las cinco pruebas nuevas de la web salían como archivos sin importadores, porque una prueba no se importa: Claude Code ajustó ese comando de la guía para que las salte. Repitió en Chrome la prueba del aviso cuando una pantalla falla; el script volvió a escribir una de las capturas, que cambiaba solo por la animación del mapa, y se dejó la del commit | Sección 3 | `docs/guia-desarrollo.md` y esta evidencia |

## 2. Capturas

### El aviso cuando una pantalla falla

| Ficha | Contenido |
|---|---|
| Objetivo | Que Katerin sepa que algo falló al mostrar una página, que lo que ya guardó sigue guardado y que pueda seguir sin quedarse en una pantalla en blanco |
| Usuario / HU | Katerin, en cualquier página. No responde a una historia de usuario nueva: cubre un error inesperado de todas |
| Acción principal | «Recargar la página» |
| Regreso | A: «Ir a Mis vehículos» (no aparece si lo que falla es la flota) o cualquier otra página desde el navegador. B: solo recargar |
| Capturas | Las tomó el script de la prueba (fila del aviso en la sección 1), con el error agregado solo en Chrome |

**Captura 01.** A, dentro de la app: el detalle del taxi falla a 1280 px en modo claro. Siguen el encabezado y «Cerrar sesión».

![A, dentro de la app: el detalle del taxi falla a 1280 px en modo claro. Siguen el encabezado y «Cerrar sesión».](evidencia-sesion-21/capturas/aviso-error-app-1280-claro.webp)

**Captura 02.** B, el respaldo: la página de ingreso falla a 1280 px en modo claro. El aviso va en la pantalla de bienvenida, solo con «Recargar la página».

![B, el respaldo: la página de ingreso falla a 1280 px en modo claro. El aviso va en la pantalla de bienvenida, solo con «Recargar la página».](evidencia-sesion-21/capturas/aviso-error-ingreso-1280-claro.webp)

En el celular, a 360 px y en modo oscuro, los dos avisos se ven así:

**Captura 03.** A a 360 px en modo oscuro: los botones ocupan todo el ancho y «Cerrar sesión» va solo con su ícono.

![A a 360 px en modo oscuro: los botones ocupan todo el ancho y «Cerrar sesión» va solo con su ícono.](evidencia-sesion-21/capturas/aviso-error-app-360-oscuro.webp)

**Captura 04.** B a 360 px en modo oscuro.

![B a 360 px en modo oscuro.](evidencia-sesion-21/capturas/aviso-error-ingreso-360-oscuro.webp)

**Sin capturas de lo demás.** La recarga doble, el orden de los archivos, las pruebas unitarias y Vitest 5 no cambian ninguna pantalla; dividir el paquete se descartó. Sus pruebas son los resultados de la sección 1. Las maquetas del aviso y de la carga de las páginas quedaron fuera del repositorio, en `Asesor_Técnico/Sesión_21/`. La captura de mi consulta en Neon no se guardó: muestra mi cuenta y el historial de consultas.

## 3. Pruebas del cierre

Con Node 24.22.2 y npm 12.2.3, el 7 de diciembre de 2026, sobre el commit `8d4037b`:

| Comprobación | Resultado |
|---|---|
| `npm run check` (lint, tipos y unitarias) | Código de salida 0; core-service, 19 archivos y 237 pruebas; la web, 5 archivos y 40 pruebas |
| `npm run build` | Código de salida 0. El paquete principal mide 615,78 kB, con el aviso conocido de los 500 kB |
| `npm run test:e2e` | Código de salida 0; «76 passed (76)» |
| `npm run test:navegador` (el recorrido con Playwright) | La primera vez falló porque mis servidores ocupaban el puerto 3000; Claude Code los detuvo y pasó: «1 passed (5.5s)» |
| `npm audit` | «2 low severity vulnerabilities» en `minimatch`, que solo usa `@nestjs/cli` (pendiente de la sesión 20) |
| `git diff --check` | Sin errores |
| Revisión automática en GitHub | Las tres corridas de la sesión, en la sección 1, terminaron con «success». El commit del cierre correrá la suya con el push |
| Revisión del orden del repositorio (los comandos de la guía) | 57,2 MB confirmados (`docs/` 55,88 MB, `apps/` 0,86 MB, `infra/` 0,02 MB y el prototipo 0,23 MB). Sin citar: las mismas 31 capturas de las sesiones 3, 6 y 10, que sus evidencias describen como archivo; las 4 de esta sesión están citadas. Sin importadores: solo `main.tsx` y `guia/main.tsx`, que son entradas de la app, después de ajustar el comando para que salte las pruebas |
| Recorridos de Chrome | La prueba del aviso, repetida: 14 comprobaciones bien y sin otros errores en la consola. Las de la recarga doble, el orden y la maqueta de la carga, en la sección 1 |
| Con Neon y Hasura Cloud | La recarga doble, probada por mí (sección 1): un solo ingreso, con 9 renovaciones y 1 abierta |

## 4. Registro de prompts

| Rol | Quién o qué herramienta |
|---|---|
| Redacción y ejecución | Claude Code (Claude Opus 5.5) |
| Revisión y envío | Ivan Dario Madrid Daza envía cada mensaje, escoge las opciones y aprueba cada paso |

**Cómo se trabajó:** sin borradores de prompt. Claude Code me proponía cada paso, me preguntaba con un cuadro de opciones o me mostraba una maqueta; yo escogía o pedía ajustes, y lo aplicaba, anotando mis mensajes al momento. Los siete elementos se reconstruyen aquí a partir de esos mensajes y de lo que quedó anotado en la sección 1. Los mensajes de esa misma mañana sobre las revisiones de código de los tamaños están en la [evidencia de sesión 20](evidencia-sesion-20-manual-de-uso.md) (prompts 14 y 15), porque son de esa sesión.

### Prompt 1 · los pendientes que se pueden hacer hoy y la recarga doble (7 de diciembre de 2026)

Texto exacto enviado, en orden:

```text
Quiero que miremos de los puntos que quedan pendientes que podríamos realizar hoy, según nueva información del instructor la entrega del proyecto seria para la primera semana de febrero del 2027. Creo que tenemos tiempo todavia. Es mejor hacer commits de los cambios que hicimos primero y después realizar los otros cambios. Qué me dices. Gracias.
```

```text
Si, gracias.
```

En el cuadro de opciones escogí «Mismo token siguiente (Recomendado)», «10 segundos (Recomendado)» y «Derivada de JWT_SECRET (Recomendado)».

| Elemento | Contenido |
|---|---|
| Rol | Claude Code: quien revisa los pendientes, propone el orden y aplica el cambio en core-service |
| Objetivo | Saber qué pendientes se pueden hacer sin esperar al instructor ni a Katerin, subir primero lo que ya estaba hecho y resolver la recarga doble |
| Contexto | La nueva fecha de entrega (primera semana de febrero de 2027); la recarga doble como único defecto conocido; el diseño de la solución de la sesión 9 y su hallazgo A11 |
| Datos o archivos | El backlog futuro, el estado del proyecto, los pendientes de la sesión 20; `sesion.service.ts`, `sesion.reglas.ts`, sus pruebas y las e2e de acceso |
| Restricciones | Los commits de la sesión 20 primero; nada de lo que depende de publicar; sin migración ni secretos nuevos; el secreto solo en el `.env` de core-service |
| Formato de salida | La lista de pendientes separada en «se puede hoy» y «espera», el push con la etiqueta `sesion-20-v1.1`, el cambio con sus pruebas y los documentos al día |
| Criterios de aceptación | Dos recargas seguidas no cierran la sesión; un token reutilizado fuera del margen sigue cerrando el ingreso; las pruebas pasan; la prueba de Chrome detecta la falla con el código anterior |

**Comprobaciones y resultado:** filas 1 a 6 de la sección 1. La sesión siguió en los seis casos de Chrome; con el código anterior se perdía a 300 y 500 ms.

### Prompt 2 · el orden de los archivos y el aviso cuando una pantalla falla (7 de diciembre de 2026)

Texto exacto enviado:

```text
Sigamos, gracias
```

Para el aviso, en el cuadro de opciones escogí «A, con B de respaldo (Recomendado)».

| Elemento | Contenido |
|---|---|
| Rol | Claude Code: quien ordena los archivos, hace la maqueta del aviso y lo aplica |
| Objetivo | Sacar de `features/vehiculos/` lo que usan todos los dominios y que la app no quede en blanco si una pantalla falla al dibujarse |
| Contexto | Las reglas de orden de AGENTS.md (lo compartido va a `components/` o `utils/`) y el punto de la revisión de código del mismo día sobre las pantallas que fallan |
| Datos o archivos | `EstadoDeCarga.tsx`, `useDatosRemotos.ts`, `api-client.ts`, los imports de `features/`; `AtraparError.tsx`, `RutaProtegida.tsx` y `App.tsx` |
| Restricciones | `git mv` para conservar la historia; sin cambiar el comportamiento en el orden; maqueta antes del aviso; el error de la prueba solo en Chrome, sin tocar el código del repositorio |
| Formato de salida | Un commit `chore` con el orden, la maqueta con dos opciones y un commit `feat` con el aviso, sus capturas y sus notas |
| Criterios de aceptación | Las páginas cargan igual que antes; el aviso sale dentro de la app o en la bienvenida, según dónde falle; «Recargar la página» e «Ir a Mis vehículos» recuperan la app |

**Comprobaciones y resultado:** filas 7 a 9 de la sección 1 y la sección 2. 14 comprobaciones bien en Chrome.

### Prompt 3 · subir los commits y las pruebas unitarias de la web (7 de diciembre de 2026)

Texto exacto enviado:

```text
Listo, sube los commits y seguimos. Gracias
```

| Elemento | Contenido |
|---|---|
| Rol | Claude Code: quien sube los commits y escribe las pruebas unitarias de la web |
| Objetivo | Subir lo hecho y seguir con lo que recomendó: pruebas de las reglas de los formularios de la web |
| Contexto | La web no tenía pruebas unitarias; la revisión de código del mismo día propuso empezar por los validadores |
| Datos o archivos | Los cinco `*-formulario.ts` de la web, `utils/fechas.ts`, `vite.config.ts` y `package.json` de la web |
| Restricciones | La versión estable recomendada de cada herramienta, comprobada antes de adoptarla; las pruebas fuera del paquete de la app; no tocar las del recorrido de Playwright |
| Formato de salida | El push con su revisión de GitHub y un commit `feat` con las pruebas, la corrección que encontraron y sus notas |
| Criterios de aceptación | Las pruebas corren en `npm run check` y en GitHub; detectan el desajuste de las fechas con el código anterior |

**Comprobaciones y resultado:** filas 10 y 11 de la sección 1. 40 pruebas; con el código anterior fallaban justo las dos de la fecha.

### Prompt 4 · Vitest 5 en core-service y dividir el paquete (7 de diciembre de 2026)

Texto exacto enviado, en orden:

```text
Pasemos el core-service a la 5, después sigamos con lo que me recomiendas. Gracias
```

En los cuadros de opciones escogí «B: sigue la bienvenida (Recomendado)» para la carga de las páginas y, después de la medición, «Descartar y anotar (Recomendado)».

```text
Si, gracias.
```

| Elemento | Contenido |
|---|---|
| Rol | Claude Code: quien actualiza Vitest, hace la maqueta de la carga, mide el paquete y sube los commits |
| Objetivo | Una sola versión de Vitest en el proyecto y saber si dividir el paquete hace más rápida la primera carga |
| Contexto | Vitest 5.1.2 en la web y 4.1.12 en core-service; el aviso de Vite de los 500 kB anotado como deuda técnica |
| Datos o archivos | `apps/core-service/package.json`, `package-lock.json`, `AppRoutes.tsx`, `RutaProtegida.tsx`, `CargandoSesion.tsx` y la compilación |
| Restricciones | Maqueta antes de cambiar la carga; medir antes de decidir; no presentar como medido lo que era una hipótesis |
| Formato de salida | Un commit `chore` con Vitest 5, la maqueta con dos opciones y la medición antes y después |
| Criterios de aceptación | Las 313 pruebas de core-service pasan con Vitest 5; la medición dice cuánto baja la primera carga |

**Comprobaciones y resultado:** filas 12 a 15 de la sección 1. La primera carga bajaba de 186,6 a 169,3 kB comprimidos; lo descarté y el código quedó como estaba.

### Prompt 5 · mis pruebas con Neon y en Safari (7 de diciembre de 2026)

Texto exacto enviado, en orden:

```text
Listo, guiame en los pasos que faltan. gracias
```

```text
Dame la consulta nuevamente en el portapapeles para neon. Gracias
```

```text
En modo claro sale bien el boton como en chromo y en edge, pero en modo claro no sale el borde gris. Si es sencillo de solucionar lo hacemos, sino pienso que no hay problema. Qué me dices. Gracias
```

```text
Perdón es en el modo oscuro que no sale el borde gris. Gracias
```

```text
Listo, dejemos lo del icono como límite conocido y con respecto a la recarga doble con Neon salio bien.
```

Con este último mensaje pegué una captura del resultado de la consulta en Neon.

| Elemento | Contenido |
|---|---|
| Rol | Claude Code: quien me guía en las pruebas que solo puedo hacer yo y explica las opciones para Safari |
| Objetivo | Probar la recarga doble con Neon y Hasura Cloud y revisar el ícono en Safari |
| Contexto | Los dos pendientes de la sesión que me tocaban; la evidencia de sesión 17 ya preveía el límite de Safari |
| Datos o archivos | Una consulta para Neon, en el portapapeles, que cuenta las renovaciones abiertas de cada ingreso; mi cuenta de prueba en mi equipo |
| Restricciones | Los secretos y las contraseñas no pasan por el chat; el SQL, por el portapapeles; no presentar como probado lo que no probé |
| Formato de salida | Los pasos de las dos pruebas, lo que debía pasar y los mensajes de core-service que debía ver o no ver |
| Criterios de aceptación | Con Neon, el ingreso sigue abierto después de recargar dos veces seguidas; en Safari, saber si el borde sale en los dos modos |

**Comprobaciones y resultado:** filas 16 y 17 de la sección 1. Un solo ingreso, con 9 renovaciones y 1 abierta; en Safari, sin borde gris en modo oscuro, que dejé como límite conocido.

### Prompt 6 · el cierre de la sesión (7 de diciembre de 2026)

Texto exacto enviado:

```text
Listo, cerremosla. Gracias
```

En el cuadro de opciones escogí «Commit, push y etiqueta (Recomendado)».

| Elemento | Contenido |
|---|---|
| Rol | Claude Code: quien cierra la sesión con el procedimiento de `.claude/skills/cerrar-sesion/SKILL.md` |
| Objetivo | Esta evidencia en su versión 1.0, los documentos al día, el orden revisado y el PDF |
| Contexto | Todo el código de la sesión ya estaba en commits subidos; las notas de los documentos esperaban el commit `docs` |
| Datos o archivos | Esta evidencia, el índice de evidencias, el contexto, AGENTS.md, la guía de desarrollo y el backlog futuro |
| Restricciones | No inventar lo que no quedó anotado; las evidencias anteriores solo reciben notas; el PDF no se versiona |
| Formato de salida | La versión 1.0, el PDF en `Asesor_Técnico/Sesión_21/` y el commit `docs`, con el push y la etiqueta si los pido |
| Criterios de aceptación | Las comprobaciones de la sección 3 pasan; los enlaces apuntan a documentos que existen; nada planeado aparece como hecho |

**Comprobaciones y resultado:** sección 3.

## 5. Pendientes y próximo paso

Esta sesión no deja pendientes técnicos propios. Lo que sigue depende de otros:

| Pendiente | Responsable | Fecha |
|---|---|---|
| La fecha exacta de la entrega, en la primera semana de febrero de 2027 | Instructor | Por definir |
| Dónde y cómo publicar la app (A12 y A13 se hacen al publicar) | Ivan, con la orientación del instructor | Por definir |
| La segunda prueba de la app con Katerin | Ivan, con Katerin | Por definir |
| Las fotos del manual en vista de celular | Ivan, con Claude Code | Por definir, después de publicar |
| El dossier, la presentación, el caso rechazado y la etiqueta final | Ivan, con Claude Code | Antes de la entrega; por definir |

## Fuentes

- [Evidencia de sesión 9](evidencia-sesion-9-acceso.md), apartado 6, y el diseño de la solución en `Asesor_Técnico/Sesión_9/pendiente-recarga-doble.md`, con el hallazgo A11 de la revisión del cierre de las sesiones 8 y 9.
- Okta, «Refresh access tokens and rotate refresh tokens»: https://developer.okta.com/docs/guides/refresh-tokens/main/
- Auth0, «Configure Refresh Token Rotation»: https://auth0.com/docs/secure/tokens/refresh-tokens/configure-refresh-token-rotation
- WorkOS, «Session resilience»: https://workos.com/docs/authkit/session-resilience
- Ory, «Graceful refresh token rotation»: https://www.ory.com/docs/hydra/guides/graceful-token-refresh
- La documentación de React Router 8 sobre `useTransitions` (en `node_modules/react-router`), para saber si al navegar se ve la espera de una página.
- [Backlog futuro](backlog-futuro.md), [guía de desarrollo](guia-desarrollo.md) y [API de core-service](api-core-service.md).

## Historial de versiones

| Versión | Fecha | Cambios |
|---|---|---|
| 0.1 | 7 de diciembre de 2026 | Apertura: la nueva fecha de entrega, mis decisiones sobre la recarga doble, el cambio con sus pruebas y el registro de mis mensajes. Después, el orden de `EstadoDeCarga` y `useDatosRemotos`; el aviso cuando una pantalla falla, con su maqueta, sus pruebas y sus capturas; las pruebas unitarias de los formularios de la web; Vitest 5 en core-service; y la medición de dividir el paquete, que descarté. |
| 1.0 | 7 de diciembre de 2026 | Cierre: mis pruebas con Neon y en Safari, las capturas con su ficha, las pruebas del cierre, los seis prompts con sus siete elementos y los pendientes. |
