# Evidencia de sesión 28: revisiones de código y auditoría de UX/UI

| Proyecto | Integrantes y versión |
|---|---|
| Control Vehicular · DazaDev | Ivan Dario Madrid Daza, trabajo individual. Versión 1.0 del 20 de diciembre de 2026. Cerrada el 20 de diciembre de 2026. |

**Por qué hago este trabajo.** Después de cerrar la sesión 27, corrí una revisión de código de Claude Code (`/code-review high`). Señaló cinco problemas en código de la sesión 27, y le pedí a Claude Code abrir esta sesión y arreglarlos. El 19 de diciembre pedí una segunda revisión, de todo el proyecto, que encontró seis problemas más. Después pedí una auditoría de UX/UI para pulir la app sin rediseñarla, con una maqueta para escoger lo que se aplica. Es trabajo fuera de la cartilla.

**Lo que quedó en la app.** Todo está publicado y comprobado (sección 3). Son 13 commits, del `80ccf8d` al `81983f4`.
- **Primera revisión (18 de diciembre):** cinco arreglos en casos poco comunes o con el teclado: «Motivo» cuando core-service lo pide, el gesto «atrás» en los diálogos, el contorno y el foco de los títulos, y la ficha que fallaba por los totales del mes anterior.
- **Revisión de todo el proyecto (19 de diciembre):** seis arreglos para no perder ni repetir lo escrito: la cuenta de otra pestaña (A-01), el reintento que repetía un registro (M-01), la cuota que volvía a un valor anterior (M-02), la fecha de ayer (M-03), la sesión que vence al guardar (M-04) y la recarga de categorías que fallaba (B-01).
- **Auditoría de UX/UI (19 y 20 de diciembre):** 22 de los 25 hallazgos, más la segunda parte de UX9 (UX9b): mensajes más claros, avisos en su lugar, el valor con puntos de miles, el nombre del documento propuesto, la página «No encontramos esa página.», el siguiente día sin ingreso y otros detalles. No apliqué UX6, UX17 ni UX18.

**Aprobación de Katerin.** Según reporté, vio y aprobó todos los cambios de la sesión: los arreglos de las dos revisiones, el siguiente día sin ingreso (UX9b) y, al cerrar, los demás cambios de la auditoría. La fecha, dónde y cómo los conoció no quedaron registrados.

**Autoría.** Escribo en primera persona lo que decidí, pedí hacer o probé. Las dos revisiones de código las hicieron agentes de Claude Code (Claude Opus 5.5). Claude Code (Claude Opus 5.5) leyó cada hallazgo en el código, programó los arreglos, hizo la auditoría con las skills `impeccable`, `mobile-native` y `break-ui`, armó la maqueta, escribió los recorridos de Chrome y las pruebas, ejecutó las comprobaciones y redactó esta evidencia. Las decisiones son mías.

## 1. Registro de trabajo real

