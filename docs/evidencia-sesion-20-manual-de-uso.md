# Evidencia de sesión 20: manual de uso

| Proyecto | Integrantes y versión |
|---|---|
| VehicleControlApp Web · DazaDev | Ivan Dario Madrid Daza, trabajo individual. Versión 0.1 del 3 de diciembre de 2026. |

**Por qué hago este trabajo.** El anexo C de la cartilla pide, en el paquete final de la semana 12, un «Manual breve de uso». El 3 de diciembre de 2026, después de cerrar la [sesión 19](evidencia-sesion-19-pruebas-ci.md), decidí empezar por el manual para Katerin. El guion de la presentación, el caso rechazado y el dossier esperan las indicaciones del instructor en la clase de ese día.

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

## Historial de versiones

| Versión | Fecha | Cambios |
|---|---|---|
| 0.1 | 3 de diciembre de 2026 | Apertura: mis decisiones sobre el manual y el registro de mis mensajes. |
