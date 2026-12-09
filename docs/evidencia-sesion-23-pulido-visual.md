# Evidencia de sesión 23: pulido visual con skills de diseño

| Proyecto | Integrantes y versión |
|---|---|
| VehicleControlApp Web · DazaDev | Ivan Dario Madrid Daza, trabajo individual. Versión 0.1 del 8 de diciembre de 2026. Cierre: por definir. |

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

**Autoría.** Claude Code (Claude Opus 5.5) analizó los repositorios, instaló las skills en mi equipo y escribió este borrador. Las decisiones son mías.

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
| 9 dic 2026 | Aprobé las recomendaciones y pedí borrar la copia de la sesión 3. Claude Code: <br>• movió `vehiculos.graphql.ts` de `src/vehiculos/graphql/` a `src/vehiculos/`, junto a los otros cuatro, y ajustó dos imports; <br>• volvió a tomar la imagen clara del README con el mismo encuadre de la sesión 17, ahora en WebP, y retiró el PNG anterior; la oscura no cambió; <br>• creó `Asesor_Técnico/herramientas-navegador/` con una sola versión de `cdp.mjs`, `servicios.mjs` y `hasura-falso.mjs`, más `comprobar.mjs` y un `LEEME.md`. Las copias de cada sesión se quedan, para que sus scripts sigan funcionando; <br>• borró de `Sesión_3` el `.md` y la carpeta de capturas copiados; el PDF entregado se queda. <br>Para las pruebas detuvo otra vez mis servidores de desarrollo | `npm run check`: 243 y 40 pruebas sin errores. Compilación: 616,04 kB (189,04 kB comprimidos). e2e: 78 de 78. Playwright: 1 de 1. `comprobar.mjs`: ingresa y, al recargar, la sesión sigue abierta; el Hasura falso de la sesión 20 ya renovaba la sesión y el de la sesión 16, que usaban mis maquetas, no. La imagen oscura nueva coincide con la anterior (diferencia media 0,08 de 255); la clara pesa 34 KB, antes 218 KB | `apps/core-service/src/vehiculos/vehiculos.graphql.ts`, `vehiculos.service.ts`, `vehiculos.spec.ts`, `README.md`, `docs/imagenes/ingreso-claro.webp`; fuera del repositorio, `Asesor_Técnico/herramientas-navegador/` y `Sesión_23/imagen-readme/` |

## 2. Contrastes del papel neutro (modo claro)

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

## 3. Mis mensajes

Texto exacto, en orden:

1. «Quiero que analíces estas skill de diseño. La idea es que definamos cual es la mejor que podemos usar o si la dos y hacer una maqueta sin modificar código. Lo que quiero es pulir el diseño de la app usando estas skills. Qué me dices. Gracias
https://github.com/emilkowalski/skills/
https://github.com/pbakaus/impeccable»
2. «Antes de responderte las preguntas que me haces, quiero saber si el usar estas skill modifica mucho el peso o la eficiencia de la app. gracias»
3. «Dime nuevamente las preguntas. Gracias»
4. Respuestas a las preguntas de Claude Code: «Combinadas, livianas (Recomendado)», «Mis vehículos (flota)» y «Ya lo autorizó».
5. Aprobé el plan de Claude Code.
6. «Para web me gustó la B, de este diseño no quiero que incluya los botones registrar ingreso ni registrar gastos en cada tarjeta activa. En lo referente al conteo en una línea si me gustó. 
Para movil igual que lo que escogí para web. 
En lo referente a lo que descartaste: el detector de impeccable marcó el fondo crema y la línea de ruta como «típicos de una IA», pero son la identidad «Bitácora de ruta» aprobada. Quiero que tomemos las recomendaciones que nos dá la skill y hagamos la maqueta. Quiero ver como quedaría. 
En lo referente a la limitación, podemos trabajar con subagentes aislados, si no hay ningún problema. 
Qué me dices, gracias.»
7. «Me gusto la variante 2 y si me parece bien que la revisión vaya después de programarla.»
8. «Pienso que debemos hacer el commit cuando definamos estos puntos, Qué me dices. Con respecto a F4, F9 y F7 sigue. En el caso de F8, yo pienso que si debemos incluirlos. Gracias»
9. Respuestas a las preguntas de Claude Code: «Documentos por renovar (Recommended)» y «Solo aclarar el texto (Recommended)».
10. «Si haz las maqueta»
11. «La verdad no me gusto ninguno de esos cambios.»
12. «Listo hagamos el commit. Gracias»
13. «katerin vio el cambio y lo aprobó. Haz el push. Gracias»
14. «Listo, todo quedo OK. Ahora quiero que analices la orgaanización del proyecto en cuenta a su estructura de carpetas tanto en local como en en el repo. La idea es que analicemos si podemos mejorar algo o si como está estaria bien. No cambies nada sin consultarme primero. Gracias.»
15. «Hagamos lo que me recomiendas. En el punto 4, borremoslo ya que fue revisado ya y no lo veo necesario. Gracias»
16. «Si haz el commit. Gracias»

## 4. Pendientes

| Pendiente | Responsable | Fecha |
|---|---|---|
| Anotar la fecha en que el instructor autorizó estas skills | Ivan | Por definir |

## Historial de versiones

| Versión | Fecha | Cambios |
|---|---|---|
| 0.1 | 8 de diciembre de 2026 | Apertura: el análisis de las dos colecciones de skills, mis decisiones, la instalación local sin archivos en el repositorio, la revisión de «Mis vehículos» y su maqueta con dos opciones |