| Fecha real | Trabajo realizado | Comprobación o resultado | Archivos |
|---|---|---|---|
| 18 dic 2026 | Corrí `/code-review high` en Claude Code, que lo hizo en segundo plano con un subagente. Señaló cinco problemas, todos marcados como importantes y en código de la sesión 27. Claude Code leyó cada uno en el código y me los explicó en palabras sencillas, como hallazgos por verificar | El subagente usó 22 herramientas en unos 5 minutos. Los hallazgos: 1) «Motivo» oculto cuando core-service lo pide; 2) el gesto «atrás» mientras un diálogo elimina; 3) el contorno de los títulos con el teclado; 4) la ficha que falla por los totales del mes anterior; 5) el foco que salta al título aunque la persona ya esté en el encabezado | — |
| 18 dic 2026 | Le pedí abrir la sesión 28 y arreglar los cinco. Para las pruebas en el navegador, Claude Code detuvo mis `npm run dev:web` y `dev:api`, que ocupaban los puertos 5173 y 3000. Mis terminales quedaron abiertas. Escribió un recorrido de Chrome, fuera del repositorio (`Asesor_Técnico/Sesión_28/revision-codigo/comprobar-arreglos.mjs`), que prueba los cinco en la app real con el Hasura falso y datos ficticios, y lo corrió con el código de antes y con los arreglos | Con el código de antes, los cinco fallaron (resultados en cada fila). Con los arreglos, los cinco pasaron, sin errores en la consola | — |
| 18 dic 2026 | Hallazgo 1. Si la cuota del taxi cambia en otra pestaña o en otro equipo mientras el formulario está abierto, core-service pide el motivo aunque el valor sea igual a la cuota que cargó la página. Ahora, cuando core-service lo pide, «Motivo» aparece, recibe el foco y queda obligatorio. Si para la página el valor es igual a la cuota, el mensaje explica: «La cuota de este taxi cambió. Cuenta el motivo o recarga la página para ver la cuota nueva.» | Prueba en el navegador: valor ya escrito 60.000; en otra pestaña la cuota pasó de 60.000 a 65.000. Antes: al pulsar «Guardar ingreso», «Motivo» no apareció: el recorrido falló al buscar el campo («Cannot read properties of null (reading 'focus')») y no llegó a medir el aviso. Después: «Motivo» apareció, con el foco, obligatorio y con el mensaje nuevo; con el motivo escrito, el ingreso se guardó (422 y después 201) | `apps/web-app/src/features/ingresos/FormularioIngreso.tsx` |
| 18 dic 2026 | Hallazgo 2. Un vigía de cierre (`CloseWatcher`, con el que el navegador avisa del gesto «atrás» de Android o de Esc) sirve una sola vez. Mientras un diálogo elimina o desactiva no se deja cerrar, así que el primer «atrás» gastaba el vigía y el segundo sacaba a la persona de la página. Ahora, después de cada «atrás», se pone otro vigía; si el diálogo se cerró, la limpieza lo quita | Prueba en el navegador, con la eliminación de un ingreso detenida a propósito y un espía que cuenta los vigías. Antes: al confirmar, 1 vigía y el botón «Eliminando…»; tras el primer «atrás», el diálogo siguió abierto con 0 vigías, así que el segundo habría salido de la página. Después: tras el primero y el segundo, el diálogo siguió abierto con 1 vigía; al terminar la eliminación, el diálogo se cerró, quedaron 0 vigías y la página siguió en `/vehiculos/1/ingresos` | `apps/web-app/src/utils/useCerrarConAtras.ts` |
| 18 dic 2026 | Hallazgos 3 y 5, los dos en `AppShell`. 3: la regla que quitaba el borde azul del navegador al título le ganaba al contorno de tinta del tema (F16, mi decisión del 18 de diciembre), así que con el teclado los títulos h1 que reciben el foco al cambiar de página no lo mostraban; ahora solo lo quita cuando el foco no viene del teclado. 5: el foco pasaba al título en cuanto aparecía, aunque la persona ya estuviera en un botón del encabezado; ahora solo se mueve si nadie tiene el foco, y se deja de esperar el título cuando la persona enfoca algo | Prueba en el navegador. Con Enter sobre el enlace de un vehículo: antes, el título tenía el foco visible del teclado pero sin contorno («none»); después, contorno sólido de 2 px. Con un clic del ratón, sin contorno antes y después. Con la ficha cargando despacio a propósito y el foco en «Cambiar a modo oscuro»: antes, al aparecer el título el foco saltó a él; después, se quedó en el botón | `apps/web-app/src/components/layout/AppShell.tsx` |
| 18 dic 2026 | Hallazgo 4. Al empezar el mes, la ficha pide también los totales del mes anterior. Si esa segunda consulta fallaba, la ficha entera fallaba, aunque los datos del vehículo ya habían llegado. Ahora, si falla, la ficha se muestra con los totales del mes actual | Prueba en el navegador: la primera consulta se cambió para que el mes actual saliera vacío y la del mes anterior (`?mes=2026-11`) respondió 503. Antes: la app llevó a la página de ingreso («Ingresa a tu cuenta»), peor de lo que decía la revisión. Después: la ficha de XYZ789 se mostró, sin aviso de error | `apps/web-app/src/features/vehiculos/useVehiculo.ts` |
| 18 dic 2026 | Comprobaciones con los cinco arreglos juntos, antes de los commits. Claude Code hizo un commit por arreglo, cada uno con su nota de esta evidencia; los hallazgos 3 y 5 van juntos porque los dos están en `AppShell`. Los commits intermedios no se probaron por separado | `npm run check`: lint y tipos sin errores (los 4 avisos de siempre), 247 pruebas de core-service y 71 de la web. `npm run build`: sin errores, 636,73 kB (196,14 kB comprimido), con el aviso conocido de los 500 kB. `npm run test:e2e`: «80 passed». `npm run test:navegador`: «2 passed» | — |
| 18 dic 2026 | Le pedí subir los commits. Claude Code subió los cuatro a `main` (`91dd466..5f8bd7b`) | Revisión automática de `5f8bd7b`: «success», con los trabajos `revision` y `reglas-de-la-base`. Vercel: «success». Railway (core-service): «success» | — |
| 19 dic 2026 | Le pedí a Claude Code una segunda revisión de código, de nivel alto y de todo el proyecto, sin cambiar nada. Señaló seis problemas: uno alto, cuatro medios y uno bajo. Recomendó empezar por A-01 y M-01, y le pedí hacerlo así | El informe está fuera del repositorio; quedó primero en `Asesor_Técnico/Sesión_29/revision-codigo/hallazgos.md` y, al cerrar, lo moví a `Asesor_Técnico/Sesión_28/revision-codigo/hallazgos.md`. Repitió cuatro de los seis con una prueba temporal y siguió los otros dos en el código. `npm run check` sin errores | — |
| 19 dic 2026 | Hallazgo A-01. La cookie de renovación es una sola para todo el navegador. Si en otra pestaña se ingresaba con otra cuenta, al vencer el token de la primera la web renovaba con la otra cuenta y guardaba en ella lo que se había escrito. Ahora cada pestaña recuerda su cuenta: si la renovación trae otra, no repite la petición y pasa a la página de ingreso con «En otra pestaña se ingresó con otra cuenta. Vuelve a ingresar.» Lo que no se había guardado se pierde | Recorrido del navegador con dos pestañas, dos cuentas y un 401 simulado, como si el token hubiera vencido. Antes: falló, la app abrió `/vehiculos/2`, el vehículo recién creado en la otra cuenta. Después: un solo envío, la página de ingreso con el aviso y ningún vehículo en la otra cuenta | `acceso-reglas.ts`, `AccesoProvider.tsx` y su prueba, en `apps/web-app/src/features/auth/`; `apps/web-app/e2e/` |
| 19 dic 2026 | Hallazgo M-01. Si la base guardaba un gasto o un documento pero la respuesta se perdía, reintentar lo repetía. Ahora, después de un envío sin respuesta o con un error del servidor, el reintento busca primero en la lista un registro nuevo con los mismos datos; si está, lo da por guardado y no lo envía otra vez. Si la persona cambió los datos, avisa que el anterior sí se guardó. No cambió la base ni core-service. Límites: no cubre recargar la página antes de reintentar ni un fallo antes de que cargue la lista | Recorrido del navegador: el gasto se guarda, la respuesta se corta y se pulsa «Guardar gasto» otra vez. Antes: falló, volvió a enviarlo y no llegó a «Gasto guardado.» Después: «Gasto guardado.», un solo envío y un solo gasto en la lista. Documentos usa la misma función, pero no tiene su propio recorrido | `apps/web-app/src/utils/registrar-sin-repetir.ts` y su prueba; `PaginaGastos.tsx`; `PaginaDocumentos.tsx`; `apps/web-app/e2e/` |
| 19 dic 2026 | Comprobaciones con los dos arreglos juntos, antes de los commits. Le pedí a Claude Code un commit por arreglo, sin push | `npm run check`: lint y tipos sin errores (los 4 avisos de siempre), 247 pruebas de core-service y 80 de la web (9 nuevas). `npm run test:e2e`: 80 pasaron. `npm run test:navegador`, que también compila la web y core-service: 4 pasaron (2 nuevas) | — |
| 19 dic 2026 | Hallazgo M-02. El formulario de editar un vehículo enviaba todos sus campos, también los que nadie había tocado. Si la cuota cambiaba en otra pestaña o en otro equipo, corregir solo el conductor la devolvía a su valor anterior, sin aviso. Ahora la web envía solo lo que cambió, y core-service escribe solo los campos que recibe; antes escribía también los que acababa de leer. Si los dos cambian el mismo campo, queda el último. Ingresos, gastos y documentos siguen enviando todos sus campos al editar | Recorrido del navegador con dos pestañas: en una la cuota pasa de 60.000 a 65.000 y en la otra se corrige el conductor. Antes: la cuota volvió a 60.000. Después: quedan 65.000 y el conductor nuevo. Una e2e de core-service cambia la cuota justo entre su lectura y su escritura, al editar el conductor y al desactivar: con el código de antes falló y ahora pasa. `npm run check`: lint y tipos sin errores (los 4 avisos de siempre), 247 pruebas de core-service y 82 de la web (2 nuevas). `npm run test:e2e`: 81 pasaron (1 nueva). `npm run test:navegador`: 5 pasaron (1 nueva) | `apps/core-service/src/vehiculos/vehiculos.service.ts`; `FormularioVehiculo.tsx` y `vehiculo-formulario.ts` en `apps/web-app/src/features/vehiculos/`; `apps/web-app/src/api/vehiculos.api.ts`; sus pruebas |
| 19 dic 2026 | Hallazgo M-03. La fecha que propone un gasto o un ingreso nuevo se calculaba al abrir la página. Si quedaba abierta de un día para otro, el registro se guardaba con la fecha de ayer. Ahora, al volver a la página, la fecha pasa a la de hoy, solo si nadie la ha cambiado. No cambia mientras la página sigue a la vista, para que no se mueva a quien escribe a medianoche, ni al editar un registro guardado | Recorrido del navegador con el reloj adelantado un día, en gastos y en ingresos. Antes: las dos pruebas fallaron, la fecha siguió en 2026-12-18. Después: pasa a 2026-12-19, y una fecha escogida a mano se conserva. Las pruebas nuevas usan una cuenta ficticia propia, porque el recorrido ya llegaba al límite de 5 ingresos por minuto y por correo. `npm run check`: lint y tipos sin errores (los 4 avisos de siempre), 247 pruebas de core-service y 82 de la web. `npm run test:e2e`: 81 pasaron. `npm run test:navegador`: 7 pasaron (2 nuevas) | `apps/web-app/src/utils/useFechaAlDia.ts`; `FormularioGasto.tsx`; `FormularioIngreso.tsx`; `apps/web-app/e2e/` |
| 19 dic 2026 | Hallazgo M-04. Si la sesión vencía al guardar, la app pasaba a la página de ingreso, perdía lo escrito y después abría «Mis vehículos». Ahora, al volver a ingresar, regresa a la misma página y el formulario trae lo que se había escrito; falta pulsar «Guardar» otra vez. Vale para los cuatro formularios y para «Nueva categoría» dentro del gasto. Se conservan solo los campos que la persona cambió, para no repetir el problema de M-02, y solo si ingresa la misma cuenta. Lo escrito queda en la memoria de la pestaña, no en el equipo: al recargar la página se pierde. Quien pulsa «Cerrar sesión» sigue llegando a «Mis vehículos» | Recorrido del navegador sin la cookie y con un 401 simulado al guardar. Tres pruebas: un gasto, la edición de un vehículo cuya cuota cambió mientras tanto, y el ingreso de otra cuenta. Antes: fallaron las tres, la app abrió `/vehiculos`. Después: el gasto vuelve con sus datos y se guarda una sola vez; el vehículo trae el conductor escrito y la cuota nueva de 65.000; la otra cuenta ve el formulario vacío. Ingresos, documentos y «Nueva categoría» usan la misma función, pero no tienen su propio recorrido. `npm run check`: lint y tipos sin errores (los 4 avisos de siempre), 247 pruebas de core-service y 82 de la web. `npm run test:e2e`: 81 pasaron. `npm run test:navegador`: 10 pasaron (3 nuevas) | `apps/web-app/src/utils/useBorrador.ts`; `RutaProtegida.tsx`, `AccesoProvider.tsx` y `acceso-context.ts` en `apps/web-app/src/features/auth/`; los cuatro formularios; `NuevaCategoria.tsx`; `apps/web-app/e2e/` |
| 19 dic 2026 | Hallazgo B-01, el último. Si la categoría elegida se había desactivado en otra pestaña, la web pedía la lista otra vez; si esa petición fallaba, el formulario desaparecía con lo escrito. Ahora la lista se actualiza aparte: si falla, siguen la anterior, el formulario y su mensaje | Recorrido del navegador con un 422 simulado al guardar y un 503 al pedir las categorías, en un gasto nuevo y en uno editado. Antes: fallaron las dos, el formulario desapareció. Después: siguen el mensaje de la categoría y la descripción escrita. `npm run check`: lint y tipos sin errores (los 4 avisos de siempre), 247 pruebas de core-service y 82 de la web. `npm run test:e2e`: 81 pasaron. `npm run test:navegador`: 12 pasaron (2 nuevas) | `useCategorias.ts`, `PaginaGastos.tsx` y `PaginaEditarGasto.tsx` en `apps/web-app/src/features/gastos/`; `apps/web-app/e2e/` |
| 19 dic 2026 | Le pedí subir los commits y anotar que Katerin aprueba los cambios. Claude Code subió los seis a `main` (`5f8bd7b..9e3d57b`). La aprobación de Katerin la reporté yo, y después aclaré que cubre todos los cambios, también los cinco arreglos del 18 de diciembre; la fecha, dónde y cómo los conoció no quedaron registrados | Revisión automática de `9e3d57b`: «success», con los trabajos `revision` y `reglas-de-la-base`. Railway (core-service): «success», y `/api/health` respondió «ok». Vercel: unos ocho minutos después del push no había informado ningún despliegue de este commit, y la web publicada seguía con la versión anterior | `docs/contexto-proyecto.md` |
| 19 dic 2026 | Vercel no había empezado a publicar los arreglos. Claude Code propuso subir el commit `docs` con la aprobación de Katerin para que Vercel recibiera otro aviso de GitHub, y le pedí hacerlo (`9e3d57b..decd43f`). No se supo por qué no publicó con el primer push | Vercel: «success» en menos de un minuto. La web publicada ya trae los textos y el estado nuevos de A-01 y M-04, y `/api/health` respondió «ok». Railway no desplegó, porque core-service no cambió. Los arreglos no se probaron ingresando a la app publicada | `AGENTS.md`; `docs/contexto-proyecto.md` |
| 19 dic 2026 | Pedí una auditoría de UX/UI en tres fases. Claude Code preparó un plan de la fase 1, que aprobé, con mi pedido de seguir trabajando con la maqueta en cada paso | — | Fuera del repositorio: `Asesor_Técnico/Sesión_28/auditoria-ux-ui/` |
| 19 dic 2026 | Claude Code capturó las 12 rutas, la ruta desconocida y la del vehículo que no existe, a 1280 y 360 px en claro y en oscuro, con el Hasura falso | 68 capturas en 85 s; sin desborde horizontal, sin campos de menos de 16 px y sin errores de consola | Fuera del repositorio, en `Asesor_Técnico/Sesión_28/auditoria-ux-ui/`: `capturas-paginas.mjs`, `medidas-paginas.txt` |
| 19 dic 2026 | Claude Code midió cuándo aparece el recuadro de foco sobre el título, en siete formas de llegar a una página | Aparece al ingresar con Enter o «Ir», al recargar y al usar «Volver» con el teclado; no aparece con el mouse ni con el dedo | Fuera del repositorio, en `Asesor_Técnico/Sesión_28/auditoria-ux-ui/`: `foco-del-titulo.mjs`, `medidas-foco-del-titulo.txt` |
| 19 dic 2026 | Claude Code capturó 26 estados (ingreso, sin sesión, carga, errores, validación, guardando, éxito, sesión vencida y diálogos) con respuestas simuladas en Chrome | Las dos corridas, de 47 a 49 s cada una, sin errores de consola. El formato inesperado lleva a «No hay conexión» | Fuera del repositorio, en `Asesor_Técnico/Sesión_28/auditoria-ux-ui/`: `capturas-estados.mjs`, `medidas-estados-*.txt` |
| 19 dic 2026 | Claude Code repitió la auditoría de accesibilidad de la sesión 27 en los cuatro modos | Contraste: 0 fallas; foco visible en todos los elementos; Tab completo; texto al 200 % sin barra horizontal. Tres avisos resultaron falsos positivos | Fuera del repositorio, en `Asesor_Técnico/Sesión_28/auditoria-ux-ui/`: `accesibilidad.mjs`, `informe.txt` |
| 19 dic 2026 | Con la skill impeccable `critique`, dos agentes separados hicieron la revisión de diseño (A) y corrieron el detector (B) | A: 28/40 («Bueno»), sin P1, siete P2 y catorce P3. B: 0 hallazgos en el código y 12 avisos en las páginas, todos falsos positivos | Fuera del repositorio, en `Asesor_Técnico/Sesión_28/auditoria-ux-ui/`: `critique-A.md`, `detector-B.md` |
| 19 dic 2026 | Claude Code revisó el código con la skill mobile-native y corrió break-ui con los datos extremos y emoji, a 1280, 360 y 320 px | mobile-native: todo correcto; tres puntos necesitan un teléfono real. break-ui: nada se desbordó; el nombre del encabezado toca el botón a 320 px | Fuera del repositorio, en `Asesor_Técnico/Sesión_28/auditoria-ux-ui/`: `peor-caso.mjs`, `medidas-peor-caso-peor.txt`, `medidas-sueltas.*` |
| 19 dic 2026 | Claude Code armó la maqueta: 25 hallazgos, cada uno con cómo se ve hoy en la app real y con la propuesta aplicada solo en Chrome, a 1280 px en claro y a 360 px en oscuro, y opciones A y B en UX5, UX16 y UX18 | Tres corridas (105, 34 y 50 s) más repeticiones de puntos sueltos, sin errores de consola; 102 imágenes, ninguna rota. UX8 comprobado: al volver de «Administrar», el gasto queda vacío. UX23: el foco del aviso usa el contorno del navegador (`auto 1px rgb(0, 95, 204)`) | Fuera del repositorio, en `Asesor_Técnico/Sesión_28/auditoria-ux-ui/`: `maqueta/capturar.mjs`, `maqueta/puntos.mjs`, `maqueta/armar.mjs`, `maqueta/index.html`, `maqueta/resultado.json` |
| 19 dic 2026 | Claude Code escribió el informe de la fase 1: resumen, tabla priorizada, cobertura, lo ya decidido y preguntas para mí | Sin cambios en el repositorio: `git status` muestra solo el cambio que ya estaba en la evidencia 28 | Fuera del repositorio, en `Asesor_Técnico/Sesión_28/auditoria-ux-ui/`: `informe.md` |
| 19 dic 2026 | Revisé la maqueta y escogí: aplicar UX1 a UX4, UX7 a UX15 y UX19 a UX25; la opción A en UX5 y la B en UX16; no aplicar UX6, UX17 ni UX18 | — | — |
| 19 dic 2026 | UX13 (aplicado). El botón del formulario de vehículo dice «Guardar vehículo» al agregar y «Guardar cambios» al editar, como los demás formularios, que dicen qué guardan | `npm run check`: lint y tipos sin errores (los 4 avisos de siempre), 247 pruebas de core-service y 82 de la web. Capturas `ux13-1280-claro.webp` y `ux13-360-oscuro.webp` | `apps/web-app/src/features/vehiculos/FormularioVehiculo.tsx`; capturas en `docs/evidencia-sesion-28/capturas/` |
| 19 dic 2026 | UX15 (aplicado). El diálogo de eliminar vehículo dice «Se borra de tu flota para siempre y no se puede deshacer.», en la misma voz que los de ingresos y gastos | `npm run check`: lint y tipos sin errores (los 4 avisos de siempre), 247 pruebas de core-service y 82 de la web. Capturas `ux15-1280-claro.webp` y `ux15-360-oscuro.webp` | `apps/web-app/src/features/vehiculos/DialogoQuitarVehiculo.tsx`; capturas en `docs/evidencia-sesion-28/capturas/` |
| 19 dic 2026 | UX14 (aplicado). El título del diálogo de eliminar ingreso trae el valor: «¿Eliminar el ingreso de $ 40.000 del 18 de diciembre de 2026?» | `npm run check`: lint y tipos sin errores (los 4 avisos de siempre), 247 pruebas de core-service y 82 de la web. Capturas `ux14-1280-claro.webp` y `ux14-360-oscuro.webp` | `apps/web-app/src/features/ingresos/DialogoEliminarIngreso.tsx`; capturas en `docs/evidencia-sesion-28/capturas/` |
| 19 dic 2026 | UX10 (aplicado). Sin mensaje de core-service, un error del servidor dice «El servidor tuvo un problema y no respondió. Vuelve a intentarlo en un momento.», sin el código HTTP. Vale también para el error dentro de los diálogos | Error 500 simulado en Chrome en la lista de ingresos. `npm run check`: lint y tipos sin errores (los 4 avisos de siempre), 247 pruebas de core-service y 82 de la web, con la prueba del mensaje actualizada. Capturas `ux10-1280-claro.webp` y `ux10-360-oscuro.webp` | `apps/web-app/src/api/api-client.ts` y `api-client.spec.ts`; capturas en `docs/evidencia-sesion-28/capturas/` |
| 19 dic 2026 | UX16 (aplicado, opción B). «Eliminar» del vehículo sin registros va en tinta, como «Editar»; el rojo queda para el botón del diálogo, donde se confirma | `npm run check`: lint y tipos sin errores (los 4 avisos de siempre), 247 pruebas de core-service y 82 de la web. Capturas `ux16-1280-claro.webp` y `ux16-360-oscuro.webp` | `apps/web-app/src/features/vehiculos/PaginaVehiculo.tsx`; capturas en `docs/evidencia-sesion-28/capturas/` |
| 19 dic 2026 | UX5 (aplicado, opción A). «Agregar vehículo» va con borde, como los botones «Registrar» de las tarjetas: se usa pocas veces y no compite con el registro de cada día. Cambia lo que Katerin aprobó en la sesión 27; la decisión es mía | `npm run check`: lint y tipos sin errores (los 4 avisos de siempre), 247 pruebas de core-service y 82 de la web. Capturas `ux5-1280-claro.webp` y `ux5-360-oscuro.webp` | `apps/web-app/src/features/vehiculos/PaginaFlota.tsx`; capturas en `docs/evidencia-sesion-28/capturas/` |
| 19 dic 2026 | UX25 (aplicado). En pantallas de menos de 360 px, «Control Vehicular» baja de 16 a 15 px y deja de tocar el botón de cerrar sesión | `npm run check`: lint y tipos sin errores (los 4 avisos de siempre), 247 pruebas de core-service y 82 de la web. Capturas `ux25-320-claro.webp` y `ux25-320-oscuro.webp` (el cambio solo se ve por debajo de 360 px) | `apps/web-app/src/components/layout/AppShell.tsx`; capturas en `docs/evidencia-sesion-28/capturas/` |
| 19 dic 2026 | UX24 (aplicado). Las imágenes del taxi y del particular van en una caja de la misma proporción, y «Taxi» y «Particular» quedan a la misma altura | `npm run check`: lint y tipos sin errores (los 4 avisos de siempre), 247 pruebas de core-service y 82 de la web. Capturas `ux24-1280-claro.webp` y `ux24-360-oscuro.webp` | `apps/web-app/src/features/vehiculos/FormularioVehiculo.tsx`; capturas en `docs/evidencia-sesion-28/capturas/` |
| 19 dic 2026 | UX22 (aplicado; cambio de identidad, leve). El aviso informativo deja el azul: fondo gris que sale de la tinta, texto en tinta e ícono gris. Contraste medido: en claro, la tinta da 14,4:1 y el gris del ícono 5,2:1 sobre el fondo nuevo; en oscuro, 12,6:1 y 6,7:1. El azul de los enlaces sigue en 5,4:1 y 6,5:1 | `npm run check`: lint y tipos sin errores (los 4 avisos de siempre), 247 pruebas de core-service y 82 de la web. Capturas `ux22-1280-claro.webp` y `ux22-360-oscuro.webp` | `apps/web-app/src/theme/colors.ts` y `theme/theme.ts`; capturas en `docs/evidencia-sesion-28/capturas/` |
| 19 dic 2026 | UX23 (aplicado). Un aviso que recibe el foco (el error al guardar con Enter) muestra el contorno de 2 px en tinta del resto de la app, en lugar del azul del navegador | Ingreso de un día repetido, enviado con Enter. `npm run check`: lint y tipos sin errores (los 4 avisos de siempre), 247 pruebas de core-service y 82 de la web. Capturas `ux23-1280-claro.webp` y `ux23-360-oscuro.webp` | `apps/web-app/src/theme/theme.ts`; capturas en `docs/evidencia-sesion-28/capturas/` |
| 19 dic 2026 | UX20 (aplicado). En el celular, «Reintentar» va debajo del mensaje de error, alineado con el texto; en el escritorio no cambia | Error 500 simulado. `npm run check`: lint y tipos sin errores (los 4 avisos de siempre), 247 pruebas de core-service y 82 de la web. Capturas `ux20-1280-claro.webp` y `ux20-360-oscuro.webp` | `apps/web-app/src/components/EstadoDeCarga.tsx`; capturas en `docs/evidencia-sesion-28/capturas/` |
| 19 dic 2026 | UX21 (aplicado). Una dirección que no existe muestra «No encontramos esa página.» con el botón para volver a «Mis vehículos», dentro del encabezado de la app; antes abría «Mis vehículos» sin avisar. Sin sesión, sigue llevando a la página de ingreso | `/no-existe` en Chrome con el Hasura falso. `npm run check`: lint y tipos sin errores (los 4 avisos de siempre). Capturas `ux21-1280-claro.webp` y `ux21-360-oscuro.webp` | `apps/web-app/src/app/routes/AppRoutes.tsx`; `apps/web-app/src/components/EstadoDeCarga.tsx`; capturas en `docs/evidencia-sesion-28/capturas/` |
| 19 dic 2026 | UX19 (aplicado). Al registrar un documento, el nombre se propone con el tipo y el año del vencimiento («SOAT 2027»). Se puede cambiar; si la persona lo escribe, ya no se reemplaza. Al editar no se propone nada | `npm run check`: lint y tipos sin errores (los 4 avisos de siempre), con dos pruebas nuevas de `nombrePropuesto`. Capturas `ux19-1280-claro.webp` y `ux19-360-oscuro.webp` | `documento-formulario.ts`, `documento-formulario.spec.ts` y `FormularioDocumento.tsx` en `apps/web-app/src/features/documentos/`; capturas en `docs/evidencia-sesion-28/capturas/` |
| 19 dic 2026 | UX12 (aplicado). La ayuda del valor del taxi ya no dice «hoy»: «Es la cuota diaria. Si recibiste otro valor, cámbialo y cuenta el motivo.» y, con otro valor, «La cuota diaria es $ 60.000. Como recibiste otro valor, cuenta abajo el motivo.» | `npm run check`: lint y tipos sin errores (los 4 avisos de siempre). Capturas `ux12-1280-claro.webp` y `ux12-360-oscuro.webp` | `apps/web-app/src/features/ingresos/FormularioIngreso.tsx`; capturas en `docs/evidencia-sesion-28/capturas/` |
| 19 dic 2026 | UX11 (aplicado). El aviso verde «Ingreso guardado.» se quita al volver a pulsar «Guardar»: ya no queda junto al error del siguiente intento | Dos ingresos seguidos en Chrome, el segundo de un día repetido. `npm run check`: lint y tipos sin errores (los 4 avisos de siempre). Capturas `ux11-1280-claro.webp` y `ux11-360-oscuro.webp` | `apps/web-app/src/components/AvisoExito.tsx`; capturas en `docs/evidencia-sesion-28/capturas/` |
| 19 dic 2026 | UX4 (aplicado). El valor de ingresos y gastos toma los puntos de miles al salir del campo («35000» → «35.000»). Lo que se guarda no cambia | `npm run check`: lint y tipos sin errores (los 4 avisos de siempre), con dos pruebas nuevas de `conPuntosDeMiles`. Capturas `ux4-1280-claro.webp` y `ux4-360-oscuro.webp` | `apps/web-app/src/utils/formato.ts` y `formato.spec.ts`; `FormularioIngreso.tsx`; `FormularioGasto.tsx`; capturas en `docs/evidencia-sesion-28/capturas/` |
| 19 dic 2026 | UX7 (aplicado). «N ingresos» y «N gastos» de la ficha del vehículo abren la lista con «Todos los meses», que cuenta lo mismo que la ficha | Clic en el enlace de la ficha: la dirección queda en `/vehiculos/1/ingresos?mes=todos`. `npm run check`: lint y tipos sin errores (los 4 avisos de siempre). Capturas `ux7-1280-claro.webp` y `ux7-360-oscuro.webp` | `apps/web-app/src/features/vehiculos/PaginaVehiculo.tsx`; capturas en `docs/evidencia-sesion-28/capturas/` |
| 19 dic 2026 | UX2 (aplicado). Si la sesión vence al guardar, el formulario que vuelve con lo escrito avisa: «Lo que escribiste antes de que se cerrara la sesión sigue aquí. Revísalo y pulsa «Guardar gasto».» (el nombre del botón de cada formulario). El aviso se va al volver a guardar | `npm run check`: lint y tipos sin errores (los 4 avisos de siempre). Capturas `ux2-1280-claro.webp` y `ux2-360-oscuro.webp` | `apps/web-app/src/components/AvisoBorrador.tsx` (nuevo); `utils/useBorrador.ts`; los cuatro formularios; capturas en `docs/evidencia-sesion-28/capturas/` |
| 19 dic 2026 | UX3 (aplicado). Una respuesta con un formato inesperado ya no lleva al ingreso con «No hay conexión»: la página dice «La app se actualizó mientras estaba abierta. Recarga la página para seguir.» con el botón «Recargar la página». El mismo texto sale si pasa al guardar un formulario o al renovar la sesión | Respuesta con otro formato simulada en Chrome. `npm run check`: lint y tipos sin errores (los 4 avisos de siempre), con la prueba de `esSinRespuesta` ampliada. Capturas `ux3-1280-claro.webp` y `ux3-360-oscuro.webp` | `apps/web-app/src/api/api-client.ts`, `api-client.spec.ts` y `sesion.api.ts`; `components/EstadoDeCarga.tsx`; capturas en `docs/evidencia-sesion-28/capturas/` |
| 19 dic 2026 | UX8 (aplicado). Al ir a «Administrar» categorías desde un gasto a medio escribir y volver, el gasto sigue con lo escrito. Usa el mismo borrador de cuando vence la sesión, sin su aviso. Si la persona no vuelve, lo escrito queda en la memoria de la pestaña hasta recargarla | En Chrome: al volver, valor «45.000», descripción y categoría intactos. `npm run check`: lint y tipos sin errores (los 4 avisos de siempre). Prueba nueva del navegador, con su propia cuenta en el Hasura falso porque cada correo acepta 5 ingresos por minuto. Capturas `ux8-1280-claro.webp` y `ux8-360-oscuro.webp` | `utils/useBorrador.ts`; `FormularioGasto.tsx` y `NuevaCategoria.tsx` en `apps/web-app/src/features/gastos/`; `apps/web-app/e2e/recorrido.spec.ts` y `hasura-falso.ts`; capturas en `docs/evidencia-sesion-28/capturas/` |
| 19 dic 2026 | UX9 (aplicado en parte). Si el ingreso de ese día ya existe, el aviso sale debajo de Fecha: «Ya hay un ingreso del viernes, 18 de diciembre ($ 40.000). Edítalo en la lista o elige otra fecha.», con el enlace «Editar ese ingreso». La segunda parte de la propuesta (proponer el siguiente día sin ingreso después de guardar) no estaba en la maqueta y no se aplicó | Ingreso del 18 de diciembre repetido en Chrome. `npm run check`: lint y tipos sin errores (los 4 avisos de siempre). Capturas `ux9-1280-claro.webp` y `ux9-360-oscuro.webp` | `FormularioIngreso.tsx` y `PaginaIngresos.tsx` en `apps/web-app/src/features/ingresos/`; capturas en `docs/evidencia-sesion-28/capturas/` |
| 19 dic 2026 | UX1 (aplicado). Al abrir o recargar la app y al ingresar, el foco ya no salta al título, así que no aparece el recuadro. Al cambiar de página dentro de la app, el foco sigue yendo al título, ahora con el recuadro a 2 px | `foco-del-titulo.mjs` repetido: al recargar y al ingresar con Enter o «Ir», el foco queda en la página, sin recuadro; con «Volver» y Enter, en el título con su recuadro; con el mouse, sin recuadro. Un segundo ingreso en la misma pestaña tampoco lo mueve. `npm run check`: lint y tipos sin errores (los 4 avisos de siempre). Capturas `ux1-1280-claro.webp` y `ux1-360-oscuro.webp` | `components/layout/AppShell.tsx`; `app/routes/AppRoutes.tsx`; `features/auth/PaginaIngreso.tsx`; `theme/theme.ts`; capturas en `docs/evidencia-sesion-28/capturas/` |
| 19 dic 2026 | Pruebas al terminar los cambios de la auditoría | `npm run check`: lint y tipos sin errores (los 4 avisos de siempre), 247 pruebas de core-service y 86 de la web. `npm run build`: terminó sin errores. `npm run test:e2e`: 81 pasaron. `npm run test:navegador`: en la primera corrida, 11 pasaron y 1 falló, porque la prueba de la sesión vencida esperaba «20000» y UX4 pone «20.000»; actualicé esa prueba para esperar «20.000» y el aviso de UX2. Con la prueba nueva de UX8, 13 pasaron | `apps/web-app/e2e/` |
| 19 dic 2026 | Le pedí los commits y el push. Claude Code hizo un solo commit `feat` con los 22 hallazgos, porque varios cambian los mismos archivos, y lo subió (`decd43f..e6e5918`), después de compilar otra vez sin errores | Revisión automática: «success» en `revision` y `reglas-de-la-base`. Vercel y Railway: «success». `/api/health` respondió «ok», y la web publicada ya trae el texto nuevo de UX3. No se probó ingresando a la app publicada | — |
| 20 dic 2026 | Pedí que me explicara la segunda parte de UX9 y que la mostrara en la maqueta. Claude Code agregó el punto UX9b: después de guardar un día atrasado, la fecha propuesta pasa a ser el siguiente día sin ingreso, con una ayuda debajo de Fecha. Queda por decidir | Captura con el Hasura falso, en 7 s, sin errores de consola. Hoy: después de guardar el 14, la fecha vuelve al 20. Propuesta (solo en Chrome): 15 a 1280 px; después de guardar el 16, 17 a 360 px | Fuera del repositorio, en `Asesor_Técnico/Sesión_28/auditoria-ux-ui/maqueta/`: `puntos.mjs`, `armar.mjs`, `index.html` |
| 20 dic 2026 | UX9, segunda parte (aplicado). Le pedí aplicarla y anoté que Katerin la aprobó; la fecha y la forma en que la vio no quedaron registradas. Después de guardar un día atrasado, el formulario propone el siguiente día sin ingreso, salta los que ya tienen uno y no pasa de hoy. Debajo de Fecha dice «Es el siguiente día sin ingreso. Cámbiala si el taxi no trabajó ese día.». En inDrive dice «el vehículo» en lugar de «el taxi»: no estaba en la maqueta. Al guardar el de hoy, o si no queda ningún día libre, se propone hoy como antes | Captura de después en Chrome con el Hasura falso, en 7 s y sin errores de consola: se guardó el 14 y propuso el 15; se guardó el 16 y propuso el 17. `npm run check`: lint y tipos sin errores (los 4 avisos de siempre), 247 pruebas de core-service y 89 de la web (3 nuevas de `siguienteDiaSinIngreso`). `npm run build`: terminó sin errores. `npm run test:navegador`: 13 pasaron. Capturas `ux9b-1280-claro.webp` y `ux9b-360-oscuro.webp` | `ingreso-formulario.ts`, `ingreso-formulario.spec.ts`, `FormularioIngreso.tsx` y `PaginaIngresos.tsx` en `apps/web-app/src/features/ingresos/`; capturas en `docs/evidencia-sesion-28/capturas/` |
| 20 dic 2026 | Le pedí el commit y revisar que no quedara nada sin el suyo, y después el push. Claude Code hizo el commit `81983f4` y lo subió (`e6e5918..81983f4`) | `git status`: sin cambios pendientes ni archivos sin agregar. Revisión automática: «success» en `revision` y `reglas-de-la-base`. Vercel y Railway: «success». `/api/health` respondió «ok», y la web publicada ya trae la ayuda «Es el siguiente día sin ingreso». No se probó ingresando a la app publicada | — |
| 20 dic 2026 | Le pedí cerrar la sesión. Claude Code puso al día el manual de uso (el botón «Guardar vehículo», el día repetido, los días atrasados y el nombre propuesto del documento), la guía de desarrollo, el contexto, el README y AGENTS.md. Movió el informe de la segunda revisión de `Sesión_29` a `Sesión_28` y el plan de la auditoría a `Sesión_28/auditoria-ux-ui/plan-fase-1.md` | Sección 3 | `docs/manual-de-uso.md`; `docs/guia-desarrollo.md`; `docs/contexto-proyecto.md`; `README.md`; `AGENTS.md` |
| 20 dic 2026 | Al aprobar el commit del cierre, reporté que Katerin ya vio todos los cambios de la auditoría y los aprobó. Claude Code lo anotó en esta evidencia, el contexto, el índice y AGENTS.md, y quitó ese pendiente | La fecha, dónde y cómo los vio no quedaron registrados | `docs/contexto-proyecto.md`; `docs/evidencias.md`; `AGENTS.md` |

