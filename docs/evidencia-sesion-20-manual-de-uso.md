# Evidencia de sesión 20: manual de uso

| Proyecto | Integrantes y versión |
|---|---|
| VehicleControlApp Web · DazaDev | Ivan Dario Madrid Daza, trabajo individual. Versión 1.1 del 7 de diciembre de 2026. Cerrada el 6 de diciembre de 2026. |

**Por qué hago este trabajo.** El anexo C de la cartilla pide, en el paquete final de la semana 12, un «Manual breve de uso». El 3 de diciembre de 2026, después de cerrar la [sesión 19](evidencia-sesion-19-pruebas-ci.md), decidí empezar por el manual para Katerin. El guion de la presentación, el caso rechazado y el dossier esperan las indicaciones del instructor: primero creí que eran en la clase de ese día, y son el 4 de diciembre de 2026.

**Mis decisiones del 3 de diciembre de 2026**, después de la propuesta de Claude Code:
- Un manual corto, en lenguaje sencillo y claro, solo con lo importante y solo con lo que la primera versión hace hoy.
- Mientras la app no esté publicada, el manual dice que la dirección se la doy cuando lo esté.
- Pocas fotos, solo en las partes que pueden costar más. Primero en vista de escritorio, para presentárselo así a Katerin; si lo aprueba, después las hacemos en vista de celular.
- Un estilo parecido al de la app («Bitácora de ruta»), con una página de muestra para aprobar antes del manual completo.

**Lo que se sumó a la sesión.** Con el manual hecho, la sesión siguió con otras partes del paquete final y con lo que fue saliendo: la revisión del paquete contra el anexo C, el backlog futuro, los requerimientos y el modelo de datos, volver a activar un vehículo, el ensayo de reconstrucción de la base y Hasura con su guía, el estado del proyecto, las reglas de orden del repositorio y de `Asesor_Técnico`, los nombres de las cuentas de prueba en Neon y, el 6 de diciembre, una ronda de ajustes de tamaños en el celular y en escritorio. El título de la evidencia se queda como está, porque su ruta no cambia.

**Mis decisiones del 6 de diciembre de 2026**, cada una después de ver una maqueta:
- Las cuentas de prueba de Neon se llaman «Katerin» e «Ivan», con correos ficticios del dominio `.test`. Katerin está de acuerdo con que su nombre aparezca en la app y en las capturas.
- La placa grande, el carro del detalle, los números de «Registros», los conteos de «Mis vehículos» y el total del mes con tamaños que guardan proporción entre sí, en el celular y en escritorio (sección 2).
- El ingreso centrado también en el celular. Retiro la regla de la sesión 17 de que la casilla del correo quede en la mitad de arriba de la pantalla: se espera que, al tocarla, el navegador la suba para que el teclado no la tape. Eso solo se comprobó en la emulación de Chrome; falta probarlo con el teclado de un celular real.

**Mi decisión del 7 de diciembre de 2026.** Después de cerrar la sesión, lancé `/code-review` sobre los tamaños. Pedí corregir lo que encontró y ver en una maqueta la placa de los títulos de Ingresos, Gastos y Documentos a 30 px; al verla, decidí dejarla en 24 px. Las correcciones son la versión 1.1 de esta evidencia. Ese mismo día, otro agente revisor propuso seis puntos más; le pedí a Claude Code validarlos y aplicar lo que recomendó: el valor máximo y las fechas estrictas en ingresos y gastos, y revisar los tipos de la web en la comprobación rápida. Lo demás quedó para después de la entrega o para la publicación.

**Autoría.** Escribo en primera persona lo que decidí, aprobé o pedí hacer. Claude Code (Claude Opus 5.5) redactó el manual, los documentos y esta evidencia, hizo las maquetas y ejecutó los cambios y las comprobaciones. No hubo borradores de prompt: mis mensajes son el texto de cada prompt. Las conversaciones del 3 y 4 de diciembre fueron otras conversaciones de Claude Code; sus notas quedaron en esta evidencia en su momento.

## 1. Registro de trabajo real

