# Evidencia de sesión 23: pulido visual con skills de diseño

| Proyecto | Integrantes y versión |
|---|---|
| VehicleControlApp Web · DazaDev | Ivan Dario Madrid Daza, trabajo individual. Versión 1.0 del 9 de diciembre de 2026. Cerrada el 9 de diciembre de 2026. |

**Por qué hago este trabajo.** Con la app publicada (sesión 22), quiero seguir puliendo su diseño. Le pedí a Claude Code analizar dos colecciones de skills de diseño, que son instrucciones que Claude Code carga mientras trabaja:
- [emilkowalski/skills](https://github.com/emilkowalski/skills) (licencia MIT);
- [pbakaus/impeccable](https://github.com/pbakaus/impeccable) (licencia Apache 2.0).

Le pedí definir cuál conviene usar, o si las dos, y hacer una maqueta sin modificar el código. Es trabajo fuera de la cartilla.

**Lo que encontró Claude Code al analizarlas.**
- **Emil Kowalski:** 22 skills, solo texto, sin programas ni hooks. Casi todas son de animación, y la app casi no tiene animaciones. Sirven aquí dos:
  - `mobile-native`, para que la web se sienta como una app en el celular;
  - `break-ui`, que prueba la interfaz con datos extremos.
- **impeccable:** una skill con 24 comandos, entre ellos `critique`, `audit` y `polish`. Para apps de uso diario prioriza la claridad sobre los efectos, y en un refinamiento conserva la identidad que ya existe.
  - Su instalador y su plugin agregan hooks que se ejecutan en cada edición, y archivos en el repositorio (`PRODUCT.md`, `DESIGN.md`, `.impeccable/`).
  - Envía datos de uso a su servidor, salvo que se apague.
- **El peso de la app:** las skills no entran en la compilación de Vercel ni en el repositorio. Solo pesaría lo que se cambie después en el código, y eso se mide.

**Mis decisiones del 8 de diciembre de 2026.**
- **Combinadas y livianas:**
  - de impeccable, `critique`, `audit` y `polish`, sin su hook, con la telemetría apagada y sin archivos en el repositorio;
  - de Emil Kowalski, solo `mobile-native` y `break-ui`;
  - todo instalado solo en mi equipo.
- **La primera maqueta es de «Mis vehículos»**, la pantalla de la flota.
- **El instructor ya autorizó usar estas skills**, según le dije a Claude Code. La fecha de esa autorización está por definir.

**Lo que decidí después, el 8 y el 9 de diciembre.**
- En «Mis vehículos», la opción B de la maqueta sin los botones de registrar, igual en web y en celular, y la variante 2 de la identidad: papel gris claro en modo claro y la línea de ruta discontinua de siempre.
- De la crítica con subagentes: programar F2, F4, F7, F8 y F9, con el título «Documentos por renovar»; descartar F1, F3 y F6; dejar F5, F10 y F11 para después (sección 4).
- Katerin vio el cambio y lo aprobó, según le conté a Claude Code el 9 de diciembre. La fecha en que lo vio no quedó registrada.
- Ordenar el proyecto: `vehiculos.graphql.ts` junto a sus hermanos, la imagen del README con el papel nuevo, una carpeta común para las herramientas de prueba del navegador en `Asesor_Técnico` y borrar la copia vieja de la evidencia 3.

**Lo que probé yo.** Revisé las maquetas y las capturas en Vista Previa, y la app publicada después del push. Las comprobaciones de código y de navegador las ejecutó Claude Code (secciones 1 y 5).

**Autoría.** Escribo en primera persona lo que decidí, aprobé, pedí hacer o probé. Claude Code (Claude Opus 5.5) analizó los repositorios de skills, instaló las skills en mi equipo, corrió las revisiones y las maquetas, programó los cambios, ejecutó las comprobaciones y redactó esta evidencia. Dos subagentes de Claude Code hicieron la crítica aislada de «Mis vehículos», y otro revisó el código al final (`/code-review`). Las decisiones son mías.

## 1. Registro de trabajo real

| Fecha real | Trabajo realizado | Comprobación o resultado | Archivos |
|---|---|---|---|
| 8 dic 2026 | Le pedí a Claude Code analizar las dos colecciones de skills. Claude Code leyó sus README y sus skills principales, midió su tamaño y revisó qué instalan y qué envían por internet. Le pregunté si usarlas cambia el peso o la eficiencia de la app, y escogí cómo usarlas y qué pantalla maquetar | No modifican la app: no entran en la compilación ni en el repositorio. impeccable ocupa unos 2,3 MB más un programa propio que descarga una vez; `mobile-native` y `break-ui`, unos 40 kB | Fuera del repositorio, el plan en `Asesor_Técnico/Sesión_23/` |
| 8 dic 2026 | Claude Code bajó cada repositorio fijado a su commit (impeccable `ad1290b`, Emil Kowalski `fba220c`) y copió solo tres skills a `.claude/skills/`: `impeccable`, `mobile-native` y `break-ui`, sin el hook, los subagentes ni la configuración de impeccable. Las excluyó de git en `.git/info/exclude`, que es local, junto con `.impeccable/`. En `.claude/settings.local.json`, que no se versiona, agregó `DO_NOT_TRACK`, `IMPECCABLE_NO_TELEMETRY` e `IMPECCABLE_OFFLINE` | `git status` limpio; `git check-ignore -v` muestra las cuatro rutas excluidas por `.git/info/exclude`. Las tres skills aparecieron disponibles en la misma conversación. El lanzador de impeccable baja su programa desde los releases de GitHub y lo comprueba con sha256 antes de usarlo | Ninguno versionado |
| 8 dic 2026 | Revisión de «Mis vehículos» sin cambiar el código, con la app real y el Hasura falso (datos ficticios), a 1280 px en modo claro y a 360 px en modo oscuro. Claude Code corrió el detector de impeccable sobre el código y sobre la página dibujada, revisó lo que pide `mobile-native`, probó peores casos con `break-ui` (hasta 320 px) e hizo el juicio de diseño de `critique` en modo Operate. Lo hizo en una sola conversación, sin los dos subagentes aislados que pide `critique`, y así lo marcó | Detector: 0 hallazgos en el código; en la página, el fondo crema y la línea de ruta, que descarté porque son la identidad aprobada. `mobile-native`: ningún objetivo menor de 44 px y sin `100vh`, pero hay resaltado azul al tocar y `:hover` que se puede quedar pegado. `break-ui`: sin desborde a lo ancho; solo marca y modelo se cortan, con «…». Ocho hallazgos propuestos o pendientes y cuatro descartados o que ya están bien. El programa de impeccable (21 MB) quedó en `~/.impeccable`, fuera del repositorio | Fuera del repositorio, `Asesor_Técnico/Sesión_23/revision-flota.md` y `maqueta-flota/` (`revisar.mjs`, `estres.mjs`, `revision/`) |
| 8 dic 2026 | Maqueta de «Mis vehículos» en Chrome sin pantalla, con el método de la sesión 17. **Opción A, «ajustes finos»:** una flecha en los avisos y en las tarjetas, los vehículos desactivados en su propio grupo y los conteos sin huecos en escritorio. **Opción B, «directo a la tarea»:** lo de A, más los conteos en una línea bajo el título, los vencimientos a todo el ancho y los botones «Registrar ingreso» y «Registrar gasto» en cada tarjeta activa | Ocho capturas en WebP a 2×, con el ancho del documento igual al de la ventana en todas. Al recargar, la app volvía al ingreso: el Hasura falso de la sesión 16 no renueva la sesión como core-service desde la sesión 21. Por eso la maqueta cambia el tamaño y el modo sin recargar. `git diff --stat apps/` vacío | Fuera del repositorio, `Asesor_Técnico/Sesión_23/maqueta-flota/` (`maqueta.mjs`, `capturas/`) |
| 8 dic 2026 | Escogí la opción B sin los botones de registrar, igual en web y en celular, y pedí una maqueta con las recomendaciones del detector para el fondo crema y la línea de ruta. Claude Code armó cuatro variantes sobre mi elección: la elegida tal cual; papel neutro (en modo claro, el papel pasa del crema `#F6F3EC` a un gris claro que sale de la tinta, `#F1F2F4`, y las tarjetas a blanco); línea de ruta continua en lugar de franjas; y las dos juntas. Corrió el detector sobre cada una | Contrastes del papel neutro: tinta 15,9:1, texto secundario 5,7:1 sobre el papel y 6,4:1 sobre las tarjetas, borde de los campos 3,4:1. Detector: la elegida marca `cream-palette` y `repeating-stripes-gradient`; papel neutro, solo las franjas; línea continua, solo el crema; las dos juntas, sin hallazgos. En modo oscuro, la línea continua queda sin hallazgos. Diez capturas en WebP a 2×, sin desborde | Fuera del repositorio, `Asesor_Técnico/Sesión_23/maqueta-flota/maqueta-identidad.mjs` y `capturas-identidad/` |
| 8 dic 2026 | Escogí la variante 2: papel neutro y la línea de ruta discontinua de siempre. La revisión con subagentes va después de programar. Claude Code lo programó: <br>• En la web, el papel claro pasa de `#F6F3EC` a `#F1F2F4`, las tarjetas a blanco, y se ajustan el borde, la bahía, las etiquetas y el borde de los campos. El modo oscuro no cambia. <br>• En «Mis vehículos», los conteos van en una línea bajo el título, los vencimientos a todo el ancho, hay una flecha en cada aviso y en cada tarjeta, y los vehículos desactivados van en su propio grupo. <br>• En toda la app, sin el destello azul al tocar; en los avisos, el fondo al pasar el mouse solo aparece con mouse. <br>Para revisar sin recargar, la pantalla corre con el Hasura falso. Mis servidores de desarrollo ocupaban los puertos 3000 y 5173, y Claude Code los detuvo | `npm run check`: lint y tipos sin errores; 243 pruebas de core-service y 40 de la web. La primera vez, el lint marcó un `useId` llamado después de un `return`; se corrigió con un componente aparte. Compilación: 615,61 kB (188,96 kB comprimidos), antes 615,78 kB (188,90). e2e: 78 de 78. Recorrido de Playwright: 1 de 1. En la pantalla programada, el detector solo marca la línea de ruta, que decidí conservar. El resaltado al tocar queda transparente y ningún objetivo mide menos de 44 px. El ingreso y el detalle del taxi se ven bien con el papel nuevo | `apps/web-app/src/theme/colors.ts`, `theme/theme.ts`, `components/IndicadorEnlace.tsx`, `features/vehiculos/PaginaFlota.tsx`, `features/documentos/ProximosVencimientos.tsx`, `index.html`, `guia-visual.html`; capturas en `docs/evidencia-sesion-23/capturas/` |
| 8 dic 2026 | Revisión `critique` de impeccable sobre la pantalla ya programada, esta vez con dos subagentes aislados, como acordé: uno juzgó el diseño sin ver el detector (A) y el otro corrió el detector y `mobile-native` en el navegador (B). Claude Code juntó los resultados | B: el detector no encontró nada en el código y en la página solo marcó la línea de ruta; resaltado al tocar transparente; ningún objetivo menor de 44 px; sin desborde; quedan 54 reglas `:hover` de Material UI. A: el diseño es propio del producto; la mayoría de las heurísticas de Nielsen en 3 y prevención de errores y eficiencia en 2; carga cognitiva moderada. Once hallazgos: uno ya decidido por mí (F1, sin botones de registrar), dos que debo decidir (F2 y F8), cuatro arreglos pequeños o maquetas posibles y cuatro para después. Claude Code comprobó en el código que cerrar sesión está a 8 px del botón de modo y cierra sin confirmar (F4) | Fuera del repositorio, `Asesor_Técnico/Sesión_23/critica-flota.md` y `maqueta-flota/critica-b/` |
| 8 dic 2026 | Pedí seguir con F4, F9 y F7, dejar los vencidos en la lista (F8) y hacer el commit cuando estén definidos los puntos abiertos. Claude Code programó los tres arreglos: <br>• F4: en el celular, 16 px entre «Cerrar sesión» y el botón de modo (antes 8), y el botón sigue solo con ícono. <br>• F9: un título «Vehículos activos» que solo leen los lectores de pantalla, y las placas como títulos de tercer nivel. <br>• F7: si no hay vehículos activos, se oculta la línea de conteos y aparece «No tienes vehículos activos», con el grupo de desactivados debajo. <br>Lo comprobó en la app real con el Hasura falso: quitó los tres vehículos activos desde su detalle (uno se eliminó porque no tenía registros) | `npm run check`: lint y tipos sin errores; 243 pruebas de core-service y 40 de la web. En el navegador: separación de 16 px a 360 px. Títulos: «H1 Mis vehículos · H2 Próximos vencimientos · H2 Vehículos activos · H3 ABC123 · H3 QWE456 · H3 XYZ789 · H2 Desactivados · H3 DEF321». Sin activos, no hay línea de conteos ni «Próximos vencimientos», y se ve el aviso, a 360 px en modo oscuro y a 1280 px en modo claro | `apps/web-app/src/components/layout/AppShell.tsx`, `features/vehiculos/PaginaFlota.tsx`; fuera del repositorio, `Asesor_Técnico/Sesión_23/maqueta-flota/arreglos.mjs` y `resultado/` |
| 8 dic 2026 | Para F8 y F2 escogí las opciones que recomendó Claude Code: <br>• F8: la lista se llama «Documentos por renovar», porque también trae los vencidos. <br>• F2: sin avisos, el texto dice «Ninguno de los documentos que registraste vence en los próximos 15 días.», porque un documento que nunca se registró no sale en la lista. <br>La regla de la lista no cambia. Claude Code cambió el título, el texto, sus comentarios y la guía de desarrollo, y tomó las capturas finales | `npm run check`: lint y tipos sin errores; 243 y 40 pruebas. Compilación: 616,04 kB (189,04 kB comprimidos). e2e: 78 de 78. Recorrido de Playwright: 1 de 1. En el navegador, el primer título de sección es «Documentos por renovar», a 1280 px en modo claro y a 360 px en modo oscuro. El texto sin avisos no se vio en el navegador, porque los datos ficticios sí tienen vencimientos: se revisó en el código | `apps/web-app/src/features/documentos/ProximosVencimientos.tsx`, `features/vehiculos/PaginaFlota.tsx`, `docs/guia-desarrollo.md`; capturas `flota-arreglos-*` y `flota-sin-activos-*` en `docs/evidencia-sesion-23/capturas/` |
| 8 dic 2026 | Pedí las maquetas de F3 y F6. Claude Code las armó sobre la pantalla ya programada, cambiando la página solo dentro de Chrome, con el Hasura falso: <br>• **F3, la tarjeta avisa que su vehículo tiene un documento por renovar.** 3A, «Línea de aviso»: bajo las etiquetas, el documento y su plazo, como en la lista de arriba. 3B, «Etiqueta»: una etiqueta más, «SOAT vencido» o «Tecnomecánica por vencer», con el mismo ícono. <br>• **F6, «Agregar vehículo» en el celular.** 6A, «Ancho automático»: sigue arriba, del ancho de su texto. 6B, «Al final de los activos»: baja después de las tarjetas activas. En escritorio, F6 no cambia nada. <br>Para correrla, Claude Code volvió a detener mis servidores de desarrollo, que ocupaban los puertos 3000 y 5173 | Once capturas en WebP a 2×, incluida la versión actual para comparar. El ancho del documento es igual al de la ventana en todas. 3A alarga las tarjetas con aviso; 3B no cambia su alto. En la primera pantalla del celular (800 px de alto) caben los mismos títulos en 6A que hoy. En 6B el botón ya no se ve sin desplazarse | Fuera del repositorio, `Asesor_Técnico/Sesión_23/maqueta-flota/maqueta-f3-f6.mjs` y `capturas-f3-f6/` |
| 9 dic 2026 | Revisé las maquetas de F3 y F6 y no me gustó ninguna de las cuatro opciones: la tarjeta y «Agregar vehículo» se quedan como están | Sin cambios en el código. F3 y F6 quedan descartados por decisión mía. Con esto ya no quedan hallazgos de la crítica por decidir; F5, F10 y F11 quedaron para después | Ninguno |
| 9 dic 2026 | Claude Code hizo el commit `feat` con el código y su nota, después de que definí todos los puntos. Le reporté que Katerin vio el cambio y lo aprobó, y le pedí el push | Push a `main` sin rechazos. Revisión automática de GitHub: correcta. La web publicada ya sirve el color de la barra del navegador del papel nuevo (`#F1F2F4`) y la prueba de salud de core-service responde 200. La aprobación de Katerin la reporté yo; no quedó registrado dónde ni cómo lo vio | Commit `feat: pulir «Mis vehículos» con papel neutro y nuevo orden` |
| 9 dic 2026 | Le pedí a Claude Code analizar la organización de carpetas del repositorio y de `Asesor_Técnico`, sin cambiar nada. Revisó la estructura, el peso y los comandos de orden de la guía de desarrollo | Repositorio: 58 MB confirmados (`docs` 56,6 MB, casi todo capturas PNG antiguas; `apps` 0,9 MB); ningún archivo de la web sin importadores; capturas sin citar solo las de esta sesión, que se citan al cerrar, y las históricas de las sesiones 3, 6 y 10. Cuatro propuestas: `vehiculos.graphql.ts` solo en su carpeta; la imagen del README con el papel crema; las herramientas de prueba del navegador repetidas en ocho carpetas de sesión (30 scripts las importaban desde sesiones viejas); y una copia vieja de la evidencia 3 en `Sesión_3`. Recomendó dejar como están `src/app/routes/` (lo pide la cartilla), el módulo `vehiculos` de core-service, los nombres en inglés de algunos componentes y las capturas originales de la sesión 17 | Ninguno |
| 9 dic 2026 | Aprobé las recomendaciones y pedí borrar la copia de la sesión 3. Claude Code: <br>• movió `vehiculos.graphql.ts` de `src/vehiculos/graphql/` a `src/vehiculos/`, junto a los otros cuatro, y ajustó dos imports; <br>• volvió a tomar la imagen clara del README con el mismo encuadre de la sesión 17, ahora en WebP, y retiró el PNG anterior, que la evidencia de la sesión 17 menciona; una copia quedó en `Asesor_Técnico/Sesión_17/imagen-readme/ingreso-claro-readme-retirada.png`. Tomó también la oscura solo para compararla: coincide con la anterior, así que no se reemplazó; <br>• creó `Asesor_Técnico/herramientas-navegador/` con una sola versión de `cdp.mjs`, `servicios.mjs` y `hasura-falso.mjs`, más `comprobar.mjs` y un `LEEME.md`. Las copias de cada sesión se quedan, para que sus scripts sigan funcionando; <br>• borró de `Sesión_3` el `.md` y la carpeta de capturas copiados; el PDF entregado se queda. <br>Para las pruebas detuvo otra vez mis servidores de desarrollo | `npm run check`: 243 y 40 pruebas sin errores. Compilación: 616,04 kB (189,04 kB comprimidos). e2e: 78 de 78. Playwright: 1 de 1. `comprobar.mjs`: ingresa y, al recargar, la sesión sigue abierta; el Hasura falso de la sesión 20 ya renovaba la sesión y el de la sesión 16, que usaban mis maquetas, no. La corrección vale para los scripts que usan la carpeta común; los scripts de cada sesión siguen con sus copias, a propósito. La oscura de comparación coincide con la del README (diferencia media 0,08 de 255); la clara pesa 34 KB, antes 218 KB | `apps/core-service/src/vehiculos/vehiculos.graphql.ts`, `vehiculos.service.ts`, `vehiculos.spec.ts`, `README.md`, `docs/imagenes/ingreso-claro.webp`; fuera del repositorio, `Asesor_Técnico/herramientas-navegador/` y `Sesión_23/imagen-readme/` |
| 9 dic 2026 | Corrí `/code-review xhigh` sobre el commit `chore` y el contexto sin commit, y le pedí a Claude Code aplicar sus sugerencias y cerrar la sesión. Claude Code aplicó las seis: la fecha de la aprobación de Katerin, la frase de la imagen oscura, el alcance de la corrección del Hasura falso, la versión de esta evidencia, una copia del PNG retirado en `Sesión_17/imagen-readme/` y no subir el `chore` hasta el commit del cierre. Después redactó la versión 1.0, puso al día el manual de uso, el índice, el contexto, el README y AGENTS.md, y generó el PDF | La revisión no encontró errores en el código: `vehiculos.spec.ts` 54 de 54 y `tsc --noEmit` sin errores. Los seis hallazgos eran de documentación. Las pruebas del cierre están en la sección 5 | Esta evidencia, `docs/manual-de-uso.md`, `docs/evidencias.md`, `docs/contexto-proyecto.md`, `README.md` y `AGENTS.md`; fuera del repositorio, el PDF en `Asesor_Técnico/Sesión_23/` |

## 2. Capturas

### «Mis vehículos»

| Ficha | Contenido |
|---|---|
| Objetivo | Ver la flota de un vistazo: cuántos vehículos activos hay, qué documentos hay que renovar y cada vehículo, con los desactivados aparte |
| Usuario / HU | Katerin, la titular, en la pantalla 08 de la evidencia de sesión 3 (consultar la información por vehículo y ver los vencimientos). No es una historia de usuario nueva: cambia cómo se ve |
| Acción principal | Tocar un vehículo para abrir su detalle, o un aviso de «Documentos por renovar» para ir a los documentos de ese vehículo. «Agregar vehículo» sigue arriba |
| Regreso | Es la pantalla de inicio: el ingreso lleva aquí, y desde el detalle de un vehículo se vuelve con «Volver» |
| Capturas | Las tomó Claude Code con la app real y el Hasura falso (datos ficticios), en Chrome sin pantalla, en WebP a 2×. Las 01 y 02 son del 8 de diciembre, antes de los arreglos de la crítica; las 03 a 06, del mismo día, con los arreglos. La pantalla sin avisos («Ninguno de los documentos que registraste…») no se capturó, porque los datos ficticios sí tienen vencimientos |

**Captura 01.** La variante 2 recién programada, a 1280 px en modo claro: papel gris, tarjetas blancas, conteos en una línea, «Próximos vencimientos» a todo el ancho y los desactivados en su grupo.

![La variante 2 recién programada, a 1280 px en modo claro.](evidencia-sesion-23/capturas/flota-1280-claro.webp)

**Captura 02.** La misma pantalla a 360 px en modo oscuro.

![La variante 2 recién programada, a 360 px en modo oscuro.](evidencia-sesion-23/capturas/flota-360-oscuro.webp)

**Captura 03.** La versión final, a 1280 px en modo claro, con «Documentos por renovar».

![La versión final de «Mis vehículos», a 1280 px en modo claro.](evidencia-sesion-23/capturas/flota-arreglos-1280-claro.webp)

**Captura 04.** La versión final a 360 px en modo oscuro: «Cerrar sesión» queda a 16 px del botón de modo.

![La versión final de «Mis vehículos», a 360 px en modo oscuro.](evidencia-sesion-23/capturas/flota-arreglos-360-oscuro.webp)

**Captura 05.** Sin vehículos activos, a 1280 px en modo claro: sin línea de conteos, con el aviso «No tienes vehículos activos» y los desactivados debajo.

![«Mis vehículos» sin vehículos activos, a 1280 px en modo claro.](evidencia-sesion-23/capturas/flota-sin-activos-1280-claro.webp)

**Captura 06.** Sin vehículos activos, a 360 px en modo oscuro.

![«Mis vehículos» sin vehículos activos, a 360 px en modo oscuro.](evidencia-sesion-23/capturas/flota-sin-activos-360-oscuro.webp)

**Otras pantallas.** El papel gris y el fin del destello azul al tocar llegan a todas las pantallas, pero solo «Mis vehículos» cambió de orden. Claude Code revisó el ingreso y el detalle del taxi con el papel nuevo (fila del 8 de diciembre), sin guardar sus capturas. La imagen clara del README (`docs/imagenes/ingreso-claro.webp`) muestra el ingreso con el papel nuevo. Las maquetas que no escogí (opciones A y B, las cuatro variantes de identidad, F3 y F6) se quedan en `Asesor_Técnico/Sesión_23/maqueta-flota/`.

## 3. Contrastes del papel neutro (modo claro)

Calculados con la fórmula de WCAG 2.2. El papel es `#F1F2F4` y la tarjeta, `#FFFFFF`. Sobre las etiquetas (`#E8EAEE`), la tinta da 14,8:1 y el texto secundario, 5,3:1. El modo oscuro no cambió.

| Color | Dónde | Sobre el papel | Sobre la tarjeta | Mínimo |
|---|---|---|---|---|
| Tinta `#14181F` | texto principal | 15,9:1 | 17,8:1 | 4,5:1 |
| Texto secundario `#5A5F6A` | saludo, conteos, rótulos | 5,7:1 | 6,4:1 | 4,5:1 |
| Borde de los campos `#7E838D` | casillas | 3,4:1 | 3,8:1 | 3:1 |
| Error `#B42318` | «Venció hace…» | 5,9:1 | 6,6:1 | 4,5:1 |
| Advertencia `#B54708` | avisos | 4,8:1 | 5,4:1 | 4,5:1 |
| Éxito `#0E7A4A` | «Vigente…» | 4,8:1 | 5,4:1 | 4,5:1 |
| Amarillo de ruta `#F2B705` | solo relleno, con tinta encima | 1,6:1 | 1,8:1 | no se usa como texto ni borde |

## 4. Hallazgos de la crítica y lo que decidí

La crítica la hicieron dos subagentes aislados de Claude Code sobre la pantalla ya programada (fila del 8 de diciembre). El detalle está en `Asesor_Técnico/Sesión_23/critica-flota.md`.

| # | Hallazgo | Lo que decidí |
|---|---|---|
| F1 | Registrar un ingreso o un gasto está a dos toques desde la flota | Descartado: no quise botones de registrar en las tarjetas |
| F2 | Si un vehículo no tiene SOAT o tecnomecánica registrados, «Ningún documento vence…» da una tranquilidad falsa | Hecho: el texto dice «Ninguno de los documentos que registraste vence en los próximos 15 días.» La regla no cambia |
| F3 | La tarjeta no muestra que su vehículo tiene un documento por renovar | Descartado: vi dos maquetas y no me gustó ninguna |
| F4 | En el celular, «Cerrar sesión» está a 8 px del botón de modo y cierra sin confirmar | Hecho: 16 px de separación, con el botón solo con ícono |
| F5 | Al cargar se ve un círculo girando, no la forma de las tarjetas | Para después |
| F6 | En el celular, «Agregar vehículo» ocupa todo el ancho en amarillo | Descartado: vi dos maquetas y no me gustó ninguna |
| F7 | Si todos están desactivados, «0 vehículos activos · 0 taxis · 0 particulares» sin explicación | Hecho: el aviso «No tienes vehículos activos» |
| F8 | «Próximos vencimientos» también lista los ya vencidos | Hecho: el título pasa a «Documentos por renovar», y los vencidos siguen en la lista |
| F9 | Las placas quedan al mismo nivel que los títulos de sección | Hecho: un título «Vehículos activos» para lectores de pantalla y las placas un nivel abajo |
| F10 | Espacio vacío en las tarjetas de particulares en escritorio; la bahía ocupa mucho en el celular | Para después |
| F11 | A 1280 px, la flecha del aviso queda lejos del texto | Para después |

## 5. Pruebas del cierre

Con Node 24.22.2 y npm 12.2.3, el 9 de diciembre de 2026, sobre el commit `3467c68`, con los documentos del cierre sin confirmar:

| Comprobación | Resultado |
|---|---|
| `npm run check` (lint, tipos y unitarias) | Código de salida 0; core-service, 20 archivos y 243 pruebas; la web, 5 archivos y 40 pruebas |
| `npm run build` | Código de salida 0. El paquete principal mide 616,04 kB (189,04 kB comprimido), con el aviso conocido de los 500 kB. Al cerrar la sesión 22 medía 615,78 kB (188,90 kB) |
| `npm run test:e2e` | «78 passed (78)» |
| `npm run test:navegador` (el recorrido con Playwright) | «1 passed (7.1s)» |
| `npm audit` | «2 low severity vulnerabilities» en `minimatch`, el mismo pendiente de la sesión 20 |
| `git diff --check` | Sin errores |
| Revisión automática en GitHub | La corrida del commit `feat` (`1a5dbe3`) terminó con «success». El `chore` (`3467c68`) y el commit del cierre correrán la suya con el push |
| Herramientas del navegador (`comprobar.mjs`) | Ingresa con la cuenta ficticia y, al recargar, la sesión sigue abierta |
| Revisión del orden del repositorio (los comandos de la guía) | 57,8 MB confirmados (`docs/` 56,46 MB, `apps/` 0,87 MB, `infra/` 0,02 MB y el prototipo 0,23 MB); bajó de 58,0 MB al cambiar la imagen del README a WebP. Sin citar: las mismas 31 capturas de las sesiones 3, 6 y 10, que sus evidencias describen como archivo; las 6 de esta sesión están citadas. Sin importadores: solo `main.tsx` y `guia/main.tsx`, que son entradas de la app |
| Revisión de código (`/code-review xhigh`) | Sin errores en el código; seis hallazgos de documentación, aplicados (fila del 9 de diciembre) |

## 6. Registro de prompts

| Rol | Quién o qué herramienta |
|---|---|
| Redacción y ejecución | Claude Code (Claude Opus 5.5), con dos subagentes aislados para la crítica y uno para la revisión de código |
| Revisión y envío | Ivan Dario Madrid Daza envía cada mensaje, escoge las opciones, revisa las maquetas y aprueba cada paso |

**Cómo se trabajó:** sin borradores de prompt. Le escribía a Claude Code, él me respondía con un análisis o una maqueta y preguntas con opciones, y yo escogía. Claude Code anotó mis mensajes al momento. Los siete elementos se reconstruyen aquí a partir de esos mensajes y de la sección 1.

### Prompt 1 · el análisis de las skills de diseño (8 de diciembre de 2026)

Mensajes enviados, en orden (texto exacto entre comillas):

- «Quiero que analíces estas skill de diseño. La idea es que definamos cual es la mejor que podemos usar o si la dos y hacer una maqueta sin modificar código. Lo que quiero es pulir el diseño de la app usando estas skills. Qué me dices. Gracias
https://github.com/emilkowalski/skills/
https://github.com/pbakaus/impeccable»
- «Antes de responderte las preguntas que me haces, quiero saber si el usar estas skill modifica mucho el peso o la eficiencia de la app. gracias»
- «Dime nuevamente las preguntas. Gracias»
- Respuestas a las preguntas de Claude Code: «Combinadas, livianas (Recomendado)», «Mis vehículos (flota)» y «Ya lo autorizó».
- Aprobé el plan de Claude Code.

| Elemento | Contenido |
|---|---|
| Rol | Claude Code: quien analiza dos colecciones de skills de diseño y propone cómo usarlas en este proyecto |
| Objetivo | Escoger qué skills usar para pulir el diseño y hacer una maqueta sin modificar el código |
| Contexto | La app publicada desde la sesión 22, con la identidad «Bitácora de ruta» aprobada por Katerin el 30 de noviembre |
| Datos o archivos | Los dos repositorios de GitHub, sus README y sus skills; AGENTS.md (Producto e Identidad visual) |
| Restricciones | No modificar el código; nada nuevo en el repositorio, que es público; la telemetría apagada; Material UI y la identidad vigente mandan sobre lo que digan las skills |
| Formato de salida | El análisis de las dos colecciones, la respuesta sobre el peso de la app, preguntas con opciones y un plan |
| Criterios de aceptación | Las skills no cambian el peso de la app; `git status` no las ve; la revisión filtra cada hallazgo contra la identidad aprobada |

**Comprobaciones y resultado:** filas 1 a 4 de la sección 1. Las skills quedaron solo en mi equipo, sin hook y con la telemetría apagada. La revisión de «Mis vehículos» dio ocho hallazgos propuestos o pendientes, y una maqueta con dos opciones.

### Prompt 2 · la opción B y las recomendaciones del detector (8 de diciembre de 2026)

Mensaje enviado (texto exacto):

- «Para web me gustó la B, de este diseño no quiero que incluya los botones registrar ingreso ni registrar gastos en cada tarjeta activa. En lo referente al conteo en una línea si me gustó.
Para movil igual que lo que escogí para web.
En lo referente a lo que descartaste: el detector de impeccable marcó el fondo crema y la línea de ruta como «típicos de una IA», pero son la identidad «Bitácora de ruta» aprobada. Quiero que tomemos las recomendaciones que nos dá la skill y hagamos la maqueta. Quiero ver como quedaría.
En lo referente a la limitación, podemos trabajar con subagentes aislados, si no hay ningún problema.
Qué me dices, gracias.»

| Elemento | Contenido |
|---|---|
| Rol | Claude Code: quien arma la maqueta con las recomendaciones del detector |
| Objetivo | Ver cómo quedaría la opción B, sin los botones de registrar, con el fondo y la línea de ruta que propone el detector |
| Contexto | La maqueta de la fila del 8 de diciembre; el detector marcó el fondo crema y las franjas de la línea de ruta |
| Datos o archivos | `theme/colors.ts`, el encabezado con la línea de ruta, los resultados del detector |
| Restricciones | Sin tocar el código; contraste según WCAG; el amarillo solo como relleno |
| Formato de salida | Variantes con capturas a 1280 px en claro y a 360 px en oscuro, el resultado del detector en cada una y los contrastes |
| Criterios de aceptación | Cada variante cumple el contraste mínimo y muestra qué marca el detector |

**Comprobaciones y resultado:** fila 5 de la sección 1 y sección 3. Cuatro variantes con diez capturas.

### Prompt 3 · programar la variante 2 (8 de diciembre de 2026)

Mensaje enviado (texto exacto):

- «Me gusto la variante 2 y si me parece bien que la revisión vaya después de programarla.»

| Elemento | Contenido |
|---|---|
| Rol | Claude Code: quien programa la variante escogida y luego organiza la crítica con subagentes aislados |
| Objetivo | Llevar a la app el papel gris y el nuevo orden de «Mis vehículos», y criticar el resultado |
| Contexto | La variante 2: papel neutro con la línea de ruta discontinua |
| Datos o archivos | `theme/colors.ts`, `theme/theme.ts`, `PaginaFlota.tsx`, `ProximosVencimientos.tsx`, `index.html`, `guia-visual.html` |
| Restricciones | Seguir las convenciones del código; sin dependencias nuevas; el modo oscuro no cambia; sin commit hasta que lo pida |
| Formato de salida | El cambio con sus comprobaciones y capturas, y una tabla de hallazgos de la crítica con una propuesta para cada uno |
| Criterios de aceptación | Las pruebas pasan; el detector solo marca la línea de ruta; ningún objetivo táctil menor de 44 px |

**Comprobaciones y resultado:** filas 6 y 7 de la sección 1, con once hallazgos (sección 4).

### Prompt 4 · los arreglos de la crítica (8 de diciembre de 2026)

Mensajes enviados, en orden (texto exacto entre comillas):

- «Pienso que debemos hacer el commit cuando definamos estos puntos, Qué me dices. Con respecto a F4, F9 y F7 sigue. En el caso de F8, yo pienso que si debemos incluirlos. Gracias»
- Respuestas a las preguntas de Claude Code: «Documentos por renovar (Recommended)» y «Solo aclarar el texto (Recommended)».

| Elemento | Contenido |
|---|---|
| Rol | Claude Code: quien programa los arreglos pequeños de la crítica |
| Objetivo | Resolver F4, F7 y F9, y los textos de F8 y F2 |
| Contexto | La tabla de hallazgos de la crítica |
| Datos o archivos | `AppShell.tsx`, `PaginaFlota.tsx`, `ProximosVencimientos.tsx`, `docs/guia-desarrollo.md` |
| Restricciones | La regla de la lista de vencimientos no cambia; «Cerrar sesión» sigue solo con ícono en el celular; el commit, cuando estén definidos todos los puntos |
| Formato de salida | Los cambios con sus comprobaciones en el navegador y sus capturas; preguntas con opciones para los textos |
| Criterios de aceptación | 16 px entre los botones; los títulos en orden; el aviso cuando no hay activos; el título nuevo en la pantalla |

**Comprobaciones y resultado:** filas 8 y 9 de la sección 1, y capturas 03 a 06.

### Prompt 5 · las maquetas de F3 y F6 (8 y 9 de diciembre de 2026)

Mensajes enviados, en orden (texto exacto entre comillas):

- «Si haz las maqueta»
- «Muestrame nuevamente la maqueta. Gracias»
- «La verdad no me gusto ninguno de esos cambios.»

| Elemento | Contenido |
|---|---|
| Rol | Claude Code: quien maqueta dos hallazgos de la crítica |
| Objetivo | Ver cómo avisaría la tarjeta de un documento por renovar (F3) y cómo pesaría menos «Agregar vehículo» en el celular (F6) |
| Contexto | La pantalla ya programada con los arreglos |
| Datos o archivos | La app real con el Hasura falso |
| Restricciones | Sin tocar el código; la identidad vigente |
| Formato de salida | Dos opciones por hallazgo, con la versión de hoy para comparar, abiertas en Vista Previa, y una recomendación |
| Criterios de aceptación | Sin texto cortado ni desborde; se ve qué cabe en la primera pantalla del celular |

**Comprobaciones y resultado:** filas 10 y 11 de la sección 1. Once capturas; no escogí ninguna opción.

### Prompt 6 · el commit, la aprobación de Katerin y el push (9 de diciembre de 2026)

Mensajes enviados, en orden (texto exacto entre comillas):

- «Listo hagamos el commit. Gracias»
- «katerin vio el cambio y lo aprobó. Haz el push. Gracias»

| Elemento | Contenido |
|---|---|
| Rol | Claude Code: quien hace el commit y el push, y comprueba la publicación |
| Objetivo | Publicar el pulido visual y anotar la aprobación de Katerin |
| Contexto | Todos los hallazgos definidos y las comprobaciones pasadas; cada push a `main` publica en Vercel y Railway |
| Datos o archivos | El código y la evidencia de la sesión |
| Restricciones | Un solo commit `feat` con el código y su nota; no forzar el push; no atribuirle a Katerin detalles que no conté |
| Formato de salida | El commit, el push, el resultado de GitHub y la comprobación de la dirección pública |
| Criterios de aceptación | La revisión de GitHub pasa y la web publicada sirve el papel nuevo |

**Comprobaciones y resultado:** fila 12 de la sección 1. Commit `1a5dbe3`, revisión de GitHub correcta y la web publicada con el papel nuevo.

### Prompt 7 · la organización del proyecto (9 de diciembre de 2026)

Mensajes enviados, en orden (texto exacto entre comillas):

- «Listo, todo quedo OK. Ahora quiero que analices la orgaanización del proyecto en cuenta a su estructura de carpetas tanto en local como en en el repo. La idea es que analicemos si podemos mejorar algo o si como está estaria bien. No cambies nada sin consultarme primero. Gracias.»
- «Hagamos lo que me recomiendas. En el punto 4, borremoslo ya que fue revisado ya y no lo veo necesario. Gracias»
- «Si haz el commit. Gracias»

| Elemento | Contenido |
|---|---|
| Rol | Claude Code: quien revisa el orden del repositorio y de `Asesor_Técnico` |
| Objetivo | Saber si la estructura de carpetas se puede mejorar o si está bien como está |
| Contexto | La sección «Orden y peso del repositorio» de AGENTS.md y la regla de que en la raíz de `Asesor_Técnico` solo va lo que abarca varias sesiones |
| Datos o archivos | El árbol del repositorio, los comandos de orden de la guía de desarrollo y las carpetas de `Asesor_Técnico` |
| Restricciones | No cambiar nada sin consultarme; conservar lo que la cartilla pide y lo que sostiene una entrega; no renombrar por gusto |
| Formato de salida | Lo que conviene cambiar y lo que conviene dejar, con una recomendación; después, los cambios aprobados y un commit `chore` |
| Criterios de aceptación | Las pruebas pasan después de mover archivos; las herramientas comunes funcionan; el PDF entregado de la sesión 3 se conserva |

**Comprobaciones y resultado:** filas 13 y 14 de la sección 1. Commit `3467c68`.

### Prompt 8 · la revisión de código y el cierre (9 de diciembre de 2026)

Mensajes enviados, en orden (texto exacto entre comillas):

- El comando «/code-review xhigh», que corrí yo.
- «Aplicas las sugerencias y haz el cierre. Graicas»
- «Si, hazlos. Gracias», para el commit, el push y la etiqueta.

| Elemento | Contenido |
|---|---|
| Rol | Claude Code: quien aplica las sugerencias de la revisión y cierra la sesión |
| Objetivo | Dejar la sesión 23 cerrada en su versión 1.0, con los documentos al día |
| Contexto | El commit `chore` sin subir; la fila de la aprobación de Katerin sin commit; los seis hallazgos de documentación |
| Datos o archivos | Esta evidencia, el manual de uso, el índice, el contexto, el README, AGENTS.md y la skill `cerrar-sesion` |
| Restricciones | No inventar lo que no quedó anotado; respetar las fechas; el commit, el push y la etiqueta cuando los pida |
| Formato de salida | La evidencia 1.0, los documentos al día, el PDF revisado y un solo commit `docs` |
| Criterios de aceptación | Las pruebas del cierre pasan; los enlaces apuntan a documentos que existen; nada planeado aparece como hecho |

**Comprobaciones y resultado:** fila 15 de la sección 1 y sección 5.

## 7. Pendientes y próximo paso

| Pendiente | Responsable | Fecha |
|---|---|---|
| Anotar la fecha en que el instructor autorizó estas skills | Ivan | Por definir |
| Rehacer las capturas del manual de uso con el papel nuevo y el nuevo orden de «Mis vehículos»; el texto ya está al día | Claude Code | Por definir |
| Los hallazgos F5, F10 y F11 de la crítica | Ivan decide | Por definir |
| Pasar Railway al plan Free | Ivan | Antes del 6 de enero de 2027 |

**Próximo paso:** por definir. La entrega del proyecto sería la primera semana de febrero de 2027.

## Fuentes

- [emilkowalski/skills](https://github.com/emilkowalski/skills), commit `fba220c` (licencia MIT).
- [pbakaus/impeccable](https://github.com/pbakaus/impeccable), commit `ad1290b` (licencia Apache 2.0).
- [WCAG 2.2](https://www.w3.org/TR/WCAG22/), para los contrastes.

## Historial de versiones

| Versión | Fecha | Cambios |
|---|---|---|
| 0.1 | 8 de diciembre de 2026 | Apertura: el análisis de las dos colecciones de skills, mis decisiones, la instalación local sin archivos en el repositorio, la revisión de «Mis vehículos» y su maqueta con dos opciones. Después, la variante 2 programada, la crítica con subagentes y sus arreglos |
| 0.2 | 9 de diciembre de 2026 | Las maquetas de F3 y F6 que descarté, el commit `feat`, el push y la aprobación de Katerin, y la revisión del orden del proyecto con su commit `chore` |
| 1.0 | 9 de diciembre de 2026 | Cierre: las sugerencias de la revisión de código, las capturas con su ficha, los hallazgos de la crítica, las pruebas del cierre, los ocho prompts y los pendientes |