## 2. Capturas

Las tomó Claude Code en la app real con el Hasura falso (datos ficticios), en Chrome sin pantalla, en WebP a 2×, después de aplicar cada cambio de la auditoría: a 1280 px en modo claro y a 360 px en modo oscuro (UX25, a 320 px, porque solo se ve por debajo de 360 px). Son recortes de la parte que cambió, no la página completa. Las de UX1 a UX25 son del 19 de diciembre y las de UX9b, del 20. Cómo se veía antes y la propuesta de cada una están en la maqueta, fuera del repositorio (`Asesor_Técnico/Sesión_28/auditoria-ux-ui/maqueta/index.html`).

Los arreglos de las dos revisiones de código no llevan capturas: son casos poco comunes, y se comprobaron con recorridos de Chrome y pruebas del navegador (sección 1).

### Fichas de pantalla

| Pantalla | Objetivo | Usuario / HU | Acción principal | Regreso | Capturas |
|---|---|---|---|---|---|
| «Mis vehículos» | Ver la flota y registrar rápido el día | Katerin: consultar la información por vehículo | Tocar un vehículo o el botón de registrar de su tarjeta; «Agregar vehículo», ahora con borde | Es la pantalla de inicio | 11 y 12 |
| Encabezado | El nombre de la app, el modo y «Cerrar sesión» | Katerin, en todas las páginas | «Cerrar sesión» | — | 13 y 14 |
| Ficha de un vehículo | Ver un vehículo, sus registros y totales | Katerin: consultar la información por vehículo | «Registrar ingreso»; los contadores abren cada lista con «Todos los meses»; «Eliminar» si no tiene registros | «Volver» lleva a «Mis vehículos» | 09 y 10, 17 y 18, 43 y 44 |
| Agregar y editar vehículo | Crear un vehículo o cambiar sus datos | Katerin: crear y clasificar vehículos | «Guardar vehículo» o «Guardar cambios» | «Volver» o «Cancelar» | 01 y 02, 15 y 16 |
| Eliminar vehículo (diálogo) | Borrar un vehículo sin registros | Katerin: eliminar un vehículo sin registros (evidencia de sesión 3) | «Eliminar», con confirmación | «Cancelar» cierra el diálogo | 03 y 04 |
| Ingresos de un taxi | Registrar el ingreso del día y consultar los del mes | Katerin: registrar ingresos, también días atrasados | «Guardar ingreso» | «Volver» lleva a la ficha | 05 y 06, 07 y 08, 19 y 20, 21 y 22, 27 y 28, 29 y 30, 31 y 32, 33 y 34, 41 y 42, 45 y 46 |
| Gastos de un vehículo | Registrar y consultar gastos | Katerin: registrar gastos | «Guardar gasto»; «Administrar» categorías | «Volver» lleva a la ficha | 35 y 36, 37 y 38, 39 y 40 |
| Documentos de un vehículo | Registrar el SOAT y la tecnomecánica | Katerin: registrar documentos | «Guardar documento», con el nombre propuesto | «Volver» lleva a la ficha | 25 y 26 |
| Página no encontrada | Avisar que la dirección no existe | Katerin, con un enlace mal escrito. Es un estado de error, no una historia de usuario | «Ir a Mis vehículos» | Ese mismo botón | 23 y 24 |