| Fecha real | Trabajo realizado | Comprobación o resultado | Archivos |
|---|---|---|---|
| 3 dic 2026 | Abrí la sesión. Claude Code revisó lo que pide la cartilla sobre el manual (anexo C, «Manual breve de uso») y los textos de cada pantalla de la app, y me propuso el contenido, el tono y dónde guardarlo | Siete apartados propuestos: entrar y salir, vehículos, ingresos, gastos, documentos, consultar y corregir, y qué hacer si algo sale mal | `docs/evidencia-sesion-20-manual-de-uso.md`, `docs/evidencias.md` |
| 3 dic 2026 | Antes de empezar, cerré la sesión 19: commits `5895f21` y `310f892`, etiqueta `sesion-19-v1.0` y push | La revisión automática de GitHub (47105459999) terminó con «success» | — |
| 3 dic 2026 | Claude Code escribió el manual (`docs/manual-de-uso.md`), solo con lo que hace la primera versión, comprobado en el código de cada pantalla (por ejemplo, que la categoría nueva queda escogida en el gasto y que hay un solo ingreso por día en cada vehículo). Tomó cuatro fotos en vista de escritorio (modo claro, WebP a 2×) con datos ficticios del Hasura falso, sin Neon: «Mis vehículos» con los próximos vencimientos, el ingreso del taxi con «Motivo», el gasto con «Nueva categoría» y los documentos con sus estados. Recortó los márgenes de papel de los lados y lo que no explica el manual, para que se lean más grandes en el PDF | Script `fotos.mjs` (código de salida 0); las fotos, revisadas una por una. Se le pasó a Ivan para que apruebe el estilo | `docs/manual-de-uso.md`, `docs/evidencia-sesion-20/capturas/` (4 WebP); fuera del repositorio, `Asesor_Técnico/Sesión_20/scripts-manual/` |
| 3 dic 2026 | PDF de muestra del manual con la identidad de la app: Saira, papel y tinta, la línea de ruta y el ícono arriba, y el número de cada apartado en un marcador amarillo con tinta encima | 5 páginas, sin imágenes ni letras con error. Revisado página por página: en una primera versión la última página tenía una sola línea; Claude Code bajó el alto máximo de las fotos y el espacio antes de cada apartado | `Asesor_Técnico/Sesión_20/estilo-pdf-manual/` y `manual-de-uso-muestra.pdf` |
| 3 dic 2026 | Aprobé el estilo, el contenido y el texto, y pedí fotos más nítidas. Las fotos estaban nítidas a tamaño real; se veían borrosas porque la pantalla de 1280 px quedaba muy reducida en la página. Claude Code las volvió a tomar con una ventana de 920 px, la más angosta que conserva la vista de escritorio con dos columnas, las dejó a todo el ancho de la página y recortó el margen de abajo | Fotos de 920 px de ancho (1840 a 2×). PDF de 6 páginas, sin imágenes ni letras con error, revisado página por página. Vi el resultado y lo dejé así | `docs/evidencia-sesion-20/capturas/` (las mismas 4 WebP, reemplazadas); `Asesor_Técnico/Sesión_20/manual-de-uso-muestra.pdf` |
| 3 dic 2026 | Al mirar otra vez las fotos, preferí la primera versión y pedí volver a ella. Claude Code devolvió el script de las fotos y el estilo del PDF a esa versión: ventana de 1280 px sin los márgenes de los lados y fotos de hasta 140 mm de alto | Las 4 fotos del repositorio son otra vez las de la primera versión (1088 px de ancho, 2176 a 2×). PDF de 5 páginas, sin imágenes ni letras con error, revisado. El script no se volvió a correr porque mis servidores de desarrollo ocupaban los puertos 3000 y 5173; las fotos son las que ya había tomado con esa versión | `docs/evidencia-sesion-20/capturas/`; `Asesor_Técnico/Sesión_20/manual-de-uso-muestra.pdf` |
| 3 dic 2026 | Commit `78d64b4` con el manual, sus fotos, el enlace del README y estas notas; push. Después le pedí a Claude Code revisar, sin cambiar nada, el paquete final del anexo C de la cartilla contra el repositorio | La revisión automática de GitHub terminó con «success». La revisión del paquete separó lo que ya está, lo que falta y se puede hacer ya, y lo que espera al instructor o a la publicación | — |
| 3 dic 2026 | Aprobé empezar por lo recomendado. Claude Code reunió en `docs/backlog-futuro.md` los defectos conocidos, las mejoras de la fase posterior con la necesidad que las originó, las decisiones por definir, la deuda técnica y las restricciones, a partir de AGENTS.md, el contexto, las evidencias y la revisión de las sesiones 8 y 9 (A1 se resolvió en la sesión 18; A2, A3, A4, A6, A7, A8 y A14, en la 10; siguen A5, A9 en parte, A10, A11, A12 y A13). Lo enlazó desde el README y el contexto, y puso al día dos textos del contexto que habían quedado viejos: «Formularios» y la introducción de la sección 8 | Los enlaces del documento apuntan a archivos que existen. La regla de la cuota se comprobó en `ingresos.service.ts`: cada ingreso guarda la cuota del vehículo al registrarse | `docs/backlog-futuro.md`, `README.md`, `docs/contexto-proyecto.md` |
| 3 dic 2026 | Commit `b753938` del backlog futuro. Después, Claude Code escribió `docs/requerimientos-y-modelo.md`: cada criterio de HU-01 a HU-05 con su estado, dónde se ve y qué prueba lo protege, lo agregado fuera de las historias, y el modelo de datos actual (siete tablas, un diagrama y las reglas que revisa la base), tomado de las migraciones. Lo enlazó desde el README | Cada prueba citada se buscó en el código: las validaciones de vehículos y documentos están en `vehiculos.e2e-spec.ts` («valida cada campo…»), y que el valor del día no cambia la cuota, en «registra un ingreso de taxi, conserva su cuota…». Las seis tablas del diseño de las sesiones 4 y 5 coinciden con la migración `modelo_inicial`. Los enlaces apuntan a archivos que existen | `docs/requerimientos-y-modelo.md`, `README.md` |
| 3 dic 2026 | Commit `8c6cf31`. Le pregunté a Claude Code si convenía resolver las tres decisiones por definir; me recomendó llevarlas a Katerin. Le conté lo que ella me dijo: aprueba lo que hemos hecho, porque se lo he ido mostrando y ha usado la app; quiere poder seguir registrando días atrasados, y lo de la cuota queda para después del 17 de diciembre; y sí quiere volver a activar un vehículo, por ejemplo cuando está varios días en el taller por una reparación del motor o de otro componente crítico | Hechos que reporté yo; Claude Code no estuvo en esas conversaciones y no hay fechas exactas de cada una | — |
| 3 dic 2026 | Le pedí a Claude Code hacer lo de volver a activar un vehículo. core-service acepta `"activo": true` en `PATCH /api/vehiculos/:id`; el detalle de un vehículo desactivado muestra «Activar», sin confirmación (como al activar una categoría), con el aviso «Vehículo activado. Ya puede recibir registros nuevos.» y el foco en el título. Cambiaron los textos del aviso de desactivado y del diálogo de desactivar. Puso al día la API, la guía, el manual (con la nota de que los gastos de la reparación se registran al activarlo), el backlog, los requerimientos, el contexto y AGENTS.md, donde también quedó que la cuota es para después del SENA. Para el recorrido en Chrome detuvo mis servidores de desarrollo (vite, core-service y su `nest start --watch`), sin cerrar las terminales | `npm run check`: código 0, 228 unitarias. `npm run test:e2e`: código 0, «71 passed (71)», con la prueba nueva de activar. `npm run build`: código 0, paquete de 614,20 kB con el aviso conocido. `npm run test:navegador`: «1 passed (5.6s)». Recorrido en Chrome con datos ficticios (`prueba-activar.mjs`), todo OK: la flota pasa de 3 a 4 activos, el aviso, el foco en el título, «Desactivar» vuelve y el diálogo trae el texto nuevo. Dos capturas: a 1280 px en modo claro y a 360 px en modo oscuro | `apps/core-service/src/vehiculos/` (DTO, servicio y pruebas), `apps/core-service/test/vehiculos.e2e-spec.ts`, `apps/web-app/src/api/vehiculos.api.ts`, `PaginaVehiculo.tsx`, `DialogoQuitarVehiculo.tsx`, `docs/evidencia-sesion-20/capturas/activar-*.webp`, documentos y AGENTS.md |
| 3 dic 2026 | Probé en mi equipo, con Neon, desactivar y volver a activar un vehículo de prueba | Todo OK, según mi prueba | — |
| 3 dic 2026 | Commit `9c21b00`. Le conté a Claude Code que le presenté el manual a Katerin y lo aprobó; que el push va al final del día; que las indicaciones del instructor son el 4 de diciembre; y le pedí hacer paso a paso el ensayo de reconstrucción de la base | La aprobación del manual la reporté yo. Con ella, quedan pendientes las fotos del manual en vista de celular | — |
| 3 dic 2026 | Ensayo de reconstrucción (punto 5 del paquete final), paso a paso con Claude Code, sin que viera la cadena de conexión, el secreto ni el hash: en Neon, una rama nueva `ensayo-reconstruccion` con una base nueva del mismo nombre; ejecuté en su editor SQL las tres migraciones y los dos archivos de datos de prueba; creé un proyecto nuevo de Hasura Cloud con `PG_DATABASE_URL` e importé la metadata; guardé el hash de la contraseña de `titular.prueba@example.com`; conecté core-service al proyecto nuevo e ingresé en la web. Al final dejé el `.env` como estaba, borré el proyecto de Hasura y la rama de Neon, y comprobé que la app volvió a la base de siempre | Tras las migraciones: 6 tablas con la primera y 7 al final, y 5 reglas (*triggers*); datos: 2 usuarios, 10 categorías, 2 vehículos y 1 ingreso, 1 gasto y 1 documento. La metadata quedó consistente, con las 7 tablas registradas. En la web aparecieron «Hola, Titular de prueba» y XYZ789, no KLM456; vi su ingreso, su gasto, su SOAT y las 5 categorías, y registré algo nuevo: «Todo OK», según mi prueba. Tres tropiezos, que Claude Code agregó a la guía: consulté primero la base de siempre (el selector del editor estaba en `neondb`); la importación falló con «environment variable 'PG_DATABASE_URL' not found» porque la variable no había quedado guardada; y ejecuté el `update` con el texto `<hash>` en lugar del hash, lo que mostró la consulta del inicio del hash | `docs/guia-desarrollo.md` |
| 4 dic 2026 | Lancé `/code-review` sobre el commit de la guía (`86571cd`). Encontró seis puntos y le pedí a Claude Code corregirlos: la comprobación del hash ahora usa la consulta que ya tenía la guía y vale solo para las cuentas a las que se les guardó el hash; el paso 4 recuerda guardar el hash en la rama y la base nuevas; *pooling* queda como lo que usé en el ensayo, no como requisito; el párrafo del 20 de noviembre aclara que entonces seguí una versión anterior de los pasos; la lista de lo que no está en el repositorio suma `JWT_SECRET` y las contraseñas de prueba; y el paso 1 trae la consulta para contar tablas y reglas | Revisión de la guía contra las migraciones: 7 tablas creadas y 5 `create trigger` | `docs/guia-desarrollo.md` |
| 4 dic 2026 | Le pedí repetir `/code-review` antes del commit. Encontró cinco puntos más y Claude Code los corrigió sin un mensaje mío nuevo, siguiendo mi «Hagamos lo cambios ahora»: el párrafo del 20 de noviembre decía que entonces no había paso 4, y sí lo había, con otra comprobación (`GET /api/health/hasura`); la guía aclara qué versión de los pasos seguí el 3 de diciembre; el paso 4 recuerda crear `JWT_SECRET` si falta; la comprobación del hash usa ahora la misma consulta de la tabla de problemas, con `activo`; y la consulta para contar tablas y reglas se probó | Claude Code la ejecutó en un PostgreSQL 15 temporal de mi equipo, aparte del de siempre y borrado al terminar, con las tres migraciones y los dos archivos de datos de prueba: la consulta dio 7 tablas y 5 reglas; la del hash dio `false` en las dos cuentas, porque las semillas no traen contraseña | `docs/guia-desarrollo.md` |
| 4 dic 2026 | Le pedí una última `/code-review` con esfuerzo xhigh. Encontró diez puntos y Claude Code los corrigió: (1) el paso 5 borraba también `JWT_SECRET`; (2) el paso 4 no cubría una `JWT_SECRET` vacía; (3) el 20 de noviembre sí borré la base y el proyecto ([evidencia de sesión 7](evidencia-sesion-7-conexion-hasura.md)), aunque los pasos no lo decían; (4) la guía decía que el 3 de diciembre seguí «estos cinco pasos», cuando seguí una versión anterior; (5) decía que la otra opción de *pooling* no se había probado, y no está comprobado cuál usa el proyecto de siempre; (6) no decía que Claude Code ejecutó las consultas de prueba; (7) yo había agregado el dato del *pooling* a la fila del 3 de diciembre, y ahora va en esta: el diálogo Connect de Neon de mi captura del ensayo, compartida en el chat y no guardada, lo mostraba apagado; (8) faltaba en el registro mi mensaje de la segunda revisión, que no existió: lo dice la fila anterior; (9) el paso 5 devolvía el `.env` al proyecto anterior aunque la reconstrucción fuera de verdad; (10) las cinco reglas usan tres funciones | Revisión del texto contra las migraciones (5 `create trigger`, 3 funciones) y la evidencia de sesión 7 | `docs/guia-desarrollo.md` |
| 4 dic 2026 | Le pedí lanzar otra `/code-review` xhigh sobre el commit `23016ea` y correr las pruebas. La revisión encontró ocho puntos y Claude Code los corrigió: cerrar sesión antes de cambiar de proyecto, porque con la misma `JWT_SECRET` una pestaña abierta seguía entrando sin contraseña, y crear una `JWT_SECRET` nueva si el proyecto nuevo reemplaza al de siempre; `current_database()` en la consulta de conteo, porque la base de siempre también da 7 y 5; el aviso de que, al reemplazar, la base nueva no trae los registros de la de siempre (cómo pasarlos: por definir); que la consulta del hash solo revisa el comienzo y lo que confirma la contraseña es ingresar; una sola nota sobre quién probó las consultas, sin «a mi pedido»; los diez puntos de la fila anterior, con su número; el *pooling* como dato de mi captura; y los nombres de las dos variables de Hasura, porque `HASURA_TIMEOUT_MS` también empieza así | `npm run check`: 19 archivos y 228 pruebas pasaron, antes de estos ajustes, que solo cambian texto. La consulta de conteo con `current_database()` la ejecutó Claude Code en otro PostgreSQL temporal, borrado al terminar, con las tres migraciones y los datos de prueba: `base` = postgres, 7 tablas y 5 reglas | `docs/guia-desarrollo.md` |
| 4 dic 2026 | Le pregunté a Claude Code si ya habíamos dividido el paquete principal de la web, de la deuda técnica. No: sigue pendiente, y lo haremos solo si el instructor pide publicar, junto con A12 y A13. El backlog decía 613 kB, medido antes de «Activar»; lo actualicé con la última compilación | 614,20 kB en la compilación del 3 de diciembre, con el aviso de Vite de más de 500 kB | `docs/backlog-futuro.md` |
| 4 dic 2026 | Le pedí a Claude Code recordarme el cambio de la app sin respuesta del servidor (sesión 17, opción B) y cómo vamos frente a la cartilla. Después le pedí una carpeta en `Asesor_Técnico` con un PDF del estado del proyecto, que se actualice cada vez que trabajemos, con el estilo de las evidencias. Claude Code creó `Asesor_Técnico/Estado_del_proyecto/` con el Markdown (fuente) y su PDF; agregó a la herramienta de los PDF el rótulo «Actualizado» para un documento que no se cierra, y a la skill `cerrar-sesion` el paso de actualizarlo | PDF de 3 páginas, sin imágenes, letras con error ni enlaces locales; revisado página por página | `.claude/skills/cerrar-sesion/SKILL.md` |
| 4 dic 2026 | En otra conversación con Claude Code, dedicada al orden del proyecto, le pedí ubicar lo que estaba suelto en `Asesor_Técnico` y definir las reglas de orden en local y en remoto. Movió `orden-del-proyecto.md` a `Sesión_6/plan-orden-del-proyecto.md`, creó la skill `cerrar-dia`, agregó a `AGENTS.md` qué se guarda en cada lugar y protegió la rama `main` en GitHub para que no se borre ni se sobrescriba. También encontró que Time Machine no copiaba el disco de `Asesor_Técnico`, y decidí incluirlo | GitHub muestra activas las dos restricciones de `main` (`deletion` y `non_fast_forward`). Saqué el disco de la lista de exclusiones y `tmutil isexcluded` respondió `[Included]`. La primera copia con ese disco terminó sin errores a las 11:13 a. m. y el espacio usado en el disco de copias subió unos 13,7 GB, cerca de lo que ocupa el disco. Claude Code no pudo abrir la copia para ver los archivos, porque macOS no le da ese permiso | `AGENTS.md`, `.claude/skills/cerrar-dia/SKILL.md`, `.claude/skills/cerrar-sesion/SKILL.md` |
| 6 dic 2026 | Le pedí a Claude Code que el saludo de la app dijera el nombre de quien la prueba y no «Segunda titular de prueba». El saludo muestra el nombre guardado en la base, así que bastó cambiarlo en Neon: Claude Code me preparó el SQL y lo ejecuté en su editor SQL (rama production, base neondb). `titular@ejemplo.test` quedó como «Katerin» y `segunda.prueba@example.com`, como «Ivan». Solo los nombres son reales; los vehículos y los registros de las dos cuentas siguen siendo ficticios. No se cambiaron el código, las pruebas ni los scripts de datos del repositorio (`datos_ficticios.sql` y `segunda_cuenta_prueba.sql`), que son evidencia de las sesiones 7 y 9. Katerin me dijo que no tiene problema con que su nombre aparezca en la app y en las capturas | La consulta del final devolvió las dos cuentas con sus nombres nuevos. Al volver a entrar con cada cuenta, la app mostró «Hola, Katerin» y «Hola, Ivan», según mi prueba | — (solo datos en Neon) |
| 6 dic 2026 | Al entrar vi que solo había cambiado el saludo y que los correos seguían siendo los de antes. Claude Code me recomendó correos ficticios con los nombres, en el dominio `.test`, reservado para pruebas, y no los correos reales, porque quedan escritos en el repositorio público. Ejecuté su SQL en Neon (rama production, base neondb): `titular@ejemplo.test` pasó a `katerin@ejemplo.test` y `segunda.prueba@example.com`, a `ivan@ejemplo.test`. Las contraseñas no cambiaron. El código, las pruebas y los scripts de datos siguen con los correos anteriores, porque usan sus propios datos | La consulta del final devolvió las dos cuentas con sus correos nuevos. Entré con cada correo nuevo y su contraseña de siempre: todo OK, según mi prueba | — (solo datos en Neon) |
| 6 dic 2026 | Le pedí a Claude Code revisar los tamaños en el celular: en el detalle del taxi, el carro se veía pequeño y la placa grande, y los números de «Registros», algo grandes. Midió a 360 px: placa de 30 px (más que el título «Mis vehículos», de 26), carro de 138 px en un recuadro de casi todo el ancho y números de 30 px (más que el neto del mes y los títulos de sección, de 22). Hizo una maqueta con la app real y el Hasura falso, con la versión de hoy y dos propuestas, A y B, y encontró que la placa grande también es el título de Ingresos, Gastos y Documentos. Ninguna versión se desbordaba a 320 px | Maqueta revisada en Vista Previa. Para tomarla, Claude Code detuvo mis servidores de desarrollo (puertos 3000 y 5173); mis terminales siguieron abiertas | `Asesor_Técnico/Sesión_20/maqueta-tamanos-movil/` |
| 6 dic 2026 | Escogí una mezcla: placa de 24 px, carro de 170 px y números de 22 px. Claude Code lo aplicó solo por debajo de 600 px, con el recuadro del carro de 140 px de alto: la placa grande en `Placa.tsx` (también en los títulos de Ingresos, Gastos y Documentos), el carro de la ficha en `Bahia.tsx` y los números de «Registros» en `PaginaVehiculo.tsx`. Desde 600 px todo sigue igual | `npm run check`, `npm run build`, `npm run test:e2e` (71 pruebas) y el recorrido de Playwright (1 prueba): todo pasó. Medido en el navegador: a 360 y 320 px, placa de 24 px, carro de 170 px y números de 22 px, sin desborde; a 1280 px, los tamaños de antes (30, 138 y 30) | `apps/web-app/src/components/Placa.tsx`, `apps/web-app/src/components/Bahia.tsx`, `apps/web-app/src/features/vehiculos/PaginaVehiculo.tsx`, `docs/evidencia-sesion-20/capturas/tamanos-1280-claro.webp` y `tamanos-360-oscuro.webp` |
| 6 dic 2026 | Pedí carros más grandes en «Mis vehículos» y ver centrados los números de los conteos. El permiso del modo automático no dejó a Claude Code detener mis servidores; le pedí dárselo y lo agregó en `.claude/settings.local.json` (local, sin versionar) como tres reglas exactas, que solo detienen el vite y el core-service de este proyecto. Maqueta de las tarjetas con el carro de hoy (138 px) y de 160, 180 y 200 px, y de los conteos centrados | Las tres reglas funcionaron: puertos libres y mis terminales abiertas. Ninguna versión se desborda a 320 px. Centrados, los números siguen a la misma altura en el celular; en la columna de escritorio, la tarjeta de conteos crece | `Asesor_Técnico/Sesión_20/maqueta-tamanos-movil/` (`maqueta-flota.mjs` y sus comparaciones) |
| 6 dic 2026 | Pedí agregar a la maqueta mi medida: carro de 145 px con el espacio de 112 px de alto, junto a la de hoy. Claude Code la agregó como variante D, al lado de «Hoy» en las comparaciones | Sin desborde a 320 px. Comparaciones nuevas: hoy y la mía, a 360 px en modo oscuro y a 1280 px en modo claro, y todas las variantes juntas | `Asesor_Técnico/Sesión_20/maqueta-tamanos-movil/` |
| 6 dic 2026 | Cambié mi medida a 155 / 112 (carro de 155 px, espacio de 112 px de alto). Claude Code volvió a tomar la maqueta con esa medida en lugar de 145 / 112 | Sin desborde a 320 px. En escritorio, el carro sigue dentro de las líneas del parqueadero | `Asesor_Técnico/Sesión_20/maqueta-tamanos-movil/` |
| 6 dic 2026 | Aprobé 155 / 112 y los números centrados, y pedí que la imagen no perdiera tanta calidad. Claude Code encontró la causa: las versiones del carro eran de 138 y 276 px, así que a 155 o 170 px un celular de 2× o 3× las agrandaba. Generó versiones de 340 y 510 px desde las imágenes sin fondo de la sesión 11, con el mismo ajuste (Lanczos y WebP con calidad 88), y cada bahía le dice al navegador cuánto mide (`sizes`), para que elija la versión que alcanza. Aplicó el carro de 155 px en las tarjetas (el espacio sigue en 112 px) y centró la etiqueta y el número de los conteos por debajo de 900 px, donde van en franja; en la columna de escritorio no cambian. Puso al día la guía de desarrollo | `npm run check`, `npm run build`, `npm run test:e2e` (71 pruebas) y el recorrido de Playwright (1 prueba): todo pasó. En Chrome, a 360 px: con 1× elige la versión de 276 px, con 2× la de 340 y con 3× la de 510, en la flota (155 px) y en la ficha (170 px). Los tres números quedan a la misma altura a 360 y 320 px, sin desborde | `apps/web-app/src/assets/marca/imagenes.ts` y 4 WebP nuevas (`taxi-340`, `taxi-510`, `particular-340`, `particular-510`; 95,6 kB entre las cuatro), `Bahia.tsx`, `PaginaFlota.tsx`, `docs/guia-desarrollo.md`, `docs/evidencia-sesion-20/capturas/flota-1280-claro.webp` y `flota-360-oscuro.webp`; fuera del repositorio, `Asesor_Técnico/Sesión_20/imagenes-bahia/procesar-340-510.py` |
| 6 dic 2026 | Pedí más espacio para «Vehículos activos», un título de la tarjeta de ingreso más pequeño frente al nombre de la app y más espacio arriba en el ingreso del celular. Claude Code detuvo mis servidores con las reglas nuevas y tomó una maqueta: conteos con la primera columna más ancha, con menos margen y con las dos cosas; ingreso con el título de la tarjeta a 22 o 20 px (hoy 26, y el nombre de la app 28) y 56 px arriba o centrado como en escritorio. Midió si la casilla del correo queda en la mitad de arriba, la que el teclado no tapa (regla de la sesión 17) | Conteos: con las dos cosas, las tres etiquetas caben en una línea a 360 y 390 px; a 320 px, «Particulares» se parte a mitad de palabra, como ya pasa hoy a ese ancho, y con menos margen no se parte. Ingreso a 360 × 800: hoy la casilla termina en 394 px (mitad: 400); con 56 px arriba, en 415 a 418, y centrado, en 427 a 429. A 390 × 844 la mitad es 422: con 56 px arriba cabe y centrado no. A 360 × 640 ya hoy queda por debajo de la mitad | `Asesor_Técnico/Sesión_20/maqueta-ingreso-y-conteos/` |
| 6 dic 2026 | Escogí: conteos con la primera columna más ancha y menos margen, el título de la tarjeta de ingreso a 20 px y el ingreso centrado también en el celular (opción D). Claude Code lo aplicó: en `PaginaFlota.tsx`, la franja de conteos con columnas 1,5 : 1 : 1 y 10 px de margen a los lados, y por debajo de 360 px columnas iguales con 8 px, para que «Particulares» no se parta a mitad de palabra; en `PaginaIngreso.tsx`, el título a 20 px por debajo de 600 px; en `PantallaBienvenida.tsx`, el reparto del espacio que sobra (40 % arriba y 60 % abajo) también en el celular. Así se deja de aplicar la regla de la sesión 17 de que la casilla del correo quede en la mitad de arriba; se espera que, al tocarla, el navegador la suba para que el teclado no la tape. Desde 600 px el ingreso no cambia | `npm run check`, `npm run build`, `npm run test:e2e` (71 pruebas) y el recorrido de Playwright (1 prueba): todo pasó. Medido en Chrome: a 360 × 800 el nombre baja de 28 a 68 px del borde y la casilla del correo termina en 428 (mitad: 400); a 390 × 844, el nombre en 94; a 360 × 640 y 320 × 568 no sobra alto y se ve como antes, sin desborde a lo ancho. Conteos en una línea, con los números a la misma altura, a 360, 390 y 600 px; a 320 px «Vehículos activos» baja a dos líneas y ninguna palabra se parte. A 1280 px el ingreso y los conteos siguen igual | `apps/web-app/src/features/vehiculos/PaginaFlota.tsx`, `apps/web-app/src/features/auth/PaginaIngreso.tsx`, `apps/web-app/src/components/layout/PantallaBienvenida.tsx`, `docs/evidencia-sesion-20/capturas/ingreso-*.webp` y `conteos-*.webp` |
| 6 dic 2026 | Pedí menos espacio arriba del carro en el recuadro del detalle. Claude Code detuvo mis servidores y tomó una maqueta con el taxi y un particular, bajando el alto del recuadro sin cambiar el carro: en el celular, hoy 140 px, A 124, B 112 y C 100; en escritorio, hoy 120, A 108, B 100 y C 92 | Espacio arriba del carro en el celular (taxi / particular): hoy 51 / 40 px, A 35 / 24, B 23 / 12, C 11 / 0; abajo, 13 px en todas. En escritorio: hoy 46 / 36, A 34 / 24, B 26 / 16, C 18 / 8 | `Asesor_Técnico/Sesión_20/maqueta-bahia-detalle/` |
| 6 dic 2026 | Escogí la B en el celular y en escritorio. Claude Code bajó en `Bahia.tsx` el alto del recuadro del carro en el detalle: de 140 a 112 px en el celular y de 120 a 100 px desde 600 px. El carro no cambia | `npm run check`, `npm run build`, `npm run test:e2e` (71 pruebas) y el recorrido de Playwright (1 prueba): todo pasó. Medido en Chrome, espacio arriba del carro (taxi / particular): 23 / 12 px en el celular y 26 / 16 px en escritorio; abajo, 13 px | `apps/web-app/src/components/Bahia.tsx`, `docs/evidencia-sesion-20/capturas/detalle-1280-claro.webp` y `detalle-360-oscuro.webp` |
| 6 dic 2026 | Pedí mejorar el escritorio: números de los conteos de «Mis vehículos» más pequeños y, en el detalle, la placa más pequeña, el carro más grande y los números de «Registros» más pequeños. Claude Code detuvo mis servidores y tomó una maqueta a 1280 px en modo claro: conteos a 30 (hoy), 24 y 22 px; detalle hoy (placa 30, carro 138 en 200 × 100, números 30), A (26, 160 en 220 × 108, 24), B (24, 170 en 240 × 112, 22: las medidas del celular) y C (24, 185 en 260 × 120, 22) | Sin desborde a 1280 ni a 768 px. Espacio arriba del taxi en el recuadro: 23 a 26 px en todas las opciones | `Asesor_Técnico/Sesión_20/maqueta-escritorio/` |
| 6 dic 2026 | Escogí B en los dos puntos y pregunté si se puede aplicar a otras pantallas con tamaños parecidos. Claude Code lo aplicó desde 600 px: conteos de «Mis vehículos» a 22 px (en el celular siguen en 24) en `PaginaFlota.tsx`; en el detalle, la placa grande a 24 px en todos los tamaños (`Placa.tsx`), el carro de 170 px en un recuadro de 240 × 112 (`Bahia.tsx`, con su `sizes`) y los números de «Registros» a 22 px (`PaginaVehiculo.tsx`). Como la placa grande también va en el título de Ingresos, Gastos y Documentos, allí también quedó en 24 px. Puso al día los comentarios de `imagenes.ts` y la guía de desarrollo. Revisó los demás tamaños grandes del código: el que queda parecido es el total del mes de Ingresos y Gastos (`ResumenDelMes.tsx`: 30 px en el celular y 36 en escritorio), que no cambió | `npm run check`, `npm run build`, `npm run test:e2e` (71 pruebas) y el recorrido de Playwright (1 prueba): todo pasó. Medido en Chrome a 1280 y 768 px: conteos de 22 px, placa de 24, carro de 170 px en 240 × 112 y números de 22, sin desborde; a 360 px, igual que antes | `apps/web-app/src/components/Placa.tsx`, `Bahia.tsx`, `apps/web-app/src/assets/marca/imagenes.ts`, `apps/web-app/src/features/vehiculos/PaginaFlota.tsx` y `PaginaVehiculo.tsx`, `docs/guia-desarrollo.md`, `docs/evidencia-sesion-20/capturas/escritorio-*.webp` |
| 6 dic 2026 | Aprobé retirar las imágenes de 138 px y la maqueta del total del mes. Claude Code borró `taxi-138.webp` y `particular-138.webp`, que ya no se usaban porque el carro nunca se ve a menos de 155 px, y las quitó de `imagenes.ts`, que ahora toma la proporción de la versión de 276 px. Puso al día la guía de desarrollo. Las evidencias de las sesiones 11 y 14, que las crearon, no se tocan | `npm run check`, `npm run build`, `npm run test:e2e` (71 pruebas) y el recorrido de Playwright (1 prueba): todo pasó; la compilación ya no incluye las imágenes de 138 px. En Chrome, a 2×, la flota carga la versión de 340 px | `apps/web-app/src/assets/marca/imagenes.ts`, los dos WebP retirados, `docs/guia-desarrollo.md` |
| 6 dic 2026 | Maqueta del total del mes en Ingresos y Gastos (`ResumenDelMes.tsx`), el número más grande de la app: hoy 30 px en el celular y 36 en escritorio; A 26, B 24 y C 22 px en los dos tamaños. Como los datos ficticios no tienen registros en diciembre, se escogió noviembre en el filtro | Sin desborde a 1280 ni a 360 px. Los montos de cada registro miden 20 px | `Asesor_Técnico/Sesión_20/maqueta-total-del-mes/` |
| 6 dic 2026 | Escogí la B. Claude Code dejó el total del mes de Ingresos y Gastos en 24 px en todos los tamaños (`ResumenDelMes.tsx`; antes 30 en el celular y 36 en escritorio) | `npm run check`, `npm run build`, `npm run test:e2e` (71 pruebas) y el recorrido de Playwright (1 prueba): todo pasó. Medido en Chrome con noviembre: 24 px a 1280 y a 360 px, sin desborde | `apps/web-app/src/components/ResumenDelMes.tsx`, `docs/evidencia-sesion-20/capturas/total-mes-1280-claro.webp` y `total-mes-360-oscuro.webp` |
| 6 dic 2026 | Revisé los cambios en mi equipo, me gustaron y pedí el commit. Claude Code hizo uno solo, porque los cambios de tamaño se cruzaban en los mismos archivos: commit `9af5755`, «fix: tamaños y proporciones en celular y escritorio», con el código, las imágenes, las capturas, la guía de desarrollo y estas notas. Sin push | El árbol de trabajo quedó limpio | — |
| 6 dic 2026 | Le pedí seguir con `cerrar-dia`. Todos los cambios pendientes eran de esta conversación. Escogí hacer el push: Claude Code subió `9af5755` a `main`. Puso al día el estado del proyecto (versión 1.2) y su PDF | La revisión automática de GitHub ([47721544827](https://github.com/Tecno85/vehicle-control-app-web/actions/runs/47721544827)) terminó con «success». `Asesor_Técnico` sigue incluida en Time Machine (`[Included]`); la última copia fue a las 6:33 p. m. de ese día. El PDF del estado se generó sin imágenes, letras ni enlaces con error | `Asesor_Técnico/Estado_del_proyecto/` |
| 6 dic 2026 | Le pedí cerrar la sesión. Claude Code corrió las comprobaciones del cierre (sección 3), la revisión del orden del repositorio, redactó los prompts a partir de mis mensajes y puso al día los documentos. `npm audit` encontró 2 vulnerabilidades bajas en `minimatch` 11.0.9, que solo usa `@nestjs/cli`. Escogí actualizarla, pero `npm audit fix` la bajó a 11.0.5, con 2 vulnerabilidades altas: Claude Code devolvió `package-lock.json` como estaba y corrió `npm ci`. `@nestjs/cli` 12.0.15, la versión más reciente, pide exactamente `minimatch` 11.0.9, así que la corrección espera una versión nueva de `@nestjs/cli` | Después de devolverlo: `minimatch` 11.0.9 y «2 low severity vulnerabilities», como al empezar. Las demás comprobaciones, en la sección 3 | `docs/evidencias.md`, `README.md`, `docs/contexto-proyecto.md`, `AGENTS.md` |
| 7 dic 2026 | Lancé `/code-review xhigh` sobre el cierre y el commit de los tamaños (`9af5755`). Encontró 10 puntos: las líneas de la bahía cruzaban el carro del detalle; «Particulares» se partía con la letra del navegador más grande; los números de los conteos medían 22 px desde 600 px y no desde 900, donde empieza la columna de escritorio; el ancho del carro estaba escrito dos veces; algunos tamaños repetían a mano los del tema; la placa de los títulos de Ingresos, Gastos y Documentos (24 px) quedaba más pequeña que el texto del título; y cuatro puntos de documentos | `npm run check` pasó (228 pruebas) | — |
| 7 dic 2026 | Pedí la maqueta de la placa de esos títulos a 30 px y corregir lo demás. Claude Code tomó la maqueta: hoy (24 px), A (30 px) y B (igual al título: 30 px en escritorio y 26 en el celular). Mientras la veía, corrigió en `Bahia.tsx` la posición de las líneas (al 22 % del borde, pero nunca a menos de 12 px del carro) y dejó el ancho del carro en una sola constante; en `PaginaFlota.tsx`, el límite de las tres columnas iguales en em (`22.49em`) y los números a 22 px solo desde 900 px; en `PaginaIngreso.tsx` y `PaginaVehiculo.tsx`, los tamaños con las variantes del tema (`h4`/`h2` y `h3`). Al ver la maqueta decidí dejar la placa en 24 px; Claude Code solo puso al día el comentario de `Placa.tsx` | Maqueta: a 1280 px el título no cambia de alto con 30 px; a 360 px, con la A, «Ingresos de XYZ789» baja a dos líneas. Medido en Chrome: las líneas quedan a 10–17 px del carro en la flota y a 11 px en el detalle, a 320, 360, 610, 768, 910 y 1280 px; conteos de 24 px hasta 768 px y de 22 px a 910 y 1280; título del ingreso de 20/26 px en el celular y 26/32 px desde 600; números de «Registros» de 22/28 px. Con la letra del navegador a 20 px, «Particulares» va en una línea de 360 a 599 px; a 320 px todavía se parte, porque la columna no le alcanza. `npm run check` (228 pruebas), `npm run build` (614,44 kB), `npm run test:e2e` (71 pruebas) y el recorrido de Playwright (1 prueba): todo pasó | `apps/web-app/src/components/Bahia.tsx`, `Placa.tsx`, `apps/web-app/src/features/vehiculos/PaginaFlota.tsx` y `PaginaVehiculo.tsx`, `apps/web-app/src/features/auth/PaginaIngreso.tsx`, `docs/evidencia-sesion-20/capturas/revision-detalle-*.webp`, `Asesor_Técnico/Sesión_20/maqueta-placa-titulos/` y `revision-codigo/` |
| 7 dic 2026 | Claude Code corrigió los puntos de documentos: en el prompt 4 de esta evidencia, el commit `86571cd`, que estaba en el prompt 5; «dejo la regla» de la sesión 17 por «retiro la regla», aquí y en el contexto; que el navegador sube la casilla del correo, marcado como algo esperado y pendiente de probar en un celular real (también en el comentario de `PantallaBienvenida.tsx`); y una nota en la evidencia de sesión 10 sobre volver a activar un vehículo | `git diff --check` sin errores | `docs/evidencia-sesion-20-manual-de-uso.md`, `docs/contexto-proyecto.md`, `docs/evidencia-sesion-10-crud-vehiculos.md`, `docs/evidencias.md`, `apps/web-app/src/components/layout/PantallaBienvenida.tsx` |
| 7 dic 2026 | Le pasé a Claude Code el prompt de otro agente revisor, con seis puntos, y le pedí validar cuáles podemos aplicar, sin cambiar nada. Claude Code confirmó los seis en el código: (1) el ingreso no tenía valor máximo, aunque la columna es `integer`, y 3.000.000.000 pasaba la validación; (2) ingresos y gastos aceptaban `2026-02-31` y fechas con hora, que la base rechaza con un 503 genérico, aunque la API dice `AAAA-MM-DD`; (3) la web no tiene pruebas unitarias; (4) `npm run check` no revisa los tipos de la web; (5) el origen y el puerto están fijos (A12 y A13); (6) el paquete de 614 kB, `npm audit`, la falta de un aviso cuando una pantalla falla, la validación repetida a propósito y el peso de `docs/`. Recomendó aplicar ahora el 1, el 2 y el 4, y dejar el resto para después | Comprobado con `class-validator` sobre los DTO compilados: el ingreso aceptaba 3.000.000.000, `2026-02-31` y `2026-12-01T23:00:00Z`; el gasto, las dos fechas; el documento rechazaba `2026-02-31`. `tsc -b` de la web: 1,2 s, sin errores. `docs/` 54 MB y `.git` 51 MB | — |
| 7 dic 2026 | Aprobé lo recomendado. Claude Code dejó el límite de las columnas `integer` en una sola constante, `ENTERO_MAXIMO` de `common/ids.ts` (antes estaba repetido en `crear-gasto.dto.ts`, `crear-vehiculo.dto.ts` e `ids.ts`); agregó a `CrearIngresoDto` el valor máximo, con el mensaje «El valor es demasiado alto.», como el gasto; y en ingresos y gastos exigió la fecha como `AAAA-MM-DD` y que exista en el calendario, como el vencimiento de un documento. Editar un ingreso o un gasto toma las mismas reglas. Sumó al backlog futuro las pruebas unitarias de la web y el aviso cuando una pantalla falla | `npm run check` (228 pruebas), `npm run test:e2e` (72 pruebas: una nueva para ingresos y más casos en la de gastos; responden 400 con el campo marcado, sin llegar a Hasura), `npm run build` y el recorrido de Playwright (1 prueba): todo pasó. La primera vez, la prueba nueva falló porque revisaba consultas anteriores del mismo caso; se ajustó para revisar solo las suyas | `apps/core-service/src/common/ids.ts`, `apps/core-service/src/vehiculos/dto/crear-ingreso.dto.ts`, `crear-gasto.dto.ts` y `crear-vehiculo.dto.ts`, `apps/core-service/test/vehiculos.e2e-spec.ts`, `docs/backlog-futuro.md`, `docs/api-core-service.md` |
| 7 dic 2026 | Claude Code hizo que `npm run check` revise también los tipos de la web: en `apps/web-app/package.json`, `typecheck` corre `tsc -b` antes del recorrido del navegador. Hasta ese día los revisaba solo la compilación. Puso al día la guía de desarrollo | `npm run check` pasó en 4,1 s (228 pruebas) y `npm run build` pasó. Con un error de tipos puesto a propósito en `main.tsx`, `npm run typecheck` lo encontró (`TS2322`); después se quitó | `apps/web-app/package.json`, `docs/guia-desarrollo.md` |

## 2. Capturas

Todas con datos ficticios del Hasura falso, sin Neon; los anchos son emulación del navegador. Por eso el saludo dice «Titular de prueba», no «Katerin». Los scripts y las maquetas de cada cambio están en `Asesor_Técnico/Sesión_20/`.

### Las fotos del manual (3 de diciembre)

Solo en vista de escritorio y modo claro, como decidí para presentárselo a Katerin. Muestran los tamaños de antes del 6 de diciembre.

**Captura 01.** «Mis vehículos» con los próximos vencimientos, para el manual.

![«Mis vehículos» con los próximos vencimientos, para el manual.](evidencia-sesion-20/capturas/mis-vehiculos.webp)

**Captura 02.** El ingreso del taxi con «Motivo», para el manual.

![El ingreso del taxi con «Motivo», para el manual.](evidencia-sesion-20/capturas/ingreso-taxi.webp)

**Captura 03.** El gasto con «Nueva categoría», para el manual.

![El gasto con «Nueva categoría», para el manual.](evidencia-sesion-20/capturas/gasto-nueva-categoria.webp)

**Captura 04.** Los documentos con sus estados, para el manual.

![Los documentos con sus estados, para el manual.](evidencia-sesion-20/capturas/documentos.webp)

### Volver a activar un vehículo (3 de diciembre)

**Captura 05.** A 1280 px en modo claro: DEF321 recién activado, con el aviso «Vehículo activado. Ya puede recibir registros nuevos.» y «Desactivar» de nuevo.

![A 1280 px en modo claro: DEF321 recién activado, con el aviso «Vehículo activado. Ya puede recibir registros nuevos.» y «Desactivar» de nuevo.](evidencia-sesion-20/capturas/activar-1280-claro.webp)

**Captura 06.** A 360 px en modo oscuro: DEF321 desactivado, con «Activar», los botones «Ver…» y el aviso que explica cómo volver a activarlo.

![A 360 px en modo oscuro: DEF321 desactivado, con «Activar», los botones «Ver…» y el aviso que explica cómo volver a activarlo.](evidencia-sesion-20/capturas/activar-360-oscuro.webp)

### Tamaños del detalle en el celular (6 de diciembre)

El primer ajuste: placa de 24 px, carro de 170 px y números de «Registros» de 22 px, solo por debajo de 600 px. El recuadro del carro todavía medía 140 px de alto, y el escritorio seguía con los tamaños de antes.

**Captura 07.** El detalle del taxi a 1280 px en modo claro, todavía con los tamaños de escritorio de antes.

![El detalle del taxi a 1280 px en modo claro, todavía con los tamaños de escritorio de antes.](evidencia-sesion-20/capturas/tamanos-1280-claro.webp)

**Captura 08.** El detalle del taxi a 360 px en modo oscuro, con la placa, el carro y los números nuevos.

![El detalle del taxi a 360 px en modo oscuro, con la placa, el carro y los números nuevos.](evidencia-sesion-20/capturas/tamanos-360-oscuro.webp)

### Carros de «Mis vehículos» y conteos centrados (6 de diciembre)

**Captura 09.** «Mis vehículos» a 1280 px en modo claro, con los carros de 155 px.

![«Mis vehículos» a 1280 px en modo claro, con los carros de 155 px.](evidencia-sesion-20/capturas/flota-1280-claro.webp)

**Captura 10.** «Mis vehículos» a 360 px en modo oscuro, con los carros de 155 px y los conteos centrados.

![«Mis vehículos» a 360 px en modo oscuro, con los carros de 155 px y los conteos centrados.](evidencia-sesion-20/capturas/flota-360-oscuro.webp)

### Conteos en una línea e ingreso centrado (6 de diciembre)

**Captura 11.** El ingreso a 1280 × 800 en modo claro: igual que antes.

![El ingreso a 1280 × 800 en modo claro: igual que antes.](evidencia-sesion-20/capturas/ingreso-1280-claro.webp)

**Captura 12.** El ingreso a 360 × 800 en modo oscuro: centrado, con «Ingresa a tu cuenta» a 20 px.

![El ingreso a 360 × 800 en modo oscuro: centrado, con «Ingresa a tu cuenta» a 20 px.](evidencia-sesion-20/capturas/ingreso-360-oscuro.webp)

**Captura 13.** «Mis vehículos» a 1280 × 800 en modo claro: los conteos en su columna, como antes.

![«Mis vehículos» a 1280 × 800 en modo claro: los conteos en su columna, como antes.](evidencia-sesion-20/capturas/conteos-1280-claro.webp)

**Captura 14.** «Mis vehículos» a 360 × 800 en modo oscuro: «Vehículos activos», «Taxi» y «Particulares» en una línea.

![«Mis vehículos» a 360 × 800 en modo oscuro: «Vehículos activos», «Taxi» y «Particulares» en una línea.](evidencia-sesion-20/capturas/conteos-360-oscuro.webp)

### El recuadro del carro en el detalle (6 de diciembre)

**Captura 15.** El detalle del taxi a 1280 px en modo claro, con el recuadro de 100 px de alto (después pasó a 112, captura 19).

![El detalle del taxi a 1280 px en modo claro, con el recuadro de 100 px de alto (después pasó a 112, captura 19).](evidencia-sesion-20/capturas/detalle-1280-claro.webp)

**Captura 16.** El detalle del taxi a 360 px en modo oscuro, con el recuadro de 112 px de alto.

![El detalle del taxi a 360 px en modo oscuro, con el recuadro de 112 px de alto.](evidencia-sesion-20/capturas/detalle-360-oscuro.webp)

### Los tamaños de escritorio (6 de diciembre)

**Captura 17.** «Mis vehículos» a 1280 px en modo claro, con los números de los conteos a 22 px.

![«Mis vehículos» a 1280 px en modo claro, con los números de los conteos a 22 px.](evidencia-sesion-20/capturas/escritorio-flota-1280-claro.webp)

**Captura 18.** «Mis vehículos» a 360 px en modo oscuro, sin cambios en esta ronda.

![«Mis vehículos» a 360 px en modo oscuro, sin cambios en esta ronda.](evidencia-sesion-20/capturas/escritorio-flota-360-oscuro.webp)

**Captura 19.** El detalle a 1280 px en modo claro: placa de 24 px, carro de 170 px en un recuadro de 240 × 112 y números de 22 px.

![El detalle a 1280 px en modo claro: placa de 24 px, carro de 170 px en un recuadro de 240 × 112 y números de 22 px.](evidencia-sesion-20/capturas/escritorio-detalle-1280-claro.webp)

**Captura 20.** El detalle a 360 px en modo oscuro, sin cambios en esta ronda.

![El detalle a 360 px en modo oscuro, sin cambios en esta ronda.](evidencia-sesion-20/capturas/escritorio-detalle-360-oscuro.webp)

### El total del mes (6 de diciembre)

**Captura 21.** Ingresos del taxi en noviembre, a 1280 px en modo claro, con el total del mes a 24 px.

![Ingresos del taxi en noviembre, a 1280 px en modo claro, con el total del mes a 24 px.](evidencia-sesion-20/capturas/total-mes-1280-claro.webp)

**Captura 22.** Lo mismo a 360 px en modo oscuro.

![Lo mismo a 360 px en modo oscuro.](evidencia-sesion-20/capturas/total-mes-360-oscuro.webp)

### La revisión de código (7 de diciembre)

**Captura 23.** El detalle del taxi a 1280 px en modo claro, con las líneas de la bahía fuera del carro.

![El detalle del taxi a 1280 px en modo claro, con las líneas de la bahía fuera del carro.](evidencia-sesion-20/capturas/revision-detalle-1280-claro.webp)

**Captura 24.** Lo mismo a 360 px en modo oscuro.

![Lo mismo a 360 px en modo oscuro.](evidencia-sesion-20/capturas/revision-detalle-360-oscuro.webp)

La placa de los títulos no cambió: la maqueta está en `Asesor_Técnico/Sesión_20/maqueta-placa-titulos/`.

**Las pantallas no cambiaron de flujo.** Esta sesión agregó «Activar» al detalle de un vehículo desactivado y ajustó tamaños, pero ninguna pantalla nueva ni ningún cambio de regreso o de acción principal: el mapa de pantallas y las fichas de la [evidencia de sesión 3](evidencia-sesion-3-diseno-pantallas.md) y de las sesiones siguientes siguen valiendo.

## 3. Pruebas del cierre

Con Node 24.22.2 y npm 12.2.3, el 6 de diciembre de 2026, sobre el commit `9af5755`:

| Comprobación | Resultado |
|---|---|
| `npm run check` (lint, tipos y unitarias) | Código de salida 0; 19 archivos y 228 pruebas pasaron |
| `npm run build` | Código de salida 0. El paquete principal mide 614,51 kB, con el aviso conocido de los 500 kB |
| `npm run test:e2e` | Código de salida 0; «71 passed (71)» |
| `npm run test:navegador` (el recorrido con Playwright) | La primera vez falló porque mis servidores de desarrollo ocupaban el puerto 3000; Claude Code los detuvo y pasó: «1 passed (5.4s)» |
| `npm audit` | «2 low severity vulnerabilities» en `minimatch` 11.0.9, que solo usa `@nestjs/cli` (sección 1) |
| `git diff --check` | Sin errores |
| Revisión automática en GitHub | La corrida del commit `9af5755`, en la sección 1. El commit del cierre correrá la suya con el push |
| Revisión del orden del repositorio (los comandos de la guía) | 56,8 MB confirmados (`docs/` 55,49 MB, `apps/` 0,82 MB, `infra/` 0,02 MB y el prototipo 0,23 MB). Sin citar: las mismas 31 capturas de las sesiones 3, 6 y 10, que sus evidencias describen como archivo, y las 18 de esta sesión que la sección 2 ahora cita. Sin importadores, solo `main.tsx` y `guia/main.tsx`, que son entradas de la app. Se retiraron `taxi-138.webp` y `particular-138.webp`, que ya no se usaban |
| Recorridos de Chrome | Los de cada cambio, con sus mediciones, en la sección 1. Los anteriores de la sesión 17 no se repitieron: tienen fechas fijas de noviembre (pendiente de la sesión 19) |

Las comprobaciones de la versión 1.1, del 7 de diciembre de 2026, están en la fila de ese día en la sección 1: todas pasaron.

## 4. Registro de prompts

| Rol | Quién o qué herramienta |
|---|---|
| Redacción y ejecución | Claude Code (Claude Opus 5.5) |
| Revisión y envío | Ivan Dario Madrid Daza envía cada mensaje y aprueba cada paso |

**Cómo se trabajó:** sin borradores de prompt. Claude Code me proponía cada paso o me mostraba una maqueta, yo escogía o pedía ajustes, y lo aplicaba, anotando mis mensajes al momento. Los siete elementos se reconstruyen aquí a partir de esos mensajes y de lo que quedó anotado en la sección 1. Lo que no quedó anotado se dice.

### Prompt 1 · el manual de uso (3 de diciembre de 2026)

Texto exacto enviado, en orden:

```text
Pienso que podemos seguir con el manual para Katerin, lo demás quiero que lo dejemos para después que el instructor nos de las indicaciones en la clase del día de hoy. Gracias
```

```text
Quiero que el manual lo realicemos con un lenguaje sencillo y claro. Que no sea tan extenso y que contenga lo importante. Qué piensas y que me recomiendas. Gracias
```

```text
Respuestas:
1. Si, hasta que no haya dirección de la app, como lo planteas esta OK.
2. Quiero que me digas, que nos hace falta para cerrar la sesión 19. 
3. Quiero que en al manual le incluyas una fotos sobre todo en las partes que puedan tener más dificultad, tratemos que no sean muchas. Tambien quiero que le demos un estilo parecido al de la app al manual. Qué me dices. Gracias
```

```text
Si, hagamoslo asi. Solo quiero que cambies una cosa, las fotos tomalas en modo web, katerin seguramente va a utilizar la app más en modo celular que en web, pero inicialmente quiero prsentarselas en web y si aprueba todo lo hacemos luego en modo celular. Gracias
```

```text
Respuestas:
1. Me encantó. 
2. Me gustaria que se vieran más nítidas, pero la foto y el contenido me parecen acertados.
3. Si.
```

```text
Tienes razón la verdad se ve bien, si no alcanzaste a modificar todo podemos dejarlo así. Gracias
```

```text
La verdad mirando las imágenes, me gustan más la primera versión que hicistes, las podemos cambiar. Gracias y disculpa.
```

| Elemento | Contenido |
|---|---|
| Rol | Claude Code: redactor del manual y de su estilo, con la identidad «Bitácora de ruta» |
| Objetivo | Un manual breve de uso para Katerin (anexo C de la cartilla), en lenguaje sencillo, con pocas fotos en las partes difíciles y un estilo parecido al de la app |
| Contexto | La sesión 19 cerrada; las indicaciones del instructor sobre el resto del paquete final, pendientes; la app sin publicar |
| Datos o archivos | Los textos de cada pantalla de la app, en `apps/web-app/src/`; el Hasura falso de las pruebas de Chrome; la herramienta de los PDF de `Asesor_Técnico/estilo-pdf-evidencias/` |
| Restricciones | Solo lo que la primera versión hace hoy; sin la dirección de la app mientras no esté publicada; pocas fotos, en vista de escritorio por ahora; datos ficticios |
| Formato de salida | `docs/manual-de-uso.md` con sus fotos y un PDF de muestra |
| Criterios de aceptación | Que yo apruebe el estilo, el contenido y las fotos |

**Archivos:** `docs/manual-de-uso.md`, las 4 fotos de `docs/evidencia-sesion-20/capturas/` (capturas 01 a 04) y el enlace del README; fuera del repositorio, `Asesor_Técnico/Sesión_20/scripts-manual/`, `estilo-pdf-manual/` y `manual-de-uso-muestra.pdf`.

**Comprobaciones y resultado:** las filas del 3 de diciembre en la sección 1. Probé fotos de 920 px, más nítidas en el PDF, y preferí volver a la primera versión. Commit `78d64b4`.

### Prompt 2 · el paquete final, el backlog futuro y los requerimientos (3 de diciembre de 2026)

Claude Code me propuso revisar el paquete final del anexo C contra el repositorio, sin cambiar nada. Respondí:

```text
Si por faqvor. gracias
```

Con la revisión, me recomendó empezar por lo que ya se podía hacer. Respondí:

```text
Si, empecemos por lo que recomiendas. Gracias
```

| Elemento | Contenido |
|---|---|
| Rol | Claude Code: revisor del paquete final y redactor de los documentos |
| Objetivo | Saber qué del anexo C ya está, qué falta y se puede hacer ya, y qué espera al instructor o a la publicación; después, hacer el backlog futuro y los requerimientos con el modelo de datos |
| Contexto | La cartilla pide en la semana 12 el backlog futuro y los requerimientos; el instructor no había dado sus indicaciones |
| Datos o archivos | La cartilla; AGENTS.md, el contexto, las evidencias, la revisión de las sesiones 8 y 9, las migraciones de `infra/hasura/` y las pruebas del código |
| Restricciones | Sin cambiar nada en la revisión; en los documentos, solo hechos comprobados en el código o en las evidencias |
| Formato de salida | La revisión, en la conversación; `docs/backlog-futuro.md` y `docs/requerimientos-y-modelo.md`, enlazados desde el README |
| Criterios de aceptación | Cada prueba citada existe en el código; los enlaces apuntan a archivos que existen |

**Resultado:** las filas del 3 de diciembre en la sección 1. Lo que dijo la revisión del paquete en detalle no quedó anotado; quedó su resumen. Commits `b753938` y `8c6cf31`.

### Prompt 3 · las decisiones por definir y volver a activar un vehículo (3 de diciembre de 2026)

Texto exacto enviado:

```text
Si hagamos el commit. Quiero consultarte si crees conveniente que relicemos lo referente a una decisiones por definir como volver a activiar un vheículo desactivado, desde cuando aplicar un cambio de la cuota del taxi y la segunda prueba de la app con katerin. Gracias
```

Claude Code me recomendó llevarle las tres decisiones a Katerin. Le conté lo que ella me dijo:

```text
Respuestas:
1. Yo le he estado mostrando los cambios que hemos realizado y ella ha estado usando la app y aprueba lo que hemos hecho.
2. Ella quiere dejar la posibilidad de registrar días atrasados, pero este tema lo podemos dejar para después del 17 de diciembre.
3. Ella dice que si, me expone el caso que suceda que el vehículo esta en taller por reparación de motor o de otro componente critico, en ese caso deja varios días de laborar, lo desactivaria y volveria a activar cuando esté reparado. 
Gracias
```

Claude Code me propuso hacer lo de volver a activar un vehículo. Respondí:

```text
Si, gracias
```

Después de probarlo en mi equipo:

```text
Listo, lo probé, todo OK. Gracias
```

| Elemento | Contenido |
|---|---|
| Rol | Claude Code: desarrollador con NestJS y React |
| Objetivo | Que un vehículo desactivado se pueda volver a activar, como pidió Katerin |
| Contexto | Hasta entonces un vehículo desactivado no se reactivaba («Por definir»). Katerin lo pidió para un carro que pasa varios días en el taller; lo de la cuota queda para después del SENA |
| Datos o archivos | `apps/core-service/src/vehiculos/`, `apps/web-app/src/api/vehiculos.api.ts`, `PaginaVehiculo.tsx`, `DialogoQuitarVehiculo.tsx`, las pruebas y los documentos |
| Restricciones | Sin confirmación, como al activar una categoría; nada más de lo pedido; los documentos al día |
| Formato de salida | El cambio con sus pruebas, sus capturas y sus notas |
| Criterios de aceptación | Las pruebas pasan, con una nueva de activar; el recorrido en Chrome muestra el aviso y el foco en el título; mi prueba con Neon |

**Comprobaciones y resultado:** la fila del 3 de diciembre en la sección 1 (capturas 05 y 06). Mi prueba con Neon: todo OK. Commit `9c21b00`.

### Prompt 4 · el ensayo de reconstrucción de la base y Hasura (3 de diciembre de 2026)

Texto exacto enviado:

```text
Repuestas:
1. EL push hagamos al final para subir todo. 
2. EL manual ya se le presentó a katerin y lo aprobó.
3. Ayudame a realizar este punto paso a paso. 
4. Las instrucciones del instructor son para el día de mañana. Me confundí y pense que era hoy. 
Gracias
```

Durante el ensayo, paso a paso, además de capturas de Neon y Hasura Cloud que no se guardaron:

```text
SI, ahora si me da como me dices.
```

```text
Creo las siete tablas.
```

```text
Si perdón son 6
```

```text
Bien, sigamos
```

```text
Bien, sigamos.
```

```text
Bien, listo sigamos
```

```text
Listo
```

```text
GraphQL Engine metadata is consistent with database
```

```text
Volvio a salir hash
```

```text
SI ahora si, disculpa la confusión
```

```text
La parte 2 no entiendo donde tengo que hacer esto, en la terminal. gracias
```

```text
Ya me dejó ingresar
```

```text
Todo OK
```

```text
Listo, sigamos.
```

| Elemento | Contenido |
|---|---|
| Rol | Claude Code: guía paso a paso, sin ver secretos |
| Objetivo | Ensayar que la base y Hasura se pueden reconstruir desde el repositorio (punto 5 del paquete final) y dejar la guía al día |
| Contexto | El manual ya aprobado por Katerin, según le conté; el push al final del día; las indicaciones del instructor, el 4 de diciembre |
| Datos o archivos | Las migraciones y los datos de prueba de `infra/hasura/`, la metadata, `apps/core-service/.env` y `docs/guia-desarrollo.md` |
| Restricciones | Claude Code no ve la cadena de conexión, el secreto ni el hash; al final, todo vuelve a la base de siempre |
| Formato de salida | El ensayo con sus resultados y los tropiezos agregados a la guía |
| Criterios de aceptación | Las tablas, las reglas y los datos esperados; la metadata consistente; ingresar en la web con la base nueva; la app de vuelta en la base de siempre |

**Comprobaciones y resultado:** la fila del 3 de diciembre en la sección 1: todo OK, con tres tropiezos que pasaron a la guía. Commit `86571cd`.

### Prompt 5 · las revisiones de código de la guía (4 de diciembre de 2026)

Después de la primera `/code-review` del commit de la guía (`86571cd`):

```text
Hagamos lo cambios ahora, solo quiero consultarte, si estas teniendo en cuenta que esta app que estamos desarrollando la estamos preparando para ser desplegada. Gracias
```

```text
Antes, quiero que hagas nuevamente el /code-review para asegurarnos que ajustamos todos los puntos pendientes. Gracias
```

```text
Si, hagamos una última en /code-review xhigh. Gracias
```

```text
Hagamos las dos cosas para estar más seguros. Gracias
```

Antes del commit, una pregunta sobre la deuda técnica, y el commit:

```text
Solo un punto antes, lo referente al backlog-futuro en la deuda técnica sobre el paquete principal de la web que mide 613 kB, debemos realizarlo o ya lo hicimos
```

```text
Si y haz el commit. Gracias
```

```text
Subamos todos los commits y el push lo hacemos al final del día. gracias
```

```text
Dejemoslos para el final del día. Gracias
```

| Elemento | Contenido |
|---|---|
| Rol | Claude Code: revisor y corrector de la guía de reconstrucción |
| Objetivo | Corregir lo que encontraron cuatro revisiones de código de la guía, la última con esfuerzo xhigh, teniendo en cuenta que la app se prepara para publicarse |
| Contexto | El ensayo del día anterior; la guía es la que servirá para montar la base de producción |
| Datos o archivos | `docs/guia-desarrollo.md`, las migraciones, la evidencia de sesión 7 y `docs/backlog-futuro.md` |
| Restricciones | Solo hechos comprobados; las consultas, probadas en un PostgreSQL temporal y aparte, borrado al terminar |
| Formato de salida | La guía corregida y las notas de esta evidencia |
| Criterios de aceptación | Cada punto de las revisiones resuelto; `npm run check` pasa |

**Comprobaciones y resultado:** las filas del 4 de diciembre en la sección 1. Commits `23016ea` y `1668daa`. El paquete principal de la web sigue sin dividir: se hará solo si el instructor pide publicar.

### Prompt 6 · el estado del proyecto (4 de diciembre de 2026)

Texto exacto enviado, en orden:

```text
Recuerdame por favor el cambio que hicimos en el código con respecto a lo referente que si abriamos o recargabamos la app sin el servidor la dirección cambia a la página de ingreso. gracias
```

```text
Dime como ves hasta ahora lo que llevamos desarrollado del proyecto conforme a lo que nos solicita el instructor y en que podemos seguir avanzando. Gracias
```

```text
Quiero que crees una carpeta en Asesor_Técnico que contenga un pdf relacionado al resumen que me didste, donde pueda ir revisando lo que hemos hecho y que nos falta. La idea es que lo vayamos actualizando cada vez que trabajemos en el proyecto, para que cada vez que quiera trabajar nuevamente en el proyceto, sepa que llevamos y nos hace falta. Qué piensas y que podemos mejorar de la idea que te dí. gracias
```

```text
Si, quiero también que le des el estilo del proyecto que le hemos venido dando a las evidencias entregadas. Gracias
```

```text
Si, me gustó gracias.
```

| Elemento | Contenido |
|---|---|
| Rol | Claude Code: quien resume el estado del proyecto |
| Objetivo | Recordarme el cambio de la app sin respuesta del servidor, decirme cómo vamos frente a la cartilla y crear un tablero en PDF que se actualice cada vez que trabajemos |
| Contexto | La cartilla del instructor, las evidencias y lo que falta antes del 17 de diciembre de 2026 |
| Datos o archivos | Las evidencias, el índice, el contexto, el backlog futuro y la herramienta de los PDF |
| Restricciones | El estilo de las evidencias entregadas; solo hechos comprobados |
| Formato de salida | `Asesor_Técnico/Estado_del_proyecto/` con el Markdown y su PDF; el paso de actualizarlo en la skill `cerrar-sesion` |
| Criterios de aceptación | El PDF revisado página por página; que me guste |

**Resultado:** la fila del 4 de diciembre en la sección 1.

### Prompt 7 · el orden del proyecto, en otra conversación (4 de diciembre de 2026)

Texto exacto enviado, en orden:

```text
Quiero organizar la carpeta asesor_técnico. Las sesiones están organizadas pero hay dos carpetas y un archivo que quiero ubicar. Recomiendame como hacerlo. Gracias
```

```text
Listo. Quiero que dejemos esta sesión para organizar lo relacionado al proyecto en local y en remoto. Quiero que definamos las reglas en el AGENTS.md o en los SKILLS.md que debamos crear, si consideras que sean necesarios. Qué piensas. Gracias
```

```text
Respuestas:
1. Si.
2. No tengo más copias. Incluyamoslo en el Time Machine, ese es el otro disco externo que tengo guardando todo cierto.
Gracias
```

```text
Creo que ya terminó. Revisa y me dices. Gracias
```

```text
Me aparece esta ventana, yo seleccione la unidad externa y el comenzó el poceso.
```

```text
Disculpa, sigamos
```

```text
Listo
```

| Elemento | Contenido |
|---|---|
| Rol | Claude Code: quien ordena el proyecto en local y en remoto |
| Objetivo | Ubicar lo que estaba suelto en `Asesor_Técnico` y definir las reglas de orden, en AGENTS.md o en las skills que hicieran falta |
| Contexto | `Asesor_Técnico` no está en GitHub; no tenía otra copia |
| Datos o archivos | `Asesor_Técnico`, AGENTS.md, las skills de `.claude/skills/` y la configuración de la rama `main` en GitHub |
| Restricciones | Sin borrar nada que sostenga una entrega; las reglas, sin historia |
| Formato de salida | Las reglas en AGENTS.md, la skill `cerrar-dia` y la protección de `main` |
| Criterios de aceptación | GitHub con las dos restricciones de `main`; `Asesor_Técnico` incluida en Time Machine, con una copia terminada |

**Resultado:** la fila del 4 de diciembre en la sección 1. Commit `0b73c73`.

### Prompt 8 · los nombres y correos de las cuentas de prueba en Neon (6 de diciembre de 2026)

Texto exacto enviado, en orden:

```text
Quiero consultarte si es posible que cambiemos el nombre de los dos titulares de las cuentas en la app por katerin e ivan. La idea es que sea más natural cuando se realicen las prueba, dado que me parece mejor que en la app aparezca, "Hola, katerin" y no "Hola, segunda titular de la cuenta". Qué piensas. Gracias
```

```text
Hagamoslo como me sugieres. Con referencia a las nombre me parece mejor que inicien en mayúsculas. Indicame el paso a paso en neon. Gracias
```

```text
Si, todo sale OK y katerin me indica que no hay problema. Gracias
```

```text
Veo que cambio solo el mensaje de bienvenida, pero al ingresar el correo siguen los mismo.
```

| Elemento | Contenido |
|---|---|
| Rol | Claude Code: quien revisa de dónde sale el saludo y prepara el SQL |
| Objetivo | Que la app diga «Hola, Katerin» y «Hola, Ivan», y que los correos para entrar lleven esos nombres |
| Contexto | El saludo muestra el nombre guardado en la base; las pruebas con Katerin |
| Datos o archivos | La tabla `usuarios` de Neon (rama production, base neondb); `PaginaFlota.tsx` |
| Restricciones | Sin secretos por el chat; yo ejecuto el SQL; correos ficticios del dominio `.test`, porque quedan escritos en el repositorio público; sin tocar el código, las pruebas ni los scripts de datos |
| Formato de salida | El SQL en el portapapeles y el paso a paso en Neon |
| Criterios de aceptación | La consulta del final con los nombres y correos nuevos; entrar con cada cuenta |

**Resultado:** las filas del 6 de diciembre en la sección 1: todo OK, según mi prueba.

### Prompt 9 · los tamaños del detalle en el celular (6 de diciembre de 2026)

Texto exacto enviado:

```text
Ya quuedó bien, quiero que analices los tamaños de ciertos textos en la app en la versión movil, siento que están muy grandes. Un ejemplo es cuando ingreso a un taxi, veo la imagen del taxi pequeña y el número de la placa grande. Otro es que en esa misma ubicación veo que en la parte de registros los numeros en ingresos gastos y docuemtnos tambien son un poco grandes, np quiero que los reduzcas mucho, pero si que haya una armonia en cuento al tamaño. Qué me dices. Gracias.
```

Claude Code me mostró la maqueta con la versión de hoy y las opciones A y B. Escogí una mezcla:

```text
Me gustaría así:
Placa: 24px
Taxi: 170px
Número de <Registros>: 22px
Cómo lo ves
Gracias
```

| Elemento | Contenido |
|---|---|
| Rol | Claude Code: quien mide, hace la maqueta y aplica el cambio |
| Objetivo | Armonía en el detalle del vehículo en el celular: el carro más grande, la placa y los números de «Registros» más pequeños, sin reducirlos mucho |
| Contexto | La identidad «Bitácora de ruta» y la escala de la letra Saira del tema |
| Datos o archivos | `Placa.tsx`, `Bahia.tsx`, `PaginaVehiculo.tsx`, `TotalesDelMes.tsx` y `theme/theme.ts` |
| Restricciones | Maqueta antes de tocar el código; solo por debajo de 600 px; sin tocar el tema global |
| Formato de salida | Maqueta en Vista Previa, el cambio, sus capturas y sus notas |
| Criterios de aceptación | Los tamaños medidos en Chrome; nada se sale a 320 px; las pruebas pasan |

**Comprobaciones y resultado:** las filas del 6 de diciembre en la sección 1 (capturas 07 y 08).

### Prompt 10 · los carros de «Mis vehículos», su nitidez y los conteos centrados (6 de diciembre de 2026)

Texto exacto enviado, en orden:

```text
Me gustó, quiero que mejoremos el tamaños de los vehículos en la pantalla "Mis vehículos". Quiero que sean más grandes. Haz la maqueta con varios tamaños para que escojamos uno. También me gustaria ver como se ven los números de "Vehículos activos, taxis y particulares" centrados. Gracias
```

El permiso del modo automático no dejó a Claude Code detener mis servidores. Le pedí:

```text
Listo, actualiza la skill para que pudas tener permiso de detener los servidores cuando los necesites. Gracias
```

Con la maqueta de 138, 160, 180 y 200 px:

```text
Haz la maqueta con estas medidas que te paso:
Carro: 145 px
Alto de espacio: 112px
Quiero que incluyas en la maqueta estas medidas que te doy, incluyela junto a la primera. Gracias
```

```text
Ahora cambia la que te di por: 155/112
Gracias
```

```text
Si esa me gustó, y los número centrados. Apliquemoslo para verlo en la web. Quiero pedirte si es posible que no se pierda tanta caldiad en la imagen. Gracias
```

| Elemento | Contenido |
|---|---|
| Rol | Claude Code: quien hace la maqueta, aplica el cambio y configura el permiso |
| Objetivo | Carros más grandes en las tarjetas, sin perder nitidez, y los números de los conteos centrados |
| Contexto | Las imágenes de los carros solo existían a 138 y 276 px; mis servidores ocupaban los puertos de las pruebas |
| Datos o archivos | `Bahia.tsx`, `PaginaFlota.tsx`, `assets/marca/imagenes.ts`, las imágenes sin fondo de `Asesor_Técnico/Sesión_11/imagenes-ia/` y `.claude/settings.local.json` |
| Restricciones | El permiso, solo para detener los servidores de este proyecto; las imágenes, con el mismo ajuste de las anteriores; sin dependencias nuevas |
| Formato de salida | Maquetas en Vista Previa, el cambio, sus capturas y sus notas |
| Criterios de aceptación | El navegador elige la versión de la imagen que alcanza en cada densidad; los números a la misma altura; las pruebas pasan |

**Comprobaciones y resultado:** las filas del 6 de diciembre en la sección 1 (capturas 09 y 10).

### Prompt 11 · los conteos en una línea y el ingreso centrado (6 de diciembre de 2026)

Texto exacto enviado, en orden:

```text
Me gustó, quiero que en "mis vehículos" le demos más espacio a "Vehículos activos" para que la "s" no haga bajar la palabra "activos" y quede visualmente más homogeneo. En la página principal también veo que la frase "Ingresa a tu cuenta" tiene mucho tamaño en relación al título. Pienso tambien que podemos darle más espacio vación en la parte superior del título, como centrar más el login en movil. Qué me dices de estos cambios. Gracias
```

```text
Me gustó:
1. Vehículos activos: C todo en una línea
2. Ingresa a tu cuenta: 20 px
3. Más espacio: quiero que se vea centrado en cualquier telefono que escoja. Me gustó la D: 20px, centrado.
Gracias
```

```text
Disculpa, se me escapó el tema del teclado, que todo me mueve cierto. gracias
```

| Elemento | Contenido |
|---|---|
| Rol | Claude Code: quien hace la maqueta, mide y aplica el cambio |
| Objetivo | «Vehículos activos» en una línea, «Ingresa a tu cuenta» más pequeño frente al nombre de la app y el ingreso centrado en el celular |
| Contexto | La regla de la sesión 17: en el celular, la casilla del correo en la mitad de arriba, que el teclado no tapa |
| Datos o archivos | `PaginaFlota.tsx`, `PaginaIngreso.tsx` y `components/layout/PantallaBienvenida.tsx` |
| Restricciones | Maqueta antes de tocar el código; medir dónde queda la casilla del correo; ninguna palabra partida a mitad |
| Formato de salida | Maqueta en Vista Previa, el cambio, sus capturas y sus notas |
| Criterios de aceptación | Las tres etiquetas en una línea desde 360 px; el ingreso centrado; desde 600 px todo igual; las pruebas pasan |

**Comprobaciones y resultado:** las filas del 6 de diciembre en la sección 1 (capturas 11 a 14).

### Prompt 12 · el recuadro del carro en el detalle (6 de diciembre de 2026)

Texto exacto enviado, en orden:

```text
Solo quiero cambiar algo más, cuando ingreso a un vehículo, la imagen del vehículo siento que tiene mucho espacio arriba en el cuadro en el que está metido. Haz la maqueta con varias ejemplo reduciendo ese espacio. gracias
```

```text
Si, coincido contigo la B en los dos. gracias
```

| Elemento | Contenido |
|---|---|
| Rol | Claude Code: quien hace la maqueta, mide y aplica el cambio |
| Objetivo | Menos espacio vacío arriba del carro en el recuadro del detalle |
| Contexto | El carro apoyado abajo, a 13 px del borde, en un recuadro de 140 px (celular) y 120 px (escritorio) |
| Datos o archivos | `Bahia.tsx` |
| Restricciones | Maqueta antes de tocar el código; el carro no cambia de tamaño |
| Formato de salida | Maqueta con el taxi y un particular, el cambio, sus capturas y sus notas |
| Criterios de aceptación | El espacio de arriba medido; el letrero del taxi sin tocar el borde; las pruebas pasan |

**Comprobaciones y resultado:** las filas del 6 de diciembre en la sección 1 (capturas 15 y 16).

### Prompt 13 · los tamaños de escritorio y el total del mes (6 de diciembre de 2026)

Texto exacto enviado, en orden:

```text
Super, me gustó como quedó. Ahora vamos a mejorar la parte de escritorio. 
- En "mis vehículos" veo que en "Vevículos activos, taxis y particulares" los número están demasiado grandes.
- Cuando ingreso a un vehículo la placa esta grande, podemos reducirla un poco, el tamaño del vehículo lo podemos ampliar  y los números de "Ingresos, gastos y documentos" están muy grandes. 
Que me dices. Gracias
```

```text
1. "Vehículos activos": B
2. Detalle del vehículo: B
Esto lo podemos aplicar a las otras ventanas que tengan tamaños similarres, qué piensas. Gracias
```

```text
Si a las dos cosas que me sugieres. Graicas
```

```text
La B, como me recomiendas.
```

| Elemento | Contenido |
|---|---|
| Rol | Claude Code: quien hace las maquetas, revisa los demás tamaños grandes y aplica los cambios |
| Objetivo | En escritorio, los conteos, la placa y los números de «Registros» más pequeños y el carro del detalle más grande; lo mismo en las pantallas con tamaños parecidos |
| Contexto | Los ajustes del celular de los prompts 9 a 12 |
| Datos o archivos | `PaginaFlota.tsx`, `Placa.tsx`, `Bahia.tsx`, `PaginaVehiculo.tsx`, `ResumenDelMes.tsx`, `assets/marca/imagenes.ts` y `docs/guia-desarrollo.md` |
| Restricciones | Maqueta antes de cada cambio; retirar lo que no se usa solo después de avisar |
| Formato de salida | Maquetas en Vista Previa, los cambios, sus capturas y sus notas |
| Criterios de aceptación | Los tamaños medidos a 1280 y 768 px sin desborde; el celular igual; las pruebas pasan |

**Comprobaciones y resultado:** las filas del 6 de diciembre en la sección 1 (capturas 17 a 22). Las imágenes de 138 px se retiraron.

### El commit, el cierre del día y el cierre de la sesión (6 de diciembre de 2026)

Texto exacto enviado:

```text
Si, me gustó como quedó. Hagamos el commit. Gracias
```

Claude Code hizo un solo commit, `9af5755`, porque los cambios de tamaño se cruzaban en los mismos archivos. Después escribí:

```text
Listo, sigamos con cerrar-dia. gracias
```

En el cuadro de opciones sobre el push escogí «Sí, haz el push (Recomendado)». Al final escribí:

```text
Listo, hagamos el cierre de sesión. Gracias
```

En el cuadro de opciones sobre `npm audit` escogí «Actualizarla ahora (Recomendado)»; no se pudo, por lo que explica la sección 1.

Claude Code siguió `.claude/skills/cerrar-dia/SKILL.md` y `.claude/skills/cerrar-sesion/SKILL.md`: las comprobaciones (sección 3), los prompts redactados a partir de mis mensajes, los documentos al día y el PDF de esta evidencia.

### Prompt 14 · la revisión de código de los tamaños (7 de diciembre de 2026)

Texto exacto enviado, en orden:

```text
/code-review xhigh
```

```text
Si, para el punto tres, cambia de 24px a 30px para títulos de Ingresos, Gastos y Documentos la placa. Si puedes realizar la maqueta para ver como se ven antes de aplicarlo seria mejor. Para lo demás hagamos lo que recomiendas. Gracias
```

```text
No, dejemos el tamaño como estaba. Gracias
```

| Elemento | Contenido |
|---|---|
| Rol | Claude Code: quien revisa el código, hace la maqueta y aplica las correcciones |
| Objetivo | Corregir lo que encontró la revisión de los tamaños y decidir, con una maqueta, el tamaño de la placa de los títulos |
| Contexto | La sesión cerrada en su versión 1.0 y los cambios de tamaño del commit `9af5755` |
| Datos o archivos | `Bahia.tsx`, `Placa.tsx`, `PaginaFlota.tsx`, `PaginaVehiculo.tsx`, `PaginaIngreso.tsx`, `PantallaBienvenida.tsx`, esta evidencia, el contexto y la evidencia de sesión 10 |
| Restricciones | Maqueta antes de cambiar la placa; las evidencias anteriores no se reescriben, solo se les agrega una nota; un solo commit `fix` con el código y sus notas |
| Formato de salida | La maqueta en Vista Previa, las correcciones, sus capturas y la versión 1.1 de esta evidencia |
| Criterios de aceptación | Las líneas de la bahía no cruzan el carro; «Particulares» no se parte con letra grande en los anchos donde cabe; los tamaños medidos en Chrome; las pruebas pasan |

**Comprobaciones y resultado:** las filas del 7 de diciembre en la sección 1 (capturas 23 y 24). La placa de los títulos se quedó en 24 px.

### Prompt 15 · la validación de la otra revisión de código (7 de diciembre de 2026)

Texto exacto enviado, en orden. Con el primer mensaje pegué el prompt de otro agente revisor, que va completo debajo de él.

```text
Antes quiero que valides de las sugerencias que nos hace el agente revisor que podemos aplicar. Gracias
```

````text
Actúa como revisor de código senior de VehicleControlApp Web. Antes de empezar, lee `AGENTS.md` y respeta sus reglas.

## Objetivo

Evaluar los hallazgos de una revisión de código previa, confirmar cuáles son reales en el commit actual y proponer cuáles conviene aplicar antes de la entrega del SENA. En este paso no debes implementar nada: solo verificar, clasificar y proponer un plan para que Ivan decida.

## Contexto

- Repositorio: VehicleControlApp Web, monorepo con `apps/web-app` (React 19, TypeScript, Vite 8, Material UI 9) y `apps/core-service` (NestJS 12, TypeScript 6).
- Commit revisado: `ef16775 docs: cerrar la sesión 20 en su versión 1.0`.
- `git status` estaba limpio al hacer la revisión.
- La revisión concluyó que no hay fallas críticas ni altas. El proyecto está sólido en sesión, seguridad, integridad de datos, accesibilidad y documentación.
- La aplicación no está publicada: todo se probó en desarrollo local.
- Comprobaciones que pasaron en la revisión: `npm run check` (228 pruebas), `npm run test:e2e` (71 pruebas), `npm run build` y `npm run test:navegador` (1 recorrido).
- No reabras como hallazgos nuevos la deuda ya documentada: recarga doble de sesión, ícono en Safari, mover `EstadoDeCarga` y `useDatosRemotos` fuera de `features/vehiculos/`, almacenamiento de archivos, resumen mensual y registro automático del ahorro para la prima.

## Hallazgos que debes verificar

### 1. Media — Falta el límite superior del valor en el ingreso

- Archivo: `apps/core-service/src/vehiculos/dto/crear-ingreso.dto.ts:11-13`.
- `valor` tiene `@IsInt` y `@Min(0)`, pero no `@Max(2_147_483_647)`.
- La columna `ingresos.valor` es `integer` de PostgreSQL.
- Un valor como `3_000_000_000` pasa el DTO y falla en la base; el error de Hasura se traduce como 503 en `apps/core-service/src/common/errores.filter.ts:63`, no como un 400 con mensaje de campo.
- `ActualizarIngresoDto` hereda el mismo hueco.
- La web-app sí lo bloquea en `apps/web-app/src/features/ingresos/ingreso-formulario.ts:69`, pero el API queda inconsistente.
- Gastos y vehículos sí tienen `@Max`: `crear-gasto.dto.ts:17` y `crear-vehiculo.dto.ts:71`.
- Evidencia de la revisión: `CrearIngresoDto` aceptó `3_000_000_000` al validarlo directamente con `class-validator`.

### 2. Baja — Fechas no estrictas en ingresos y gastos

- Archivos: `apps/core-service/src/vehiculos/dto/crear-ingreso.dto.ts:8`, `crear-gasto.dto.ts:12` y `apps/core-service/src/common/fechas.ts:17-22`.
- `@IsDateString({})` acepta una fecha calendario inválida como `2026-02-31` y también una marca de tiempo como `2026-12-07T23:00:00Z`.
- `revisarFechaNoFutura` compara cadenas, así que el resultado depende del formato recibido.
- Si llega `2026-02-31`, PostgreSQL la rechaza y el cliente recibe un 503 genérico.
- Documentos ya lo resuelve bien: `crear-documento.dto.ts:24-25` exige `@Matches(/^\d{4}-\d{2}-\d{2}$/)` y `@IsDateString({ strict: true })`.
- Evidencia de la revisión: el DTO de ingreso aceptó `2026-02-31`; el DTO de documento lo rechazó.

### 3. Baja — El frontend no tiene pruebas unitarias

- La web-app solo tiene un recorrido de Playwright: `apps/web-app/e2e/recorrido.spec.ts:6`.
- No hay pruebas de los validadores de formularios, de `AccesoProvider`, del cliente API ni de los cálculos de fechas y totales.
- `apps/web-app/package.json` no tiene script `test`; solo `test:navegador`.
- Los e2e de core-service cubren las reglas del servidor, pero un cambio futuro en el frontend puede romper algo sin que el CI lo note.

### 4. Baja — `npm run check` no revisa los tipos de la web

- `apps/web-app/package.json:10` define `typecheck` solo para `e2e/tsconfig.json`.
- Los tipos de `src` se revisan en `npm run build` con `tsc -b`, no en la comprobación rápida.
- La guía de desarrollo lo explica, así que puede ser una decisión consciente de velocidad; evalúa si vale la pena cambiarla.

### 5. Baja — Configuración de publicación fija

- `apps/core-service/src/configure-app.ts:6,12,18` fija el origen `http://localhost:5173` y el CORS.
- `apps/core-service/src/main.ts:17` fija el puerto 3000.
- Es correcto para desarrollo local y está documentado. No es un defecto de la entrega actual; solo importa si se publica.

### 6. Observaciones menores

- El build de Vite avisa de un chunk principal de 600 kB.
- `npm audit` reporta 2 vulnerabilidades bajas, solo en desarrollo, por `@nestjs/cli` → `minimatch`; en producción hay 0.
- No hay `ErrorBoundary`: un error de render no controlado dejaría la pantalla en blanco.
- Las reglas de validación están duplicadas entre cliente y servidor de forma deliberada y comentada; no lo cambies sin motivo.
- `docs/` ocupa 54 MB y `.git` 51 MB, con capturas PNG antiguas de más de 300 kB. La regla permite conservar las antiguas; solo conviene vigilar el crecimiento.

## Qué debes hacer

1. Comprobar que el repositorio sigue en `ef16775` y que `git status` está limpio. Si cambió, dilo y adapta el análisis.
2. Leer el código señalado y verificar cada hallazgo. No lo aceptes por lo que dice este prompt: confírmalo, descártalo o márcalo como parcial, con archivo y línea.
3. Clasificar cada punto como defecto, inconsistencia, mejora o falso positivo.
4. Estimar esfuerzo (bajo/medio/alto), riesgo de romper algo y si entra en el alcance de la primera versión.
5. Recomendar: aplicar ahora, aplicar después de entregar o no aplicar.
6. Para lo que recomiendes aplicar ahora, escribir el plan mínimo: archivos, cambio concreto, pruebas que se añaden o ajustan y comando de verificación.
7. Si un hallazgo no se confirma, dilo con la evidencia y no propongas arreglarlo.
8. Si necesitas una decisión de Ivan, haz solo las preguntas imprescindibles y marca el resto como pendiente.

## Restricciones

- No modifiques archivos, no hagas commits y no hagas push en este paso.
- No toques el prototipo de la sesión 3 ni su CSS.
- No cambies la arquitectura, la sesión ni la organización de carpetas para atender estos puntos.
- No inventes usuarios, fechas, resultados de pruebas ni decisiones.
- Mantén el alcance de la primera versión y las reglas de `AGENTS.md`.
- Puedes ejecutar comandos de solo lectura y las pruebas existentes; no generes archivos versionados.
- Responde en español, con lenguaje sencillo y sin relleno.

## Formato de salida

### 1. Veredicto de triaje
Dos o tres líneas: qué está confirmado, qué no y qué prioridad tiene.

### 2. Tabla de hallazgos

| # | Hallazgo | ¿Confirmado? | Tipo | Severidad | Esfuerzo | Riesgo | Recomendación | Motivo |
|---|---|---|---|---|---|---|---|---|

Usa como recomendación una de estas: **Aplicar ahora**, **Aplicar después**, **No aplicar**.

### 3. Plan mínimo de lo que recomiendes aplicar ahora
Para cada punto: archivos, cambio exacto, pruebas y verificación. Sin escribir el código completo; solo el plan.

### 4. Orden propuesto
Si hay varios cambios, el orden de commits y si conviene agruparlos o separarlos, según `AGENTS.md`.

### 5. Decisiones que necesito de Ivan
Solo las preguntas reales, con las opciones y tu recomendación.

### 6. Lo que no haría ahora y por qué
Incluye los falsos positivos y las observaciones que no justifican un cambio antes de la entrega.

## Criterios de aceptación

- Cada hallazgo queda marcado como confirmado, no confirmado o parcial, con archivo y línea.
- Cada recomendación distingue defecto, consistencia y mejora.
- No se propone ninguna refactorización grande ni cambio de alcance.
- No se modificó ningún archivo, no se hizo commit y no se hizo push.
- El análisis es verificable con el código actual, no con suposiciones.
````

```text
Listo, hagamos lo que me recomiendas. Gracias
```

| Elemento | Contenido |
|---|---|
| Rol | Claude Code: revisor que verifica los hallazgos de otro agente y, después, aplica lo aprobado |
| Objetivo | Confirmar en el código los seis puntos de la otra revisión, recomendar qué aplicar antes de la entrega y aplicarlo |
| Contexto | La revisión decía que no había fallas críticas ni altas. La app no está publicada; la deuda ya documentada no se reabre |
| Datos o archivos | Los DTO de ingresos, gastos, documentos y vehículos, `common/fechas.ts`, `common/ids.ts`, `errores.filter.ts`, las e2e, `apps/web-app/package.json`, la guía de desarrollo, la API y el backlog futuro |
| Restricciones | En el primer paso, sin cambiar archivos ni hacer commits; sin refactorizaciones grandes ni cambios de alcance; un commit `fix` y uno `chore`, según AGENTS.md |
| Formato de salida | Veredicto, tabla de hallazgos, plan mínimo, orden de commits, decisiones y lo que no se hace ahora; después, los cambios con sus pruebas y notas |
| Criterios de aceptación | Cada punto confirmado con archivo y línea; core-service responde 400 con el campo marcado para un valor o una fecha que la base no acepta; `npm run check` revisa los tipos de la web; las pruebas pasan |

**Comprobaciones y resultado:** las tres últimas filas del 7 de diciembre en la sección 1. Los seis puntos se confirmaron. Se aplicaron el 1, el 2 y el 4; las pruebas de la web y el aviso cuando una pantalla falla pasaron a los pendientes; A12, A13, el paquete de 614 kB y `npm audit` ya estaban anotados.

## 5. Pendientes y próximo paso

| Pendiente | Responsable | Fecha |
|---|---|---|
| Las indicaciones del instructor: dónde y cómo publicar, la prueba cruzada si trabajo solo, el dossier y la presentación | Instructor | Por definir |
| Publicar la app (semana 11), con A12, A13 y la división del paquete de la web | Ivan, con Claude Code | Por definir, después de las indicaciones del instructor |
| Segunda prueba con Katerin, desde la dirección publicada, y el video | Ivan | Por definir |
| Fotos del manual en vista de celular; las actuales tienen los tamaños de antes del 6 de diciembre | Ivan, con Claude Code | Por definir, después de publicar |
| Dossier, presentación, caso rechazado y etiqueta final (semana 12) | Ivan, con Claude Code | Antes del 17 de diciembre de 2026 |
| Probar en un celular real que el navegador sube la casilla del correo al tocarla en el ingreso | Ivan | Por definir |
| Pruebas unitarias de la web, empezando por los validadores de los formularios | Ivan, con Claude Code | Después de entregar el proyecto en el SENA; fecha por definir |
| Un aviso cuando una pantalla falla, en vez de dejar la app en blanco | Ivan, con Claude Code | Con la publicación; fecha por definir |
| `minimatch` 11.0.9 en `@nestjs/cli` (2 vulnerabilidades bajas, solo en la herramienta de desarrollo) | Claude Code, con Ivan | Cuando salga una versión de `@nestjs/cli` que lo actualice; fecha por definir |
| Cómo pasar los registros de la base de siempre a una base nueva, si se reemplaza (guía de desarrollo) | Ivan, con Claude Code | Por definir |
| Desde cuándo aplica un cambio de la cuota del taxi | Ivan, con Katerin | Después de entregar el proyecto en el SENA; fecha por definir |
| A5 y el límite de la recarga doble, el ícono en Safari y sacar `EstadoDeCarga` y `useDatosRemotos` de `features/vehiculos/` | Claude Code, con Ivan | Después de entregar el proyecto en el SENA; fecha por definir |

**Nota posterior (7 de diciembre de 2026).** Con la nueva fecha de entrega, en la [sesión 21](evidencia-sesion-21-pendientes-antes-de-la-entrega.md) se resolvieron la recarga doble (A5), probada también con Neon, el orden de `EstadoDeCarga` y `useDatosRemotos`, el aviso cuando una pantalla falla y las pruebas unitarias de los formularios de la web. El ícono en Safari quedó como límite conocido.

## Fuentes

- La cartilla del instructor: semana 12 y anexo C (el paquete final y el manual breve de uso).
- [Manual de uso](manual-de-uso.md), [backlog futuro](backlog-futuro.md) y [requerimientos y modelo de datos](requerimientos-y-modelo.md).
- [Guía de desarrollo](guia-desarrollo.md): la reconstrucción de la base y Hasura, las imágenes de los carros y la revisión del orden del repositorio.
- [API de core-service](api-core-service.md): volver a activar un vehículo.
- [Evidencia de sesión 17](evidencia-sesion-17-mejoras-visuales.md): la regla del teclado en el ingreso y los tamaños anteriores.
- [Evidencia de sesión 19](evidencia-sesion-19-pruebas-ci.md): las pruebas y la revisión automática.

## Historial de versiones

| Versión | Fecha | Cambios |
|---|---|---|
| 0.1 | 3 de diciembre de 2026 | Apertura: mis decisiones sobre el manual y el registro de mis mensajes. |
| 1.0 | 6 de diciembre de 2026 | Cierre: lo que se sumó a la sesión y mis decisiones del 6 de diciembre, las capturas de cada cambio, las pruebas del cierre, los prompts redactados completos, los pendientes y las fuentes. |
| 1.1 | 7 de diciembre de 2026 | Las correcciones de la revisión de código: las líneas de la bahía, los conteos y los tamaños del tema, con las capturas 23 y 24; mi decisión de dejar la placa de los títulos en 24 px; el commit `86571cd` en el prompt 4; la regla retirada de la sesión 17; la casilla del correo como pendiente de probar en un celular real; y el prompt 14. La validación de la otra revisión de código: el valor máximo y las fechas estrictas en ingresos y gastos, los tipos de la web en `npm run check`, dos pendientes nuevos y el prompt 15. |
