# Evidencia de sesión 20: manual de uso

| Proyecto | Integrantes y versión |
|---|---|
| VehicleControlApp Web · DazaDev | Ivan Dario Madrid Daza, trabajo individual. Versión 0.1 del 3 de diciembre de 2026. |

**Por qué hago este trabajo.** El anexo C de la cartilla pide, en el paquete final de la semana 12, un «Manual breve de uso». El 3 de diciembre de 2026, después de cerrar la [sesión 19](evidencia-sesion-19-pruebas-ci.md), decidí empezar por el manual para Katerin. El guion de la presentación, el caso rechazado y el dossier esperan las indicaciones del instructor: primero creí que eran en la clase de ese día, y son el 4 de diciembre de 2026.

**Mis decisiones del 3 de diciembre de 2026**, después de la propuesta de Claude Code:
- Un manual corto, en lenguaje sencillo y claro, solo con lo importante y solo con lo que la primera versión hace hoy.
- Mientras la app no esté publicada, el manual dice que la dirección se la doy cuando lo esté.
- Pocas fotos, solo en las partes que pueden costar más. Primero en vista de escritorio, para presentárselo así a Katerin; si lo aprueba, después las hacemos en vista de celular.
- Un estilo parecido al de la app («Bitácora de ruta»), con una página de muestra para aprobar antes del manual completo.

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

## 2. Registro de prompts

Mensajes exactos, para redactar los prompts completos al cerrar la sesión.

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

Después de la propuesta de Claude Code de revisar el paquete final contra la cartilla:

```text
Si por faqvor. gracias
```

```text
Si, empecemos por lo que recomiendas. Gracias
```

```text
Si hagamos el commit. Quiero consultarte si crees conveniente que relicemos lo referente a una decisiones por definir como volver a activiar un vheículo desactivado, desde cuando aplicar un cambio de la cuota del taxi y la segunda prueba de la app con katerin. Gracias
```

```text
Respuestas:
1. Yo le he estado mostrando los cambios que hemos realizado y ella ha estado usando la app y aprueba lo que hemos hecho.
2. Ella quiere dejar la posibilidad de registrar días atrasados, pero este tema lo podemos dejar para después del 17 de diciembre.
3. Ella dice que si, me expone el caso que suceda que el vehículo esta en taller por reparación de motor o de otro componente critico, en ese caso deja varios días de laborar, lo desactivaria y volveria a activar cuando esté reparado. 
Gracias
```

```text
Si, gracias
```

```text
Listo, lo probé, todo OK. Gracias
```

```text
Repuestas:
1. EL push hagamos al final para subir todo. 
2. EL manual ya se le presentó a katerin y lo aprobó.
3. Ayudame a realizar este punto paso a paso. 
4. Las instrucciones del instructor son para el día de mañana. Me confundí y pense que era hoy. 
Gracias
```

Durante el ensayo de reconstrucción (además de capturas de Neon y Hasura Cloud y la lista de reglas copiada del editor SQL):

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

Al día siguiente, después de la revisión de código del commit de la guía (seis puntos, uno importante: la comprobación del hash daba una falsa alarma en la segunda cuenta):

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

Mensajes de la conversación sobre el orden del proyecto:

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

## Historial de versiones

| Versión | Fecha | Cambios |
|---|---|---|
| 0.1 | 3 de diciembre de 2026 | Apertura: mis decisiones sobre el manual y el registro de mis mensajes. |