### Capturas

**Captura 01.** UX13, a 1280 px en modo claro. El botón dice «Guardar vehículo» al agregar.

![UX13 a 1280 px en modo claro.](evidencia-sesion-28/capturas/ux13-1280-claro.webp)

**Captura 02.** UX13, a 360 px en modo oscuro. El botón dice «Guardar vehículo» al agregar.

![UX13 a 360 px en modo oscuro.](evidencia-sesion-28/capturas/ux13-360-oscuro.webp)

**Captura 03.** UX15, a 1280 px en modo claro. El diálogo de eliminar vehículo, en la misma voz que los demás.

![UX15 a 1280 px en modo claro.](evidencia-sesion-28/capturas/ux15-1280-claro.webp)

**Captura 04.** UX15, a 360 px en modo oscuro. El diálogo de eliminar vehículo, en la misma voz que los demás.

![UX15 a 360 px en modo oscuro.](evidencia-sesion-28/capturas/ux15-360-oscuro.webp)

**Captura 05.** UX14, a 1280 px en modo claro. El título del diálogo de eliminar ingreso trae el valor.

![UX14 a 1280 px en modo claro.](evidencia-sesion-28/capturas/ux14-1280-claro.webp)

**Captura 06.** UX14, a 360 px en modo oscuro. El título del diálogo de eliminar ingreso trae el valor.

![UX14 a 360 px en modo oscuro.](evidencia-sesion-28/capturas/ux14-360-oscuro.webp)

**Captura 07.** UX10, a 1280 px en modo claro. El error del servidor, sin el código HTTP.

![UX10 a 1280 px en modo claro.](evidencia-sesion-28/capturas/ux10-1280-claro.webp)

**Captura 08.** UX10, a 360 px en modo oscuro. El error del servidor, sin el código HTTP.

![UX10 a 360 px en modo oscuro.](evidencia-sesion-28/capturas/ux10-360-oscuro.webp)

**Captura 09.** UX16, a 1280 px en modo claro. «Eliminar» de la ficha en tinta (opción B).

![UX16 a 1280 px en modo claro.](evidencia-sesion-28/capturas/ux16-1280-claro.webp)

**Captura 10.** UX16, a 360 px en modo oscuro. «Eliminar» de la ficha en tinta (opción B).

![UX16 a 360 px en modo oscuro.](evidencia-sesion-28/capturas/ux16-360-oscuro.webp)

**Captura 11.** UX5, a 1280 px en modo claro. «Agregar vehículo» con borde (opción A).

![UX5 a 1280 px en modo claro.](evidencia-sesion-28/capturas/ux5-1280-claro.webp)

**Captura 12.** UX5, a 360 px en modo oscuro. «Agregar vehículo» con borde (opción A).

![UX5 a 360 px en modo oscuro.](evidencia-sesion-28/capturas/ux5-360-oscuro.webp)

**Captura 13.** UX25, a 320 px en modo claro. «Control Vehicular» a 15 px, sin tocar el botón de cerrar sesión.

![UX25 a 320 px en modo claro.](evidencia-sesion-28/capturas/ux25-320-claro.webp)

**Captura 14.** UX25, a 320 px en modo oscuro. «Control Vehicular» a 15 px, sin tocar el botón de cerrar sesión.

![UX25 a 320 px en modo oscuro.](evidencia-sesion-28/capturas/ux25-320-oscuro.webp)

**Captura 15.** UX24, a 1280 px en modo claro. Las imágenes del taxi y del particular a la misma altura.

![UX24 a 1280 px en modo claro.](evidencia-sesion-28/capturas/ux24-1280-claro.webp)

**Captura 16.** UX24, a 360 px en modo oscuro. Las imágenes del taxi y del particular a la misma altura.

![UX24 a 360 px en modo oscuro.](evidencia-sesion-28/capturas/ux24-360-oscuro.webp)

**Captura 17.** UX22, a 1280 px en modo claro. El aviso informativo en tinta, sin el azul (cambio de identidad leve).

![UX22 a 1280 px en modo claro.](evidencia-sesion-28/capturas/ux22-1280-claro.webp)

**Captura 18.** UX22, a 360 px en modo oscuro. El aviso informativo en tinta, sin el azul (cambio de identidad leve).

![UX22 a 360 px en modo oscuro.](evidencia-sesion-28/capturas/ux22-360-oscuro.webp)

**Captura 19.** UX23, a 1280 px en modo claro. El contorno de 2 px en tinta sobre un aviso con el foco.

![UX23 a 1280 px en modo claro.](evidencia-sesion-28/capturas/ux23-1280-claro.webp)

**Captura 20.** UX23, a 360 px en modo oscuro. El contorno de 2 px en tinta sobre un aviso con el foco.

![UX23 a 360 px en modo oscuro.](evidencia-sesion-28/capturas/ux23-360-oscuro.webp)

**Captura 21.** UX20, a 1280 px en modo claro. En el celular, «Reintentar» debajo del mensaje de error.

![UX20 a 1280 px en modo claro.](evidencia-sesion-28/capturas/ux20-1280-claro.webp)

**Captura 22.** UX20, a 360 px en modo oscuro. En el celular, «Reintentar» debajo del mensaje de error.

![UX20 a 360 px en modo oscuro.](evidencia-sesion-28/capturas/ux20-360-oscuro.webp)

**Captura 23.** UX21, a 1280 px en modo claro. «No encontramos esa página.» para una dirección que no existe.

![UX21 a 1280 px en modo claro.](evidencia-sesion-28/capturas/ux21-1280-claro.webp)

**Captura 24.** UX21, a 360 px en modo oscuro. «No encontramos esa página.» para una dirección que no existe.

![UX21 a 360 px en modo oscuro.](evidencia-sesion-28/capturas/ux21-360-oscuro.webp)

**Captura 25.** UX19, a 1280 px en modo claro. El nombre del documento propuesto con el tipo y el año.

![UX19 a 1280 px en modo claro.](evidencia-sesion-28/capturas/ux19-1280-claro.webp)

**Captura 26.** UX19, a 360 px en modo oscuro. El nombre del documento propuesto con el tipo y el año.

![UX19 a 360 px en modo oscuro.](evidencia-sesion-28/capturas/ux19-360-oscuro.webp)

**Captura 27.** UX12, a 1280 px en modo claro. La ayuda del valor del taxi, sin «hoy».

![UX12 a 1280 px en modo claro.](evidencia-sesion-28/capturas/ux12-1280-claro.webp)

**Captura 28.** UX12, a 360 px en modo oscuro. La ayuda del valor del taxi, sin «hoy».

![UX12 a 360 px en modo oscuro.](evidencia-sesion-28/capturas/ux12-360-oscuro.webp)

**Captura 29.** UX11, a 1280 px en modo claro. El aviso verde se quita al volver a guardar.

![UX11 a 1280 px en modo claro.](evidencia-sesion-28/capturas/ux11-1280-claro.webp)

**Captura 30.** UX11, a 360 px en modo oscuro. El aviso verde se quita al volver a guardar.

![UX11 a 360 px en modo oscuro.](evidencia-sesion-28/capturas/ux11-360-oscuro.webp)

**Captura 31.** UX4, a 1280 px en modo claro. El valor con puntos de miles al salir del campo.

![UX4 a 1280 px en modo claro.](evidencia-sesion-28/capturas/ux4-1280-claro.webp)

**Captura 32.** UX4, a 360 px en modo oscuro. El valor con puntos de miles al salir del campo.

![UX4 a 360 px en modo oscuro.](evidencia-sesion-28/capturas/ux4-360-oscuro.webp)

**Captura 33.** UX7, a 1280 px en modo claro. La lista abierta desde la ficha, con «Todos los meses».

![UX7 a 1280 px en modo claro.](evidencia-sesion-28/capturas/ux7-1280-claro.webp)

**Captura 34.** UX7, a 360 px en modo oscuro. La lista abierta desde la ficha, con «Todos los meses».

![UX7 a 360 px en modo oscuro.](evidencia-sesion-28/capturas/ux7-360-oscuro.webp)

**Captura 35.** UX2, a 1280 px en modo claro. El aviso de lo que se conservó al vencer la sesión.

![UX2 a 1280 px en modo claro.](evidencia-sesion-28/capturas/ux2-1280-claro.webp)

**Captura 36.** UX2, a 360 px en modo oscuro. El aviso de lo que se conservó al vencer la sesión.

![UX2 a 360 px en modo oscuro.](evidencia-sesion-28/capturas/ux2-360-oscuro.webp)

**Captura 37.** UX3, a 1280 px en modo claro. «La app se actualizó mientras estaba abierta.», con «Recargar la página».

![UX3 a 1280 px en modo claro.](evidencia-sesion-28/capturas/ux3-1280-claro.webp)

**Captura 38.** UX3, a 360 px en modo oscuro. «La app se actualizó mientras estaba abierta.», con «Recargar la página».

![UX3 a 360 px en modo oscuro.](evidencia-sesion-28/capturas/ux3-360-oscuro.webp)

**Captura 39.** UX8, a 1280 px en modo claro. El gasto a medio escribir, igual al volver de «Administrar».

![UX8 a 1280 px en modo claro.](evidencia-sesion-28/capturas/ux8-1280-claro.webp)

**Captura 40.** UX8, a 360 px en modo oscuro. El gasto a medio escribir, igual al volver de «Administrar».

![UX8 a 360 px en modo oscuro.](evidencia-sesion-28/capturas/ux8-360-oscuro.webp)

**Captura 41.** UX9, a 1280 px en modo claro. El aviso del día repetido debajo de Fecha, con «Editar ese ingreso».

![UX9 a 1280 px en modo claro.](evidencia-sesion-28/capturas/ux9-1280-claro.webp)

**Captura 42.** UX9, a 360 px en modo oscuro. El aviso del día repetido debajo de Fecha, con «Editar ese ingreso».

![UX9 a 360 px en modo oscuro.](evidencia-sesion-28/capturas/ux9-360-oscuro.webp)

**Captura 43.** UX1, a 1280 px en modo claro. La ficha recargada, sin el recuadro de foco en el título.

![UX1 a 1280 px en modo claro.](evidencia-sesion-28/capturas/ux1-1280-claro.webp)

**Captura 44.** UX1, a 360 px en modo oscuro. La ficha recargada, sin el recuadro de foco en el título.

![UX1 a 360 px en modo oscuro.](evidencia-sesion-28/capturas/ux1-360-oscuro.webp)

**Captura 45.** UX9b, a 1280 px en modo claro. Después de guardar un día atrasado, el siguiente día sin ingreso.

![UX9b a 1280 px en modo claro.](evidencia-sesion-28/capturas/ux9b-1280-claro.webp)

**Captura 46.** UX9b, a 360 px en modo oscuro. Después de guardar un día atrasado, el siguiente día sin ingreso.

![UX9b a 360 px en modo oscuro.](evidencia-sesion-28/capturas/ux9b-360-oscuro.webp)

## 3. Pruebas del cierre

Con Node 24.22.2 y npm 12.2.3, el 20 de diciembre de 2026, sobre el commit `81983f4`, con los documentos del cierre sin confirmar:

| Comprobación | Resultado |
|---|---|
| `npm run check` (lint, tipos y unitarias) | Código de salida 0, con los 4 avisos de siempre; core-service, 20 archivos y 247 pruebas; la web, 11 archivos y 89 pruebas |
| `npm run build` | Código de salida 0. El paquete principal mide 646,62 kB (199,85 kB comprimido), con el aviso conocido de los 500 kB. Al cerrar la sesión 27 medía 636,38 kB (196,05 kB) |
| `npm run test:e2e` | 3 archivos, «81 passed» |
| `npm run test:navegador` (el recorrido con Playwright) | «13 passed (16.1s)» |
| `npm audit` | «2 low severity vulnerabilities» en `minimatch`, el mismo pendiente de la sesión 20 |
| `git diff --check` | Sin errores |
| Revisión automática en GitHub | La corrida del commit `81983f4` terminó con «success» («revision» y «reglas-de-la-base»); Vercel y Railway (core-service) publicaron sin errores. El commit del cierre correrá la suya con el push |
| Capturas | 46, de 3 a 89 KB (1,5 MB en total), sin errores en la consola al tomarlas |
| Revisión del orden del repositorio (los comandos de la guía) | 60,9 MB confirmados antes del cierre (`docs/` 59,38 MB, `apps/` 1,00 MB, `infra/` 0,03 MB y el prototipo 0,23 MB). Sin citar: las mismas 31 capturas de las sesiones 3, 6 y 10, que sus evidencias describen como archivo; las 46 de esta sesión quedan citadas en la sección 2. Sin importadores: solo `main.tsx` y `guia/main.tsx`, que son entradas de la app |
| Manual de uso | El texto quedó al día con lo que cambió: «Guardar vehículo», el aviso del día repetido, los días atrasados y el nombre propuesto del documento. Sus capturas siguen siendo las de la sesión 20 (pendiente) |
| Fuera del repositorio | El informe de la segunda revisión pasó de `Asesor_Técnico/Sesión_29` a `Sesión_28/revision-codigo/`, y la carpeta `Sesión_29`, vacía, se quitó. El plan de la auditoría quedó en `Sesión_28/auditoria-ux-ui/plan-fase-1.md` |

## 4. Registro de prompts

| Rol | Quién o qué herramienta |
|---|---|
| Redacción y ejecución | Claude Code (Claude Opus 5.5), con un subagente en la primera revisión, agentes de solo lectura en la segunda y dos agentes separados en la revisión de diseño de la auditoría |
| Revisión y envío | Ivan Dario Madrid Daza envía cada mensaje, escoge las opciones, revisa la maqueta y aprueba cada paso |

**Cómo se trabajó:** sin borradores de prompt. Los dos encargos largos (secciones 7 y 8) los escribí yo, con sus siete elementos. Lo demás fueron mensajes cortos: Claude Code respondía con un análisis, una maqueta o preguntas, y yo escogía. Claude Code anotó mis mensajes al momento, con su número, en la sección 5. Aquí cada prompt cita esos números en lugar de repetir el texto, y los siete elementos de los mensajes cortos se reconstruyen a partir de ellos y de la sección 1. Las filas de la sección 1 se cuentan desde arriba, sin el encabezado. Estas restricciones valen para todos los prompts:
- seguir las convenciones del código;
- no agregar dependencias;
- no hacer commits ni push hasta que los pida;
- no atribuirle a Katerin lo que no conté;
- las maquetas y los scripts de prueba, fuera del repositorio.

### Prompt 1 · la primera revisión de código y sus cinco arreglos (18 de diciembre de 2026)

Mensajes 1 a 3 de la sección 5.

| Elemento | Contenido |
|---|---|
| Rol | Claude Code: revisor de código con un subagente y, después, quien programa los arreglos |
| Objetivo | Encontrar defectos en lo cambiado en la sesión 27 y arreglar los que se comprueben |
| Contexto | La sesión 27 recién cerrada y publicada |
| Datos o archivos | El código de `apps/web-app`; un recorrido de Chrome fuera del repositorio (`Sesión_28/revision-codigo/comprobar-arreglos.mjs`) |
| Restricciones | Probar cada hallazgo antes y después en la app con el Hasura falso; un commit por arreglo; push solo cuando lo pida |
| Formato de salida | Los hallazgos explicados en palabras sencillas; el arreglo con su prueba y su nota en la evidencia |
| Criterios de aceptación | Cada hallazgo falla con el código de antes y pasa con el arreglo; el check, la compilación y las pruebas en verde |

**Comprobaciones y resultado:** filas 1 a 8 de la sección 1. Los cinco fallaron antes y pasaron después; cuatro commits subidos (`91dd466..5f8bd7b`).

### Prompt 2 · la revisión de todo el proyecto (19 de diciembre de 2026)

Mensaje 4 de la sección 5. El texto exacto, con sus siete elementos escritos por mí, está en la sección 7.

| Elemento | Contenido |
|---|---|
| Rol | Revisor de código senior y externo (sección 7) |
| Objetivo | Defectos reales de corrección, seguridad, aislamiento de datos, reglas del producto y manejo de errores en todo el monorepo (sección 7) |
| Contexto | AGENTS.md, el README, la guía, la API, el contexto y esta evidencia (sección 7) |
| Datos o archivos | El código de `apps/`, `infra/hasura`, `.github/workflows` y la configuración raíz (sección 7) |
| Restricciones | Solo lectura; el informe, fuera del repositorio; sin escribir en servicios reales (sección 7) |
| Formato de salida | Informe con resumen, tabla, detalle, cobertura, dudas y comandos (sección 7) |
| Criterios de aceptación | Cada hallazgo comprobable con su ubicación y su escenario; el repositorio sin cambios (sección 7) |

**Comprobaciones y resultado:** fila 9 de la sección 1. Seis hallazgos: uno alto, cuatro medios y uno bajo.

### Prompt 3 · los seis arreglos de la revisión de todo el proyecto (19 de diciembre de 2026)

Mensajes 5 a 11 de la sección 5.

| Elemento | Contenido |
|---|---|
| Rol | Claude Code: quien programa y prueba los arreglos |
| Objetivo | Arreglar A-01, M-01, M-02, M-03, M-04 y B-01, en el orden que recomendó, y publicarlos |
| Contexto | El informe de la revisión (`Sesión_28/revision-codigo/hallazgos.md`) y la aprobación de Katerin que reporté |
| Datos o archivos | `apps/web-app` (acceso, formularios, borrador, categorías), `apps/core-service/src/vehiculos/` y `apps/web-app/e2e/` |
| Restricciones | Probar antes y después; un commit por arreglo, sin push hasta que lo pidiera; no atribuirle a Katerin más de lo que reporté |
| Formato de salida | El arreglo, una prueba del navegador por hallazgo y la nota en la evidencia |
| Criterios de aceptación | Cada prueba nueva falla con el código de antes y pasa con el arreglo; el check, las e2e y las pruebas del navegador en verde; Vercel y Railway publican |

**Comprobaciones y resultado:** filas 10 a 18 de la sección 1. Seis commits subidos (`5f8bd7b..9e3d57b`) y el commit `docs` de la aprobación (`decd43f`), que hizo publicar a Vercel.

### Prompt 4 · la auditoría de UX/UI, fase 1 (19 de diciembre de 2026)

Mensajes 12 a 17 de la sección 5. El texto exacto del encargo, con sus siete elementos escritos por mí, está en la sección 8.

| Elemento | Contenido |
|---|---|
| Rol | Revisor senior de UX/UI y desarrollador frontend (sección 8) |
| Objetivo | Pulir la app al máximo sin rediseñarla: auditar y proponer (sección 8) |
| Contexto | AGENTS.md, la identidad «Bitácora de ruta» y lo ya decidido en la sesión 27, que se anota aparte (mensaje 14) |
| Datos o archivos | Las 12 rutas y sus estados, con el Hasura falso; las skills `impeccable`, `mobile-native`, `break-ui` y Modern Web Guidance (sección 8) |
| Restricciones | Sin tocar el repositorio en la fase 1; maqueta en cada paso (mensaje 16); lo demás, en la sección 8 |
| Formato de salida | `informe.md` y la maqueta con hoy y propuesta, fuera del repositorio |
| Criterios de aceptación | Toda la lista de pantallas y estados revisada; cada hallazgo verificable; los cambios de identidad marcados; el repositorio sin cambios |

**Comprobaciones y resultado:** filas 19 a 27 de la sección 1. 25 hallazgos, sin severidad alta: 9 medios y 16 bajos; crítica 28/40.

### Prompt 5 · aplicar lo escogido de la auditoría, fase 2 (19 de diciembre de 2026)

Mensaje 18 de la sección 5, con las reglas de la fase 2 de la sección 8.

| Elemento | Contenido |
|---|---|
| Rol | Claude Code: quien aplica los hallazgos aprobados |
| Objetivo | Aplicar los 22 hallazgos que escogí, uno pequeño a la vez |
| Contexto | La maqueta con mis decisiones |
| Datos o archivos | Los archivos de cada fila de la sección 1; `apps/web-app/e2e/` |
| Restricciones | Solo lo aprobado; detenerse y reportar lo que no estaba en el informe; sin commit ni push hasta que lo pidiera |
| Formato de salida | El cambio, dos capturas en WebP y su nota en la evidencia; la maqueta con la vista «Después»; el resumen para la revisión independiente (fase 3) |
| Criterios de aceptación | `npm run check` en verde después de cada cambio; la compilación, las e2e y las pruebas del navegador al terminar |

**Comprobaciones y resultado:** filas 28 a 51 de la sección 1. Las pruebas del navegador fallaron una vez por el cambio de UX4 y pasaron (13) con la prueba actualizada y la nueva de UX8.

### Prompt 6 · los commits y el push de la auditoría (19 de diciembre de 2026)

Mensaje 19 de la sección 5.

| Elemento | Contenido |
|---|---|
| Rol | Claude Code: quien prepara los commits y los publica |
| Objetivo | Confirmar y publicar los 22 hallazgos |
| Contexto | Los cambios probados de la fase 2 |
| Datos o archivos | El código, las pruebas, las capturas y la evidencia |
| Restricciones | Un commit por cambio terminado; al compartir archivos, uno solo; comprobar antes de subir |
| Formato de salida | El commit, el push y el resultado de la publicación |
| Criterios de aceptación | La revisión automática, Vercel y Railway en «success» |

**Comprobaciones y resultado:** fila 52 de la sección 1. Commit `e6e5918`, publicado sin errores.

### Prompt 7 · el siguiente día sin ingreso (20 de diciembre de 2026)

Mensajes 20 a 24 de la sección 5.

| Elemento | Contenido |
|---|---|
| Rol | Claude Code: quien explica, muestra en la maqueta y programa |
| Objetivo | Explicar la segunda parte de UX9, mostrarla en la maqueta y aplicarla |
| Contexto | La propuesta de UX9 que no estaba en la maqueta; Katerin registra días atrasados y aprobó el cambio, según reporté |
| Datos o archivos | `ingreso-formulario.ts`, `FormularioIngreso.tsx`, `PaginaIngresos.tsx`; la maqueta (punto UX9b) |
| Restricciones | Maqueta antes del código; no pasar de hoy; no atribuirle a Katerin más de lo que reporté; revisar que no quede nada sin commit |
| Formato de salida | La vista en la maqueta, el cambio con sus pruebas, las capturas y la nota en la evidencia |
| Criterios de aceptación | Propone el siguiente día sin ingreso, salta los que ya tienen uno y al guardar el de hoy propone hoy; el check, la compilación y las pruebas del navegador en verde |

**Comprobaciones y resultado:** filas 53 a 55 de la sección 1. Tres pruebas nuevas; commit `81983f4`, publicado sin errores; sin cambios pendientes.

### Prompt 8 · el cierre (20 de diciembre de 2026)

Mensajes 25 y 26 de la sección 5.

| Elemento | Contenido |
|---|---|
| Rol | Claude Code: quien sigue el procedimiento de cierre de sesión |
| Objetivo | Cerrar la sesión 28 con su evidencia 1.0 y el PDF |
| Contexto | `.claude/skills/cerrar-sesion/SKILL.md` |
| Datos o archivos | Esta evidencia, los documentos de la sección 1 y el PDF en `Asesor_Técnico/Sesión_28/` |
| Restricciones | No inventar lo que no quedó anotado; commit y push del cierre solo cuando lo pida |
| Formato de salida | La evidencia 1.0, los documentos al día y el PDF |
| Criterios de aceptación | Las pruebas del cierre en verde; los enlaces y las fechas al día; el repositorio igual o más ordenado |

**Comprobaciones y resultado:** filas 56 y 57 de la sección 1 y sección 3.

## 5. Mis mensajes, tal como los escribí

1. `/code-review high` (el comando, sin otro texto)
2. «Si, gracias» (a la pregunta «¿Abro la sesión 28 y arreglo estos cinco problemas?»)
3. «Listo, sube los commits. Gracias»
4. El encargo de la revisión de todo el proyecto, que empieza: «Haz una revisión de código de nivel alto de todo el proyecto, como revisor independiente. No implementes cambios.» (el texto completo está en la sección 7)
5. «Si, hagamoslo asi. Gracias» (a la recomendación de arreglar primero A-01 y M-01)
6. «Si, gracias» (a la pregunta «¿Hago los dos commits, uno por arreglo, en `main` y sin push?»)
7. «Si, gracias» (a la pregunta «¿Sigo con M-02, para que editar un vehículo no devuelva la cuota del taxi a un valor anterior?»)
8. «Si, hagamos lo mismo con los faltantes. gracias» (a la pregunta «¿Hago el commit de M-02 en `main`, sin push, y sigo con M-03?»)
9. «Si, subelos y anota que katerin aprueba los cambios. Gracias» (a la pregunta «¿Subo los seis commits a `main` y los publico?»)
10. «Si, ella ha aprobado todos los cambios que hemos realizado. Vuelve a revisar si vercel ya esta funcionando. graicas»
11. «Si, gracais» (a la pregunta «¿Hago el commit `docs` con la aprobación de Katerin y lo subo a `main`, para que Vercel intente publicar otra vez?»)
12. El encargo de la auditoría de UX/UI, que empieza: «Actúa como revisor senior de UX/UI y desarrollador frontend. Vas a revisar la Web App de Control Vehicular (apps/web-app) para pulirla al máximo, sin rediseñarla.». El texto completo está en la sección 8.
13. «No hagas nada. Esperemos que termine y seguimos. Gracias» (a la pregunta «La sesión 28 sigue abierta, con seis commits del 19 de diciembre todavía sin push, y su informe de revisión quedó en Asesor_Técnico/Sesión_29. ¿En qué sesión registro esta auditoría de UX/UI?»)
14. Escogí «Anotarlas aparte (Recomendado)» (a la pregunta de qué hacer si la auditoría daba con algo ya decidido en la sesión 27)
15. «Listo, sigamos y trabajemos en la sesión 28. Gracias»
16. «Estoy de acuerdo con lo que me planteas, solo quiero decirte que sigamos trabajando con la maqueta en cada paso que vamos realizando como lo veniamos haciendo. gracias» (al plan de la fase 1)
17. «Sigamos»
18. Mis decisiones, copiadas de la maqueta:

    ```text
    - UX1: Aplicar
    - UX2: Aplicar
    - UX3: Aplicar
    - UX4: Aplicar
    - UX5: Opción A
    - UX6: No aplicar
    - UX7: Aplicar
    - UX8: Aplicar
    - UX9: Aplicar
    - UX10: Aplicar
    - UX11: Aplicar
    - UX12: Aplicar
    - UX13: Aplicar
    - UX14: Aplicar
    - UX15: Aplicar
    - UX16: Opción B
    - UX17: No aplicar
    - UX18: No aplicar
    - UX19: Aplicar
    - UX20: Aplicar
    - UX21: Aplicar
    - UX22: Aplicar
    - UX23: Aplicar
    - UX24: Aplicar
    - UX25: Aplicar
    ```
19. «Haz los commits y el push. Gracias» (a la pregunta «¿Hago los commits de estos cambios de la auditoría (el código, las pruebas, las capturas y sus notas en la evidencia 28), sin push?»)
20. «Explicame esta parte: UX9: después de guardar un ingreso, proponer el siguiente día sin ingreso. gracias» (20 de diciembre)
21. «Si, gracias» (a la pregunta «¿Quieres que arme esa vista en la maqueta para que la compares?»)
22. «Si, apliquemoslo. Katerin lo aprobó. Gracias» (a la pregunta «¿Aplico la segunda parte de UX9, la dejas para cuando Katerin la vea, o la descartas?»)
23. «Si, haz el commit. Revisa si queda algo pendiente esto con el objetivo que no quede nada sin su commit correspondiente. Gracais» (a la pregunta «¿Hago un commit con la segunda parte de UX9 (el código, sus pruebas, las capturas y la nota en la evidencia 28) y lo subo a `main`?»)
24. «SI, gracias» (a la pregunta «¿Subo este commit a `main` en GitHub?»)
25. «Listo, cerremosla. gracias»
26. «Si, hazlo. Ya katerin vio todos los cambios y los aprobó.» (a la pregunta «¿Hago el commit `docs` del cierre con estos siete documentos, lo subo a `main` y creo la etiqueta `sesion-28-v1.0`?»)

## 6. Pendientes y próximo paso

| Pendiente | Responsable | Fecha |
|---|---|---|
| Pasar Railway al plan Free o al Hobby | Ivan | Antes del 6 de enero de 2027 |
| Auditoría de seguridad con la skill de Cloudflare (viene de la sesión 27) | Ivan | Por definir (antes de la entrega) |
| U2 de la sesión 27: «Registrar el ahorro de la prima» después de guardar el ingreso del taxi | Ivan, con Katerin | Por definir (después de la entrega) |
| Prueba con VoiceOver en un celular real (viene de la sesión 27) | Ivan | Por definir (después de la entrega) |
| Rehacer las capturas del manual de uso con la app de hoy; el texto ya está al día | Claude Code | Por definir |

**Próximo paso:** sigo con la UX/UI hasta el 30 de diciembre de 2026 si encuentro algo más por mejorar, en una sesión nueva; después, lo de la entrega, que sería la primera semana de febrero de 2027.

## 7. Encargo de la revisión de todo el proyecto (texto exacto del mensaje 4)

Haz una revisión de código de nivel alto de todo el proyecto, como revisor independiente. No implementes cambios.

**Rol.** Eres un revisor de código senior y externo de Control Vehicular (DazaDev). Revisas la primera versión completa en desarrollo local para detectar defectos que puedan salir antes de la entrega. No haces parte del equipo y no asumes decisiones que no estén en el repositorio.

**Objetivo.** Encuentra defectos reales de corrección, seguridad, aislamiento de datos, cumplimiento de las reglas del producto, manejo de errores y riesgos funcionales de accesibilidad o UX en todo el código del monorepo. Prioriza lo que pueda causar pérdida o exposición de datos, resultados equivocados o bloqueos de una tarea principal.

**Contexto y reglas del proyecto.** Lee primero `AGENTS.md` y `README.md`; para contratos y decisiones, las secciones necesarias de `docs/guia-desarrollo.md`, `docs/api-core-service.md` y `docs/contexto-proyecto.md`. Revisa `docs/evidencia-sesion-28-revision-de-codigo.md` para no repetir los cinco problemas ya corregidos.
- `apps/web-app`: React + TypeScript + Vite + Material UI; solo habla con core-service.
- `apps/core-service`: NestJS; consulta Hasura Cloud (Neon/PostgreSQL) con un cliente interno.
- `infra/hasura`: migraciones, metadata y seeds.
- Cada cuenta tiene su flota y solo accede a sus datos; no hay roles ni flotas compartidas.

**Alcance.** Revisa todo el código de producto y soporte: `apps/core-service/src` y `apps/core-service/test`, `apps/web-app/src`, `apps/web-app/e2e`, `infra/hasura`, `.github/workflows` y configuración raíz (scripts, `vite.config.ts`, `vercel.json`, ignores). Excluye `prototipo-web-sesion-3/` (congelado), `apps/web-app/src/guia/` (solo desarrollo), `node_modules`, compilados, capturas y documentación salvo lo necesario para conocer reglas y contratos.

Áreas mínimas:
1. Acceso y sesión: ingreso, validación de contraseña (Argon2id), cookie de renovación (flags, expiración, rotación, margen de gracia de 10 s, revocación, cierre de sesión), cookies y CSRF, CORS, límite de intentos por correo y global, límites de renovación y cierre, guards y decoradores, errores y filtrado de secretos en respuestas y registros.
2. Aislamiento entre cuentas: que ninguna consulta o mutación de vehículos, ingresos, gastos, categorías, documentos, sesiones o perfil permita leer, modificar o eliminar datos de otra cuenta cambiando IDs, filtros o cuerpo; revisa también las reglas y la metadata de la base. Busca inyecciones en consultas GraphQL o en la construcción de filtros.
3. Reglas de negocio del producto: ingresos de taxi e inDrive (cuota configurada, valor del día, motivo obligatorio cuando el valor difiere o la cuota cambió, sin cambiar la cuota configurada), gastos y categorías (no se eliminan, se desactivan y reactivan; ahorro prima conductor como gasto de su categoría), vehículos (con registros se desactivan, sin registros se eliminan; un vehículo desactivado no recibe registros nuevos pero sus datos se editan o eliminan y se puede reactivar), documentos SOAT y tecnomecánica (estado vencido, por vencer, vigente o renovado con fecha de Bogotá; próximos vencimientos solo de vehículos activos y el más reciente por tipo; renovar crea otro).
4. Validación, fechas y concurrencia: DTOs y límites de entrada, montos, fechas y filtros por mes (zona horaria de Bogotá, cambios de mes y año, año 0000), longitudes, IDs inválidos, doble envío, doble pestaña, recarga doble, reglas de la base y migraciones.
5. Web-app: flujos de ingreso y sesión, rutas protegidas, redirección segura (`volver`), conservación de lo escrito si falla el guardado o vence la sesión, estados de carga, éxito, vacío y error, formularios y filtros, totales, foco y teclado, accesibilidad que impida completar una tarea (no gustos visuales), uso en celular y escritorio.
6. Pruebas, CI y despliegue: si las pruebas cubren los casos críticos y las reglas anteriores, pruebas e2e y del navegador, workflow de GitHub Actions, scripts npm, configuración de despliegue, `.env.example` y ausencia de secretos o artefactos indebidos versionados.

**Cómo revisar.** Trabaja con esfuerzo alto: lee los archivos completos relevantes y sigue cada flujo de extremo a extremo (web → core-service → Hasura/PostgreSQL). Puedes apoyarte en subagentes de solo lectura en paralelo (sesión y seguridad; dominio y datos; web-app; pruebas, CI e infraestructura), pero verifica tú mismo cada hallazgo antes de reportarlo y elimina duplicados. Piensa como atacante y como usuaria en casos límite (otra cuenta, IDs ajenos, carreras, red caída, sesión vencida al guardar, cambio de cuota en otra pestaña). No reportes desacuerdos con decisiones ya tomadas en `AGENTS.md` y las evidencias, funciones que están fuera de la primera versión (registro propio, recuperación de contraseña, almacenamiento de archivos, resumen mensual, ahorro automático), límites conocidos documentados (ícono en Safari, aviso de tamaño del paquete) ni problemas de estilo, nombres o refactors sin un fallo real.

**Restricciones.**
- Revisión de solo lectura sobre el producto: no edites código, pruebas, configuración, `docs/` ni archivos del repositorio; no hagas commits, push ni tags; no instales ni actualices dependencias; no ejecutes nada que escriba en Neon, Hasura, Railway, Vercel ni en bases o servicios reales.
- Puedes ejecutar `npm run check` (lint, tipos y pruebas unitarias) si lo necesitas; no hace falta levantar servidores ni correr `test:e2e` o `test:navegador`.
- El único archivo que puedes crear es el informe, fuera del repositorio, en `/Volumes/External500/DazaDev/Asesor_Técnico/Sesión_29/revision-codigo/hallazgos.md`.
- Ignora el cambio sin confirmar que ya existe en `docs/evidencia-sesion-28-revision-de-codigo.md`: no lo toques ni lo evalúes.

**Qué es un hallazgo.** Solo algo que puedas mostrar en el código actual con un escenario concreto y verificable. Para cada uno incluye:
- ID y título breve.
- Severidad (Crítico, Alto, Medio, Bajo) y confianza (Alta o Media; si es Baja, no va como hallazgo).
- Ubicación exacta (`ruta:línea`), con el fragmento mínimo de código.
- Qué falla y qué regla o contrato incumple.
- Cómo se dispara (pasos o datos concretos) y resultado actual frente al esperado.
- Impacto real para la persona o para sus datos.
- Idea mínima de arreglo, sin implementarlo, y cómo se comprobaría.

Criterio de severidad: Crítico = expone o mezcla datos entre cuentas, permite actuar como otra persona o corrompe datos; Alto = una función principal da resultado incorrecto o pierde datos en un caso plausible; Medio = fallo real en caso límite con impacto limitado o recuperable; Bajo = defecto menor con efecto real, nunca preferencia de estilo. Un mismo problema en varios archivos va en un solo hallazgo con todas sus ubicaciones. Si no puedes demostrar un disparador concreto, no lo presentes como hallazgo: ponlo en «Dudas abiertas».

**Formato de salida.** Escribe el informe completo en el archivo indicado y muestra en tu respuesta el resumen y la tabla:
1. Resumen: número de hallazgos por severidad, valoración breve del estado del código y áreas sin hallazgos.
2. Tabla: # | Severidad | Confianza | Ubicación | Título.
3. Detalle de cada hallazgo, ordenado por severidad y confianza, con todos los puntos anteriores.
4. Cobertura: qué áreas y flujos revisaste, qué dejaste fuera y por qué.
5. Dudas abiertas que no son hallazgos.
6. Comandos ejecutados y su resultado (o «ninguno»).

Si no hay hallazgos, dilo expresamente.

**Criterios de aceptación.** Cada hallazgo se puede comprobar con la ubicación y el escenario dados; no hay afirmaciones sin evidencia; no hay duplicados ni problemas ya corregidos o aceptados; el repositorio queda sin cambios (`git status` igual que al empezar, salvo el cambio previo ya mencionado); el informe cubre las seis áreas y las decisiones se sostienen en `AGENTS.md`, los contratos y el código.

## 8. Encargo de la auditoría de UX/UI (texto exacto del mensaje 12)

Actúa como revisor senior de UX/UI y desarrollador frontend. Vas a revisar la Web App de Control Vehicular (apps/web-app) para pulirla al máximo, sin rediseñarla.

El trabajo tiene tres fases: (1) auditar y proponer sin tocar código, (2) aplicar solo lo que yo apruebe, (3) dejar constancia para una revisión posterior. Empieza por la fase 1 y detente ahí hasta que yo responda.

**Objetivo**
Auditar todas las pantallas de apps/web-app (escritorio y móvil, modo claro y oscuro) y entregarme un informe priorizado de problemas de UX/UI y accesibilidad, cada uno con evidencia y propuesta concreta. En la fase 1 NO apliques cambios.

**Contexto y reglas**
- Lee primero AGENTS.md; sus reglas de producto e identidad visual mandan sobre cualquier recomendación.
- La app usa React + TypeScript + Vite + Material UI y la tipografía Saira. La identidad es «Bitácora de ruta» (tinta, papel, amarillo de ruta; el amarillo solo rellena botón principal, línea de ruta y marcadores, nunca texto ni borde).
- La app está publicada y tiene versión local; cómo ejecutarla está en docs/guia-desarrollo.md. Si necesitas datos, usa la cuenta de prueba sin escribir credenciales en ningún archivo ni en tu respuesta.
- No modifiques el prototipo-web-sesion-3 ni nada de Android. No agregues dependencias ni polyfills. No hagas commit ni push.
- No inventes usuarios, fechas, resultados de pruebas ni decisiones. Separa hechos observados, hipótesis y propuestas.

**Skills disponibles y cómo usarlas**
- `impeccable`: úsala como columna vertebral. Primero `critique` sobre la app para la revisión UX heurística y `audit` para accesibilidad, responsive y rendimiento; después, para cada tema puntual, sus comandos `clarify`, `adapt`, `harden`, `layout` y `typeset` según corresponda. No ejecutes `init` ni `document` dentro del repositorio ni crees PRODUCT.md, DESIGN.md ni archivos de la skill en el repo; si los necesitas, déjalos en Asesor_Técnico/Sesión_N. No actives hooks.
- `mobile-native`: pásala sobre la experiencia en teléfono (hover pegado, destello al tocar, 100dvh, zoom de iOS en inputs, respuesta táctil, áreas seguras). Separa lo que verificas por código de lo que necesita teléfono real.
- `break-ui`: pruébala con datos realistas del peor caso en las pantallas y componentes de mayor riesgo (nombres largos, placas, descripciones, montos, listas vacías o enormes, textos con emoji). Su interruptor de datos va solo en una maqueta fuera del repositorio, nunca en la app publicada. Informa antes de arreglar.
- `Modern Web Guidance`: consúltala solo para dudas concretas de plataforma web, sin nombres del proyecto ni de Katerin, sin polyfills ni dependencias nuevas.
- Sus propuestas no se descartan por chocar con Material UI o la identidad vigente, pero se muestran en maqueta fuera del repositorio y yo decido.

**Qué revisar**
Recorre estas pantallas y sus estados (carga, vacío, error, éxito, guardando, con y sin sesión):
- /ingresar
- /vehiculos (Mis vehículos) y /vehiculos/nuevo, /vehiculos/:id, /vehiculos/:id/editar
- /vehiculos/:id/ingresos y /ingresos/:id/editar
- /vehiculos/:id/gastos, /gastos/categorias y /gastos/:id/editar
- /vehiculos/:id/documentos y /documentos/:id/editar
- El encabezado, la navegación, el cambio de modo claro/oscuro, los diálogos de confirmación y los avisos de error.
En cada una evalúa: jerarquía y legibilidad, claridad de etiquetas y mensajes, consistencia entre pantallas, uso en móvil real (360 px, toques, teclado móvil), navegación con teclado y foco visible, contraste WCAG (ambos modos), textos largos y desbordes, estados vacíos y manejo de errores, y fricción en los flujos principales (registrar ingreso, gasto y documento; editar; eliminar).

**Restricciones de las propuestas**
- Ajustes medidos, no rediseños completos, salvo que encuentres un problema grave y lo justifiques.
- Respeta la identidad vigente. Si una propuesta toca un rasgo central (letra, paleta, regla del amarillo, ícono), márcala como «cambio de identidad» y muéstrala junto a cómo se ve hoy.
- Las maquetas o comparaciones visuales van fuera del repositorio (por ejemplo en Asesor_Técnico/Sesión_N), nunca dentro de apps/.
- No toques el CSS solo para mejorar una captura: si una captura revela un problema de layout, repórtalo.

**Formato de salida de la fase 1**
1. Resumen ejecutivo de 5 a 10 líneas.
2. Tabla priorizada con: severidad (alta/media/baja), pantalla o componente, problema observado, evidencia (captura o archivo:línea), propuesta concreta, esfuerzo (bajo/medio/alto) y si es «cambio de identidad».
3. Para los hallazgos de severidad alta y media: cómo se ve hoy y cómo quedaría (maqueta o descripción precisa, en 1280 px modo claro y 360 px modo oscuro).
4. Lista de lo que revisaste y no requiere cambios, y qué skill usaste en cada bloque, para dejar constancia de la cobertura.
5. Preguntas o decisiones que necesitas de mí antes de aplicar nada.

**Fase 2: solo cuando yo apruebe**
- Aplica únicamente los hallazgos que yo indique, uno pequeño a la vez.
- Después de cada cambio: `npm run check` en verde; compilación y e2e cuando el cambio lo pida.
- Deja dos capturas del resultado por cambio: 1280 px en modo claro y 360 px en modo oscuro, en WebP.
- Si al aplicar un cambio aprobado aparece algo que no estaba en el informe, detente y repórtalo antes de seguir.
- Sin commit ni push salvo que yo lo pida.

**Fase 3: cierre para revisión posterior**
Al terminar lo aprobado, deja en Asesor_Técnico/Sesión_N (fuera del repositorio) un resumen breve con: hallazgos aprobados y aplicados, hallazgos descartados con su motivo, archivos tocados, resultados reales de las comprobaciones (check, build, e2e), y las capturas antes y después de cada cambio. Ese resumen se usará después para una revisión independiente de cómo quedó la app.

**Criterios de aceptación de la fase 1**
- Toda la lista de pantallas y estados quedó revisada y se dice explícitamente.
- Cada hallazgo es verificable (captura, ruta y línea de código o paso reproducible); nada de apreciaciones generales sin evidencia.
- Las propuestas respetan AGENTS.md y la identidad visual, o están marcadas como «cambio de identidad».
- No modificaste ningún archivo del repositorio en esta fase.

## Historial de versiones

| Versión | Fecha | Cambios |
|---|---|---|
| 0.1 | 18 de diciembre de 2026 | Apertura: los cinco arreglos de la revisión de código, con sus pruebas antes y después |
| 1.0 | 20 de diciembre de 2026 | Cierre: el resumen de lo que quedó en la app, la segunda revisión, la auditoría de UX/UI y la segunda parte de UX9, las capturas con sus fichas, las pruebas del cierre, los ocho prompts, los pendientes y el texto exacto de los dos encargos |
