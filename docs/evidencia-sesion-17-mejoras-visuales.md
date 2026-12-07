# Evidencia de sesión 17: mejoras visuales

| Proyecto | Integrantes y versión |
|---|---|
| VehicleControlApp Web · DazaDev | Ivan Dario Madrid Daza, trabajo individual. Versión 1.0 del 30 de noviembre de 2026. Cerrada el 30 de noviembre de 2026. |

**Por qué hago este trabajo.** Al probar el estilo «Bitácora de ruta» de la [sesión 14](evidencia-sesion-14-bitacora-de-ruta.md) vi cosas visuales que mejorar y las dejé para más adelante. El 29 de noviembre de 2026, con la primera versión completa en desarrollo local desde la [sesión 16](evidencia-sesion-16-documentos.md), decidí abrir esta sesión para trabajar la parte visual hasta sentirme a gusto con ella.

Empiezo por «Mis vehículos», la pantalla 08 de la [evidencia de sesión 3](evidencia-sesion-3-diseno-pantallas.md). En escritorio, la franja de conteos ocupa todo el ancho para mostrar tres números, y los próximos vencimientos dejan vacía más de la mitad de su tarjeta. Sentí que se perdía mucho espacio.

**Mis decisiones del 29 de noviembre de 2026**, después de ver la maqueta (sección 2):
- **Conteos al lado de los vencimientos:** desde 900 px de ancho, los conteos van en una columna a la izquierda, uno debajo del otro, con el nombre a la izquierda y el número a la derecha. Los próximos vencimientos ocupan el resto del ancho.
- **El mismo alto:** las dos tarjetas tienen siempre el mismo alto, para que se vea más uniforme.
- **«Vehículos activos»:** el primer conteo dice «Vehículos activos» (o «Vehículo activo», si hay uno). Así explica que no cuenta los desactivados, y se quita la frase «Los conteos no incluyen los vehículos desactivados.».
- **En el celular, la opción A:** los conteos siguen en una franja de tres columnas, como hoy. «Vehículos activos» baja a dos líneas, pero los tres números quedan a la misma altura, alineados abajo.

Después seguí con la pantalla de ingreso y con la letra. **Mis decisiones del 29 de noviembre de 2026**, después de ver sus maquetas (secciones 3 y 4):
- **Pantalla de ingreso, puntos 1 a 5 de la lista de ajustes:**
  - los dos carros separados, en el mismo sentido y con su sombra, sobre una vía que se desvanece a los lados y abajo; también en «Cargando tu sesión», que usa el mismo fondo;
  - el botón de modo claro u oscuro sin borde, con fondo crema y sombra suave, solo en el ingreso;
  - la tarjeta sin la línea punteada del tiquete, con un borde tenue y sombra suave, solo en el ingreso;
  - el aviso informativo con fondo gris azulado, en toda la app;
  - las casillas con esquinas de 12 px y un anillo de tinta al tener el foco, en toda la app;
  - sin asteriscos solo en el ingreso, donde los dos campos son obligatorios.
- **Lo que no va:**
  - el enlace «¿Olvidaste tu contraseña?», porque la recuperación es de una fase posterior y no llevaría a ninguna parte;
  - el pie «Versión 1.0.0 | Términos y Privacidad», porque no existen términos ni política de privacidad y la versión no está definida;
  - el botón «Ingresar» con degradado: queda amarillo liso, como hoy.
- **La letra Saira (opción E) en toda la web-app,** en lugar de Barlow, que había escogido en la [sesión 11](evidencia-sesion-11-identidad-visual.md).
- **«Registros» en letra normal por debajo de 900 px (opción A):** con Saira, «DOCUMENTOS» en mayúscula se partía a mitad de palabra en el detalle del vehículo (sección 7, prompt 3).
- **La vía del modo oscuro con el tono D, `#636B78`:** con `#262B34` casi no se distinguía del fondo (sección 5). En la primera ronda Claude Code recomendó el B, `#434A56`, y escogí el C, `#525A67`; al verlo seguía muy oscuro, así que pedí una segunda ronda y escogí el D, que Claude Code recomendó. El modo claro no cambia.
- **Más separación en el ingreso, sin agrandar nada (separación moderada):** los carros, más lejos de la frase «Organiza la información de tus vehículos en un solo lugar.», y la tarjeta «Ingresa a tu cuenta», separada de la vía en lugar de montarse sobre ella (sección 5). No quise la versión con todo más grande.
- **Más espacio, un mapa de fondo y mi firma al pie (opción 5, 30 de noviembre):** el espacio de la pantalla de bienvenida crece con la altura de la pantalla y el conjunto se centra de arriba abajo; debajo de la vía, un mapa de curvas de nivel muy tenue; y al pie, la firma de mi proyecto Artify adaptada a este, en la letra Saira (sección 5). El celular conserva el espacio de hoy. No quise la animación de los carros entrando por la vía: me pareció genérica, sin un impacto único. En su lugar escogí que, al abrir la página, las curvas del mapa se dibujen poco a poco desde cada cima hacia afuera (opción B de la maqueta de animaciones). La firma dice «DazaDev».
- **El ícono en modo oscuro con un borde fino, también en la pestaña (opciones 2 y 4, 30 de noviembre):** en modo oscuro, el cuadro de tinta del ícono B lleva alrededor un borde fino gris, el mismo de las casillas en ese modo, para que no se pierda en el fondo. El mismo archivo del ícono trae esa versión, así que la pestaña del navegador también la muestra cuando el navegador o el sistema están en oscuro (sección 5). En modo claro no cambia. No quise el cuadro gris de la opción 3.
- **El ingreso centrado con la firma junto a la tarjeta (opción 2, 30 de noviembre):** en pantallas altas, como mi monitor ultrapanorámico, la firma quedaba sola al fondo y arriba sobraba espacio. Ahora la firma va justo debajo de la tarjeta, y el espacio que sobra se reparte con un poco menos arriba que abajo (40 % y 60 %), para que el conjunto quede un poco por encima del centro (sección 5). En pantallas de 800 px de alto o menos y en el celular no cambia.
- **El nombre más grande y los espacios de arriba (30 de noviembre):** «Control Vehicular» mide 40 px desde 600 px (antes 30), 28 px en el celular desde 360 px y 24 px en pantallas más angostas, donde más grande lo taparía el botón de modo. Desde 600 px, la distancia de la vía a la tarjeta es la mitad y la otra mitad pasó al espacio entre la tarjeta y la firma; y la frase va 6 px más abajo del nombre, 6 px que se quitaron entre la frase y los carros (sección 5). En el celular, los espacios siguen como antes.
- **Los arreglos de la revisión de código (opciones A y B, 30 de noviembre):** una casilla con error y con foco lleva por fuera de su borde rojo un contorno de tinta, para que se vea dónde está el foco; y el corazón de la firma, en modo claro, pasa a `#E05000`, que llega a 3,56:1 sobre el papel. En oscuro conserva su naranja (sección 5). Después pedí hacer también lo del botón de modo: lleva un contorno transparente que el alto contraste de Windows pinta cuando quita la sombra.
- **El orden del repositorio (30 de noviembre):** reglas nuevas en AGENTS.md para mantener el repositorio ligero y ordenado, y comandos para revisarlo en la guía de desarrollo. Las capturas pasan a WebP a 2× solo desde la próxima; las que ya existen no se convierten. Los formatos de pesos y conteos salen de la carpeta de vehículos a `utils/`. `graphql/` y `app/routes/` se quedan, porque vienen de la cartilla (prompt 10).
- **Trabajar más rápido con Claude Code (30 de noviembre):** apliqué todo lo que Claude Code recomendó de un encargo para bajar el tiempo de las sesiones: `npm run check`, los permisos de lectura y comprobación en `.claude/settings.json`, la evidencia en notas durante la sesión y redactada al cierre, dos capturas por cambio y un script que corre todos los recorridos de Chrome (prompt 11).
- **Sin respuesta del servidor, al ingreso (opción B, 30 de noviembre):** por una indicación del instructor, al abrir, recargar o cargar una página sin respuesta del servidor, la app pasa a la página de ingreso con un aviso y «Reintentar»; al guardar un formulario, se queda en él con lo escrito (prompt 12).
- **Los detalles de la segunda revisión de código (30 de noviembre):** los comandos de limpieza de la guía y el aviso de éxito y los ayudantes de cifras fuera de la carpeta de vehículos (prompt 13).
- **El cierre (30 de noviembre):** mis comprobaciones me dieron bien, Katerin vio y aprobó los cambios, y cerré la sesión. Safari y lo que falta de la carpeta de vehículos quedan para después de entregar el proyecto en el SENA.

**Alcance.**
- **Se hace:** cambios de apariencia y de disposición en la web-app, uno por prompt, a medida que los decida. El primero es «Mis vehículos»; después siguen la pantalla de ingreso (prompt 2), la letra (prompt 3), la vía del modo oscuro con la separación del ingreso (prompt 4), el espacio, el mapa y la firma de la pantalla de bienvenida (prompt 5), el ícono en modo oscuro (prompt 6), el centrado del ingreso (prompt 7), el nombre y los espacios de arriba (prompt 8), y los arreglos de la revisión de código (prompt 9). Fuera de la parte visual, el orden del repositorio (prompt 10), el tiempo de trabajo con Claude Code (prompt 11), la app sin respuesta del servidor (prompt 12) y los detalles de la segunda revisión de código (prompt 13).
- **No cambia:**
  - core-service, Neon, la metadata de Hasura Cloud y los `.env`; de core-service solo se movió su `.gitattributes` a la raíz (prompt 10);
  - las reglas, los datos y las respuestas de la API;
  - las dependencias, salvo la letra Saira del prompt 3.
- **Candidatas que ya estaban anotadas en la evidencia 14, sin decidir:**
  - el ícono B en modo oscuro, donde el cuadro de tinta casi no se distingue del papel (decidido el 30 de noviembre; prompt 6);
  - las demás mejoras visuales que vi al probar la sesión 14.
- **No se hace en esta sesión:** las listas de toda la cuenta (pantallas 33 a 35), los archivos (fase posterior) y la semana 8 de la cartilla.

**Autoría.** Escribo en primera persona lo que decidí, aprobé o pedí hacer. Claude Code hizo la maqueta y redactó los prompts y esta evidencia, y ejecuta los prompts y las comprobaciones a medida que se los envío. Desde el prompt 8 (30 de noviembre) no reviso un borrador: para trabajar más rápido, Claude Code hace la maqueta, yo escojo o pido ajustes y Claude Code aplica el cambio. Mis mensajes son el texto del prompt. El 30 de noviembre trabajaron a la vez dos conversaciones de Claude Code en el mismo repositorio; el prompt 12 lo hizo una y el 13, la otra. Katerin vio la app con estos cambios el 30 de noviembre de 2026 y los aprobó.

## 1. Registro de trabajo real

| Fecha real | Trabajo realizado | Comprobación o resultado | Archivos |
|---|---|---|---|
| 29 nov 2026 | Le pregunté a Claude Code si los conteos podían ir al lado de «Próximos vencimientos», porque sentía que se perdía mucho espacio. Elegí los conteos en columna y le pedí una maqueta antes de cambiar nada | Claude Code hizo la maqueta sobre la app real, con datos ficticios, reacomodando la pantalla solo en el navegador de prueba; no cambió el código | `Asesor_Técnico/Sesión_17/maqueta-flota/` |
| 29 nov 2026 | Pedí verla sin la frase de los conteos, y después con «Vehículos activos» y las dos tarjetas del mismo alto | Siete capturas por versión, de 360 a 1280 px, sin desplazamiento horizontal | `Asesor_Técnico/Sesión_17/maqueta-flota/` |
| 29 nov 2026 | Pedí la maqueta del celular con tres opciones. Escogí la A y abrí esta sesión | En las tres opciones, los números quedan a la misma altura | Esta evidencia y `docs/evidencia-sesion-17/capturas/` |
| 29 nov 2026 | Envié el prompt 1. Claude Code puso los conteos al lado de los vencimientos en «Mis vehículos», como en la maqueta | Compilación, lint y `npm audit` sin errores; 219 pruebas unitarias y 66 e2e pasan; en Chrome, la flota 284 de 284 y estilo 1045 de 1045 (sección 7) | `apps/web-app/` |
| 29 nov 2026 | Le pasé a Claude Code una lista de siete ajustes para la pantalla de ingreso, con una imagen de referencia hecha con Gemini, y le pedí la maqueta | Maqueta a 1280 y 360 px, en claro y oscuro, sin desplazamiento horizontal; el aviso gris azulado con contraste de 5,45:1 en claro y 6,29:1 en oscuro (sección 3) | `Asesor_Técnico/Sesión_17/maqueta-ingreso/` |
| 29 nov 2026 | Decidí aplicar solo los puntos 1 a 5, con lo que Claude Code me recomendó sobre dónde va cada uno | Sin cambios en el código | Esta evidencia |
| 29 nov 2026 | Le pregunté qué letra nos daría una identidad única y le pedí la maqueta. Escogí la opción E, Saira | Cinco opciones en el ingreso, «Mis vehículos», el detalle del vehículo y el celular; en todas, las cifras miden lo mismo con cualquier dígito (sección 4) | `Asesor_Técnico/Sesión_17/maqueta-letras/` |
| 29 nov 2026 | Claude Code redactó los prompts 2 (pantalla de ingreso) y 3 (letra Saira) para que los revise | Borradores sin enviar (sección 7) | Esta evidencia |
| 29 nov 2026 | Envié el prompt 2. Claude Code llevó a la app los puntos 1 a 5 de la pantalla de ingreso | Compilación, lint y `npm audit` sin errores; 219 pruebas unitarias y 66 e2e pasan; en Chrome, el ingreso 63 correctas, avisos y casillas 69 de 69, y estilo 1045 de 1045 (sección 7) | `apps/web-app/` y `docs/guia-desarrollo.md` |
| 29 nov 2026 | Envié el prompt 3 y le pedí a Claude Code revisar la vía del modo oscuro, que queda muy oscura. Claude Code cambió la letra a Saira y se detuvo porque «DOCUMENTOS» se partía en el detalle; me mostró dos arreglos y la maqueta de la vía con tres tonos | 11 textos cambiaban de línea con Saira; dos arreglos que caben en una línea; contrastes de la vía (secciones 5 y 7) | `Asesor_Técnico/Sesión_17/maqueta-letras/` y `maqueta-via/` |
| 29 nov 2026 | Escogí la opción A para «Registros» y el tono C para la vía. Claude Code terminó el prompt 3 y redactó el prompt 4 | Compilación, lint y `npm audit` sin errores; 219 pruebas unitarias y 66 e2e pasan; en Chrome, el ingreso 67 correctas y estilo 1045 de 1045; solo 5 textos bajan completos a otra línea (sección 7) | `apps/web-app/` y `docs/guia-desarrollo.md` |
| 29 nov 2026 | Le dije a Claude Code que la vía seguía muy oscura y que sobraba espacio debajo de «Ingresar». Claude Code me aclaró que el prompt 4 aún no se había enviado, y me mostró la vía con los tonos C, D y E, y el ingreso con todo más grande, con y sin centrar | Contrastes de los tres tonos; espacio libre debajo de la tarjeta a 1280, 1440 y 768 px; el celular sin cambios por el teclado (sección 5) | `Asesor_Técnico/Sesión_17/maqueta-via/` y `maqueta-espacio/` |
| 29 nov 2026 | Escogí el tono D. En lugar de agrandar, pedí separar los carros de la frase y la vía de la tarjeta. Claude Code hizo la maqueta con dos separaciones; escogí la moderada. Claude Code actualizó el borrador del prompt 4 | Las medidas de cada separación; con la mayor, la casilla del correo bajaba a la mitad de abajo en el celular (sección 5) | `Asesor_Técnico/Sesión_17/maqueta-separacion/` y esta evidencia |
| 29 nov 2026 | Envié el prompt 4. Claude Code puso la vía del modo oscuro en el tono D y la separación moderada en la pantalla de bienvenida | Compilación, lint y `npm audit` sin errores; 219 pruebas unitarias y 66 e2e pasan; en Chrome, el ingreso 126 correctas, estilo 1045 de 1045 y los demás recorridos sin fallas (sección 7) | `apps/web-app/` |
| 30 nov 2026 | Le pedí a Claude Code más espacio entre la frase y los carros y entre la vía y la tarjeta, para que no quede tanto vacío abajo, y alguna idea con un toque más personal. Claude Code me mostró más espacio, más espacio y centrado, un mapa de fondo y una firma al pie, y me propuso que los carros entraran rodando. Para correr la maqueta detuvo mis servidores y, por error, también cerró las dos terminales desde las que los había abierto | Medidas del espacio libre en cuatro pantallas; el celular sin cambios por el teclado (sección 5) | `Asesor_Técnico/Sesión_17/maqueta-toque/` |
| 30 nov 2026 | Pedí la opción 2 con la firma al pie en el estilo de mi proyecto Artify, una quinta con el mapa y la firma, y ver los carros rodando. Le pasé el ícono del corazón. Claude Code se detuvo porque Codex tenía abierto un servidor en el puerto 5173; cerré Codex y le autoricé detener ese servidor | Con espacio fijo, la firma se salía de una pantalla de 1280 × 800 y «Ingresar» quedaba fuera en una de 650 px de alto; el espacio pasó a crecer con la altura. Dos videos de los carros; con «reducir movimiento» no se mueven (sección 5) | `Asesor_Técnico/Sesión_17/maqueta-toque/capturas-2/` |
| 30 nov 2026 | Escogí la opción 5, con la firma en la letra Saira de la app en lugar de la de Artify, y sin la animación. Claude Code hizo la tercera ronda y redactó el prompt 5 | En el celular, la firma en una línea a 390 px y en dos líneas parejas a 360 y 320 px; ningún desplazamiento horizontal (secciones 5 y 7) | `Asesor_Técnico/Sesión_17/maqueta-toque/capturas-3/` y esta evidencia |
| 30 nov 2026 | Confirmé «DazaDev» en la firma y pedí la maqueta de dos animaciones propias de «Bitácora de ruta». Claude Code grabó tres videos: A, la línea amarilla se pinta; B, las curvas del mapa se dibujan; C, las dos juntas. Escogí la B. Claude Code ajustó el prompt 5 | Con «reducir movimiento», ninguna animación y el mapa completo desde el inicio; ningún desplazamiento horizontal; la consola sin errores (sección 5) | `Asesor_Técnico/Sesión_17/maqueta-animacion/` y esta evidencia |
| 30 nov 2026 | Envié el prompt 5. Claude Code llevó a la app la opción 5 con el mapa que se dibuja y mi firma | Compilación, lint y `npm audit` sin errores; 219 pruebas unitarias y 66 e2e pasan; en Chrome, el ingreso 222 correctas, estilo 1045 de 1045 y otros seis recorridos sin fallas; tres pruebas repetidas al final, también sin fallas (sección 7) | `apps/web-app/` y `docs/guia-desarrollo.md` |
| 30 nov 2026 | Le pedí a Claude Code recordarme lo del ícono en modo oscuro y hacer la maqueta de las opciones que me propuso. Para correrla detuvo otra vez solo los procesos de mis servidores. Escogí las opciones 2 y 4: el borde fino, también en la pestaña. Claude Code redactó el prompt 6 | Contrastes de cada opción; en Chrome, el mismo archivo del ícono muestra el borde con el modo oscuro de la página o de la caja que lo contiene, y no con el claro, sin importar el tema del sistema (sección 5) | `Asesor_Técnico/Sesión_17/maqueta-icono/` y esta evidencia |
| 30 nov 2026 | Envié el prompt 6. Claude Code puso el borde gris en el ícono en modo oscuro, en el mismo archivo que usa la pestaña | Compilación, lint y `npm audit` sin errores; 219 pruebas unitarias y 66 e2e pasan; en Chrome, el ícono 20 de 20, el ingreso 222 correctas, estilo 1045 de 1045 y los demás recorridos sin fallas (sección 7) | `apps/web-app/` y `docs/guia-desarrollo.md` |
| 30 nov 2026 | Le dije a Claude Code que la firma del ingreso quedaba muy abajo y arriba sobraba espacio, y le pedí centrarlo. Me propuso tres opciones; le dije que lo veía en mi ultrapanorámico. Detuvo otra vez solo los procesos de mis servidores e hizo la maqueta. Escogí la opción 2. Claude Code redactó el prompt 7 | Medidas a 2560 × 950, 1440 × 900, 1080 × 1780, 1280 × 800 y 360 × 800; ningún desplazamiento y la consola sin errores (sección 5) | `Asesor_Técnico/Sesión_17/maqueta-centrado/` y esta evidencia |
| 30 nov 2026 | Envié el prompt 7. Claude Code puso la firma junto a la tarjeta y repartió el alto que sobra 40/60 | Compilación, lint y `npm audit` sin errores; 219 pruebas unitarias y 66 e2e pasan; en Chrome, el ingreso 309 correctas con las medidas de la maqueta, el ícono 20 de 20, estilo 1045 de 1045 y los demás recorridos sin fallas (sección 7) | `apps/web-app/` |
| 30 nov 2026 | Pedí agrandar «Control Vehicular», reducir a la mitad el espacio entre la vía y la tarjeta y pasarlo al de la tarjeta a la firma, y le dije a Claude Code que desde ahora no me pidiera revisar el prompt. Escogí la A en escritorio y, en el celular, la distribución de siempre con el nombre a 28 px | Maqueta con tres tamaños; a 1280 × 800 la página bajaba de 1 a 20 px según el tamaño (sección 5) | `Asesor_Técnico/Sesión_17/maqueta-titulo/` |
| 30 nov 2026 | Claude Code lo aplicó y encontró que a 320 px el botón de modo tapaba la «r» del nombre. Escogí la opción 1: 24 px por debajo de 360 px. Pedí más espacio entre el nombre y la frase, quitándolo entre la frase y los carros, y escogí la A, 6 px | La prueba del ingreso detectó que el nombre había bajado a 28 px también en escritorio; Claude Code lo corrigió. Maqueta con tres espacios (secciones 5 y 7) | `apps/web-app/` y `Asesor_Técnico/Sesión_17/maqueta-titulo-frase/` |
| 30 nov 2026 | Claude Code aplicó la A del espacio bajo el nombre | Compilación, lint y `npm audit` sin errores; 219 pruebas unitarias y 66 e2e pasan; en Chrome, el ingreso 335 correctas, estilo 1045 de 1045 y los demás recorridos sin fallas (sección 7) | `apps/web-app/` |
| 30 nov 2026 | Le pedí a Claude Code subir los cambios a GitHub y, después, le pregunté si convenía sacar la tabla «Evidencias» del README, que crecía mucho. Decidí pasarla a `docs/evidencias.md` | Commits `feat` y `docs` subidos; el README enlaza el índice nuevo y AGENTS.md y el contexto lo registran | `README.md`, `docs/evidencias.md`, `AGENTS.md` y `docs/contexto-proyecto.md` |
| 30 nov 2026 | Le pedí a Claude Code poner en el README una imagen del ingreso. Tomó la pantalla en claro y en oscuro, y me mostró cómo se vería en GitHub con tres tamaños. Escogí la C: el centro de la pantalla, a 440 px | Las imágenes de 880 px de ancho, para que se vean nítidas, de unos 218 KB cada una; GitHub muestra la clara o la oscura según el tema del visitante | `README.md` y `docs/imagenes/` |
| 30 nov 2026 | Pedí una revisión de código de nivel alto de la sesión. Claude Code encontró un problema importante, el foco de las casillas con error, y tres menores. Pedí la maqueta y escogí la A para el foco y la B para el corazón | La revisión, desde la etiqueta `sesion-16-v1.0`; la maqueta del botón de modo no pudo mostrar el alto contraste de Windows (sección 5) | `Asesor_Técnico/Sesión_17/maqueta-revision/` |
| 30 nov 2026 | Claude Code aplicó el foco y el corazón, y puso al día AGENTS.md y el contexto con la sesión 17 y la letra Saira | Compilación, lint y `npm audit` sin errores; 219 pruebas unitarias y 66 e2e pasan; en Chrome, la prueba nueva 19 correctas, el ingreso 335, estilo 1045 de 1045 y los demás recorridos sin fallas (sección 7) | `apps/web-app/`, `AGENTS.md` y `docs/contexto-proyecto.md` |
| 30 nov 2026 | Pedí hacer el pendiente del botón de modo. Claude Code le puso un contorno transparente que el alto contraste de Windows pinta cuando quita la sombra | Chrome sin pantalla calcula sin sombra y con el contorno en negro, aunque la captura no lo muestra; la prueba nueva 22 correctas y los demás recorridos sin fallas (sección 7) | `apps/web-app/` |
| 30 nov 2026 | Le pasé a Claude Code un encargo con los resultados de una revisión externa del orden y el peso del repositorio: unas reglas que ya había aprobado y unos hallazgos para verificar. Claude Code midió todo, encontró que tres partes de las reglas no describían el repositorio y me preguntó. Escogí ajustar la regla de idiomas, no repetir reglas que ya estaban y corregir los comandos de la guía | Las cifras reales frente a las del encargo; una muestra de 10 capturas en WebP pesó el 19 % de los PNG; las 31 capturas «sin citar» ya están descritas como archivo en sus evidencias (sección 7) | `AGENTS.md` y `docs/guia-desarrollo.md` |
| 30 nov 2026 | Pedí que me explicara mejor las tres decisiones. Escogí capturas en WebP solo desde la próxima, el primer paso para ordenar la carpeta de vehículos de la web y una línea de aviso en el AGENTS.md del prototipo. Después pedí los arreglos pequeños; al ver que `graphql/` y `app/routes/` vienen de la cartilla, decidí dejarlos y agregar esa regla a AGENTS.md | Compilación, lint y `npm audit` sin errores; 219 pruebas unitarias y 66 e2e pasan; en Chrome, todos los recorridos con los mismos resultados del prompt 9 (sección 7) | `apps/web-app/`, `.gitignore`, `.gitattributes` y `prototipo-web-sesion-3/AGENTS.md` |
| 30 nov 2026 | Pedí una segunda revisión de código de nivel alto sobre los commits del prompt 10 (`413b4e2` y `0504670`) | Ningún error en el código; siete detalles menores en la guía de desarrollo y en AGENTS.md, pendientes de decidir | Esta evidencia |
| 30 nov 2026 | Pegué un encargo de otra herramienta para bajar el tiempo de trabajo con Claude Code y pedí analizarlo. Claude Code verificó cada dato y recomendó qué aplicar; aprobé todo lo que recomendó | `.git` de 66 a 47 MB con `git gc`; `npm run check` en 2,35 s; sin CLAUDE.md, porque Claude Code ya lee AGENTS.md | `Asesor_Técnico/Sesión_17/encargo-tiempo-claude-code.md` |
| 30 nov 2026 | Claude Code aplicó lo aprobado: `npm run check`, los permisos de lectura y comprobación en `.claude/settings.json`, las reglas nuevas de AGENTS.md, las capturas en WebP en los scripts y un script que corre todos los recorridos de Chrome | `correr-todo.mjs`: 13 de 13 recorridos sin fallas en 548 s; el estilo se repitió aparte («1045 de 1045 correctas») porque su salida llegaba cortada (prompt 11) | `package.json`, `.claude/settings.json`, AGENTS.md, README, guía de desarrollo y `Asesor_Técnico/Sesión_17/scripts-prueba-visual/navegador/correr-todo.mjs` |
| 30 nov 2026 | Le pedí a Claude Code validar los temas que faltan para terminar (semanas 8 a 12 de la cartilla) y le pregunté si el proyecto ya está listo para el despliegue | Las funciones están completas; para publicar faltan el origen de la web y el puerto fijos en core-service, la cookie de la sesión (web y core-service en el mismo sitio), revisar el límite de intentos detrás de un intermediario, y elegir dónde publicar | Sin cambios en el repositorio |
| 30 nov 2026 | Le conté lo que me dijo el instructor: sin respuesta del servidor, la app debe dejarme en el ingreso y no en /vehiculos. Pedí la maqueta: tres casos reales de hoy y la propuesta. Escogí la opción B | Maqueta con core-service apagado de verdad a mitad del uso; al volver el servidor, la sesión seguía vigente | `Asesor_Técnico/Sesión_17/maqueta-sin-servidor/` |
| 30 nov 2026 | Claude Code aplicó la opción B (prompt 12) | `npm run check` y compilación sin errores (613,57 kB); 219 pruebas unitarias y 66 e2e pasan; en Chrome, la prueba nueva 13 correctas, ingreso 335 y vehículos sin fallas después de ponerlos al día; los demás recorridos, sin fallas antes de ese ajuste | `apps/web-app/`, `docs/guia-desarrollo.md` y `docs/api-core-service.md` |
| 30 nov 2026 | Le pedí a Claude Code que me recordara los siete detalles de la segunda revisión y aplicar lo que recomendó (prompt 13): los comandos de limpieza de la guía y sacar de `features/vehiculos/` el aviso de éxito y los ayudantes de cifras | El bloque de la guía, copiado del archivo, da lo mismo en zsh y en bash (31 capturas sin citar, las 2 entradas de la app); `npm run check` y compilación sin errores; 219 pruebas unitarias y 66 e2e pasan; en Chrome, flota 284, documentos 73, gastos 88, ingresos 65 y vehículos sin fallas | `docs/guia-desarrollo.md` y `apps/web-app/` |
| 30 nov 2026 | Le conté a Claude Code: «Ya realicé mis comprobaciones, dieron OK», «Lo referente a Safari, dejemoslo también para despues que entreguemos el proyecto junto con los otros puntos pendientes», «Ya katerin vio y aprobo los cambios que hemos realizado» y «Ya considero que podemos cerrar la sesión, qué me dices.» | Mis comprobaciones (la pestaña con el ícono en modo oscuro, el alto contraste en Windows y la prueba con Neon) me dieron bien; Safari y lo que falta de la carpeta de vehículos pasan a después del SENA | Sección 8 |
| 30 nov 2026 | Cerré la sesión con la fecha de hoy; Katerin vio y aprobó los cambios ese mismo día. Claude Code redactó completos los prompts 11 a 13 y puso al día los documentos | Compilación, `npm run check` y `npm audit` sin errores; 219 pruebas unitarias y 66 e2e pasan; la revisión del orden del repositorio sin hallazgos nuevos; en Chrome, 14 de 14 recorridos sin fallas (sección 7) | Esta evidencia, `docs/evidencias.md`, README, contexto y AGENTS.md |

## 2. La maqueta de «Mis vehículos»

Claude Code abrió la app real con el Hasura falso de la sesión 16 (datos ficticios), sin Neon ni los `.env`, y reacomodó la pantalla solo dentro de Chrome sin pantalla antes de capturarla. El código de la web-app no cambió. Para hacerla detuvo mis servidores de desarrollo, que ocupaban los puertos 3000 y 5173. Los anchos son emulación del navegador, no un dispositivo real. Los scripts y todas las versiones de la maqueta quedan en `Asesor_Técnico/Sesión_17/maqueta-flota/`.

**Captura 01.** «Mis vehículos» como está hoy, a 1280 × 800: los conteos en una franja de todo el ancho, la frase debajo y los vencimientos en otra tarjeta.

![«Mis vehículos» hoy a 1280 px: la franja de conteos de todo el ancho, la frase de los desactivados y la tarjeta de próximos vencimientos debajo](evidencia-sesion-17/capturas/01-maqueta-hoy-1280-claro.png)

**Captura 02.** La maqueta escogida, a 1280 × 800: los conteos en columna, con «Vehículos activos», y los vencimientos al lado, del mismo alto. Las tarjetas de los carros suben unos 135 px.

![La maqueta a 1280 px: a la izquierda los conteos uno debajo del otro, a la derecha los próximos vencimientos, las dos tarjetas del mismo alto](evidencia-sesion-17/capturas/02-maqueta-propuesta-1280-claro.png)

**Captura 03.** Con cuatro avisos, después de registrar dos documentos más de ABC123: los conteos se estiran y reparten el alto entre sus tres filas.

![La maqueta con cuatro avisos: la columna de conteos se estira hasta el alto de los vencimientos](evidencia-sesion-17/capturas/03-maqueta-cuatro-avisos-1280-claro.png)

**Captura 04.** El celular a 360 × 800: hoy y las tres opciones. A, números alineados abajo (la que escogí); B, «Activos» en una línea; C, como hoy, con la frase.

![Cuatro pantallas de celular lado a lado: hoy, la opción A con «Vehículos activos» en dos líneas y los números alineados, la B con «Activos» y la C igual a hoy](evidencia-sesion-17/capturas/04-maqueta-celular-360-claro.png)

## 3. La maqueta de la pantalla de ingreso

Le pasé a Claude Code una lista de siete ajustes para la pantalla de ingreso, con una imagen de referencia hecha con Gemini, y le pedí ver cómo quedarían. Claude Code hizo la maqueta como la de «Mis vehículos»: abrió la app real con el Hasura falso, ingresó y cerró la sesión para que se viera el aviso «Cerraste tu sesión.», y aplicó los ajustes solo dentro de Chrome sin pantalla. Para los carros usó los recortes sin fondo de la sesión 11, reducidos a 480 px. Los anchos son emulación del navegador. Los scripts y las capturas quedan en `Asesor_Técnico/Sesión_17/maqueta-ingreso/`.

| Punto de la lista | En la maqueta | Mi decisión |
|---|---|---|
| 1. Los carros | Separados, en el mismo sentido, cada uno con su sombra sobre la vía; la vía se desvanece a los lados y abajo. En modo oscuro la sombra casi no se nota | Va, en el ingreso y en «Cargando tu sesión» |
| 2. El botón de modo claro u oscuro | Sin borde, con fondo crema y sombra suave | Va, solo en el ingreso |
| 3. La tarjeta | Sin la línea punteada del tiquete de la sesión 14, con un borde tenue y sombra suave | Va, solo en el ingreso |
| 4. El aviso «Cerraste tu sesión.» | Fondo gris azulado, con el ícono y el texto en azul: contraste de 5,45:1 en claro y 6,29:1 en oscuro | Va, en todos los avisos informativos de la app |
| 5. Las casillas | Sin asteriscos, esquinas de 12 px y un anillo de tinta al tener el foco. El ojo de la contraseña ya iba dentro de la casilla | Va. Los asteriscos se quitan solo en el ingreso, porque en los otros formularios hay campos opcionales; las esquinas y el anillo, en toda la app |
| 6. «¿Olvidaste tu contraseña?» y el botón con degradado | El enlace a la derecha, debajo de la contraseña (17,5:1 en claro y 14,46:1 en oscuro), y el botón con degradado ámbar y sombra | No va. La recuperación es de una fase posterior; el botón queda como está |
| 7. El pie | «Versión 1.0.0 \| Términos y Privacidad» en letra pequeña (5,78:1 en claro y 8,41:1 en oscuro) | No va. No hay términos ni política de privacidad, y la versión no está definida |

Las etiquetas siguen encima de cada casilla, como decidí el 27 de noviembre, aunque en la imagen de referencia no van así. En ningún ancho hubo desplazamiento horizontal.

**Captura 11.** El ingreso a 1280 × 900 en modo claro: a la izquierda como está hoy y a la derecha la maqueta, con los siete puntos.

![El ingreso hoy y la maqueta, lado a lado: en la maqueta los carros van separados, la tarjeta no tiene la línea del tiquete, el aviso es gris azulado y aparecen el enlace de la contraseña y el pie](evidencia-sesion-17/capturas/11-maqueta-ingreso-1280-claro.png)

**Captura 12.** El celular a 360 × 800 en modo oscuro, hoy y la maqueta.

![El ingreso en el celular en modo oscuro, hoy y la maqueta: los carros separados y más pequeños, la tarjeta sin tiquete y las casillas sin asteriscos](evidencia-sesion-17/capturas/12-maqueta-ingreso-360-oscuro.png)

## 4. La maqueta de la letra

Le pregunté a Claude Code qué letra nos podría dar una identidad única. Propuso cuatro alternativas a Barlow y las probó del mismo modo, en el ingreso, «Mis vehículos», el detalle de un vehículo y el celular, en claro y oscuro. Las letras de prueba se cargaron desde Google Fonts solo en ese Chrome. También armó una hoja de muestra con textos de la app en tamaño grande. Las placas conservaron la letra del texto. Los scripts y las capturas quedan en `Asesor_Técnico/Sesión_17/maqueta-letras/`.

| Opción | Títulos | Texto | Cómo se siente |
|---|---|---|---|
| A (hoy) | Barlow | Barlow | Legible y sobria; se inspira en las señales de tránsito y las placas de California |
| B | Barlow Condensed | Barlow | La misma familia, con títulos más angostos, de letrero de carretera |
| C | Big Shoulders Display | Barlow | Títulos altos y apretados, de letrero; solo sirve en tamaños grandes |
| D | Archivo expandida | Archivo | Títulos anchos, como la marca de un vehículo; ocupan bastante más espacio |
| E | Saira | Saira | Aire de tablero de carro, más técnica; cambia toda la letra, también la de los formularios y los números |

En las cinco, las cifras miden lo mismo con cualquier dígito: «$ 111.111» y «$ 888.888» tienen el mismo ancho, así que los valores siguen alineados. Con Saira, las cifras son algo más anchas: 144,3 px contra 127,2 px de Barlow, en negrilla de 30 px.

Claude Code recomendó la B, porque cambia solo los títulos y conserva Barlow en el texto. Escogí la **E, Saira**.

**Captura 13.** La hoja de muestra, con las cinco opciones en tamaño grande.

![Cinco tarjetas, una por opción, con «Control Vehicular», «Mis vehículos», un título de sección, una frase, un rótulo en mayúscula, cifras y el botón «Ingresar»](evidencia-sesion-17/capturas/13-maqueta-letras-muestra.png)

**Captura 14.** «Mis vehículos» en el celular, a 360 × 800, con las cinco opciones.

![Cinco pantallas de celular lado a lado, una por opción de letra, con el encabezado, los conteos y los próximos vencimientos](evidencia-sesion-17/capturas/14-maqueta-letras-flota-360.png)

## 5. Las maquetas de la pantalla de bienvenida, del ícono en modo oscuro y de la revisión de código

Le pedí a Claude Code revisar la vía de la pantalla de bienvenida en modo oscuro, porque queda muy oscura, y le propuse darle un color más claro para que haga contraste. Claude Code probó tres tonos del mismo modo que las otras maquetas: cambió el color solo dentro de Chrome sin pantalla, sobre la app real con el Hasura falso, a 1280 y 360 px. Los scripts y las capturas quedan en `Asesor_Técnico/Sesión_17/maqueta-via/`.

| Tono | Vía contra el fondo | Línea amarilla contra la vía | Tarjeta contra la vía |
|---|---|---|---|
| Hoy, `#262B34` | 1,33:1 | 9,28:1 | 1,21:1 |
| A, `#353B46` | 1,68:1 | 7,35:1 | 1,53:1 |
| B, `#434A56` | 2,12:1 | 5,83:1 | 1,93:1 |
| C, `#525A67` | 2,72:1 | 4,55:1 | 2,48:1 |

La vía es decorativa, así que no tiene un mínimo de contraste que cumplir; la tabla sirve para comparar. Claude Code recomendó el B, porque la vía se distingue y la línea amarilla sigue fuerte. Escogí el **C, `#525A67`**: es el que más separa la vía del fondo y de la tarjeta, y la línea amarilla sigue por encima de 4,5:1.

**Captura 24.** El ingreso a 1280 px en modo oscuro, con el tono de hoy y los tres de la maqueta.

![Cuatro versiones del ingreso en modo oscuro, con la vía cada vez más clara](evidencia-sesion-17/capturas/24-maqueta-via-1280-oscuro.png)

**Captura 25.** Lo mismo en el celular, a 360 px.

![Cuatro versiones del ingreso en el celular en modo oscuro, con la vía cada vez más clara](evidencia-sesion-17/capturas/25-maqueta-via-360-oscuro.png)

**Segunda ronda de la vía.** Le dije a Claude Code que la vía seguía muy oscura. Me aclaró que el cambio al tono C solo estaba en el borrador del prompt 4, que yo no había enviado; por eso la app seguía con `#262B34`. Igual el C se veía oscuro en la maqueta, así que probó dos tonos más claros con el mismo método. Los scripts y las capturas quedan en `Asesor_Técnico/Sesión_17/maqueta-via/capturas-2/`.

| Tono | Vía contra el fondo | Línea amarilla contra la vía | Tarjeta contra la vía |
|---|---|---|---|
| C, `#525A67` | 2,72:1 | 4,55:1 | 2,48:1 |
| D, `#636B78` | 3,52:1 | 3,51:1 | 3,21:1 |
| E, `#757D8A` | 4,55:1 | 2,71:1 | 4,16:1 |

Mientras más clara la vía, menos resalta la línea amarilla. Claude Code recomendó el D, porque la vía se distingue bien del fondo y la línea sigue fuerte; con el E la línea se apaga. Escogí el **D, `#636B78`**.

**Captura 30.** El ingreso a 1280 px en modo oscuro, con el tono de hoy y los tonos C, D y E.

![Cuatro versiones del ingreso en modo oscuro, con la vía en el tono de hoy y en los tonos C, D y E](evidencia-sesion-17/capturas/30-maqueta-via-2-1280-oscuro.png)

**Captura 31.** Lo mismo en el celular, a 360 px.

![Cuatro versiones del ingreso en el celular en modo oscuro, con la vía en el tono de hoy y en los tonos C, D y E](evidencia-sesion-17/capturas/31-maqueta-via-2-360-oscuro.png)

**El espacio del ingreso.** También le dije a Claude Code que en el computador sobraba espacio debajo de «Ingresar». Primero me mostró dos opciones desde 600 px, A con todo más grande (tarjeta, título, casillas y botón) y B con lo mismo y el conjunto centrado en la pantalla, en `Asesor_Técnico/Sesión_17/maqueta-espacio/`. No quise agrandar nada. Le pedí, en cambio, separar los carros de la frase de arriba y separar los carros y la vía de la tarjeta, que hasta ahora se monta 20 px sobre la vía. Claude Code probó dos separaciones con el mismo método, en `Asesor_Técnico/Sesión_17/maqueta-separacion/`:

| Medida, en px | Hoy | 1, moderada | 2, más separación |
|---|---|---|---|
| De la frase a los carros, desde 600 px | 25 | 49 | 65 |
| De la vía a la tarjeta, desde 600 px | −20 (encima) | 28 | 44 |
| De la frase a los carros, en el celular | 20 | 30 | 38 |
| De la vía a la tarjeta, en el celular | −20 (encima) | 16 | 24 |
| Espacio libre debajo de la tarjeta, a 1280 × 800 | 207 | 135 | 103 |
| Dónde termina la casilla del correo en el celular, de 800 | 344 | 390 | 406 |

En el celular la casilla del correo debe quedar en la mitad de arriba, porque al escribir el teclado tapa la de abajo; con la separación 2 bajaba a 406. Claude Code recomendó la 2 desde 600 px y la 1 en el celular. Escogí la **separación moderada (1) en todos los tamaños**. Con ella la tarjeta deja de montarse sobre la vía, y queda a la vista el borde inferior de la vía que se desvanece, que se ve como una sombra suave. Ninguna versión genera desplazamiento horizontal.

**Captura 32.** El ingreso a 1280 px en modo oscuro, ya con la vía en el tono D: hoy y las dos separaciones.

![Tres versiones del ingreso en modo oscuro: la tarjeta sobre la vía, y separada de ella con dos espacios distintos](evidencia-sesion-17/capturas/32-maqueta-separacion-1280-oscuro.png)

**Captura 33.** Lo mismo en el celular, a 360 px, en modo claro.

![Tres versiones del ingreso en el celular: la tarjeta sobre la vía, y separada de ella con dos espacios distintos](evidencia-sesion-17/capturas/33-maqueta-separacion-360-claro.png)

**El espacio, el mapa y la firma (30 de noviembre).** Con la separación moderada ya en la app, le pedí a Claude Code más espacio entre la frase y los carros y entre la vía y la tarjeta, para que no quedara tanto vacío abajo, y le pregunté si tenía una idea que le diera un toque más personal. Claude Code probó, con el mismo método, en `Asesor_Técnico/Sesión_17/maqueta-toque/`:

- **1, más espacio:** desde 600 px, 65 px de la frase a los carros y 44 px de la vía a la tarjeta.
- **2, más espacio y centrado:** lo mismo, y el conjunto centrado de arriba abajo, para que el espacio que sobra se reparta arriba y abajo.
- **3, la 2 con un mapa de fondo:** líneas de curvas de nivel muy tenues debajo de la vía, como en un mapa de ruta.
- **4, la 2 con una firma al pie.**
- **La entrada de los carros:** que llegaran rodando por la vía al abrir la página.

En el celular no cambia nada en ninguna: con más espacio, la casilla del correo bajaría a la mitad que tapa el teclado.

Me gustó la 2 con la firma y pedí una quinta con el mapa y la firma, con la firma en el estilo del pie de mi proyecto Artify, adaptado a este proyecto: «Desarrollado con ❤ desde [Valledupar] para el mundo.» y «© 2026 Control Vehicular | DazaDev», con los íconos del corazón y de derechos de autor de Artify (`heart.svg` y `copyright.svg`, en `frontend/assets/icons/` de ese proyecto). Al probarla aparecieron dos problemas con el espacio fijo: en una pantalla de 1280 × 800 la firma quedaba 17 px por fuera, y en un portátil donde el navegador deja unos 650 px de alto el botón «Ingresar» quedaba debajo del borde. Por eso el espacio pasó a crecer con la altura de la pantalla:

| Alto de la pantalla | De la frase a los carros | De la vía a la tarjeta | Resultado con la opción 5 |
|---|---|---|---|
| 650 px | 49 px, como hoy | 28 px, como hoy | «Ingresar» termina en el píxel 632, dentro de la pantalla; la firma queda abajo, al desplazar |
| 800 px | 65 px | 44 px | La firma queda justo en el borde de abajo, sin desplazamiento |
| 900 px | 77 px | 55 px | Todo centrado, con la firma abajo |
| Celular | 30 px, como hoy | 16 px, como hoy | La casilla del correo sigue en la mitad de arriba |

También vi en video los carros entrando por la derecha, porque miran a la izquierda, con el sedán adelante y un leve frenazo al final; con «reducir movimiento» no se movían. Los videos quedan en `Asesor_Técnico/Sesión_17/maqueta-toque/capturas-2/`.

Escogí la **opción 5**, con dos cambios: la firma va en la letra Saira de toda la app, no en la letra de ancho fijo de Artify, para que la tipografía del proyecto sea uniforme; y **sin la animación**, porque me pareció genérica y sin un impacto único. En la tercera ronda, la firma en Saira cabe en una línea a 390 px y se parte en dos líneas parejas a 360 y 320 px, sin desplazamiento horizontal en ningún tamaño.

**Captura 38.** La primera ronda a 1280 × 800: hoy, más espacio, más espacio y centrado, con el mapa y con una firma sencilla.

![Cinco versiones del ingreso: la de hoy, con más espacio, centrada, con mapa de fondo y con firma al pie](evidencia-sesion-17/capturas/38-maqueta-espacio-toques-1280-claro.png)

**Captura 39.** La segunda ronda: la 2, la 2 con la firma en el estilo de Artify y la 5, con el mapa y esa firma.

![Tres versiones del ingreso centrado: sin firma, con la firma de Artify y con el mapa y la firma](evidencia-sesion-17/capturas/39-maqueta-firma-artify-1280-claro.png)

**Captura 40.** La opción 5 que escogí, con la firma en Saira, en claro y oscuro a 1280 × 800.

![El ingreso centrado con el mapa de curvas de nivel y la firma al pie, en modo claro y oscuro](evidencia-sesion-17/capturas/40-maqueta-opcion-5-1280.png)

**Captura 41.** La opción 5 en el celular, a 360 × 800, en claro y oscuro.

![El ingreso en el celular con el mapa de fondo y la firma en dos líneas, en modo claro y oscuro](evidencia-sesion-17/capturas/41-maqueta-opcion-5-360.png)

**La animación del mapa.** Confirmé «DazaDev» en la firma y le pedí a Claude Code la maqueta de las dos ideas que me propuso en lugar de los carros rodando. Grabó tres videos sobre la opción 5, con el mismo método: pausó la animación en Chrome, movió su tiempo cuadro a cuadro y armó cada video con ffmpeg. Quedan en `Asesor_Técnico/Sesión_17/maqueta-animacion/capturas/`.

| Opción | Qué pasa al abrir la página | Duración |
|---|---|---|
| A, la ruta se pinta | La línea amarilla de la vía se pinta de derecha a izquierda, hacia donde miran los carros | 1,7 s |
| B, el mapa se dibuja | Las curvas de nivel se dibujan una a una, desde cada cima hacia afuera | 2,5 s |
| C, las dos juntas | Primero se pinta la ruta y, cuando va por la mitad, empieza a dibujarse el mapa | 3,1 s |

En las tres, la tarjeta y los textos no se mueven, así que el formulario se puede usar desde el primer instante. Con «reducir movimiento», ninguna se anima y todo se ve completo desde el inicio. Claude Code recomendó la C. Escogí la **B**.

**Captura 42.** La opción B a 1280 × 800, en cuatro momentos: al abrir, a los 0,8 s, a los 1,4 s y al terminar.

![Cuatro momentos del ingreso mientras las curvas del mapa se dibujan alrededor de la tarjeta](evidencia-sesion-17/capturas/42-maqueta-animacion-mapa-1280-claro.png)

**El ícono en modo oscuro (30 de noviembre).** En la [sesión 14](evidencia-sesion-14-bitacora-de-ruta.md) vi que, sobre el papel oscuro, el cuadro de tinta del ícono B casi desaparece (1,06:1) y solo se ven el carro y las rayas; lo dejé así y quedó como pendiente. Le pedí a Claude Code que me lo recordara y que hiciera la maqueta de sus propuestas, todas solo para el modo oscuro. Reemplazó el ícono en el encabezado de la app real, con datos ficticios, y armó una hoja con el ícono a 16, 32 y 48 px sobre el papel claro y el oscuro, y en una pestaña clara y otra oscura. Las pestañas son una simulación aproximada de Chrome, porque Chrome sin pantalla no muestra sus pestañas. Quedan en `Asesor_Técnico/Sesión_17/maqueta-icono/`.

| Opción | Qué cambia en modo oscuro | Contra el papel oscuro | Contra una pestaña oscura |
|---|---|---|---|
| Hoy | Nada: el cuadro de tinta `#14181F` | 1,06:1 | 1,47:1 |
| 2, borde fino | Un borde gris `#6B7080` alrededor del cuadro, el de las casillas en modo oscuro | 3,83:1 | 2,44:1 |
| 3, cuadro gris | El cuadro en el gris de la vía, `#636B78`; el carro blanco queda en 5,29:1 y el amarillo baja a 2,96:1 sobre él | 3,52:1 | 2,24:1 |
| 4, también en la pestaña | El archivo del ícono trae la versión de la 2 o la 3, para que la pestaña cambie cuando el navegador o el sistema están en oscuro | | |

Pregunté qué era la opción 4, porque la hoja solo tenía filas hasta la 3. Claude Code me explicó que no es otro dibujo, sino dónde se aplica el cambio: la pestaña no sigue el botón de modo de la app, sino el tema del navegador o del sistema, y sin la 4 seguiría mostrando el ícono de hoy. En la hoja se ve en la última columna de las filas 2 y 3.

Claude Code recomendó la 2 con la 4, porque conserva el cuadro de tinta del ícono que escogí y las rayas amarillas no pierden fuerza. Escogí las **opciones 2 y 4**.

Antes de redactar el prompt, Claude Code comprobó en Chrome cómo se comporta un solo archivo con las dos versiones, dibujado como imagen. Con la página en oscuro muestra el borde, y con la página en claro no, sin importar el tema del sistema. Lo mismo pasa si solo una caja de la página está en oscuro. Así, el encabezado seguirá el botón de modo de la app y la pestaña, el tema del navegador. No se probó en una pestaña real ni en otros navegadores.

**Captura 46.** La hoja de comparación: hoy y las opciones 2 y 3, con la pestaña oscura de la opción 4.

![El ícono a 16, 32 y 48 px sobre el papel claro y el oscuro y en pestañas simuladas: hoy, con borde fino y con el cuadro gris](evidencia-sesion-17/capturas/46-maqueta-icono-oscuro.png)

**Captura 47.** El encabezado real en modo oscuro, a 1280 px: hoy, la opción 2 y la opción 3, de arriba abajo.

![Tres encabezados oscuros con el ícono: el cuadro casi invisible, con borde gris y con el cuadro gris](evidencia-sesion-17/capturas/47-maqueta-icono-encabezado-1280-oscuro.png)

**El centrado del ingreso (30 de noviembre).** Con la opción 5 en la app, el nombre, los carros y la tarjeta se centran en el alto que queda libre, y la firma va pegada al borde de abajo. En mi monitor ultrapanorámico (2560 × 1080) vi la firma muy abajo y mucho espacio arriba. Claude Code me propuso tres opciones, que solo cambian cuando sobra alto, y le dije que lo veía en el ultrapanorámico. Hizo la maqueta sobre la app real, con datos ficticios, repartiendo el espacio solo en Chrome sin pantalla, en `Asesor_Técnico/Sesión_17/maqueta-centrado/`. Midió a 2560 × 950, que es el alto que calcula que deja el navegador en mi pantalla:

| Opción | Arriba del nombre | De la tarjeta a la firma | De la firma al borde de abajo |
|---|---|---|---|
| Hoy | 105 px | 89 px | 0 px |
| 1, todo junto y centrado | 105 px | 24 px | 65 px |
| 2, todo junto y un poco más arriba (40 % del espacio arriba y 60 % abajo) | 92 px | 24 px | 77 px |
| 3, la firma abajo y el conjunto más arriba | 83 px | 110 px | 0 px |

Arriba del nombre ya hay 40 px de relleno, que dejan sitio al botón de modo. Por eso, con la opción 1, 105 px arriba contra 65 abajo se ve más bajo que el centro. En mi monitor vertical, a 1080 × 1780, la opción 2 deja 424 px arriba y 575 abajo, un poco por encima del centro. A 1280 × 800 todo cabe justo y las opciones casi no cambian nada; en el celular no cambia nada. Claude Code recomendó la 2. Escogí la **opción 2**.

**Captura 51.** Las cuatro versiones a 2560 × 950: hoy, la 1, la 2 y la 3.

![Cuatro versiones del ingreso en una pantalla ancha: la firma al fondo, la firma junto a la tarjeta centrada, un poco más arriba, y la firma abajo con el conjunto más arriba](evidencia-sesion-17/capturas/51-maqueta-centrado-2560x950-claro.png)

**Captura 52.** Las mismas versiones en un monitor vertical, a 1080 × 1780.

![Cuatro versiones del ingreso en una pantalla muy alta](evidencia-sesion-17/capturas/52-maqueta-centrado-1080x1780-claro.png)

**El nombre y los espacios de arriba (30 de noviembre).** Sentí que «Control Vehicular» necesitaba más tamaño por su importancia: medía 30 px, casi lo mismo que «Ingresa a tu cuenta», con 26. También pedí reducir a la mitad el espacio entre la vía y la tarjeta y pasar lo que se quita al espacio entre la tarjeta y la firma, así que el alto total no cambia por eso. Claude Code hizo la maqueta en `Asesor_Técnico/Sesión_17/maqueta-titulo/`, con los espacios ya cambiados y tres tamaños del nombre:

| Opción | Escritorio | Celular |
|---|---|---|
| Hoy | 30 px | 24 px |
| A | 40 px | 28 px |
| B | 48 px | 30 px |
| C | 56 px | 32 px |

A 2560 × 950, la vía queda a 30 px de la tarjeta (antes 60) y la firma a 54 px de la tarjeta (antes 24). A 1280 × 800, donde todo cabía justo, el nombre más grande hacía bajar la página 1 px con la A, 11 con la B y 20 con la C. Claude Code recomendó la B. En escritorio escogí la **A**; en el celular, la distribución de siempre, solo con el nombre de 24 a 28 px.

Al aplicarlo, una captura mostró que **a 320 px el botón de modo tapaba la «r» de «Vehicular»**. Con 24 px no pasaba, y ya ocurría en la maqueta de la A sin que se notara. Claude Code se detuvo y me dio tres opciones: 28 px desde 360 px y 24 px en pantallas más angostas; bajar el nombre debajo del botón en el celular, unos 30 px; o aceptar el choque a 320 px. Escogí la **opción 1**.

Después pedí, desde 600 px, más espacio entre el nombre y la frase de abajo, quitándolo del espacio entre la frase y los carros, para que nada más se moviera. Claude Code hizo la maqueta en `Asesor_Técnico/Sesión_17/maqueta-titulo-frase/`:

| Opción | Más espacio bajo el nombre | De la frase a los carros, a 2560 × 950 |
|---|---|---|
| Hoy | 0 | 81 px |
| A | 6 px | 75 px |
| B | 10 px | 71 px |
| C | 14 px | 67 px |

En ninguna se movieron la vía, la tarjeta ni la firma, y ninguna desplazó la página a 1280 × 800. Claude Code recomendó la B. Escogí la **A**.

**Captura 55.** Los tres tamaños del nombre a 2560 × 950, con los espacios nuevos entre la vía, la tarjeta y la firma.

![Cuatro versiones del ingreso en una pantalla ancha con el nombre de la app en 30, 40, 48 y 56 px](evidencia-sesion-17/capturas/55-maqueta-titulo-2560x950-claro.png)

**Captura 56.** El nombre, la frase y los carros de cerca, con 0, 6, 10 y 14 px más bajo el nombre.

![Cuatro versiones del encabezado del ingreso, con la frase cada vez un poco más lejos del nombre](evidencia-sesion-17/capturas/56-maqueta-titulo-frase-2560x950-claro.png)

**Los arreglos de la revisión de código (30 de noviembre).** Le pedí a Claude Code una revisión de código de nivel alto de todo lo de la sesión, desde la etiqueta `sesion-16-v1.0`. Encontró un problema importante y tres menores:
- **Importante:** con el foco del prompt 2, una casilla con error casi no mostraba el foco. El borde de tinta solo aparece sin error, así que una casilla con error conservaba su borde rojo y solo sumaba un anillo gris de 1,3:1. Pasa, por ejemplo, al pulsar «Ingresar» con el correo vacío, cuando la app lleva el foco a esa casilla.
- **Menor:** el corazón de la firma, `#f75900`, mide 2,97:1 sobre el papel claro; para un dibujo que dice algo, las WCAG piden 3:1.
- **Menor:** el botón de modo de la pantalla de bienvenida solo se distingue por su sombra, que el modo de alto contraste de Windows quita.
- **Menor:** AGENTS.md y el contexto todavía decían que la letra era Barlow y que la actividad más reciente era la sesión 16.

Claude Code hizo la maqueta en `Asesor_Técnico/Sesión_17/maqueta-revision/`, con las dos casillas del ingreso vacías: el correo con error y foco, y la contraseña con error sin foco, para comparar.

| Opción para el foco con error | Cómo se ve |
|---|---|
| Hoy | Borde rojo y un anillo gris tenue |
| A | Borde rojo y un contorno de tinta por fuera, como el foco de antes del prompt 2 |
| B | Borde rojo y un contorno rojo por fuera |
| C | Mientras tiene el foco, el borde pasa de rojo a tinta |

| Opción para el corazón en claro | Color | Contraste sobre el papel |
|---|---|---|
| Hoy | `#f75900` | 2,97:1 |
| A | `#E85400` | 3,32:1 |
| B | `#E05000` | 3,56:1 |
| C | `#D94E00` | 3,76:1 |

Claude Code recomendó la A en los dos casos. La maqueta del botón de modo no sirvió: Chrome sin pantalla no aplica los colores forzados del alto contraste y las dos capturas salían iguales, así que Claude Code la descartó. Para el foco escogí la **A**, y para el corazón, la **B**. En modo oscuro el corazón conserva su naranja, que mide 5,75:1. Después pedí hacer también lo del botón de modo, sin maqueta.

**Captura 60.** El foco con error: hoy y las opciones A, B y C, en claro y oscuro, a 1280 px.

![Ocho versiones de la tarjeta de ingreso con las dos casillas en error; en cada una, el foco del correo se marca de una forma distinta](evidencia-sesion-17/capturas/60-maqueta-foco-error-1280.png)

**Captura 61.** El corazón de cerca: hoy, las opciones A, B y C en claro, y el modo oscuro.

![Cinco versiones ampliadas del corazón naranja de la firma, cada una un poco más oscura, y la del modo oscuro](evidencia-sesion-17/capturas/61-maqueta-corazon.png)

## 6. Pruebas previstas

| Qué se prueba | Cómo |
|---|---|
| Compilación, pruebas, lint y dependencias | `npm run build`, `npm test`, `npm run test:e2e`, `npm run lint` y `npm audit` desde la raíz, con Node 24 y npm 12 |
| Prompt 1: «Mis vehículos» a 360, 768, 899, 900 y 1280 px, en claro y oscuro | Chrome sin pantalla con el Hasura falso, sin Neon: la columna desde 900 px, el mismo alto con cero, dos y cuatro avisos, los números alineados en el celular y ningún desplazamiento horizontal |
| Que nada se rompa | Los recorridos de vencimientos, documentos, gastos, categorías, ingresos, vehículos e ingreso a la cuenta, y la medición de estilo de la sesión 14 |
| Teclado y lector de pantalla | El orden del tabulador no cambia; los conteos siguen siendo una lista de nombre y valor |
| Prompt 2: la pantalla de ingreso | Chrome a 360, 768 y 1280 px, en claro y oscuro: los carros separados en el ingreso y en «Cargando tu sesión», la tarjeta sin tiquete, el contraste del aviso en todas las pantallas que lo muestran y el foco de las casillas en todos los formularios |
| Prompt 3: la letra Saira | Que la app cargue Saira desde sus propios archivos, sin internet; todos los recorridos y la medición de estilo, y ningún desplazamiento horizontal a 360 px |
| Prompt 4: la vía del modo oscuro y la separación del ingreso | El tono D en modo oscuro y el de siempre en modo claro, con sus contrastes; las separaciones de la sección 5 en el ingreso y en «Comprobando tu sesión…», a 360, 768 y 1280 px; la casilla del correo en la mitad de arriba en el celular, y los recorridos de siempre |
| Prompt 5: el espacio, el mapa, su animación y la firma | El espacio a 650, 800 y 900 px de alto; la animación del mapa y, con «reducir movimiento», el mapa quieto y completo; «Ingresar» dentro de una pantalla de 1366 × 650; la firma con su contraste en claro y oscuro; el mapa decorativo, oculto al lector de pantalla; ningún desplazamiento horizontal de 320 a 1440 px, y los recorridos de siempre |
| Prompt 6: el ícono en modo oscuro | Chrome a 1280 y 360 px: el borde solo en modo oscuro, también al cambiar con el botón de modo con el sistema en el modo contrario; el archivo del ícono con y sin borde según el tema; la guía visual con cada muestra en su modo, y los recorridos de siempre |
| Prompt 7: el centrado del ingreso | Chrome a 2560 × 950, 1440 × 900, 1080 × 1780, 1366 × 650, 1280 × 800, 768 × 1024 y 360 × 800, en claro y oscuro: la firma a 24 px de la tarjeta y el espacio sobrante repartido 40/60 como en la maqueta; «Ingresar» dentro de la pantalla a 1366 × 650; el celular como hoy, y los recorridos de siempre |
| Prompt 8: el nombre y los espacios de arriba | Chrome de 320 a 2560 px de ancho, en claro y oscuro: el tamaño del nombre en cada ancho, en una línea y sin tocar el botón de modo; los espacios nuevos; ninguna página desplazada a 1280 × 800, y los recorridos de siempre |
| Mi prueba en el navegador | Con mi cuenta de prueba en Neon y Hasura Cloud, ver «Mis vehículos» en mi navegador, en escritorio y angosto |

## 7. Registro de prompts

| Rol | Quién o qué herramienta |
|---|---|
| Redacción y ejecución | Claude Code (Claude Opus 5.5) |
| Revisión y envío | Ivan Dario Madrid Daza revisa cada texto del documento y pide ejecutarlo |

### Prompt 1 · web-app: conteos y vencimientos lado a lado en «Mis vehículos» (29 de noviembre de 2026)

**Antes de enviarlo:** revisé el borrador y el 29 de noviembre le escribí a Claude Code «Listo, sigamos con el prompt 1. graicas», sin pegar el prompt. Claude Code ejecutó este texto, sin cambios.

Texto exacto enviado:

```text
[Rol] Actúa como desarrollador frontend con experiencia en React, TypeScript, Material UI y accesibilidad. Explícame las decisiones en lenguaje sencillo.

[Objetivo] En «Mis vehículos», pon los conteos al lado de «Próximos vencimientos» para no perder espacio, como en la maqueta que aprobé.

[Contexto]
- La maqueta y mis decisiones del 29 de noviembre están en la sección 2 y el encabezado de docs/evidencia-sesion-17-mejoras-visuales.md.
- Hoy los conteos son una franja de todo el ancho, con la frase «Los conteos no incluyen los vehículos desactivados.» debajo, y los vencimientos van en otra tarjeta.
- El estilo es «Bitácora de ruta» (evidencia de sesión 14).

[Datos o archivos]
- apps/web-app/src/features/vehiculos/PaginaFlota.tsx
- apps/web-app/src/features/documentos/ProximosVencimientos.tsx
- Asesor_Técnico/Sesión_17/maqueta-flota/ (la maqueta y sus capturas)
- Los scripts de Chrome de Asesor_Técnico/Sesión_16/scripts-prueba-documentos/navegador/

[Restricciones]
- Desde 900 px: una fila con dos columnas. A la izquierda, los conteos en una tarjeta de unos 260 px, uno debajo del otro, con el nombre a la izquierda y el número a la derecha. A la derecha, «Próximos vencimientos». Las dos tarjetas tienen siempre el mismo alto: si los vencimientos son más altos, las filas de los conteos reparten el alto.
- Por debajo de 900 px: los conteos siguen en una franja de tres columnas, como hoy, con los tres números a la misma altura, alineados abajo; debajo van los vencimientos.
- El primer conteo dice «Vehículos activos», o «Vehículo activo» si es uno. Quita la frase «Los conteos no incluyen los vehículos desactivados.».
- Los conteos siguen siendo una lista de nombre y valor (dl, dt y dd), y el orden de lectura y del tabulador no cambia.
- Copia los scripts de Chrome de la sesión 16 a Asesor_Técnico/Sesión_17/scripts-prueba-visual/. Actualiza las comprobaciones que esperan la frase o la etiqueta anterior, y agrega las de la disposición nueva.
- Si a algún ancho algo no cabe, detente y muéstrame la captura con opciones antes de seguir.
- No cambies core-service, Neon, Hasura Cloud ni los .env. No agregues dependencias. No hagas commits ni push.

[Formato de salida] Archivos creados o cambiados, con una frase cada uno; los comandos ejecutados; las guías consultadas y lo que apliqué; una tabla con cada comprobación y su resultado real, y capturas para esta evidencia.

[Criterios de aceptación]
- npm run build, npm test, npm run test:e2e y npm run lint terminan bien desde la raíz.
- En Chrome, a 360, 768, 899, 900 y 1280 px, en claro y oscuro: desde 900 px, los conteos y los vencimientos están lado a lado y miden lo mismo con cero, dos y cuatro avisos; por debajo, los conteos van en una franja con los números a la misma altura; no hay desplazamiento horizontal.
- La frase de los desactivados ya no aparece, y el primer conteo dice «Vehículos activos».
- Ningún texto amarillo; los contrastes cumplen lo que pide la sesión 14.
- Los recorridos de vencimientos, documentos, gastos, categorías, ingresos, vehículos e ingreso a la cuenta siguen pasando. La consola no muestra errores.
```

**Archivos creados o cambiados** (en `apps/web-app/src/`)

| Archivo | Qué cambió |
|---|---|
| `features/vehiculos/PaginaFlota.tsx` | Los conteos y los próximos vencimientos van en una rejilla: desde 900 px, dos columnas (260 px y el resto) con el mismo alto; por debajo, uno encima del otro. Los conteos pasan a una columna con el número a la derecha y las filas repartiendo el alto; en la franja del celular, el número va abajo. El primer conteo dice «Vehículos activos» y se quitó la frase de los desactivados |

Fuera de la web-app no cambió nada: la [guía de desarrollo](guia-desarrollo.md) ya decía que «Mis vehículos» muestra «los conteos de vehículos activos», y `ProximosVencimientos.tsx` quedó igual, porque la rejilla estira su tarjeta.

**Comandos ejecutados**, desde la raíz, con Node 24.22.2 y npm 12.2.3: `npm run build`, `npm test`, `npm run test:e2e`, `npm run lint` y `npm audit`. Las pruebas en Chrome se ejecutaron desde `Asesor_Técnico/Sesión_17/scripts-prueba-visual/navegador/`: `node prueba-flota.mjs` (nueva), `node prueba-vencimientos.mjs`, `node prueba-documentos.mjs`, `node prueba-gastos.mjs`, `node prueba-categorias.mjs`, `node prueba-ingresos.mjs`, `node estilo.mjs`, y con `DATOS=sesion10`, `node recorrido-vehiculos.mjs` y `node prueba-ingreso.mjs`.

**Guías de Modern Web Guidance consultadas** (telemetría apagada, búsquedas genéricas): `css-layout`. Apliqué dos de sus reglas: columnas explícitas con `minmax(0, …)` («Use `fr` for proportional track distribution and `minmax(min, max)` for flexible-but-bounded tracks»), para que un texto largo no ensanche la columna, y no cambiar el orden con `order`, porque el tabulador sigue el orden del código. La búsqueda también sugirió `card` y `accessibility`; no hicieron falta, porque la tarjeta no cambia de forma según su ancho y la lista de conteos conserva su estructura.

**Comprobaciones en el repositorio:**

| Comprobación | Comando | Resultado real |
|---|---|---|
| Compilación | `npm run build` | Código de salida 0. El paquete principal de la web-app mide 607,55 kB; Vite repite el aviso conocido de los 500 kB |
| Pruebas unitarias | `npm test` | 219 pruebas en 18 archivos, sin errores; la web-app no tiene pruebas unitarias, así que se comprobó en Chrome |
| Pruebas e2e | `npm run test:e2e` | 66 pruebas en 3 archivos, sin errores |
| Lint | `npm run lint` | Código de salida 0 en core-service y en la web-app |
| Dependencias | `npm audit` | «found 0 vulnerabilities». No agregué dependencias |

**Comprobación en Chrome.** Claude Code copió los scripts de la sesión 16 a `Asesor_Técnico/Sesión_17/scripts-prueba-visual/`, con el mismo Hasura falso (`DATOS=sesion16`: QWE456 con un SOAT vencido, XYZ789 con una tecnomecánica por vencer y DEF321 desactivado). Antes de probar revisó que los puertos estuvieran libres; lo estaban, porque mis servidores seguían detenidos desde la maqueta. No tocó Neon, Hasura Cloud ni los `.env`.

| Prueba | Resultado real |
|---|---|
| La flota (`prueba-flota.mjs`, nueva) | «284 de 284 correctas» |
| Vencimientos de la sesión 16 (`prueba-vencimientos.mjs`) | «61 de 61 correctas», después de cambiar la etiqueta esperada a «VEHÍCULOS ACTIVOS» |
| Documentos (`prueba-documentos.mjs`) | «73 de 73 correctas» |
| Gastos (`prueba-gastos.mjs`) | «88 de 88 correctas» |
| Categorías (`prueba-categorias.mjs`) | «108 de 108 correctas» |
| Ingresos (`prueba-ingresos.mjs`) | «65 de 65 correctas» |
| Vehículos de la sesión 10 (`recorrido-vehiculos.mjs`) | 21 comprobaciones; «Todas las comprobaciones salieron bien.». El paso 9 ahora comprueba también «Vehículos activos» y que la frase ya no aparece |
| Ingreso a la cuenta (`prueba-ingreso.mjs`) | 47 comprobaciones correctas |
| Estilo «Bitácora de ruta» (`estilo.mjs`) | «1045 de 1045 correctas»; en la flota, contraste mínimo de 6,3:1 en claro y 7,56:1 en oscuro, y ningún texto amarillo |

| Qué se probó en la flota | Resultado |
|---|---|
| Lado a lado | Con cero, dos y cuatro avisos, a 900 y 1280 px en claro y oscuro: los conteos a la izquierda, de 260 px, y los vencimientos a la derecha, con el mismo alto (diferencia de 1 px o menos) |
| La columna de conteos | Un conteo por fila, con el nombre a la izquierda y el número a la derecha, y una línea arriba de cada uno salvo el primero |
| Por debajo de 900 px | A 899, 768 y 360 px: la franja de tres columnas arriba y los vencimientos debajo; los tres números a la misma altura, aunque «Vehículos activos» ocupe dos líneas a 360 px |
| Textos | «Vehículos activos 3», «Taxi 1» y «Particulares 2» en todos los anchos; la frase de los desactivados ya no aparece |
| Estructura y teclado | Los conteos siguen siendo una lista de nombre y valor (`dl`, `dt` y `dd`). El orden con Tab sigue igual: «Agregar vehículo», los avisos y la primera tarjeta |
| Anchos | Ningún desplazamiento horizontal en los 30 recorridos (tres casos, cinco anchos y dos modos) |
| Consola | Sin errores ni advertencias |

Esta comprobación fue en emulación del navegador, no en un dispositivo real. El singular «Vehículo activo» no se probó en Chrome, porque los datos ficticios tienen tres vehículos activos; lo decide la misma condición que ya usaban «Taxi» y «Particular».

**Decisiones durante el prompt.** Claude Code no me hizo preguntas. Decidió:
- Dejar el espacio entre las dos tarjetas en 16 px en escritorio, como en la maqueta, y en 24 px cuando van una debajo de la otra, como antes.
- Escribir las líneas entre conteos con su grosor por separado (arriba o a la izquierda) y un solo color para todas, por precaución: así el color no depende del orden en que se aplican las reglas de cada ancho.

**Capturas.** Datos ficticios, con el Hasura falso; los anchos son emulación del navegador. Las seis están en `docs/evidencia-sesion-17/capturas/`. En `Asesor_Técnico/Sesión_17/scripts-prueba-visual/navegador/capturas-flota/` quedan con sus nombres originales, junto con las de 768 px y las demás variantes.

**Captura 05.** «Mis vehículos» a 1280 × 800, con dos avisos: los conteos en columna y los vencimientos al lado, del mismo alto.

![«Mis vehículos» a 1280 px: los conteos en columna a la izquierda, los próximos vencimientos a la derecha y las tarjetas de los carros debajo](evidencia-sesion-17/capturas/05-flota-1280-claro.png)

**Captura 06.** Con cuatro avisos, en modo oscuro: las filas de los conteos reparten el alto de la tarjeta.

![La flota en modo oscuro con cuatro avisos: la columna de conteos se estira hasta el alto de los vencimientos](evidencia-sesion-17/capturas/06-flota-cuatro-avisos-1280-oscuro.png)

**Captura 07.** Sin avisos: la tarjeta de vencimientos toma el alto de los conteos.

![La flota sin avisos: la frase «Ningún documento vence en los próximos 15 días.» al lado de los conteos, las dos tarjetas del mismo alto](evidencia-sesion-17/capturas/07-flota-sin-avisos-1280-claro.png)

**El punto de cambio.**

**Captura 08.** A 900 × 800, el ancho más angosto en que van lado a lado.

![La flota a 900 px: los conteos y los vencimientos todavía lado a lado](evidencia-sesion-17/capturas/08-flota-900-claro.png)

**Captura 09.** A 899 × 800, un píxel menos: la franja de conteos arriba y los vencimientos debajo.

![La flota a 899 px: la franja de tres conteos arriba y los vencimientos debajo](evidencia-sesion-17/capturas/09-flota-899-claro.png)

**En el celular.**

**Captura 10.** A 360 × 800: «Vehículos activos» en dos líneas y los tres números a la misma altura.

![La flota a 360 px: la franja de conteos con «Vehículos activos» en dos líneas y los números alineados abajo](evidencia-sesion-17/capturas/10-flota-360-claro.png)

### Prompt 2 · web-app: la pantalla de ingreso (29 de noviembre de 2026)

**Antes de enviarlo:** revisé el borrador y el 29 de noviembre le escribí a Claude Code «Listo, sigamos. Gracias», sin pegar el prompt. Claude Code ejecutó este texto, sin cambios.

Texto exacto enviado:

```text
[Rol] Actúa como desarrollador frontend con experiencia en React, TypeScript, Material UI y accesibilidad. Explícame las decisiones en lenguaje sencillo.

[Objetivo] Pule la pantalla de ingreso con los cinco ajustes que aprobé de la maqueta, y lleva a toda la app los que decidí así.

[Contexto]
- La maqueta y mis decisiones del 29 de noviembre están en la sección 3 y el encabezado de docs/evidencia-sesion-17-mejoras-visuales.md. Van los puntos 1 a 5; los puntos 6 y 7 no van.
- El estilo es «Bitácora de ruta» (evidencia de sesión 14). Las imágenes del sedán y el taxi son de la sesión 11.
- Las etiquetas van fijas encima de cada casilla, como decidí el 27 de noviembre.

[Datos o archivos]
- apps/web-app/src/components/layout/PantallaBienvenida.tsx (también la usa features/auth/CargandoSesion.tsx)
- apps/web-app/src/components/layout/ColorModeToggle.tsx
- apps/web-app/src/features/auth/PaginaIngreso.tsx
- apps/web-app/src/theme/theme.ts y apps/web-app/src/theme/colors.ts
- apps/web-app/src/assets/marca/imagenes.ts
- Asesor_Técnico/Sesión_11/imagenes-ia/sedan-sin-fondo.png y taxi-sin-fondo.png
- Asesor_Técnico/Sesión_17/maqueta-ingreso/ (la maqueta, con sus medidas y colores)
- Los scripts de Chrome de Asesor_Técnico/Sesión_17/scripts-prueba-visual/navegador/

[Restricciones]
- Carros: el sedán y el taxi separados, mirando hacia el mismo lado, cada uno con una sombra suave debajo; la vía se desvanece a los lados y hacia abajo. Crea las imágenes nuevas en WebP desde los recortes de la sesión 11, en 1x y 2x para el tamaño en que se muestran; son decorativas. Se ve igual en el ingreso y en «Cargando tu sesión». Si la imagen de la pareja queda sin uso, quítala.
- Botón de modo claro u oscuro: sin borde, con fondo crema y sombra suave, solo en la pantalla de bienvenida. El del encabezado de la app no cambia.
- Tarjeta del ingreso: sin la línea punteada del tiquete, con un borde tenue y sombra suave, en claro y oscuro. Las demás tarjetas no cambian.
- Aviso informativo: fondo gris azulado en toda la app, con el ícono y el texto en azul, con contraste de 4,5:1 o más en claro y oscuro. Cambia el color en un solo lugar del tema.
- Casillas: en toda la app, esquinas de 12 px y, al tener el foco, borde de tinta de 2 px con un anillo suave, que se vea en claro y oscuro.
- Sin asteriscos solo en el ingreso. Los dos campos siguen siendo obligatorios para el navegador y el lector de pantalla. Los otros formularios conservan sus asteriscos.
- No agregues el enlace «¿Olvidaste tu contraseña?», el pie de versión y términos ni el degradado del botón «Ingresar».
- El amarillo solo rellena; nunca es texto ni borde.
- Actualiza las comprobaciones de Chrome que esperan el tiquete, el borde del botón o los asteriscos del ingreso, y agrega las de los cambios nuevos.
- Si a algún ancho algo no cabe, detente y muéstrame la captura con opciones antes de seguir.
- No cambies core-service, Neon, Hasura Cloud ni los .env. No agregues dependencias. No hagas commits ni push.

[Formato de salida] Archivos creados o cambiados, con una frase cada uno; los comandos ejecutados; las guías consultadas y lo que apliqué; una tabla con cada comprobación y su resultado real, y capturas para esta evidencia.

[Criterios de aceptación]
- npm run build, npm test, npm run test:e2e, npm run lint y npm audit terminan bien desde la raíz.
- En Chrome, a 360, 768 y 1280 px, en claro y oscuro: el ingreso y «Cargando tu sesión» muestran los carros separados, sin desplazamiento horizontal; la tarjeta del ingreso no tiene el tiquete; el ingreso no muestra asteriscos y los otros formularios sí.
- El aviso informativo tiene el fondo nuevo y contraste de 4,5:1 o más en todas las pantallas que lo muestran.
- Las casillas de todos los formularios tienen esquinas de 12 px y un foco visible.
- Ningún texto amarillo; los contrastes cumplen lo que pide la sesión 14.
- Los recorridos de la flota, vencimientos, documentos, gastos, categorías, ingresos, vehículos e ingreso a la cuenta siguen pasando. La consola no muestra errores.
```

**Archivos creados o cambiados** (en `apps/web-app/src/`)

| Archivo | Qué cambió |
|---|---|
| `components/layout/PantallaBienvenida.tsx` | Los dos carros van separados, en un componente nuevo, `CarrosDeBienvenida`, cada uno con su sombra. La vía se desvanece hacia los lados y hacia abajo con una máscara. La tarjeta tiene esquinas de 16 px, un borde tenue y sombra suave. Se quitó `CorteTiquete` |
| `components/layout/ColorModeToggle.tsx` | Opción `flotante`: sin borde y con sombra suave. Solo la usa la pantalla de bienvenida; el botón del encabezado queda igual |
| `features/auth/PaginaIngreso.tsx` | Sin el corte del tiquete y sin asteriscos en las etiquetas; los dos campos siguen con `required` |
| `theme/colors.ts` | El fondo del aviso informativo pasa a gris azulado: `#E4E8EE` en claro y `#222936` en oscuro |
| `theme/theme.ts` | Las casillas tienen esquinas de 12 px y, con foco, un borde de tinta de 2 px y un anillo suave. El contorno queda transparente para el modo de alto contraste de Windows |
| `assets/marca/imagenes.ts` | `imagenesBienvenida`, con el sedán y el taxi por separado, en lugar de `imagenBienvenida` |
| `assets/marca/particular-200.webp`, `particular-400.webp`, `taxi-200.webp` y `taxi-400.webp` | Nuevas, hechas desde los recortes de la sesión 11 con `Asesor_Técnico/Sesión_17/imagenes-bienvenida/procesar.py` |
| `assets/marca/bienvenida-600.webp` y `bienvenida-900.webp` | Eliminadas: la pareja de carros juntos quedó sin uso |
| `guia/GuiaVisual.tsx` | La sección «Marca» muestra los dos carros nuevos sobre la vía |

Fuera de la web-app, la [guía de desarrollo](guia-desarrollo.md) explica las imágenes nuevas y cómo se quita el asterisco en el ingreso.

**Comandos ejecutados**, desde la raíz, con Node 24.22.2 y npm 12.2.3: `npm run build`, `npm test`, `npm run test:e2e`, `npm run lint` y `npm audit`. Las imágenes se hicieron con `python3 -I procesar.py apps/web-app/src/assets/marca`. Las pruebas en Chrome se ejecutaron desde `Asesor_Técnico/Sesión_17/scripts-prueba-visual/navegador/`: `node prueba-avisos-casillas.mjs` (nueva), `node prueba-flota.mjs`, `node prueba-vencimientos.mjs`, `node prueba-documentos.mjs`, `node prueba-gastos.mjs`, `node prueba-categorias.mjs`, `node prueba-ingresos.mjs`, `node estilo.mjs`, y con `DATOS=sesion10`, `node recorrido-vehiculos.mjs` y `node prueba-ingreso.mjs`.

**Guías de Modern Web Guidance consultadas** (telemetría apagada, búsquedas genéricas): `forms` y `teaser`.
- **`teaser`:** la vía se desvanece con `mask-image` y `mask-composite`, sin el prefijo `-webkit-`, porque la guía dice que las máscaras son de uso general desde 2023: «No fallback is needed. DO NOT add `-webkit-mask-image` declarations».
- **`forms`:** el foco de las casillas no se quita sin reemplazo («Never disable focus outlines (`outline:none`) without providing a high-contrast alternative»). El borde de tinta de 2 px es el indicador, y el contorno transparente aparece en el modo de alto contraste.
- **Choque con `forms`:** la guía pide marcar los campos obligatorios en la etiqueta y con `required` («indicate clearly which fields are required both visually in the label and programmatically»). En el ingreso quité el asterisco, como decidí; los dos campos siguen con `required` y, si uno queda vacío, el mensaje lo dice debajo. En los demás formularios el asterisco sigue.
- La búsqueda también sugirió `natural-interactions`, `accessibility` y `deliver-optimized-decorative-images`. No los consulté, porque el cambio no tocaba animaciones ni imágenes de fondo en CSS.

**Comprobaciones en el repositorio:**

| Comprobación | Comando | Resultado real |
|---|---|---|
| Compilación | `npm run build` | Código de salida 0. El paquete principal de la web-app mide 608,57 kB; Vite repite el aviso conocido de los 500 kB |
| Pruebas unitarias | `npm test` | 219 pruebas en 18 archivos, sin errores |
| Pruebas e2e | `npm run test:e2e` | 66 pruebas en 3 archivos, sin errores |
| Lint | `npm run lint` | Código de salida 0 en core-service y en la web-app |
| Dependencias | `npm audit` | «found 0 vulnerabilities». No agregué dependencias |

**Comprobación en Chrome.** Mismos scripts y mismo Hasura falso que en el prompt 1, sin Neon ni los `.env`. Los puertos estaban libres. Actualicé tres scripts:
- **`prueba-ingreso.mjs`:** ahora espera los dos carros separados, la vía con máscara, la tarjeta sin el corte del tiquete, el botón de modo sin borde, la etiqueta sin asterisco y el foco en el borde de 2 px.
- **`estilo.mjs`:** mide el foco de las casillas en su borde de 2 px y no en el contorno, que ahora es transparente. La primera vez falló en 96 comprobaciones, todas del foco de las casillas, porque seguía midiendo el contorno.
- **`prueba-avisos-casillas.mjs`:** es nueva y revisa el aviso y las casillas en toda la app.

| Prueba | Resultado real |
|---|---|
| Avisos y casillas (`prueba-avisos-casillas.mjs`, nueva) | «69 de 69 correctas» |
| Ingreso a la cuenta (`prueba-ingreso.mjs`) | 63 comprobaciones correctas, sin fallas. La primera vez fallaron 4: esperaba un solo «intersect» y el navegador lo repite por cada capa de la máscara; corregí la comprobación |
| La flota (`prueba-flota.mjs`) | «284 de 284 correctas» |
| Vencimientos (`prueba-vencimientos.mjs`) | «61 de 61 correctas» |
| Documentos (`prueba-documentos.mjs`) | «73 de 73 correctas» |
| Gastos (`prueba-gastos.mjs`) | «88 de 88 correctas» |
| Categorías (`prueba-categorias.mjs`) | «108 de 108 correctas» |
| Ingresos (`prueba-ingresos.mjs`) | «65 de 65 correctas» |
| Vehículos de la sesión 10 (`recorrido-vehiculos.mjs`) | «Todas las comprobaciones salieron bien.» |
| Estilo «Bitácora de ruta» (`estilo.mjs`) | «1045 de 1045 correctas»; el foco más bajo es de 6,47:1, y el de las casillas, 16,06:1 en claro y 14,46:1 en oscuro |

| Qué se probó | Resultado |
|---|---|
| Los carros | A 1280 y 360 px, en claro y oscuro: dos carros sin texto alternativo, de 200 px (132 px en el celular), separados 64 px (20 px), y los dos bajan lo mismo sobre la vía (30 px, o 22 px en el celular). En «Comprobando tu sesión…», igual |
| La vía y la tarjeta | La vía tiene la máscara de dos degradados. La tarjeta tiene esquinas de 16 px y sombra, no tiene el corte del tiquete y sigue montada 20 px sobre la vía |
| El botón de modo | Sin borde y con sombra en la bienvenida; el del encabezado sigue con borde |
| El aviso informativo | En el ingreso tras cerrar la sesión y en cinco pantallas más: el detalle, los ingresos, los gastos y los documentos de DEF321 (desactivado), y los ingresos de ABC123 (sin inDrive). Fondo nuevo, ícono y texto en azul, con contraste de 5,45:1 en claro y 6,29:1 en oscuro, a 1280 y 360 px |
| Las casillas | En seis formularios (nuevo vehículo, editar vehículo, ingresos, gastos, categorías y documentos), a 1280 y 360 px, en claro y oscuro: esquinas de 12 px y asteriscos donde los había. Con Tab, el borde pasa a tinta de 2 px (17,5:1 en claro y 14,46:1 en oscuro) con el anillo |
| El ingreso | Sin asteriscos; los dos campos siguen con `required`. El orden con Tab no cambia, y los mensajes de campos vacíos, el rechazo, «Cerraste tu sesión.» y «Reintentar» siguen igual |
| Anchos y consola | Ningún desplazamiento horizontal; la consola sin errores ni advertencias |

Esta comprobación fue en emulación del navegador, no en un dispositivo real. El aviso de una categoría desactivada al editar un gasto no se revisó en la prueba nueva, porque los datos ficticios no lo muestran. Usa el mismo color del tema, y `estilo.mjs` lo mide en «editar-gasto-desactivada».

**Decisiones durante el prompt.** Claude Code no me hizo preguntas. Decidió:
- **Recorte de los carros:** quitó los bordes casi transparentes, para que las llantas de los dos toquen la vía a la misma altura.
- **La tarjeta de «Comprobando tu sesión…»:** cambia igual que la del ingreso, porque es la misma tarjeta de la pantalla de bienvenida.
- **La sombra del botón de modo:** toma el color de la tinta, como en la maqueta: oscura en modo claro y clara en modo oscuro.
- **El contorno transparente en las casillas:** así el foco se sigue viendo en el modo de alto contraste de Windows, que quita las sombras.

**Capturas.** Datos ficticios, con el Hasura falso; los anchos son emulación del navegador. En `Asesor_Técnico/Sesión_17/scripts-prueba-visual/navegador/` quedan con sus nombres originales en `capturas-ingreso/` y `capturas-avisos-casillas/`.

**Captura 15.** El ingreso a 1280 × 800, en modo claro.

![El ingreso: los dos carros separados sobre la vía que se desvanece, la tarjeta sin tiquete y las casillas sin asteriscos](evidencia-sesion-17/capturas/15-ingreso-1280-claro.png)

**Captura 16.** El ingreso en el celular, a 360 × 800, en modo oscuro.

![El ingreso en el celular en modo oscuro, con los carros más pequeños y el botón de modo sin borde](evidencia-sesion-17/capturas/16-ingreso-360-oscuro.png)

**Captura 17.** Después de cerrar la sesión: el aviso «Cerraste tu sesión.» con el fondo gris azulado.

![El ingreso en el celular con el aviso gris azulado «Cerraste tu sesión.»](evidencia-sesion-17/capturas/17-cerraste-sesion-360-claro.png)

**Captura 18.** «Comprobando tu sesión…», con los mismos carros.

![La pantalla de comprobación de sesión con los dos carros separados](evidencia-sesion-17/capturas/18-comprobando-sesion-360-claro.png)

**Captura 19.** El aviso informativo en otra pantalla: el detalle de DEF321, desactivado, en modo oscuro.

![El detalle de un vehículo desactivado con el aviso informativo gris azulado en modo oscuro](evidencia-sesion-17/capturas/19-aviso-desactivado-1280-oscuro.png)

**Captura 20.** El foco del teclado en una casilla del formulario de nuevo vehículo: el borde de tinta de 2 px con su anillo.

![El formulario de nuevo vehículo con la casilla de la placa enfocada](evidencia-sesion-17/capturas/20-foco-nuevo-vehiculo-1280-claro.png)

**Captura 21.** El foco en el formulario de gastos, en el celular y en modo oscuro; los asteriscos siguen.

![El formulario de gastos en el celular en modo oscuro, con la fecha enfocada y los asteriscos en las etiquetas](evidencia-sesion-17/capturas/21-foco-gastos-360-oscuro.png)

### Prompt 3 · web-app: la letra Saira (29 de noviembre de 2026)

**Antes de enviarlo:** revisé el borrador y el 29 de noviembre le escribí a Claude Code «Si, sigamos con el prompt 3.», en el mismo mensaje en que le pedí revisar la vía del modo oscuro, sin pegar el prompt. Claude Code ejecutó este texto, sin cambios.

Texto exacto enviado:

```text
[Rol] Actúa como desarrollador frontend con experiencia en React, TypeScript, Material UI y accesibilidad. Explícame las decisiones en lenguaje sencillo.

[Objetivo] Cambia la letra de toda la web-app de Barlow a Saira, como en la opción E de la maqueta que escogí.

[Contexto]
- La maqueta y mi decisión del 29 de noviembre están en la sección 4 y el encabezado de docs/evidencia-sesion-17-mejoras-visuales.md.
- Barlow la escogí en la sesión 11 (evidencia de sesión 11), en lugar de Roboto. Hoy va dentro de la web-app, con @fontsource/barlow, para no depender de internet.
- Saira es más ancha que Barlow: en la maqueta, las cifras salieron cerca de un 13 % más anchas.

[Datos o archivos]
- apps/web-app/src/theme/AppTheme.tsx (carga la letra)
- apps/web-app/src/theme/theme.ts (la familia, la escala y sus comentarios)
- apps/web-app/package.json y package-lock.json
- apps/web-app/guia-visual.html y apps/web-app/src/guia/ (si mencionan la letra)
- Asesor_Técnico/Sesión_17/maqueta-letras/ (la maqueta y sus capturas)
- Los scripts de Chrome de Asesor_Técnico/Sesión_17/scripts-prueba-visual/navegador/

[Restricciones]
- Saira va dentro de la web-app con el paquete @fontsource/saira, en su versión estable más reciente, y solo con los pesos que usa el tema. Antes de agregarlo, revisa que su licencia permita usarlo y si trae scripts de instalación (npm 12 los bloquea). Quita @fontsource/barlow si queda sin uso.
- Toda la app usa Saira, también las placas, las cifras y los formularios, como en la maqueta. Las cifras siguen midiendo lo mismo con cualquier dígito.
- Conserva la escala de tamaños y pesos del tema. Si a algún ancho un texto no cabe o cambia de línea donde antes no lo hacía (por ejemplo, los conteos, las etiquetas o los botones a 360 px), detente y muéstrame la captura con opciones antes de ajustar.
- Actualiza los comentarios del código que nombran Barlow.
- No cambies core-service, Neon, Hasura Cloud ni los .env. La única dependencia nueva es la letra. No hagas commits ni push.

[Formato de salida] Archivos creados o cambiados, con una frase cada uno; los comandos ejecutados; las guías consultadas y lo que apliqué; una tabla con cada comprobación y su resultado real, y capturas para esta evidencia.

[Criterios de aceptación]
- npm run build, npm test, npm run test:e2e, npm run lint y npm audit terminan bien desde la raíz.
- En Chrome, la letra cargada es Saira y sale de los archivos de la web-app, no de internet.
- En todas las pantallas, a 360, 768 y 1280 px, en claro y oscuro, no hay desplazamiento horizontal.
- Ningún texto amarillo; los contrastes cumplen lo que pide la sesión 14.
- Los recorridos de la flota, vencimientos, documentos, gastos, categorías, ingresos, vehículos e ingreso a la cuenta siguen pasando. La consola no muestra errores.
```

**Cómo se comprobó que el texto cabe.** Antes de cambiar la letra, Claude Code escribió `lineas.mjs`. El script cuenta en cuántas líneas queda cada texto visible de 13 pantallas (el ingreso, la flota, tres detalles, nuevo y editar vehículo, ingresos, gastos, categorías y documentos) a 360, 768 y 1280 px. Midió 1095 textos con Barlow dos veces seguidas y salió lo mismo, así que la medida es estable. Con Saira, 11 textos cambiaron de línea, todos en el detalle del vehículo:
- **«DOCUMENTOS», en la tarjeta «Registros»:** se partía a mitad de palabra a 360 y 768 px, con la «S» sola abajo.
- **Textos que bajan completos a una segunda línea:** «Vehículo de ejemplo» (la marca), «Vigente hasta el 16 de enero de 2027» y «Tiene 1 registro: por eso no se puede eliminar.». Ya pasaba con «Conductor de ejemplo».

Como pedía el prompt, Claude Code se detuvo y me mostró las capturas con dos arreglos, probados solo en Chrome: A, la etiqueta en letra normal por debajo de 900 px, y B, en mayúscula con menos espacio entre letras. Recomendó la A porque deja margen si el celular usa letra grande, y es lo mismo que decidí el 27 de noviembre para los conteos de «Mis vehículos». Escogí la A. Con ella, 5 textos cambian de línea, todos completos y sin partir palabras.

**Captura 22.** El detalle del taxi a 360 px, con Barlow y con Saira antes del arreglo: «DOCUMENTO» y la «S» abajo.

![El detalle del vehículo con Barlow y con Saira, lado a lado; con Saira la etiqueta DOCUMENTOS se parte](evidencia-sesion-17/capturas/22-letra-detalle-360-claro.png)

**Captura 23.** La tarjeta «Registros» a 360 y 768 px: sin arreglo, con la opción A y con la opción B.

![La tarjeta Registros en tres versiones por ancho: sin arreglo, en letra normal y en mayúscula con menos espacio](evidencia-sesion-17/capturas/23-letra-registros-opciones.png)

**Archivos creados o cambiados** (en `apps/web-app/`)

| Archivo | Qué cambió |
|---|---|
| `package.json` y `package-lock.json` (en la raíz) | Se agregó `@fontsource/saira` 5.3.0 y se quitó `@fontsource/barlow` |
| `src/theme/AppTheme.tsx` | Carga Saira en los pesos 400, 500, 600 y 700, en lugar de Barlow |
| `src/theme/theme.ts` | La familia de letra es Saira; los comentarios ya no nombran Barlow. La escala de tamaños y pesos no cambió |
| `src/features/vehiculos/PaginaVehiculo.tsx` | En «Registros», la etiqueta va en letra normal por debajo de 900 px (opción A) |

Fuera de la web-app, la [guía de desarrollo](guia-desarrollo.md) dice que la letra es Saira desde esta sesión.

**El paquete.** `@fontsource/saira` 5.3.0 es la versión de la etiqueta `latest` de npm. Tiene licencia OFL-1.1, que permite usar la letra en la app, y no trae scripts de instalación, así que `allowScripts` no cambió. Igual que Barlow, trae los archivos de otros alfabetos (latín extendido y vietnamita), pero el navegador solo descarga los que necesita: en la prueba, solo bajó `saira-latin-*`.

**Comandos ejecutados**, desde la raíz, con Node 24.22.2 y npm 12.2.3: `npm install @fontsource/saira@^5.3.0 -w apps/web-app`, `npm uninstall @fontsource/barlow -w apps/web-app`, `npm run build`, `npm test`, `npm run test:e2e`, `npm run lint` y `npm audit`. En Chrome, desde `Asesor_Técnico/Sesión_17/scripts-prueba-visual/navegador/`: `node lineas.mjs barlow`, `node lineas.mjs saira`, `node lineas.mjs saira-a` y `node lineas.mjs comparar …` (nuevo), los mismos recorridos del prompt 2 y, para el arreglo, `node registros.mjs` en `Asesor_Técnico/Sesión_17/maqueta-letras/`.

**Guías de Modern Web Guidance consultadas** (telemetría apagada, búsquedas genéricas): `visually-stable-font-fallbacks`. Confirmó que el ajuste que el tema ya tenía, `font-size-adjust: from-font`, sirve igual con Saira, así que no cambié nada por ella. La búsqueda también sugirió `performance`, `visually-stable-mixed-fonts` y `typography`; no hicieron falta, porque la app usa una sola letra y la escala no cambió.

**Comprobaciones en el repositorio:**

| Comprobación | Comando | Resultado real |
|---|---|---|
| Compilación | `npm run build` | Código de salida 0. El paquete principal mide 608,68 kB; Vite repite el aviso conocido de los 500 kB. Cada peso de Saira en latín pesa unos 14 kB |
| Pruebas unitarias | `npm test` | 219 pruebas en 18 archivos, sin errores |
| Pruebas e2e | `npm run test:e2e` | 66 pruebas en 3 archivos, sin errores |
| Lint | `npm run lint` | Código de salida 0 en core-service y en la web-app |
| Dependencias | `npm audit` | «found 0 vulnerabilities». La única dependencia nueva es la letra |

**Comprobación en Chrome.** Mismos scripts y mismo Hasura falso, sin Neon ni los `.env`. `prueba-ingreso.mjs` ahora espera Saira y revisa que sus archivos salgan de la web-app.

| Prueba | Resultado real |
|---|---|
| Ingreso a la cuenta (`prueba-ingreso.mjs`) | 67 comprobaciones correctas, sin fallas. La primera corrida se detuvo por un error mío en el script: una expresión regular mal escapada. En la segunda fallaron 4, porque pedía también el peso 500 y esa pantalla no lo usa, así que el navegador no lo descarga. Corregí las dos cosas |
| Avisos y casillas (`prueba-avisos-casillas.mjs`) | «69 de 69 correctas» |
| La flota (`prueba-flota.mjs`) | «284 de 284 correctas» |
| Vencimientos (`prueba-vencimientos.mjs`) | «61 de 61 correctas» |
| Documentos (`prueba-documentos.mjs`) | «73 de 73 correctas» |
| Gastos (`prueba-gastos.mjs`) | «88 de 88 correctas» |
| Categorías (`prueba-categorias.mjs`) | «108 de 108 correctas» |
| Ingresos (`prueba-ingresos.mjs`) | «65 de 65 correctas» |
| Vehículos de la sesión 10 (`recorrido-vehiculos.mjs`) | «Todas las comprobaciones salieron bien.» |
| Estilo «Bitácora de ruta» (`estilo.mjs`) | «1045 de 1045 correctas»: contrastes, foco, encabezado en una línea, cifras de ancho fijo y ningún desplazamiento horizontal |
| Líneas de cada texto (`lineas.mjs`, nuevo) | Con la opción A, 5 de 1095 textos cambian de línea respecto a Barlow, todos completos |

| Qué se probó | Resultado |
|---|---|
| La letra | Saira cargada en los pesos que usa el ingreso (400, 600 y 700). Los archivos salen de `localhost:5173`, es decir, de la web-app, y no de internet |
| Que el texto quepa | Ninguna palabra partida; ningún desplazamiento horizontal en ninguna pantalla, a 360, 768 y 1280 px, en claro y oscuro |
| Las cifras | Siguen midiendo lo mismo con cualquier dígito (comprobado en `estilo.mjs`) |
| Consola | Sin errores ni advertencias |

Esta comprobación fue en emulación del navegador, no en un dispositivo real.

**Decisiones durante el prompt.**
- Claude Code se detuvo una vez para preguntarme por el arreglo de «Registros»; escogí la A.
- **Por qué la A solo cambia por debajo de 900 px:** desde ese ancho, «Registros» tiene espacio y la etiqueta sigue en mayúscula, como en el resto de la app.
- **La guía visual (`guia-visual.html` y `src/guia/`):** no nombraba la letra, así que no cambió.

**Capturas.** Datos ficticios, con el Hasura falso; los anchos son emulación del navegador. En `Asesor_Técnico/Sesión_17/scripts-prueba-visual/navegador/` quedan con sus nombres originales en `capturas-ingreso/` y `capturas-estilo/`; las de Barlow, en `capturas-estilo-barlow/`.

**Captura 26.** El ingreso con Saira, a 1280 × 800.

![El ingreso con la letra Saira](evidencia-sesion-17/capturas/26-saira-ingreso-1280-claro.png)

**Captura 27.** «Mis vehículos» con Saira, en modo oscuro.

![Mis vehículos con la letra Saira en modo oscuro](evidencia-sesion-17/capturas/27-saira-flota-1280-oscuro.png)

**Captura 28.** El detalle del taxi a 360 px, con «Registros» en letra normal.

![El detalle del vehículo en el celular con Saira y la tarjeta Registros con Ingresos, Gastos y Documentos en letra normal](evidencia-sesion-17/capturas/28-saira-detalle-360-claro.png)

**Captura 29.** Los gastos en el celular, en modo oscuro.

![La página de gastos en el celular con Saira en modo oscuro](evidencia-sesion-17/capturas/29-saira-gastos-360-oscuro.png)

### Prompt 4 · web-app: la vía del modo oscuro y la separación del ingreso (29 de noviembre de 2026)

**Antes de enviarlo:** revisé el borrador y el 29 de noviembre le escribí a Claude Code «Sigamos con el prompt 4. graicas», sin pegar el prompt. Claude Code ejecutó este texto, sin cambios.

Texto exacto enviado:

```text
[Rol] Actúa como desarrollador frontend con experiencia en React, TypeScript, Material UI y accesibilidad. Explícame las decisiones en lenguaje sencillo.

[Objetivo] En la pantalla de bienvenida, aclara la vía del modo oscuro con el tono D de la maqueta y separa los carros de la frase de arriba y la tarjeta de la vía, con la separación moderada, sin agrandar nada.

[Contexto]
- Las maquetas y mis decisiones del 29 de noviembre están en la sección 5 y el encabezado de docs/evidencia-sesion-17-mejoras-visuales.md.
- Hoy la vía del modo oscuro es #262B34 y casi no se distingue del fondo (1,33:1). Con el tono D, #636B78, se separa del fondo (3,52:1) y de la tarjeta (3,21:1), y la línea amarilla queda en 3,51:1. El modo claro no cambia.
- Hoy los carros quedan a 25 px de la frase desde 600 px y a 20 px en el celular, y la tarjeta se monta 20 px sobre la vía. Con la separación moderada, los carros quedan a 49 px de la frase desde 600 px y a 30 px en el celular, y la tarjeta queda 28 px debajo de la vía desde 600 px y 16 px en el celular.
- La pantalla de bienvenida la usan el ingreso y «Comprobando tu sesión…».

[Datos o archivos]
- apps/web-app/src/theme/colors.ts
- apps/web-app/src/components/layout/PantallaBienvenida.tsx y apps/web-app/src/guia/GuiaVisual.tsx
- Asesor_Técnico/Sesión_17/maqueta-via/ y Asesor_Técnico/Sesión_17/maqueta-separacion/ (las maquetas y sus medidas)
- Los scripts de Chrome de Asesor_Técnico/Sesión_17/scripts-prueba-visual/navegador/, entre ellos prueba-ingreso.mjs, que hoy espera la tarjeta montada 20 px sobre la vía

[Restricciones]
- Cambia el color de la vía del modo oscuro a #636B78 en un solo lugar del tema. El modo claro, la línea amarilla y la máscara que desvanece la vía no cambian.
- Cambia solo los márgenes que dan la separación. No cambies tamaños de letra, de casillas, de botones, de la tarjeta ni de los carros, y los carros siguen apoyados sobre la vía.
- En el celular, la casilla del correo sigue terminando en la mitad de arriba de una pantalla de 360 × 800.
- Actualiza los comentarios de PantallaBienvenida.tsx que dicen que la tarjeta va montada sobre la vía.
- Ajusta prueba-ingreso.mjs a la medida nueva y agrega el color de la vía en los dos modos con sus contrastes.
- El amarillo solo rellena; nunca es texto ni borde.
- Si algo se ve mal, por ejemplo el borde que se desvanece debajo de la vía o la sombra de los carros, detente y muéstrame la captura con opciones antes de seguir.
- No cambies core-service, Neon, Hasura Cloud ni los .env. No agregues dependencias. No hagas commits ni push.

[Formato de salida] Archivos creados o cambiados, con una frase cada uno; los comandos ejecutados; las guías consultadas y lo que apliqué; una tabla con cada comprobación y su resultado real, y capturas para esta evidencia.

[Criterios de aceptación]
- npm run build, npm test, npm run test:e2e, npm run lint y npm audit terminan bien desde la raíz.
- En Chrome, a 360, 768 y 1280 px: en modo oscuro la vía es #636B78, con contraste de 3,5:1 o más con el fondo y la línea amarilla de 3,5:1 o más sobre la vía; en modo claro la vía sigue siendo #2B3039.
- En el ingreso y en «Comprobando tu sesión…», las separaciones son las de la maqueta (±2 px), la tarjeta no toca la vía y la casilla del correo termina antes de los 400 px en el celular.
- El ingreso, «Comprobando tu sesión…» y la guía visual se ven sin desplazamiento horizontal.
- Los recorridos de la flota, vencimientos, documentos, gastos, categorías, ingresos, vehículos, avisos y casillas, ingreso a la cuenta y estilo siguen pasando. La consola no muestra errores.
```

**Archivos creados o cambiados** (en `apps/web-app/`)

| Archivo | Qué cambió |
|---|---|
| `src/theme/colors.ts` | La vía del modo oscuro pasa de `#262B34` a `#636B78`, con un comentario de por qué no es más clara. El modo claro sigue en `#2B3039` |
| `src/components/layout/PantallaBienvenida.tsx` | Los carros bajan con un margen de 24 px en el celular y 40 px desde 600 px (antes 14 y 16), y la tarjeta queda 16 y 28 px debajo de la vía, en lugar de montarse 20 px sobre ella. Sin la superposición, la tarjeta ya no necesita ir por encima de la vía, así que se quitó esa regla y su comentario. El comentario de arriba explica la separación y el límite del celular |

`GuiaVisual.tsx` no cambió: usa los mismos carros y el mismo color del tema, así que muestra el tono nuevo sin tocarla. Como el margen de arriba está en los carros, en la guía también queda más espacio sobre ellos.

**Comandos ejecutados**, desde la raíz, con Node 24.22.2 y npm 12.2.3: `npm run build`, `npm test`, `npm run test:e2e`, `npm run lint` y `npm audit`. En Chrome, desde `Asesor_Técnico/Sesión_17/scripts-prueba-visual/navegador/`: `DATOS=sesion10 node prueba-ingreso.mjs` (actualizado) y los mismos recorridos del prompt 3.

**Guías de Modern Web Guidance consultadas** (telemetría apagada, búsquedas genéricas): `form-factor-adaptation`. Pide que nada se corte ni se desborde hasta 320 px de ancho, así que `prueba-ingreso.mjs` ahora mide también 320 y 768 px, además de 360 y 1280. La búsqueda también sugirió `forms` y `autofill-sign-in-form`, que ya se habían aplicado en el ingreso y no cambian con este prompt. La herramienta avisó que hay una versión más nueva de la skill instalada en esta máquina; no la actualicé.

**Comprobaciones en el repositorio:**

| Comprobación | Comando | Resultado real |
|---|---|---|
| Compilación | `npm run build` | Código de salida 0. El paquete principal mide 608,67 kB; Vite repite el aviso conocido de los 500 kB |
| Pruebas unitarias | `npm test` | 219 pruebas en 18 archivos, sin errores |
| Pruebas e2e | `npm run test:e2e` | 66 pruebas en 3 archivos, sin errores |
| Lint | `npm run lint` | Código de salida 0 en core-service y en la web-app |
| Dependencias | `npm audit` | «found 0 vulnerabilities». No hay dependencias nuevas |

**Comprobación en Chrome.** Mismos scripts y mismo Hasura falso, sin Neon ni los `.env`. `prueba-ingreso.mjs` ya no espera la tarjeta montada 20 px sobre la vía. Ahora mide la separación de la frase a los carros y de la vía a la tarjeta, el color de la vía en los dos modos con sus contrastes, y que la casilla del correo termine en la mitad de arriba en el celular. Lo hace a 1280, 768, 360 y 320 px, en claro y oscuro, en el ingreso, en «Comprobando tu sesión…» y sin conexión.

| Prueba | Resultado real |
|---|---|
| Ingreso a la cuenta (`prueba-ingreso.mjs`, actualizado) | 126 comprobaciones correctas, sin fallas, después de las dos correcciones del script que explico abajo |
| Avisos y casillas (`prueba-avisos-casillas.mjs`) | «69 de 69 correctas» |
| La flota (`prueba-flota.mjs`) | «284 de 284 correctas» |
| Vencimientos (`prueba-vencimientos.mjs`) | «61 de 61 correctas» |
| Documentos (`prueba-documentos.mjs`) | «73 de 73 correctas» |
| Gastos (`prueba-gastos.mjs`) | «88 de 88 correctas» |
| Categorías (`prueba-categorias.mjs`) | «108 de 108 correctas» |
| Ingresos (`prueba-ingresos.mjs`) | «65 de 65 correctas» |
| Vehículos de la sesión 10 (`recorrido-vehiculos.mjs`) | «Todas las comprobaciones salieron bien.» |
| Estilo «Bitácora de ruta» (`estilo.mjs`) | «1045 de 1045 correctas» |
| Guía visual (`guia-prompt4.mjs`, nuevo) | La vía en `#636B78` en oscuro y `#2B3039` en claro, a 1280 y 360 px, sin desplazamiento horizontal y con la consola sin errores ni advertencias |

| Qué se probó | Resultado |
|---|---|
| El color de la vía | En oscuro, `rgb(99, 107, 120)`, con 3,52:1 contra el fondo y la línea amarilla a 3,51:1 sobre la vía. En claro sigue en `rgb(43, 48, 57)` |
| La separación | Igual a la maqueta en el ingreso, en «Comprobando tu sesión…» y sin conexión: de la frase a los carros, 30 px en el celular y 49 desde 600 px; de la vía a la tarjeta, 16 y 28 px |
| El celular | La casilla del correo va de 334 a 390 px a 360 de ancho, y de 333 a 389 px a 320, en la mitad de arriba de una pantalla de 800 |
| Desplazamiento horizontal | Ninguno a 1280, 768, 360 y 320 px, en claro y oscuro |
| Consola | Sin errores ni advertencias |

**Decisiones y problemas durante el prompt.**
- En la primera corrida de `prueba-ingreso.mjs` fallaron 2 comprobaciones en «Comprobando tu sesión…» y sin conexión: los carros quedaban a 24 y 40 px de la frase, y no a 30 y 49. La pantalla estaba bien; el error era mío en el script. La maqueta medía hasta el techo del sedán, y el script, hasta el del taxi, que es más alto por el aviso del techo. Ahora el script mide igual que la maqueta.
- En la segunda corrida fallaron 2 a 320 px: los carros miden 130 px y no 132. A ese ancho no caben dos carros de 132 px con su separación y se encogen un poco, sin desplazamiento horizontal. Ya pasaba antes de este prompt, porque 320 px no se medía. Lo anoté en el script como lo esperado.

**Capturas.** Datos ficticios, con el Hasura falso; los anchos son emulación del navegador. En `Asesor_Técnico/Sesión_17/scripts-prueba-visual/navegador/capturas-ingreso/` quedan con sus nombres originales.

**Captura 34.** El ingreso a 1280 × 800 en modo oscuro, con la vía en el tono D y la tarjeta separada de la vía.

![El ingreso en modo oscuro con la vía gris clara y la tarjeta separada debajo de ella](evidencia-sesion-17/capturas/34-separacion-ingreso-1280-oscuro.png)

**Captura 35.** El ingreso en el celular, a 360 × 800, en modo claro.

![El ingreso en el celular con más espacio entre la frase, los carros, la vía y la tarjeta](evidencia-sesion-17/capturas/35-separacion-ingreso-360-claro.png)

**Captura 36.** «Comprobando tu sesión…» en el celular, con la misma separación.

![La pantalla Comprobando tu sesión en el celular, con la tarjeta separada de la vía](evidencia-sesion-17/capturas/36-separacion-comprobando-360-claro.png)

**Captura 37.** La sección «Marca» de la guía visual en el celular, en modo oscuro, con la vía en el tono D.

![La sección Marca de la guía visual en modo oscuro, con los dos carros sobre la vía gris](evidencia-sesion-17/capturas/37-guia-marca-360-oscuro.png)

### Prompt 5 · web-app: el espacio, el mapa, su animación y la firma en la pantalla de bienvenida (30 de noviembre de 2026)

**Antes de enviarlo:** revisé el borrador y el 30 de noviembre le escribí a Claude Code «Listo, ejecuta el prompt 5. gracias», sin pegar el prompt. Claude Code ejecutó este texto, sin cambios.

Texto exacto enviado:

```text
[Rol] Actúa como desarrollador frontend con experiencia en React, TypeScript, Material UI y accesibilidad. Explícame las decisiones en lenguaje sencillo.

[Objetivo] En la pantalla de bienvenida (el ingreso y «Comprobando tu sesión…»), aplica la opción 5 de la maqueta: el espacio crece con la altura de la pantalla y el conjunto se centra de arriba abajo desde 600 px, un mapa de curvas de nivel muy tenue en el fondo, debajo de la vía, que se dibuja al abrir la página, y mi firma al pie.

[Contexto]
- La maqueta y mis decisiones del 30 de noviembre están en la sección 5 y el encabezado de docs/evidencia-sesion-17-mejoras-visuales.md.
- Espacio desde 600 px, según el alto de la pantalla: hasta 650 px, el de hoy (49 px de la frase a los carros y 28 px de la vía a la tarjeta); a 800 px, 65 y 44 px; a 900 px, 77 y 55 px; y no crece más allá de lo medido a 1024 px de alto. En el celular no cambia, porque la casilla del correo debe quedar en la mitad de arriba.
- La firma tiene dos líneas: «Desarrollado con [corazón] desde [Valledupar] para el mundo.» y «[©] 2026 Control Vehicular | DazaDev». Va en la letra Saira de la app, en el color secundario del texto, con los corchetes en negrita y en el color principal.
- El corazón es el ícono de mi proyecto Artify, naranja #f75900. El símbolo de derechos de autor es el ícono de Artify, pero en el color del texto, porque el original es blanco y no se vería en modo claro.
- Al abrir la página, las curvas del mapa se dibujan una a una desde cada cima hacia afuera, en unos 2,5 segundos, como en la opción B de la maqueta de animaciones. No va la animación de los carros.

[Datos o archivos]
- apps/web-app/src/components/layout/PantallaBienvenida.tsx
- apps/web-app/src/theme/colors.ts y apps/web-app/src/guia/GuiaVisual.tsx
- apps/web-app/src/assets/marca/
- Los íconos heart.svg y copyright.svg de mi proyecto Artify, en su carpeta frontend/assets/icons/
- Asesor_Técnico/Sesión_17/maqueta-toque/maqueta-toque-3.mjs (las medidas y el mapa de la maqueta)
- Asesor_Técnico/Sesión_17/maqueta-animacion/maqueta-animacion.mjs (la opción B y sus videos)
- Los scripts de Chrome de Asesor_Técnico/Sesión_17/scripts-prueba-visual/navegador/, entre ellos prueba-ingreso.mjs

[Restricciones]
- No cambies tamaños de letra, casillas, botones, tarjeta ni carros; solo los espacios.
- El mapa es decoración: no se lee en voz alta, no recibe clics y no baja el contraste de ningún texto. Su color sale del tema, con un tono para el modo claro y otro para el oscuro, y no queda fijo en el dibujo.
- La animación se ve una sola vez por carga de la página: no se repite al pasar de «Comprobando tu sesión…» al ingreso. Con «reducir movimiento» no se anima y el mapa se ve completo desde el inicio. Nada más se mueve: la tarjeta y los textos se pueden usar desde el primer instante.
- La firma es el pie de la página para el lector de pantalla; los íconos son decorativos. Su texto cumple contraste de 4,5:1 sobre el fondo, también encima del mapa.
- Saira es la única letra; no agregues otra.
- En el celular, la firma no deja una palabra sola en la segunda línea.
- El amarillo solo rellena; nunca es texto ni borde.
- Si algo se ve mal en algún tamaño, detente y muéstrame la captura con opciones antes de seguir.
- No cambies core-service, Neon, Hasura Cloud ni los .env. No agregues dependencias. No hagas commits ni push.

[Formato de salida] Archivos creados o cambiados, con una frase cada uno; los comandos ejecutados; las guías consultadas y lo que apliqué; una tabla con cada comprobación y su resultado real, y capturas para esta evidencia.

[Criterios de aceptación]
- npm run build, npm test, npm run test:e2e, npm run lint y npm audit terminan bien desde la raíz.
- En Chrome, los espacios coinciden con la maqueta (±2 px) a 1366 × 650, 1280 × 800, 1440 × 900 y 768 × 1024, y en el celular siguen como hoy.
- «Ingresar» termina dentro de la pantalla a 1366 × 650; a 1280 × 800 la firma cabe sin desplazamiento; en el celular la casilla del correo termina en la mitad de arriba.
- El mapa se dibuja en unos 2,5 segundos y termina igual que el mapa quieto; con «reducir movimiento» no hay ninguna animación y el mapa está completo.
- La firma dice exactamente el texto de la maqueta, en Saira, con contraste de 4,5:1 o más en claro y oscuro, y el árbol de accesibilidad muestra un solo pie de página.
- Ningún desplazamiento horizontal de 320 a 1440 px, en claro y oscuro, en el ingreso, en «Comprobando tu sesión…» y en la guía visual.
- Los recorridos de la flota, vencimientos, documentos, gastos, categorías, ingresos, vehículos, avisos y casillas, ingreso a la cuenta y estilo siguen pasando. La consola no muestra errores.
```

**Archivos creados o cambiados** (en `apps/web-app/src/components/layout/`)

| Archivo | Qué cambió |
|---|---|
| `MapaDeRuta.tsx` (nuevo) | El mapa de curvas de nivel de la maqueta, dibujado en el código: 37 curvas alrededor de tres cimas, en el color del texto y casi transparentes (7,5 % en claro y 7 % en oscuro), solo debajo de la vía y oculto al lector de pantalla. Se dibuja una vez por carga de la página y queda quieto con «reducir movimiento» |
| `FirmaAlPie.tsx` (nuevo) | Mi firma al pie, en Saira, con los íconos de Artify dentro del código: el corazón en su naranja y el símbolo de derechos de autor en el color del texto |
| `PantallaBienvenida.tsx` | Desde 600 px, los márgenes crecen con la altura de la pantalla y el conjunto se centra de arriba abajo, con la firma al final. El botón de modo se ubica respecto a la pantalla y no al encabezado, para quedarse arriba aunque el conjunto baje. En el celular, el espacio no cambia |

Fuera de la app cambió `docs/guia-desarrollo.md`, que ahora nombra el mapa y la firma en «Marca e imágenes». No hizo falta un color nuevo en el tema: el mapa usa el color del texto con transparencia, así que la tabla de colores de la guía visual no cambió.

**Comandos ejecutados**, desde la raíz, con Node 24.22.2 y npm 12.2.3: `npm run build`, `npm test`, `npm run test:e2e`, `npm run lint` y `npm audit`. En Chrome, desde `Asesor_Técnico/Sesión_17/scripts-prueba-visual/navegador/`: `DATOS=sesion10 node prueba-ingreso.mjs` (actualizado) y los mismos recorridos del prompt 4.

**Guías de Modern Web Guidance consultadas** (telemetría apagada, búsquedas genéricas):
- `motion`: el mapa está quieto por defecto y solo se anima dentro de `@media (prefers-reduced-motion: no-preference)`, en lugar de animarlo siempre y apagarlo con `animation: none`. Dura menos de cinco segundos, así que no necesita un botón para pausarlo. La guía prefiere animar `opacity` y `transform`; el trazo de las curvas anima otra propiedad, pero son 37 líneas, una sola vez, y no afecta lo que se puede tocar.
- `icons`: un ícono que reemplaza una palabra se expone con `role="img"` y un nombre; uno que solo adorna se oculta.
- La búsqueda también sugirió `accessibility`, `html` y `visual-effects`; no cambiaron nada.

**Comprobaciones en el repositorio:**

| Comprobación | Comando | Resultado real |
|---|---|---|
| Compilación | `npm run build` | Código de salida 0. El paquete principal mide 612,65 kB, unos 4 kB más por el mapa y la firma; Vite repite el aviso conocido de los 500 kB |
| Pruebas unitarias | `npm test` | 219 pruebas en 18 archivos, sin errores |
| Pruebas e2e | `npm run test:e2e` | 66 pruebas en 3 archivos, sin errores |
| Lint | `npm run lint` | Código de salida 0 en core-service y en la web-app |
| Dependencias | `npm audit` | «found 0 vulnerabilities». No hay dependencias nuevas |

**Comprobación en Chrome.** Mismos scripts y mismo Hasura falso, sin Neon ni los `.env`. `prueba-ingreso.mjs` ahora mide a 1366 × 650, 1280 × 800, 1440 × 900, 768 × 1024, 360 × 800 y 320 × 800, en claro y oscuro: los espacios esperados según el alto, que «Ingresar» quede dentro de la pantalla, la firma (texto, letra y contraste), que la firma quede al pie sin desplazamiento desde 800 px de alto, y el mapa. También revisa la animación, «reducir movimiento», el árbol de accesibilidad y que el mapa no se vuelva a dibujar al pasar de «Comprobando tu sesión…» al ingreso. Las capturas esperan a que el mapa termine de dibujarse.

| Prueba | Resultado real |
|---|---|
| Ingreso a la cuenta (`prueba-ingreso.mjs`, actualizado) | 222 comprobaciones correctas, sin fallas, después de las correcciones que explico abajo |
| La flota (`prueba-flota.mjs`) | «284 de 284 correctas» |
| Vencimientos (`prueba-vencimientos.mjs`) | «61 de 61 correctas» |
| Documentos (`prueba-documentos.mjs`) | «73 de 73 correctas» |
| Gastos (`prueba-gastos.mjs`) | «88 de 88 correctas» |
| Categorías (`prueba-categorias.mjs`) | «108 de 108 correctas» |
| Ingresos (`prueba-ingresos.mjs`) | «65 de 65 correctas» |
| Estilo «Bitácora de ruta» (`estilo.mjs`) | «1045 de 1045 correctas» |
| Avisos y casillas (`prueba-avisos-casillas.mjs`) | «69 de 69 correctas» al repetirla. En la primera corrida se detuvo esperando entrar a «Mis vehículos» después de ingresar, mientras yo volvía a abrir mis servidores en los mismos puertos |
| Vehículos de la sesión 10 (`recorrido-vehiculos.mjs`) | «Todas las comprobaciones salieron bien.» al repetirla. En la primera corrida no se lanzó, porque mis servidores ocupaban el puerto 3000 |
| Guía visual (`guia-prompt4.mjs`) | Las 5 comprobaciones correctas al repetirla: la vía en los dos modos, a 1280 y 360 px, sin desplazamiento horizontal y con la consola sin errores. En la primera corrida no se lanzó, por lo mismo |

| Qué se probó | Resultado |
|---|---|
| El espacio | Igual a la maqueta en los seis tamaños, en claro y oscuro; en el celular, como antes |
| «Ingresar» | Termina en el píxel 632 a 1366 × 650, dentro de la pantalla |
| La firma | «Desarrollado con … desde [Valledupar] para el mundo.» y «… 2026 Control Vehicular \| DazaDev», en Saira, con contraste de 5,78:1 en claro. Desde 800 px de alto queda al pie, a 0 px del borde, sin desplazamiento |
| El mapa | 37 curvas, fijas al fondo, ocultas al lector y sin recibir clics. Al cargar se animan las 37 y terminan completas; con «reducir movimiento», ninguna se anima y el mapa se ve completo |
| Accesibilidad | Un título, un encabezado, un contenido principal y un pie de página. Las únicas imágenes expuestas son los íconos de la firma, con sus nombres «amor» y «derechos de autor» |
| Consola | Sin errores ni advertencias |

**Decisiones y problemas durante el prompt.**
- **El mapa no se veía dibujarse.** Al abrir el ingreso aparece primero «Comprobando tu sesión…», apenas unos 0,3 s. El mapa empezaba a dibujarse ahí y, al pasar al ingreso, el mapa nuevo se daba por dibujado y aparecía completo de golpe. La prueba lo detectó («0 curvas animadas»). Claude Code lo corrigió: el mapa recuerda cuándo empezó y, si la pantalla cambia a mitad del dibujo, el nuevo sigue donde iba; si ya terminó, aparece completo.
- **Los íconos se leen por su nombre.** El prompt decía que los íconos eran decorativos, pero el corazón y el símbolo de derechos de autor reemplazan palabras de la frase: sin nombre, el lector diría «Desarrollado con desde Valledupar». Siguiendo la guía `icons`, se leen como «amor» y «derechos de autor». Los corchetes y la barra sí se ocultan, porque solo adornan.
- **Dos errores en el script de prueba, corregidos:** la espera de las capturas también esperaba al indicador de «Comprobando tu sesión…», que gira sin fin; ahora solo espera al mapa.
- **Mis servidores:** Claude Code los detuvo dos veces para las pruebas, esta vez solo los procesos de los servidores y no mis terminales. Volví a abrirlos mientras corrían las últimas pruebas, y tres quedaron sin resultado. Cuando terminé de ver la app, le pedí seguir; detuvo otra vez solo los servidores y las tres pasaron.

**Capturas.** Datos ficticios, con el Hasura falso; los anchos son emulación del navegador. En `Asesor_Técnico/Sesión_17/scripts-prueba-visual/navegador/capturas-ingreso/` quedan con sus nombres originales.

**Captura 43.** El ingreso a 1280 × 800 en modo oscuro, con el mapa ya dibujado y la firma al pie.

![El ingreso en modo oscuro, centrado, con el mapa de curvas de nivel y la firma al pie](evidencia-sesion-17/capturas/43-opcion-5-ingreso-1280-oscuro.png)

**Captura 44.** El ingreso en el celular, a 360 × 800, en modo claro: el espacio de siempre y la firma en dos líneas parejas.

![El ingreso en el celular con el mapa de fondo y la firma en dos líneas](evidencia-sesion-17/capturas/44-opcion-5-ingreso-360-claro.png)

**Captura 45.** El ingreso a 1366 × 650, como en un portátil común: el espacio de antes y «Ingresar» dentro de la pantalla; la firma queda abajo, al desplazar.

![El ingreso en una pantalla baja, con el botón Ingresar visible](evidencia-sesion-17/capturas/45-opcion-5-ingreso-1366x650-claro.png)

### Prompt 6 · web-app: el ícono en modo oscuro (30 de noviembre de 2026)

**Antes de enviarlo:** revisé el borrador y el 30 de noviembre le escribí a Claude Code «Sigamos con el prompt 6. gracias», sin pegar el prompt. Claude Code ejecutó este texto, sin cambios.

Texto exacto enviado:

```text
[Rol] Actúa como desarrollador frontend con experiencia en React, TypeScript, Material UI, SVG y accesibilidad. Explícame las decisiones en lenguaje sencillo.

[Objetivo] En modo oscuro, que el ícono de la app se distinga del fondo con un borde fino gris alrededor de su cuadro de tinta, en el encabezado y en la pestaña del navegador (opciones 2 y 4 de la maqueta). En modo claro, el ícono queda igual.

[Contexto]
- La maqueta y mi decisión del 30 de noviembre están en la sección 5 y el encabezado de docs/evidencia-sesion-17-mejoras-visuales.md.
- Hoy, sobre el papel oscuro, el cuadro de tinta #14181F da 1,06:1 y casi desaparece (evidencia de sesión 14).
- El borde es #6B7080, el de las casillas en modo oscuro, de 3 unidades de las 64 del dibujo y por dentro del cuadro: 3,83:1 sobre el papel oscuro.
- Un solo archivo, icono.svg, sirve para la pestaña (index.html) y para el encabezado (AppShell.tsx). En la maqueta, Chrome dibujó ese archivo con el borde cuando la página, o la caja que lo contiene, estaba en modo oscuro, y sin él en modo claro, sin importar el tema del sistema. Así, el encabezado sigue el botón de modo de la app y la pestaña sigue el tema del navegador o del sistema.

[Datos o archivos]
- apps/web-app/src/assets/marca/icono.svg
- apps/web-app/src/components/layout/AppShell.tsx y apps/web-app/index.html, para revisar cómo se usa el ícono
- apps/web-app/src/guia/GuiaVisual.tsx, con el ícono sobre el papel claro y el oscuro
- Asesor_Técnico/Sesión_17/maqueta-icono/ (la maqueta y sus comprobaciones)
- Los scripts de Chrome de Asesor_Técnico/Sesión_17/scripts-prueba-visual/navegador/

[Restricciones]
- El borde es gris, nunca amarillo: el amarillo solo rellena.
- No cambies el carro, las rayas, el cuadro ni el tamaño del ícono. En modo claro se ve igual que hoy.
- En el encabezado el ícono sigue siendo decorativo, porque el nombre de la app está escrito al lado.
- En la guía visual, cada muestra de papel enseña el ícono como se verá en ese modo, esté la guía en claro o en oscuro.
- Si algo se ve mal en algún tamaño o modo, detente y muéstrame la captura con opciones antes de seguir.
- No cambies core-service, Neon, Hasura Cloud ni los .env. No agregues dependencias. No hagas commits ni push.

[Formato de salida] Archivos creados o cambiados, con una frase cada uno; los comandos ejecutados; las guías consultadas y lo que apliqué; una tabla con cada comprobación y su resultado real, y capturas para esta evidencia.

[Criterios de aceptación]
- npm run build, npm test, npm run test:e2e, npm run lint y npm audit terminan bien desde la raíz.
- En Chrome, a 1280 y 360 px: en modo oscuro el ícono del encabezado muestra el borde #6B7080, y en modo claro no. Al cambiar con el botón de modo, el ícono cambia sin recargar, también cuando el sistema está en el modo contrario.
- El archivo del ícono, dibujado como imagen, muestra el borde con el tema oscuro y no con el claro. La pestaña real no se puede capturar en Chrome sin pantalla; la reviso yo en mi navegador.
- En la guía visual, la muestra del papel oscuro tiene el borde y la del claro no, con la guía en los dos modos.
- Ningún desplazamiento horizontal y la consola sin errores.
- Los recorridos de la flota, vencimientos, documentos, gastos, categorías, ingresos, vehículos, avisos y casillas, ingreso a la cuenta, guía visual y estilo siguen pasando.
```

**Archivos creados o cambiados** (en `apps/web-app/src/`)

| Archivo | Qué cambió |
|---|---|
| `assets/marca/icono.svg` | Lleva un borde gris `#6B7080` de 3 unidades, por dentro del cuadro, que solo aparece cuando la página o la caja que muestra el ícono está en modo oscuro. El dibujo, los colores y el tamaño no cambian. Un comentario explica por qué existe el borde |
| `guia/GuiaVisual.tsx` | Cada muestra de papel tiene el modo de su papel (`color-scheme`), para que el ícono se vea como en ese modo, esté la guía en claro o en oscuro |

`AppShell.tsx` e `index.html` no cambiaron: siguen usando el mismo archivo. Fuera de la app cambió `docs/guia-desarrollo.md`, que ahora explica el borde en «Marca e imágenes».

**Comandos ejecutados**, desde la raíz, con Node 24.22.2 y npm 12.2.3: `npm run build`, `npm test`, `npm run test:e2e`, `npm run lint` y `npm audit`. En Chrome, desde `Asesor_Técnico/Sesión_17/scripts-prueba-visual/navegador/`: `node prueba-icono.mjs` (nuevo), los recorridos del prompt 5 y `DATOS=sesion10 node recorrido-vehiculos.mjs`.

**Guías de Modern Web Guidance consultadas** (telemetría apagada, búsquedas genéricas):
- `component-specific-light-dark-theme`: una caja puede tener su propio modo con `color-scheme`, pero solo si tiene fondo («Do not set `color-scheme` on elements without a background»). Las muestras de la guía visual tienen el fondo de su papel, así que cumplen.
- `dark-mode`: la página ya declara los dos modos con `<meta name="color-scheme" content="light dark">` y el tema pone `color-scheme` en la raíz, que es lo que el ícono sigue. También advierte que Safari no sigue el modo de la página en contenido incrustado: lo dejo como límite abajo.

**Comprobaciones en el repositorio:**

| Comprobación | Comando | Resultado real |
|---|---|---|
| Compilación | `npm run build` | Código de salida 0. El paquete principal sigue en 612,65 kB y el ícono pesa 1,62 kB; Vite repite el aviso conocido de los 500 kB |
| Pruebas unitarias | `npm test` | 219 pruebas en 18 archivos, sin errores |
| Pruebas e2e | `npm run test:e2e` | 66 pruebas en 3 archivos, sin errores |
| Lint | `npm run lint` | Código de salida 0 en core-service y en la web-app |
| Dependencias | `npm audit` | «found 0 vulnerabilities». No hay dependencias nuevas |

**Comprobación en Chrome.** Mismo Hasura falso, sin Neon ni los `.env`. `prueba-icono.mjs` lee el color que se ve en el borde izquierdo del ícono en la captura de la pantalla: `#6B7080` es «con borde» y la tinta `#14181F`, «sin borde».

| Prueba | Resultado real |
|---|---|
| El ícono (`prueba-icono.mjs`, nuevo) | «20 de 20 correctas» |
| Ingreso a la cuenta (`prueba-ingreso.mjs`) | 222 comprobaciones correctas, sin fallas |
| La flota (`prueba-flota.mjs`) | «284 de 284 correctas» |
| Vencimientos (`prueba-vencimientos.mjs`) | «61 de 61 correctas» |
| Documentos (`prueba-documentos.mjs`) | «73 de 73 correctas» |
| Gastos (`prueba-gastos.mjs`) | «88 de 88 correctas» |
| Categorías (`prueba-categorias.mjs`) | «108 de 108 correctas» |
| Ingresos (`prueba-ingresos.mjs`) | «65 de 65 correctas» |
| Avisos y casillas (`prueba-avisos-casillas.mjs`) | «69 de 69 correctas» |
| Guía visual (`guia-prompt4.mjs`) | Las 5 comprobaciones correctas, con la consola sin errores |
| Estilo «Bitácora de ruta» (`estilo.mjs`) | «1045 de 1045 correctas» |
| Vehículos de la sesión 10 (`recorrido-vehiculos.mjs`) | «Todas las comprobaciones salieron bien.» (21 correctas) |

| Qué se probó | Resultado |
|---|---|
| El encabezado, a 1280 y 360 px | Con el sistema en claro, el ícono sin borde; con el botón de modo a oscuro, con borde, sin recargar. Con el sistema en oscuro, con borde; con el botón a claro, sin borde, sin recargar |
| El ícono sigue siendo decorativo | Texto alternativo vacío, como antes; ningún desplazamiento horizontal |
| El archivo del ícono | La pestaña usa `/src/assets/marca/icono.svg`. Dibujado en una caja oscura, con borde; en una clara, sin borde |
| La guía visual, en claro y en oscuro | Seis íconos en las muestras: los del papel claro sin borde y los del oscuro con borde; ningún desplazamiento horizontal |
| Consola | Sin errores ni advertencias |

**Decisiones y problemas durante el prompt.**
- **Vite pone el ícono dentro de la página.** En el encabezado y en la guía, el ícono no se pide como archivo aparte: por pesar menos de 4 kB, Vite lo incluye como texto en la página (`data:`). El borde sigue funcionando igual, como mostró la prueba.
- **Un error en el script de prueba, corregido:** a 1280 px y en la guía, el ícono queda a medio píxel y el punto que se medía caía en el papel; seis comprobaciones salieron como «otro color». Ahora la prueba busca desde afuera el primer píxel del ícono y lee el siguiente.
- **Límite: Safari y otros navegadores.** Solo se probó en Chrome. Según la guía `dark-mode`, Safari no sigue el modo de la página en contenido incrustado. Si hace lo mismo con el ícono, en Safari el borde seguiría el tema del sistema y no el botón de la app. No lo comprobé.

  **Nota posterior (7 de diciembre de 2026).** Lo revisé en Safari: en modo oscuro, la pestaña muestra el ícono sin el borde gris. Lo dejé como límite conocido ([evidencia de sesión 21](evidencia-sesion-21-pendientes-antes-de-la-entrega.md)).
- **La pestaña real no se pudo ver:** Chrome sin pantalla no muestra sus pestañas. La reviso yo en mi navegador.
- **Mis servidores:** antes de la maqueta del ícono, Claude Code detuvo otra vez solo los procesos de mis servidores; mis terminales siguen abiertas.

**Capturas.** Datos ficticios, con el Hasura falso; los anchos son emulación del navegador. En `Asesor_Técnico/Sesión_17/scripts-prueba-visual/navegador/capturas-icono/` quedan con sus nombres originales.

**Captura 48.** El encabezado a 1280 px en modo oscuro, con el borde gris alrededor del ícono.

![El encabezado oscuro con el ícono del carro dentro de un cuadro de tinta con borde gris](evidencia-sesion-17/capturas/48-icono-encabezado-1280-oscuro.png)

**Captura 49.** El encabezado en el celular, a 360 px, en modo oscuro.

![El encabezado oscuro en el celular con el ícono con borde gris](evidencia-sesion-17/capturas/49-icono-encabezado-360-oscuro.png)

**Captura 50.** La guía visual en modo claro: el ícono a 16, 32 y 48 px sobre el papel claro, sin borde, y sobre el oscuro, con borde.

![Las muestras del ícono en la guía visual: sin borde sobre el papel claro y con borde gris sobre el oscuro](evidencia-sesion-17/capturas/50-icono-guia-claro.png)

### Prompt 7 · web-app: el centrado del ingreso (30 de noviembre de 2026)

**Antes de enviarlo:** revisé el borrador y el 30 de noviembre le escribí a Claude Code «Si, hagamso el prompt 7. graicas», sin pegar el prompt. Claude Code ejecutó este texto, sin cambios.

Texto exacto enviado:

```text
[Rol] Actúa como desarrollador frontend con experiencia en React, TypeScript, Material UI y diseño adaptable. Explícame las decisiones en lenguaje sencillo.

[Objetivo] En la pantalla de bienvenida (el ingreso y «Comprobando tu sesión…»), aplica la opción 2 de la maqueta del centrado: la firma va justo debajo de la tarjeta y el espacio que sobra en pantallas altas se reparte con el 40 % arriba y el 60 % abajo.

[Contexto]
- La maqueta y mi decisión del 30 de noviembre están en la sección 5 y el encabezado de docs/evidencia-sesion-17-mejoras-visuales.md.
- Hoy, desde 600 px, el nombre, los carros y la tarjeta se centran en el alto libre y la firma queda pegada al borde de abajo. En mi ultrapanorámico (unos 2560 × 950 útiles) la firma queda a 89 px de la tarjeta.
- Con la opción 2, a 2560 × 950: 92 px arriba del nombre, 24 px de la tarjeta a la firma y 77 px de la firma al borde. A 1080 × 1780: 424 px arriba y 575 abajo.
- Los espacios que crecen con la altura (de la frase a los carros y de la vía a la tarjeta) no cambian.
- En pantallas de 800 px de alto o menos todo cabe justo, y en el celular el espacio no cambia, para que la casilla del correo quede en la mitad que no tapa el teclado.

[Datos o archivos]
- apps/web-app/src/components/layout/PantallaBienvenida.tsx
- apps/web-app/src/components/layout/FirmaAlPie.tsx, si hace falta
- Asesor_Técnico/Sesión_17/maqueta-centrado/maqueta-centrado.mjs (las medidas de la maqueta)
- Los scripts de Chrome de Asesor_Técnico/Sesión_17/scripts-prueba-visual/navegador/, entre ellos prueba-ingreso.mjs, que hoy espera la firma pegada abajo

[Restricciones]
- Solo cambia cómo se reparte el espacio que sobra: no cambies tamaños de letra, casillas, botones, tarjeta, carros, mapa ni firma.
- El botón de modo sigue arriba a la derecha y el mapa sigue al fondo, detrás del contenido.
- Si la pantalla es más baja que el contenido, la página se desplaza como hoy y nada se encima.
- Si algo se ve mal en algún tamaño, detente y muéstrame la captura con opciones antes de seguir.
- No cambies core-service, Neon, Hasura Cloud ni los .env. No agregues dependencias. No hagas commits ni push.

[Formato de salida] Archivos creados o cambiados, con una frase cada uno; los comandos ejecutados; las guías consultadas y lo que apliqué; una tabla con cada comprobación y su resultado real, y capturas para esta evidencia.

[Criterios de aceptación]
- npm run build, npm test, npm run test:e2e, npm run lint y npm audit terminan bien desde la raíz.
- En Chrome, las medidas coinciden con la maqueta (±2 px) a 2560 × 950, 1440 × 900 y 1080 × 1780, en claro y oscuro: la firma a 24 px de la tarjeta y el espacio sobrante repartido 40/60.
- A 1366 × 650 «Ingresar» termina dentro de la pantalla; a 1280 × 800 todo cabe sin desplazamiento; en el celular, los espacios y la casilla del correo siguen como hoy.
- Lo mismo en «Comprobando tu sesión…».
- Ningún desplazamiento horizontal de 320 a 2560 px y la consola sin errores.
- Los recorridos de la flota, vencimientos, documentos, gastos, categorías, ingresos, vehículos, avisos y casillas, ingreso a la cuenta, ícono, guía visual y estilo siguen pasando; prueba-ingreso.mjs se actualiza para esperar la firma junto a la tarjeta.
```

**Archivos creados o cambiados**

| Archivo | Qué cambió |
|---|---|
| `apps/web-app/src/components/layout/PantallaBienvenida.tsx` | Desde 600 px, dos separadores invisibles, antes del nombre y después de la firma, se reparten el alto que sobra: 2 partes arriba y 3 abajo, es decir 40 % y 60 %. Se quitaron los márgenes automáticos que centraban el conjunto y dejaban la firma abajo. Si no sobra alto, los separadores no ocupan nada y la página se desplaza como antes. En el celular no cambia |

`FirmaAlPie.tsx` no cambió: la distancia de 24 px a la tarjeta ya venía del relleno de abajo del contenido principal. La guía de desarrollo no describía el centrado, así que no cambió.

**Comandos ejecutados**, desde la raíz, con Node 24.22.2 y npm 12.2.3: `npm run build`, `npm test`, `npm run test:e2e`, `npm run lint` y `npm audit`. En Chrome, desde `Asesor_Técnico/Sesión_17/scripts-prueba-visual/navegador/`: `DATOS=sesion10 node prueba-ingreso.mjs` (actualizado), `node prueba-icono.mjs`, los recorridos del prompt 6 y `DATOS=sesion10 node recorrido-vehiculos.mjs`.

**Guías de Modern Web Guidance consultadas** (telemetría apagada, búsquedas genéricas):
- `css-layout`: los separadores usan la forma corta de `flex` («Use the `flex` shorthand `<grow> <shrink> <basis>` (e.g., `flex: 1 1 250px`) on items rather than setting `flex-grow`/`flex-shrink`/`flex-basis` individually»), con base 0 para que solo repartan lo que sobra. La guía también recomienda medir el alto con `dvh`, que la pantalla ya usa.

**Comprobaciones en el repositorio:**

| Comprobación | Comando | Resultado real |
|---|---|---|
| Compilación | `npm run build` | Código de salida 0. El paquete principal mide 612,71 kB; Vite repite el aviso conocido de los 500 kB |
| Pruebas unitarias | `npm test` | 219 pruebas, sin errores |
| Pruebas e2e | `npm run test:e2e` | 66 pruebas, sin errores |
| Lint | `npm run lint` | Código de salida 0 en core-service y en la web-app |
| Dependencias | `npm audit` | «found 0 vulnerabilities». No hay dependencias nuevas |

**Comprobación en Chrome.** Mismo Hasura falso, sin Neon ni los `.env`. `prueba-ingreso.mjs` ya no espera la firma pegada abajo: mide la distancia de la tarjeta a la firma, el reparto 40/60 del alto que sobra (arriba del encabezado y debajo de la firma) y, a 2560 × 950, 1440 × 900 y 1080 × 1780, las medidas de la maqueta. Suma esos dos tamaños, y «sin conexión» a 2560 × 950.

| Prueba | Resultado real |
|---|---|
| Ingreso a la cuenta (`prueba-ingreso.mjs`, actualizado) | 309 comprobaciones correctas, sin fallas |
| El ícono (`prueba-icono.mjs`) | «20 de 20 correctas» |
| La flota (`prueba-flota.mjs`) | «284 de 284 correctas» |
| Vencimientos (`prueba-vencimientos.mjs`) | «61 de 61 correctas» |
| Documentos (`prueba-documentos.mjs`) | «73 de 73 correctas» |
| Gastos (`prueba-gastos.mjs`) | «88 de 88 correctas» |
| Categorías (`prueba-categorias.mjs`) | «108 de 108 correctas» |
| Ingresos (`prueba-ingresos.mjs`) | «65 de 65 correctas» |
| Avisos y casillas (`prueba-avisos-casillas.mjs`) | «69 de 69 correctas» |
| Guía visual (`guia-prompt4.mjs`) | Las 5 comprobaciones correctas, con la consola sin errores |
| Estilo «Bitácora de ruta» (`estilo.mjs`) | «1045 de 1045 correctas» |
| Vehículos de la sesión 10 (`recorrido-vehiculos.mjs`) | «Todas las comprobaciones salieron bien.» (21 correctas) |

| Tamaño | Arriba del nombre | De la tarjeta a la firma | De la firma al borde | Maqueta |
|---|---|---|---|---|
| 2560 × 950, claro y oscuro | 92 px | 24 px | 77 px | 92, 24 y 77 |
| 1440 × 900, claro y oscuro | 75 px | 24 px | 53 px | 75, 24 y 53 |
| 1080 × 1780, claro y oscuro | 424 px | 24 px | 575 px | 424, 24 y 575 |
| 768 × 1024 | | 24 px | 122 px; arriba sobran 81, también 40/60 | |
| 1280 × 800 | | 24 px | 6 px; arriba sobran 4: todo cabe casi justo | |
| 1366 × 650 | | 24 px | La página se desplaza, como antes; «Ingresar» queda dentro de la pantalla | |
| Celular, 360 y 320 px | Igual que antes; la casilla del correo sigue en la mitad de arriba | | | |
| «Sin conexión», 2560 × 950 en oscuro | | 24 px | Sobran 136 px arriba y 205 abajo, 40/60 | |

En todos los tamaños, ningún desplazamiento horizontal, y la consola sin errores.

**Decisiones y problemas durante el prompt.** No hubo fallas ni cambios fuera de lo pedido. Antes de la maqueta, Claude Code detuvo otra vez solo los procesos de mis servidores; mis terminales siguen abiertas.

**Capturas.** Datos ficticios, con el Hasura falso; los anchos son emulación del navegador. En `Asesor_Técnico/Sesión_17/scripts-prueba-visual/navegador/capturas-ingreso/` quedan con sus nombres originales; la 53 se redujo de la captura a escala 3.

**Captura 53.** El ingreso a 2560 × 950, como en mi ultrapanorámico: la firma junto a la tarjeta y el conjunto un poco por encima del centro.

![El ingreso en una pantalla ancha, con la firma justo debajo de la tarjeta y el conjunto un poco por encima del centro](evidencia-sesion-17/capturas/53-centrado-ingreso-2560x950-claro.png)

**Captura 54.** «Sin conexión» a 2560 × 950 en modo oscuro: la misma pantalla de bienvenida, con la tarjeta más baja.

![La pantalla sin conexión en una pantalla ancha y oscura, con la firma justo debajo de la tarjeta](evidencia-sesion-17/capturas/54-centrado-sin-conexion-2560x950-oscuro.png)

### Prompt 8 · web-app: el nombre y los espacios de arriba (30 de noviembre de 2026)

**Cómo se envió:** sin borrador. Le pedí a Claude Code los cambios y la maqueta, y fui escogiendo. Estos son mis mensajes, en orden; Claude Code aplicó lo que escogí.

Texto exacto enviado:

```text
Quiero que hagamos lo siguiente:
1. El título "Control Vehicular" siento que le falta más tamaño en relación a su importancia. 
2. Quiero que el espacio que hay entre la via y el ventana de "Ingresa tu cuenta" se reduzca a la mitad y que esa reducción que se realiza se le de a esa ventana y el footer. 
3. Quiero que hagas la maqueta para ver como se ve. 
Nota: No me pidas que revice el prompt como venimos haciendo, esto con el objetivo de trabajar un poco más rápido. La idea es que realices la maqueta y yo te voy diciendo que escojo o que mejoramos. Gracias
```

```text
En Web me gusto la A y en movil me gusta la de hoy solo le cambiaría la letra de 24 a 28. Gracias
```

```text
Escojo la opción 1.
Además quiero que le demos a la parte web  un poco de espacio entre el título y el texto debajo del mismo. Y ese espacio que le vamos a dar se lo quitemos al espacio que está entre el texto debajo del título y los carros. Haz la maqueta. Graicas.
```

```text
Apliquemos la A y si algo te aviso. Gracias
```

**Los siete elementos, según mis mensajes y el trabajo que ya veníamos haciendo:**

| Elemento | Contenido |
|---|---|
| Rol | Claude Code, como en los prompts anteriores: desarrollador frontend con React, TypeScript, Material UI y accesibilidad |
| Objetivo | Dar al nombre de la app un tamaño acorde a su importancia y reacomodar los espacios de la pantalla de bienvenida sin cambiar su alto total |
| Contexto | La pantalla de bienvenida con el centrado 40/60 del prompt 7; las maquetas y mis elecciones de la sección 5 |
| Datos o archivos | `PantallaBienvenida.tsx` y los scripts de Chrome de `Asesor_Técnico/Sesión_17/` |
| Restricciones | Las de los prompts anteriores: sin cambiar core-service, Neon, Hasura Cloud ni los `.env`, sin dependencias nuevas, sin commits; mostrar con capturas y opciones cualquier problema antes de cambiar el CSS |
| Formato de salida | La maqueta para escoger y, después, el cambio aplicado con sus comprobaciones |
| Criterios de aceptación | Lo que escogí en cada maqueta, con la app sin desplazamiento donde antes cabía todo y los recorridos de siempre pasando |

**Archivos creados o cambiados**

| Archivo | Qué cambió |
|---|---|
| `apps/web-app/src/components/layout/PantallaBienvenida.tsx` | «Control Vehicular» mide 40 px desde 600 px, con un alto de línea de 44 px para que a 1280 × 800 todo siga cabiendo; 28 px entre 360 y 599 px, y 24 px por debajo. Desde 600 px: la distancia de la vía a la tarjeta es la mitad (`clamp(14px, 5.335dvh - 20.5px, 30px)`) y la misma medida se suma debajo de la tarjeta; la frase va 10 px debajo del nombre (antes 4) y el espacio hasta los carros se reduce 6 px. En el celular, los espacios no cambian |

**Comandos ejecutados**, desde la raíz, con Node 24.22.2 y npm 12.2.3: `npm run build`, `npm test`, `npm run test:e2e`, `npm run lint` y `npm audit`. En Chrome, desde `Asesor_Técnico/Sesión_17/scripts-prueba-visual/navegador/`: `DATOS=sesion10 node prueba-ingreso.mjs` (actualizado), los demás recorridos y `DATOS=sesion10 node recorrido-vehiculos.mjs`.

**Guías de Modern Web Guidance:** no consulté guías nuevas para este cambio; son tamaños y márgenes dentro de la misma estructura del prompt 7, que ya había revisado con `css-layout`.

**Comprobaciones en el repositorio:**

| Comprobación | Comando | Resultado real |
|---|---|---|
| Compilación | `npm run build` | Código de salida 0. El paquete principal mide 612,94 kB; Vite repite el aviso conocido de los 500 kB |
| Pruebas unitarias | `npm test` | 219 pruebas, sin errores |
| Pruebas e2e | `npm run test:e2e` | 66 pruebas, sin errores |
| Lint | `npm run lint` | Código de salida 0 en core-service y en la web-app |
| Dependencias | `npm audit` | «found 0 vulnerabilities». No hay dependencias nuevas |

**Comprobación en Chrome.** Mismo Hasura falso, sin Neon ni los `.env`. `prueba-ingreso.mjs` ahora revisa en cada ancho el tamaño del nombre, que quede en una línea y que no toque el botón de modo; la distancia de la frase al nombre; los espacios nuevos con las fórmulas de arriba, y que lo quitado entre la vía y la tarjeta aparezca debajo de la tarjeta.

| Prueba | Resultado real |
|---|---|
| Ingreso a la cuenta (`prueba-ingreso.mjs`, actualizado) | 335 comprobaciones correctas, sin fallas, después de corregir el error del tamaño en escritorio que explico abajo |
| El ícono (`prueba-icono.mjs`) | «20 de 20 correctas» |
| La flota (`prueba-flota.mjs`) | «284 de 284 correctas» |
| Vencimientos (`prueba-vencimientos.mjs`) | «61 de 61 correctas» |
| Documentos (`prueba-documentos.mjs`) | «73 de 73 correctas» |
| Gastos (`prueba-gastos.mjs`) | «88 de 88 correctas» |
| Categorías (`prueba-categorias.mjs`) | «108 de 108 correctas» |
| Ingresos (`prueba-ingresos.mjs`) | «65 de 65 correctas» |
| Avisos y casillas (`prueba-avisos-casillas.mjs`) | «69 de 69 correctas» |
| Guía visual (`guia-prompt4.mjs`) | Las 5 comprobaciones correctas, con la consola sin errores |
| Estilo «Bitácora de ruta» (`estilo.mjs`) | «1045 de 1045 correctas» |
| Vehículos de la sesión 10 (`recorrido-vehiculos.mjs`) | «Todas las comprobaciones salieron bien.» (21 correctas) |

| Tamaño | Nombre | Del nombre al botón de modo | Espacios |
|---|---|---|---|
| 2560 × 950 | 40 px | 1055 px | Frase a 10 px del nombre; de la frase a los carros 75 px; de la vía a la tarjeta 30 px; de la tarjeta a la firma 54 px; sobran 48 px arriba y 73 abajo (40/60) |
| 1280 × 800 | 40 px | 415 px | De la frase a los carros 59 px; de la vía a la tarjeta 22 px; de la tarjeta a la firma 46 px; sobran 1 px arriba y 2 abajo, sin desplazamiento |
| 360 × 800 | 28 px | 14 px | Como antes: la frase a 4 px, los carros a 30 px y la tarjeta a 16 px de la vía |
| 320 × 800 | 24 px | 10 px | Como antes |

**Decisiones y problemas durante el prompt.**
- **El botón tapaba el nombre a 320 px.** Lo vio Claude Code en una captura después de aplicar la A; lo reportó con opciones y escogí la 1 (sección 5). La prueba del ingreso ahora mide la distancia entre el nombre y el botón en todos los anchos.
- **El nombre bajó a 28 px en escritorio.** La regla del celular «desde 360 px» le ganaba a la de escritorio. La prueba del ingreso lo detectó en 16 comprobaciones, y Claude Code le puso un límite de ancho a esa regla. La primera maqueta del espacio bajo el nombre se había corrido con ese error, así que la repitió después de corregirlo.
- **El alto de línea del nombre:** con 48 px, la página bajaba 1 px a 1280 × 800; con 44 px todo cabe. Es una sola línea, así que no cambia cómo se ve.

**Capturas.** Datos ficticios, con el Hasura falso; los anchos son emulación del navegador. En `Asesor_Técnico/Sesión_17/scripts-prueba-visual/navegador/capturas-ingreso/` quedan con sus nombres originales; la 57 se redujo de la captura a escala 3.

**Captura 57.** El ingreso a 2560 × 950 con el nombre a 40 px y los espacios nuevos.

![El ingreso en una pantalla ancha con el nombre de la app más grande y la tarjeta más cerca de la vía](evidencia-sesion-17/capturas/57-titulo-ingreso-2560x950-claro.png)

**Captura 58.** El ingreso en el celular, a 360 px, con el nombre a 28 px.

![El ingreso en el celular con el nombre de la app a 28 px](evidencia-sesion-17/capturas/58-titulo-ingreso-360-claro.png)

**Captura 59.** La parte de arriba a 320 px: el nombre a 24 px, sin tocar el botón de modo.

![La parte de arriba del ingreso en un celular angosto, con el nombre separado del botón de modo](evidencia-sesion-17/capturas/59-titulo-ingreso-320-claro-arriba.png)

### Prompt 9 · web-app y documentación: los arreglos de la revisión de código (30 de noviembre de 2026)

**Cómo se envió:** sin borrador, como el prompt 8. Pedí la revisión de código, después la maqueta, y escogí. Estos son mis mensajes, en orden; el segundo se envió cortado y lo repetí en el tercero. El quinto pide el pendiente que quedó, el botón de modo.

Texto exacto enviado:

```text
Me gustó mucho como quedó. Ahora quiero que hagamos un code-review high. Debo pasarte el comando o tu la haces solo con pedirtelo de esta forma. Gracias
```

```text
Si, haz la maqueta y despu
```

```text
Perdon, haz la maqueta. Gracias.
```

```text
Para el foco, la opción A y para el naranja del corazón la opción B. Gracias
```

```text
Hagamos el pendiente que quedó. Graicas
```

**Los siete elementos, según mis mensajes y el trabajo que ya veníamos haciendo:**

| Elemento | Contenido |
|---|---|
| Rol | Claude Code, como en los prompts anteriores: desarrollador frontend con React, TypeScript, Material UI y accesibilidad; para la revisión, revisor de código |
| Objetivo | Revisar el código de la sesión 17 y corregir lo que encontró: el foco de las casillas con error, el contraste del corazón, el botón de modo en el alto contraste de Windows y la documentación desactualizada |
| Contexto | Los cambios de la sesión 17 desde la etiqueta `sesion-16-v1.0`, la regla de AGENTS.md sobre el foco visible y el contraste, y la maqueta de la sección 5 |
| Datos o archivos | `theme.ts`, `FirmaAlPie.tsx`, `ColorModeToggle.tsx`, AGENTS.md, el contexto del proyecto y los scripts de Chrome de `Asesor_Técnico/Sesión_17/` |
| Restricciones | Las de los prompts anteriores: sin cambiar core-service, Neon, Hasura Cloud ni los `.env`, sin dependencias nuevas, sin commits; no cambiar el código antes de que escoja en la maqueta |
| Formato de salida | Los hallazgos con su gravedad, la maqueta para escoger y, después, el cambio aplicado con sus comprobaciones |
| Criterios de aceptación | Una casilla con error y con foco muestra el foco con al menos 3:1; el corazón llega a 3:1 en modo claro; con el alto contraste, el botón de modo conserva su forma sin perder el anillo del teclado; AGENTS.md y el contexto reflejan la letra Saira y la sesión 17; los recorridos de siempre siguen pasando |

**Archivos creados o cambiados**

| Archivo | Qué cambió |
|---|---|
| `apps/web-app/src/theme/theme.ts` | Una casilla con error y con foco pone en color de tinta el contorno de 2 px que antes era transparente. El borde sigue rojo. Vale para todos los formularios |
| `apps/web-app/src/components/layout/FirmaAlPie.tsx` | El corazón toma su color del modo: `#E05000` en claro y `#f75900` en oscuro |
| `apps/web-app/src/components/layout/ColorModeToggle.tsx` | En la pantalla de bienvenida, el botón de modo lleva un contorno transparente de 1 px. No se ve en el modo normal; el alto contraste de Windows quita la sombra y pinta el contorno. Con el foco del teclado, el anillo de 2 px sigue mandando |
| `AGENTS.md` | La sesión 17 en curso como actividad más reciente, su evidencia en las fuentes y la letra Saira en lugar de Barlow |
| `docs/contexto-proyecto.md` | La sesión 17 en la actividad actual, su evidencia en la lista y la letra Saira |

**Comandos ejecutados**, desde la raíz, con Node 24.22.2 y npm 12.2.3: `npm run build`, `npm test`, `npm run test:e2e`, `npm run lint` y `npm audit`. En Chrome, desde `Asesor_Técnico/Sesión_17/scripts-prueba-visual/navegador/`: `node prueba-revision.mjs` (nuevo), los demás recorridos y `DATOS=sesion10 node recorrido-vehiculos.mjs`.

**Guías de Modern Web Guidance:** no consulté guías nuevas; los dos arreglos siguen la regla de AGENTS.md sobre foco visible y contraste, y los mínimos de las WCAG.

**Comprobaciones en el repositorio:**

| Comprobación | Comando | Resultado real |
|---|---|---|
| Compilación | `npm run build` | Código de salida 0. El paquete principal mide 613,10 kB, y 613,14 kB con el botón de modo; Vite repite el aviso conocido de los 500 kB |
| Pruebas unitarias | `npm test` | 219 pruebas, sin errores |
| Pruebas e2e | `npm run test:e2e` | 66 pruebas, sin errores |
| Lint | `npm run lint` | Código de salida 0 en core-service y en la web-app |
| Dependencias | `npm audit` | «found 0 vulnerabilities». No hay dependencias nuevas |

**Comprobación en Chrome.** Mismo Hasura falso, sin Neon ni los `.env`. `prueba-revision.mjs` es nueva: en el ingreso, a 1280 y 360 px y en claro y oscuro, pulsa «Ingresar» con las casillas vacías y revisa que el correo, con error y foco, tenga el contorno de tinta de 2 px; que la contraseña, con error sin foco, no lo tenga; que una casilla sin error conserve su borde de tinta sin contorno, y el color y el contraste del corazón. También revisa el foco con error en el formulario de vehículo nuevo. Con el botón de modo sumó tres comprobaciones: en el modo normal, la sombra y el contorno transparente; con el foco del teclado, el anillo de tinta de 2 px, y con los colores forzados emulados antes de cargar la página, sin sombra y con el contorno pintado. Todos los recorridos se repitieron después de ese cambio, con los mismos resultados.

| Prueba | Resultado real |
|---|---|
| Arreglos de la revisión (`prueba-revision.mjs`, nueva) | «19 correctas, 0 fallas» con el foco y el corazón; «22 correctas, 0 fallas» con el botón de modo, después de corregir el error de la prueba que explico abajo. El contorno mide 17,5:1 sobre la tarjeta en claro y 14,46:1 en oscuro; el corazón, 3,56:1 en claro y 5,75:1 en oscuro |
| Ingreso a la cuenta (`prueba-ingreso.mjs`) | 335 comprobaciones correctas, sin fallas |
| El ícono (`prueba-icono.mjs`) | «20 de 20 correctas» |
| La flota (`prueba-flota.mjs`) | «284 de 284 correctas» |
| Vencimientos (`prueba-vencimientos.mjs`) | «61 de 61 correctas» |
| Documentos (`prueba-documentos.mjs`) | «73 de 73 correctas» |
| Gastos (`prueba-gastos.mjs`) | «88 de 88 correctas» |
| Categorías (`prueba-categorias.mjs`) | «108 de 108 correctas» |
| Ingresos (`prueba-ingresos.mjs`) | «65 de 65 correctas» |
| Avisos y casillas (`prueba-avisos-casillas.mjs`) | «69 de 69 correctas» |
| Guía visual (`guia-prompt4.mjs`) | Las 5 comprobaciones correctas, con la consola sin errores |
| Estilo «Bitácora de ruta» (`estilo.mjs`) | «1045 de 1045 correctas» |
| Vehículos de la sesión 10 (`recorrido-vehiculos.mjs`) | «Todas las comprobaciones salieron bien.» (21 correctas) |

**Decisiones y problemas durante el prompt.**
- **El botón de modo en el alto contraste de Windows:** la maqueta no pudo mostrarlo, porque los colores forzados se activaron con la página ya cargada. Al pedir el pendiente, Claude Code los activó antes de cargarla: Chrome sin pantalla sí calcula los estilos del alto contraste (sin sombra y con el contorno en negro), pero la captura no los pinta, así que se comprobó con esos estilos y no con una imagen. Falta verlo en un Windows real.
- **Un error en la prueba nueva:** para reconocer un color transparente, `prueba-revision.mjs` miraba si terminaba en «, 0)», y eso también acepta el negro `rgb(0, 0, 0)`. Lo detectó la comprobación del contorno negro, que fallaba sin motivo. Claude Code la corrigió para que solo cuente como transparente un color con alfa 0.
- **El recorrido de vehículos falló la primera vez** porque Claude Code lo corrió sin `DATOS=sesion10`, que es como se corre desde la sesión 15. Repetido así, pasó completo.

**Capturas.** Datos ficticios, con el Hasura falso; los anchos son emulación del navegador. La original queda en `Asesor_Técnico/Sesión_17/maqueta-revision/capturas/`.

**Captura 62.** La tarjeta de ingreso después de pulsar «Ingresar» con las casillas vacías, en claro y oscuro: el correo, con el foco, lleva el contorno de tinta; la contraseña, no.

![La tarjeta de ingreso en claro y oscuro, con las dos casillas en rojo y la del correo con un contorno de tinta por fuera](evidencia-sesion-17/capturas/62-foco-error-ingreso-1280.png)

### Prompt 10 · repositorio: el orden, el peso y sus reglas (30 de noviembre de 2026)

**Cómo se envió:** sin borrador, como los prompts 8 y 9. Pegué un encargo con los resultados de una revisión externa del repositorio. Tenía dos partes: unas reglas que ya había aprobado, para aplicar, y unos hallazgos para verificar sin aplicar. Claude Code lo revisó en modo de planificación, sin cambiar nada, y me hizo preguntas en cuadros de opciones. Estos son mis mensajes, en orden; las respuestas a los cuadros van al final.

Texto exacto enviado:

```text
Quiero que analicemos estos cambios que te propongo. Gracias:

# Encargo: orden, peso y reglas del repositorio

## Contexto
Ivan pidió una revisión externa de cómo están organizados los archivos del
repositorio, con idea de darle un aire minimalista y buenas prácticas. La
revisión ya se hizo el 30 de noviembre de 2026 y estos son sus resultados.

Este encargo tiene dos partes:
- Parte A: aplicar unos cambios de documentación que Ivan ya aprobó. Son las
  reglas que mantienen el orden de aquí en adelante.
- Parte B: verificar los hallazgos sobre el repositorio y proponer un plan, sin
  aplicar nada. Ivan y tú deciden después qué se hace.

La sesión 17 está en curso. No hagas commits.

## Reglas del encargo
- Verifica cada número y cada ruta antes de opinar. Si un dato no coincide, dilo
  con la cifra real y explica de dónde sale la diferencia.
- No borres archivos sin aprobación explícita de Ivan.
- No cambies la numeración de las sesiones, los nombres de las evidencias ni los
  enlaces de las que ya se entregaron.
- No toques el prototipo publicado ni el flujo de GitHub Pages.
- Si algo contradice lo que ya dice AGENTS.md, avísalo en vez de sobrescribirlo.
- En AGENTS.md no van métricas: ni peso, ni conteos, ni hashes, ni rutas
  absolutas. Las reglas son estables; los números cambian.

---

# PARTE A — Aplicar ahora (solo documentación)

Son cuatro ediciones: tres en `AGENTS.md` y una en `docs/guia-desarrollo.md`.
Usa el texto tal como está, sin reescribirlo. Antes de guardar, confirma que el
texto que se va a reemplazar existe igual en el archivo; si cambió, detente y
avísame.

## A1. AGENTS.md: sección nueva

Va después de «Organización del trabajo» y antes de «Documentación»:

## Orden y peso del repositorio

- El repositorio se mantiene ligero. Las capturas se guardan en el formato y el tamaño en que se usan; los originales a mayor resolución no se versionan.
- Antes de crear una carpeta o un archivo, comprobar si cabe en uno que ya existe. Una carpeta con un solo archivo se evita, salvo que tenga un motivo claro.
- Lo que comparten varios dominios no vive dentro de uno de ellos: va a `components/` o a `utils/`.
- Las carpetas se quedan en inglés y los archivos en español. No se renombran por gusto, porque cada renombrado toca todos los imports.
- No se agregan dependencias, carpetas `hooks/`, archivos barrel ni abstracciones nuevas sin una necesidad concreta y comprobada.
- No se versionan artefactos locales: dependencias, compilados, archivos del sistema ni configuración de herramientas atada a una máquina.
- Lo que no se usa se retira con evidencia: archivos sin importadores, documentación que ya no describe el proyecto, configuración muerta. Se avisa antes y se conserva lo que sostenga una entrega ya hecha.
- Las capturas de una evidencia cerrada no se borran sin la aprobación de Ivan; se conservan como archivo.
- Cada sesión cierra con el repositorio igual o más ordenado que como lo encontró.

## A2. AGENTS.md: cierre de sesión

Reemplaza esta línea:

- Orden para cerrar una sesión: commit `feat` del código; evidencia, índice de evidencias, README, guía de desarrollo y API de core-service si cambiaron, contexto y AGENTS.md; comprobaciones; PDF; commit `docs`; push y etiqueta, cuando Ivan lo pida; y la fecha real de entrega o de cierre en el índice de evidencias y el contexto.

Por esta:

- Orden para cerrar una sesión: commit `feat` del código; evidencia, índice de evidencias, README, guía de desarrollo y API de core-service si cambiaron, contexto y AGENTS.md; la revisión de orden del repositorio; comprobaciones; PDF; commit `docs`; push y etiqueta, cuando Ivan lo pida; y la fecha real de entrega o de cierre en el índice de evidencias y el contexto.

## A3. AGENTS.md: métricas

Reemplaza esta línea:

- Mantener AGENTS.md como reglas estables: no incluir métricas de una entrega, hashes de commit ni rutas absolutas; esos datos van en README o en la evidencia.

Por esta:

- Mantener AGENTS.md como reglas estables: no incluir métricas de una entrega ni del repositorio, hashes de commit ni rutas absolutas; esos datos van en el README, en la evidencia o en el índice de evidencias.

## A4. docs/guia-desarrollo.md: sección nueva

Va al final, antes de «Solución de problemas»:

## Revisar el orden del repositorio

Al cerrar una sesión, o cuando se dude de si algo sigue en uso, estos comandos dan el estado real. Se ejecutan desde la raíz del repositorio.

| Qué comprueba | Comando |
|---|---|
| Peso versionado | `git ls-files -z \| xargs -0 du -ck \| tail -1` |
| Peso por carpeta | `for d in docs apps infra prototipo-web-sesion-3; do echo "$d: $(git ls-files "$d" \| xargs du -ck \| tail -1)"; done` |
| Capturas sin citar en su evidencia | `for d in docs/evidencia-sesion-*/capturas; do n=$(basename $(dirname $d)); md=$(ls docs/${n}-*.md docs/${n}.md 2>/dev/null \| head -1); [ -f "$md" ] \|\| continue; for f in "$d"/*; do b=$(basename "$f"); grep -q "$b" "$md" \|\| echo "$b"; done; done` |
| Archivos de la web sin importadores | `for f in $(find apps/web-app/src -name "*.ts" -o -name "*.tsx"); do n=$(basename "$f" \| sed -E 's/\.[tj]sx?$//'); grep -rq --include="*.ts" --include="*.tsx" "$n\.tsx'\|$n\.ts'" apps/web-app/src \|\| echo "$f"; done` |

Las capturas sin citar no se borran: se anotan y se decide con Ivan. Un archivo sin importadores sí se retira, salvo que sea una entrada de la app o un script que se ejecute con `npm run`.

## A5. Comprobaciones de la parte A
- Corre los cuatro comandos de la tabla en un repositorio real y confirma que no fallan y que devuelven algo coherente. Si alguno falla en macOS, arréglalo y deja la versión que funcione.
- Revisa que las secciones nuevas no repitan algo que ya está dicho en otro lugar de AGENTS.md. Si se repite, dilo en vez de duplicar.
- Muéstrame el diff completo antes de cerrar la parte A.

---

# PARTE B — Revisar y proponer, sin aplicar

## Mediciones de partida (30/11/2026, verifícalas)
- 460 archivos versionados, 70 commits.
- Peso versionado: 53,9 MB en total. docs/ 52,2 MB (97 %), apps/ 1,2 MB,
  prototipo-web-sesion-3/ 248 KB, infra/ 32 KB.
- 227 PNG dentro de docs/ que suman unos 50 MB. Varios miden 3840 px de ancho:
  son capturas a 3× de una pantalla de 1280.
- 9.006 líneas de Markdown en docs/.
- No hay .env, node_modules, dist ni .DS_Store versionados.

## B1. El peso está en las capturas, no en el código
El 97 % del repositorio son capturas. Los originales a 3× no hacen falta para
nada que se guarde en el repositorio: los PDF no se versionan y las capturas se
ven a 1280 en el documento.

Propuesta: pasar los PNG a WebP a 2× (2560 px para una pantalla de 1280),
calidad aproximada de 82, conservando el nombre y solo cambiando la extensión.
Hay que actualizar los enlaces de los .md y comprobar con un script que no quede
ningún enlace roto. Los PNG originales quedan en el historial de Git, así que no
se pierde nada de forma irreversible.

Verifica: cuánto bajaría de verdad el peso con una muestra de 10 capturas, y si
el WebP a 2× se ve igual en el tamaño en que aparecen en el PDF.

## B2. Capturas que no cita ningún archivo
- docs/evidencia-sesion-3/capturas: 46 archivos, 22 sin citar en el .md.
- docs/evidencia-sesion-10/capturas: 23 archivos, 6 sin citar.
- docs/evidencia-sesion-6/capturas: 6 archivos, 3 sin citar.
- docs/evidencia-sesion-17/capturas: 62 archivos, 1 sin citar.

Comprobé que ninguno de esos archivos aparece mencionado en otra parte del
repositorio. Ivan no quiere revisarlos uno por uno para decidir si se borran, y
la regla del proyecto pide conservar las capturas antiguas. Mi recomendación es
no borrarlas: al comprimir, el peso baja igual aunque se queden.

Verifica el conteo con tu propio criterio y dime si hay alguna que sí esté citada
con otro nombre.

## B3. features/vehiculos/ hace de carpeta compartida
Cuatro archivos de esa carpeta los usan otros dominios:
- features/vehiculos/useDatosRemotos.ts
- features/vehiculos/EstadoDeCarga.tsx
- features/vehiculos/AvisoExito.tsx
- features/vehiculos/vehiculo-formato.ts

Los importan ingresos, gastos, documentos y hasta components/. Eso produce una
dependencia al revés: components/ResumenDelMes.tsx y components/Cifra.tsx
importan de features/vehiculos/.

Propuesta: mover pesos, conteos y el tipo del aviso a utils/formato.ts; mover el
hook y los dos componentes a components/. vehiculo-formato.ts se quedaría solo
con nombreTipo, que sí es de vehículos.

Verifica cuántos archivos toca el cambio y si alguno queda con un import circular.

## B4. core-service/src/vehiculos/ tiene cinco dominios
vehiculos.module.ts registra los controladores de vehículos, ingresos, gastos,
categorías y documentos bajo un módulo llamado VehiculosModule.

Dos opciones: renombrar la carpeta y el módulo a flota/ (cambio barato), o
partirla en módulos por dominio (más orden, más trabajo). También revisa que
vehiculos/graphql/ es la única subcarpeta de GraphQL, mientras los demás
*.graphql.ts están planos.

Dime cuál de las dos opciones conviene ahora y por qué, sin aplicarla.

## B5. prototipo-web-sesion-3/AGENTS.md está desactualizado
Describe una identidad visual de «tinta verde petróleo y acento latón» que ya no
existe, y el prototipo está congelado. Confunde a quien abra esa carpeta.
Propuesta: borrarlo. Igual su .npmrc (fund=false, audit=false) es prescindible.

Verifica si ese archivo se usa en algún flujo o si solo es documentación muerta.

## B6. Detalles menores
- apps/core-service/.gitattributes está dentro de la app y no en la raíz.
- .claude/settings.local.json tiene rutas absolutas de la máquina de Ivan y no
  está en .gitignore. Hoy no se versiona por la configuración global, pero
  conviene la línea explícita.
- apps/web-app/src/app/routes/ guarda un solo archivo de 41 líneas.

## Lo que ya está revisado y no hace falta repetir
- No hay archivos muertos en web-app: todos tienen importadores salvo las
  entradas (main.tsx, guia/main.tsx) y env.d.ts.
- En core-service solo quedan sin importadores main.ts y
  auth/crear-hash-contrasena.ts, que se usa con `npm run contrasena`.
- Las pruebas están junto al código, un .spec.ts por servicio.
- El .gitignore cubre dependencias, entorno, compilados, logs y archivos del
  sistema.

## Lo que no se debe hacer en la parte B
- No renombrar las carpetas al español. Mezclar carpetas en inglés con archivos
  en español es una convención defendible y cambiarla toca unos 200 imports para
  ganar poco.
- No agregar carpetas hooks/, ni archivos barrel, ni partir componentes de 100
  líneas.
- No tocar la guía visual, el prototipo ni la numeración de sesiones.

---

# Cómo responder

Primero la parte A: el diff de los cuatro cambios y el resultado de los comandos.
Después la parte B, hallazgo por hallazgo, en este orden:
1. Confirmado, no confirmado o parcial, con la evidencia (ruta:línea o comando).
2. La propuesta concreta y mínima para resolverlo.
3. Qué se rompe o qué riesgo tiene si se aplica.
4. Costo aproximado del cambio.
5. Si depende de una decisión de Ivan, la pregunta exacta.

Al final: un orden recomendado, qué harías primero y qué dejarías para después.

No apliques nada de la parte B ni hagas commit hasta que Ivan lo diga.

# Una regla para lo que sigue
Cuando un mismo problema aparezca dos veces en el proyecto, propón convertirlo
en regla para AGENTS.md. No llenes el archivo de reglas por adelantado: cada
línea tiene que haberse ganado su lugar.
```

```text
Por favor dame las respuetas en español. graicas
```

```text
Explicame un poco mejor estas decisiones que debo tomar. Gracias
```

```text
Respuestas:
1. Opción A
2. Paso 1
3. Opción B
Gracias
```

```text
Hagamos los pendiente primero. Graicas
```

```text
Si, graicas
```

```text
Respuesta:
1. Si.
2. Si.
3. Si.
Gracias
```

**Mis respuestas en los cuadros de opciones:**

| Pregunta de Claude Code | Mi respuesta |
|---|---|
| La regla «Las carpetas se quedan en inglés y los archivos en español» no describe el repositorio: las carpetas de dominio están en español y varios archivos, en inglés | Ajustar la redacción: las carpetas técnicas en inglés y las de dominio en español, como los archivos nuevos |
| Tres viñetas de la parte A repiten reglas que AGENTS.md ya tiene | Fusionar: la sección nueva solo lleva lo nuevo |
| La guía no tiene la sección «Solución de problemas»; los comandos de peso cuentan bloques de disco, y la regla final mandaría borrar `env.d.ts` | La sección al final y los comandos corregidos |
| `graphql/` en core-service y `app/routes/` en la web vienen de la cartilla | Dejar las dos como están |

**Los siete elementos, según el encargo y mis mensajes:**

| Elemento | Contenido |
|---|---|
| Rol | Claude Code: revisor de la organización del repositorio y, para lo que aprobé, desarrollador con React, TypeScript y NestJS |
| Objetivo | Aplicar las reglas de orden y peso que ya había aprobado, verificar los hallazgos de la revisión externa con cifras reales y aplicar solo lo que yo decidiera |
| Contexto | La sesión 17 en curso; la revisión externa del 30 de noviembre de 2026; las reglas de AGENTS.md sobre conservar las evidencias y sus capturas, y la cartilla del instructor |
| Datos o archivos | `AGENTS.md`, `docs/guia-desarrollo.md`, las capturas de `docs/`, `apps/web-app/src/`, `apps/core-service/src/vehiculos/`, `prototipo-web-sesion-3/`, `.gitignore` y `.gitattributes` |
| Restricciones | No borrar archivos sin mi aprobación; no cambiar la numeración de las sesiones, los nombres de las evidencias ni los enlaces de las entregadas; no tocar el prototipo publicado ni su flujo de GitHub Pages; avisar si algo contradice AGENTS.md; sin métricas en AGENTS.md; sin commits hasta que lo pida |
| Formato de salida | Primero el diff de la parte A y el resultado de los comandos; después cada hallazgo con su veredicto, su evidencia, la propuesta mínima, el riesgo, el costo y la pregunta para mí; al final, un orden recomendado |
| Criterios de aceptación | Los comandos de la guía funcionan en macOS tal como se ven en GitHub; ninguna regla queda repetida; las cifras del encargo se confirman o se corrigen con su origen; nada de la parte B se aplica sin mi decisión; la app compila, pasa sus pruebas y los recorridos de Chrome siguen iguales |

**Archivos creados o cambiados**

| Archivo | Qué cambió |
|---|---|
| `AGENTS.md` | La sección «Orden y peso del repositorio»; «la revisión de orden del repositorio» en el orden para cerrar una sesión; sin métricas del repositorio; `hooks/` y barrels en la regla que ya existía sobre dependencias, y las carpetas de la cartilla se conservan aunque tengan un solo archivo |
| `docs/guia-desarrollo.md` | La sección «Revisar el orden del repositorio», con los cuatro comandos corregidos |
| `apps/web-app/src/utils/formato.ts` | Nuevo. `formatearPesos`, `formatearMiles` y `contar`, que antes estaban en la carpeta de vehículos |
| `apps/web-app/src/features/vehiculos/vehiculo-formato.ts` | Se queda solo con `nombreTipo` |
| `apps/web-app/src/features/vehiculos/AvisoExito.tsx` | Recibe el tipo `EstadoConAviso` y la función que lee el aviso, que solo usa este componente |
| 15 archivos más de `apps/web-app/src/` | Solo sus imports: `components/Cifra.tsx` y `components/ResumenDelMes.tsx` ya no dependen de `features/` |
| `.gitignore` | `.claude/settings.local.json`, que tiene rutas de mi computador |
| `.gitattributes` | Movido desde `apps/core-service/` a la raíz, para que cubra todo el repositorio. Ningún archivo tenía fin de línea CRLF, así que nada cambió de contenido |
| `prototipo-web-sesion-3/AGENTS.md` | Una línea al comienzo: el prototipo está congelado y su identidad no es la de la app. No entra en lo que se publica |

**Lo que Claude Code midió y no coincidía con el encargo.**
- **El peso:** 54,2 MB, no 53,9; `apps/` pesa 0,71 MB, no 1,2. El encargo usaba `du`, que cuenta bloques de disco y no bytes. Por eso los comandos de la guía usan `git ls-tree`.
- **Los PNG:** 227 en todo el repositorio, pero 225 en `docs/`; los otros 2 están en el prototipo. El Markdown de `docs/` tenía 8.972 líneas, no 9.006.
- **El historial:** `.git` pesa 65 MB. Convertir las capturas a WebP no lo bajaría, porque los PNG siguen guardados en el historial; solo bajaría la carpeta de trabajo. Por eso escogí WebP solo desde la próxima captura.
- **Las capturas «sin citar»:** son 31 (22 de la sesión 3, 6 de la 10 y 3 de la 6; ninguna de la 17), y todas están descritas como archivo conservado en sus evidencias. No se borra ninguna.
- **El AGENTS.md del prototipo:** no está desactualizado; describe la identidad del prototipo, que sigue en su `styles.css`. Se conservan él y su `.npmrc`, que lee `npm ci` en el flujo de Pages.
- **Un error de los comandos:** dentro de una tabla de Markdown, `\|` se ve como `|`. Copiado desde GitHub, el comando de los archivos sin importadores no encontraba nada y listaba los 40. Se cambió por `grep -E "$n\.tsx?'"`, que no necesita esa barra.

**Comandos ejecutados**, desde la raíz, con Node 24.22.2 y npm 12.2.3: `npm run build`, `npm test`, `npm run test:e2e`, `npm run lint` y `npm audit`; los cuatro comandos de la guía, copiados tal como se ven en ella. En Chrome, desde `Asesor_Técnico/Sesión_17/scripts-prueba-visual/navegador/`, todos los recorridos y `DATOS=sesion10 node recorrido-vehiculos.mjs`. Los resultados quedaron en `resultados-prompt10/`. Para correrlos, Claude Code detuvo los procesos de mis dos servidores, sin cerrar las terminales.

**Comprobaciones en el repositorio:**

| Comprobación | Comando | Resultado real |
|---|---|---|
| Compilación | `npm run build` | Código de salida 0. El paquete principal sigue en 613,14 kB; Vite repite el aviso conocido de los 500 kB |
| Pruebas unitarias | `npm test` | 219 pruebas, sin errores |
| Pruebas e2e | `npm run test:e2e` | 66 pruebas, sin errores |
| Lint | `npm run lint` | Código de salida 0 en core-service y en la web-app |
| Dependencias | `npm audit` | «found 0 vulnerabilities». No hay dependencias nuevas |
| Peso y capturas | Los cuatro comandos de la guía | 54,5 MB confirmados con los commits del prompt 9; 31 capturas sin citar, ya descritas como archivo; solo `main.tsx` y `guia/main.tsx` sin importadores, que son entradas de la app |

**Comprobación en Chrome.** Mismo Hasura falso, sin Neon ni los `.env`. El cambio solo mueve imports, así que los recorridos debían dar lo mismo que en el prompt 9, y así fue.

| Prueba | Resultado real |
|---|---|
| Arreglos de la revisión (`prueba-revision.mjs`) | «22 correctas, 0 fallas» |
| Ingreso a la cuenta (`prueba-ingreso.mjs`) | 335 comprobaciones correctas, sin fallas |
| El ícono (`prueba-icono.mjs`) | «20 de 20 correctas» |
| La flota (`prueba-flota.mjs`) | «284 de 284 correctas» |
| Vencimientos (`prueba-vencimientos.mjs`) | «61 de 61 correctas» |
| Documentos (`prueba-documentos.mjs`) | «73 de 73 correctas» |
| Gastos (`prueba-gastos.mjs`) | «88 de 88 correctas» |
| Categorías (`prueba-categorias.mjs`) | «108 de 108 correctas» |
| Ingresos (`prueba-ingresos.mjs`) | «65 de 65 correctas» |
| Avisos y casillas (`prueba-avisos-casillas.mjs`) | «69 de 69 correctas» |
| Guía visual (`guia-prompt4.mjs`) | Las 5 comprobaciones correctas, con la consola sin errores |
| Estilo «Bitácora de ruta» (`estilo.mjs`) | «1045 de 1045 correctas» |
| Vehículos de la sesión 10 (`recorrido-vehiculos.mjs`) | «Todas las comprobaciones salieron bien.» (21 correctas) |

**Decisiones y problemas durante el prompt.**
- **WebP solo hacia adelante:** en una muestra de 10 capturas, el WebP a 2× pesó el 19 % del PNG y se vio igual. No se convierten las que ya existen: cambiaría enlaces de evidencias entregadas, no bajaría el historial y muchas no tienen anotada su escala (hay capturas a 1× y a 3×).
- **El hook de datos se queda en vehículos:** `useDatosRemotos` depende del inicio de sesión. Llevarlo a `components/` mantendría la dependencia al revés, así que solo se movieron los formatos.
- **Una regla ganada:** dos veces, una carpeta parecía sobrar y venía de la cartilla (`graphql/` y `app/routes/`). Como pide el encargo, eso se volvió regla en AGENTS.md.
- **Lo que no se hace:** partir core-service en módulos o renombrarlo a `flota/`, borrar capturas y tocar el prototipo publicado.

### Prompt 11 · Claude Code: bajar el tiempo de trabajo (30 de noviembre de 2026)

**Cómo se envió:** sin borrador. Pegué un encargo que redactó otra herramienta para que las sesiones con Claude Code tarden menos, con mediciones del repositorio, y le pedí a Claude Code analizarlo antes de aplicar nada. Claude Code verificó cada dato y me recomendó qué aplicar; aprobé todo lo que recomendó. El encargo completo quedó en `Asesor_Técnico/Sesión_17/encargo-tiempo-claude-code.md`. Estos son mis mensajes, en orden; el primero iba seguido del encargo.

Texto exacto enviado:

```text
Antes quiero que analicemos estas sugerencia y me digas que debemos aplicar. Gracias:
```

```text
Todo lo que me recomiendas. Graicas
```

**Los siete elementos, según el encargo y mis mensajes:**

| Elemento | Contenido |
|---|---|
| Rol | Claude Code: revisor de la forma de trabajo y de la configuración de la herramienta en este repositorio |
| Objetivo | Bajar el tiempo de las sesiones de trabajo: verificar cada propuesta del encargo, aplicar las de riesgo cero y proponer el resto para que yo decida |
| Contexto | Las sesiones con Claude Code tardaban mucho. El encargo midió que las comprobaciones son rápidas y que el tiempo se iba en las confirmaciones de permisos, las búsquedas en `docs/`, la evidencia larga, la sincronización de documentos y las capturas a 3× |
| Datos o archivos | El encargo; `package.json`, `.claude/`, `AGENTS.md`, el README, la guía de desarrollo y los scripts de Chrome de `Asesor_Técnico` |
| Restricciones | Las del encargo: verificar cada dato antes de opinar y dar la cifra real si no coincide; no cambiar el comportamiento del producto, las rutas ni los textos de la interfaz; no hacer commit; avisar si algo contradice AGENTS.md en vez de sobrescribirlo |
| Formato de salida | Los cambios de riesgo cero con su diff y sus mediciones; por cada propuesta, si se acepta, se ajusta o se descarta y por qué; lo que no se haría y un orden para aplicar lo que yo aprobara |
| Criterios de aceptación | `npm run check` corre en menos de 5 s y devuelve 0; después de `git gc`, `git status` sigue limpio; los permisos no dejan pasar comandos que escriban, publiquen o ejecuten código libremente; los recorridos de Chrome siguen pasando |

**Lo que Claude Code verificó antes de recomendar:** lint y pruebas juntos en 1,87 s; `.git` con 1.672 objetos sueltos y sin paquetes (65,6 MB); `docs/` con 253 archivos, 51 MB y 228 PNG; esta evidencia en 1.843 líneas. Claude Code lee AGENTS.md al empezar cada sesión, así que no hace falta un CLAUDE.md.

**Archivos creados o cambiados**

| Archivo | Qué cambió |
|---|---|
| `package.json` | El script `check`: el lint y las pruebas unitarias juntos |
| `.claude/settings.json` | Nuevo y versionado: 16 permisos de lectura y comprobación sacados de las conversaciones recientes (`npm run build`, `npm run lint`, `npm run check`, `npm test`, `npm run test:e2e`, `npm audit`, `npm view`, `npm ls`, la versión de npm y cinco herramientas del navegador que solo leen). Sin `find`, sin intérpretes y sin nada que escriba o publique; los comandos de git que solo leen ya no piden permiso |
| `AGENTS.md` | Dónde no buscar al revisar código y `npm run check` como comprobación rápida; las capturas nuevas en WebP a 2×; la evidencia en notas durante la sesión y redactada al cierre; dos capturas por cambio |
| `README.md` y `docs/guia-desarrollo.md` | `npm run check` en sus tablas de comandos |
| `Asesor_Técnico/Sesión_17/scripts-prueba-visual/navegador/correr-todo.mjs` | Nuevo, fuera del repositorio: corre los recorridos de Chrome en orden, cada uno con sus datos y sus servidores, y muestra un resumen |
| `Asesor_Técnico/Sesión_10/scripts-prueba-vehiculos/navegador/cdp.mjs` | Fuera del repositorio: saca la captura en WebP (calidad 82) cuando el archivo termina en `.webp` |

**Comandos ejecutados**, desde la raíz, con Node 24.22.2 y npm 12.2.3: `git count-objects -v`, `du -sh .git`, `git gc` y `git status`; `npm run check`. En Chrome, `node correr-todo.mjs` desde la carpeta de los scripts.

**Comprobaciones:**

| Comprobación | Resultado real |
|---|---|
| `git gc` | `.git` bajó de 66 MB a 47 MB, en 2 paquetes; `git status` siguió limpio. Se borró la carpeta vacía `output/` |
| `npm run check` | Código de salida 0, en 2,35 s |
| Los recorridos de Chrome (`correr-todo.mjs`) | 13 de 13 sin fallas, en 548 s |
| Estilo «Bitácora de ruta» (`estilo.mjs`), repetido | «1045 de 1045 correctas» |

**Decisiones y problemas durante el prompt.**
- **La salida cortada del estilo:** en la primera corrida, el estilo mostró «862 OK», porque ese recorrido escribe su propio archivo de resultados y su salida por la tubería llegaba cortada a 64 KB. Claude Code corrigió `correr-todo.mjs` para leer ese archivo y repitió el estilo. Para repetirlo esperó a que otra conversación de Claude Code liberara los puertos de prueba, sin detenerla.
- **Un error de Claude Code:** me dijo que no había cumplido la decisión de usar WebP en las capturas 60 a 62 y propuso convertirlas. Las convirtió, pero esas capturas se subieron antes de la decisión del prompt 10, que dejó en PNG las que ya tenían commit. Claude Code lo vio al revisar el prompt 10, las devolvió a PNG y me lo explicó.
- **Lo que no se hizo:** un CLAUDE.md, porque repetiría AGENTS.md; permisos amplios como `find` o `npm run` con cualquier script.

### Prompt 12 · web-app: la app sin respuesta del servidor (30 de noviembre de 2026)

**Cómo se envió:** sin borrador. Le conté a Claude Code una indicación del instructor en clase, respondí sus preguntas, vi la maqueta y escogí. Lo ejecutó otra conversación de Claude Code, que trabajó a la vez que la de los prompts 11 y 13. Estos son mis mensajes, en orden; el último aprueba un cambio de los avisos que Claude Code me propuso después.

Texto exacto enviado:

```text
Antes de esto el instructor me estuvo comentando lo siguiente:
Si no tengo respuesta del servidor, este debe dejarme en la pagina del login sin el /vehicle. Qué piensas de eso. Graicas
```

```text
Respuestas
1. Más que todo cuando falla o se cae.
2. Si, muestrame primero la maqueta.
```

```text
Escojo la opción B. Graicas
```

```text
Si, cambialo.
```

**Los siete elementos, según mis mensajes y el trabajo que ya veníamos haciendo:**

| Elemento | Contenido |
|---|---|
| Rol | Claude Code: desarrollador frontend con React, TypeScript y accesibilidad |
| Objetivo | Que, cuando el servidor falle o se caiga, la app me deje en la página de ingreso y no en `/vehiculos`, según la opción B de la maqueta |
| Contexto | La indicación del instructor; la maqueta con core-service apagado de verdad. Hasta entonces, al recargar sin servidor se veía la bienvenida con «Reintentar» pero la dirección seguía en `/vehiculos/1`; al abrir un vehículo, el aviso quedaba dentro de la página, y al guardar un gasto salía el aviso de error con lo escrito conservado |
| Datos o archivos | `api-client.ts`, `AccesoProvider.tsx`, `acceso-context.ts`, `useDatosRemotos.ts`, `RutaProtegida.tsx`, `PaginaIngreso.tsx` y `CargandoSesion.tsx`; la guía de desarrollo y la API de core-service |
| Restricciones | Las de los prompts anteriores: sin cambiar core-service, Neon, Hasura Cloud ni los `.env`, sin dependencias nuevas, sin commits; no cambiar el código antes de que escoja en la maqueta |
| Formato de salida | La maqueta con los casos reales y las opciones; después, el cambio aplicado con sus comprobaciones y capturas |
| Criterios de aceptación | Al abrir, recargar o cargar una página sin respuesta del servidor, la app pasa a `/ingresar?volver=…`; «Reintentar» vuelve a esa página sin pedir la contraseña si la sesión sigue abierta; al guardar un formulario, se queda en él con lo escrito; `volver` solo acepta rutas de la app; las pruebas y los recorridos siguen pasando |

**La maqueta** (`Asesor_Técnico/Sesión_17/maqueta-sin-servidor/`) tenía tres opciones: A, siempre al ingreso, también a mitad de un formulario; **B, mixta, la que escogí**: al abrir, recargar o cargar una página, la app pasa al ingreso, y al guardar un formulario se queda en él con lo escrito; C, solo al abrir o recargar.

**Archivos creados o cambiados**

| Archivo | Qué cambió |
|---|---|
| `apps/web-app/src/api/api-client.ts` | `esSinRespuesta` reconoce el servidor que no responde: sin conexión, tiempo agotado, o el 502, 503 o 504 que da un servicio de alojamiento sin el cuerpo de error de core-service. Los avisos ya no nombran a core-service: «No se pudo conectar con el servidor. Vuelve a intentarlo.», «El servidor no respondió a tiempo. Vuelve a intentarlo.» y «El servidor respondió con un error (HTTP …). Vuelve a intentarlo.» |
| `apps/web-app/src/features/vehiculos/useDatosRemotos.ts` | Si una página no carga porque el servidor no responde, avisa al proveedor de sesión (`perderConexion`). Al guardar no, para no perder el formulario |
| `apps/web-app/src/features/auth/AccesoProvider.tsx` y `acceso-context.ts` | `perderConexion` y el estado sin conexión |
| `apps/web-app/src/features/auth/RutaProtegida.tsx` | Sin conexión, lleva a `/ingresar?volver=<la página>` |
| `apps/web-app/src/features/auth/PaginaIngreso.tsx` | Sin conexión, el formulario con «No hay conexión con el servidor. Cuando vuelva, pulsa «Reintentar».» y el botón. «Reintentar» comprueba la sesión con la cookie y, si sigue abierta, vuelve a la página guardada; si falla otra vez, el foco vuelve al botón. Al ingresar también se va a esa página. `//ejemplo.com`, `https://…` o `/ingresar` en `volver` llevan a la flota |
| `apps/web-app/src/features/auth/CargandoSesion.tsx` | Queda solo con «Comprobando tu sesión…» |
| `docs/guia-desarrollo.md` y `docs/api-core-service.md` | El comportamiento nuevo |

**Comandos ejecutados**, desde la raíz: `npm run check`, `npm run build`, `npm test`, `npm run test:e2e` y `npm audit`. En Chrome, los recorridos de siempre y `prueba-sin-servidor.mjs`, nueva.

**Comprobaciones en el repositorio:**

| Comprobación | Resultado real |
|---|---|
| `npm run check` y `npm run build` | Código de salida 0. El paquete principal mide 613,57 kB, con el aviso conocido de los 500 kB |
| Pruebas unitarias y e2e | 219 y 66, sin errores |
| `npm audit` | «found 0 vulnerabilities» |

**Comprobación en Chrome.** Mismo Hasura falso, sin Neon ni los `.env`.

| Prueba | Resultado real |
|---|---|
| Sin respuesta del servidor (`prueba-sin-servidor.mjs`, nueva) | «13 correctas, 0 fallas»: recargar sin servidor, reintentar con el servidor caído y de vuelta, la caída a mitad del uso, el servidor colgado hasta el tiempo límite, el gasto que conserva lo escrito, `volver` válido e inválido, sin desplazamiento a 1280 y 360 px y la consola sin errores. Se repitió después del cambio de los avisos, con el mismo resultado |
| Ingreso a la cuenta (`prueba-ingreso.mjs`) | 335 correctas, después de ponerla al día |
| Vehículos de la sesión 10 (`recorrido-vehiculos.mjs`) | «Todas las comprobaciones salieron bien.», después de ponerlo al día: ahora «Reintentar» vuelve a la flota sin contraseña |
| Los demás recorridos | Sin fallas, antes de ese ajuste |

**Decisiones y problemas durante el prompt.**
- **Dos pruebas viejas fallaron, como se esperaba:** antes de ajustarlas, 11 de 13 recorridos pasaron. El de ingreso esperaba el texto anterior y el de vehículos, el error dentro de la flota. Se pusieron al día con la regla nueva.
- **Los avisos para el desarrollador:** los avisos de guardar decían «No se pudo conectar con core-service. Revisa que esté en marcha…». Claude Code me lo mostró y le dije que lo cambiara. La captura 65 se volvió a tomar con el texto nuevo.

**Capturas**, en WebP a 2×, con datos ficticios y el Hasura falso.

**Captura 63.** El ingreso a 1280 px en claro, después de recargar el detalle de XYZ789 sin servidor.

![La página de ingreso con el aviso «No hay conexión con el servidor. Cuando vuelva, pulsa «Reintentar».», el botón Reintentar y el formulario vacío](evidencia-sesion-17/capturas/63-sin-servidor-ingreso-1280-claro.webp)

**Captura 64.** Lo mismo a 360 px en oscuro.

![La misma página de ingreso en el celular, en modo oscuro, con el aviso en cuatro líneas y Reintentar al lado](evidencia-sesion-17/capturas/64-sin-servidor-ingreso-360-oscuro.webp)

**Captura 65.** Al guardar un gasto sin servidor: el formulario se queda con lo escrito y el aviso de error.

![El formulario de gasto de XYZ789 con $85.000, Combustible y «Tanqueo de la semana», y el aviso de error arriba](evidencia-sesion-17/capturas/65-sin-servidor-guardar-gasto-1280-claro.webp)

### Prompt 13 · guía y web-app: los detalles de la segunda revisión de código (30 de noviembre de 2026)

**Cómo se envió:** sin borrador. Una segunda revisión de código de nivel alto sobre los commits del prompt 10 (`413b4e2` y `0504670`) no encontró errores en el código y dejó siete detalles menores. Le pedí a Claude Code que me los recordara y acepté su recomendación.

Texto exacto enviado:

```text
Recuerdame los siete detalles.
```

```text
Hagamos tu recomendación. Gracias
```

**Los siete detalles y la recomendación que acepté:**
1. El comando de los archivos sin importadores podía dar por usado un archivo que nadie importa.
2. El de las capturas sin citar podía dar por citada una captura que no lo está.
3. Los comandos que recorren archivos no funcionan en fish, mi terminal, y en zsh se detienen si un comodín no encuentra nada.
4. Las barras `\|` dentro de la tabla de Markdown cambiaban el comando según dónde se copiara.
5. La guía decía que un archivo sin uso «se retira», sin el aviso previo que pide AGENTS.md.
6. El aviso de éxito y dos ayudantes de cifras vivían en la carpeta de vehículos, aunque los usan también ingresos, gastos y documentos.
7. La regla de WebP no estaba en AGENTS.md; ya se había agregado en el prompt 11.

La recomendación: corregir del 1 al 5 de una vez en la guía, con una nota para fish en lugar de reescribir los comandos, y hacer el 6 aparte porque toca imports.

**Los siete elementos, según mis mensajes y la revisión:**

| Elemento | Contenido |
|---|---|
| Rol | Claude Code: revisor de código y desarrollador con React y TypeScript |
| Objetivo | Corregir los detalles 1 a 6 de la segunda revisión de código |
| Contexto | La segunda revisión, sobre los commits del prompt 10; las reglas de AGENTS.md de que lo compartido va a `components/` o a `utils/` y de que lo que no se usa se avisa antes de retirarlo; mi terminal, fish |
| Datos o archivos | `docs/guia-desarrollo.md`, `AvisoExito.tsx`, `vehiculo-formulario.ts`, `utils/formato.ts` y los archivos que los importan |
| Restricciones | No cambiar lo que se ve ni cómo funciona la app; no mezclar el trabajo con los cambios sin commit de la otra conversación de Claude Code; sin commits hasta que lo pida |
| Formato de salida | Los cambios con sus comprobaciones y lo que quedara sin hacer, con el motivo |
| Criterios de aceptación | Los comandos de la guía, copiados del archivo, dan lo mismo en zsh y en bash; la app compila, pasa sus pruebas y los recorridos de Chrome que usan las piezas movidas |

**Archivos creados o cambiados**

| Archivo | Qué cambió |
|---|---|
| `docs/guia-desarrollo.md` | «Revisar el orden del repositorio»: los comandos pasan de la tabla a un bloque de código, sin `\|`. Las capturas sin citar se buscan con la ruta exacta (`grep -qF "/$b"`), y los archivos sin importadores, con `/Nombre.tsx'`. Sin comodines que zsh rechaza cuando no encuentran nada. Una nota dice que son para zsh o bash y cómo correrlos desde fish. Un archivo sin importadores primero se avisa y después se retira |
| `apps/web-app/src/components/AvisoExito.tsx` | Movido desde `features/vehiculos/` |
| `apps/web-app/src/utils/formato.ts` | Recibe `ENTERO_MAXIMO` y `sinSeparadores`, que estaban en `vehiculo-formulario.ts` |
| 11 archivos más de `apps/web-app/src/` | Solo sus imports |

**Comandos ejecutados**, desde la raíz, con Node 24.22.2 y npm 12.2.3: el bloque de la guía, copiado del archivo, con `zsh` y con `bash`; `npm run check`, `npm run build`, `npm run test:e2e` y `npm run lint`. En Chrome, `node correr-todo.mjs vehiculos flota ingresos gastos documentos`.

**Comprobaciones en el repositorio:**

| Comprobación | Resultado real |
|---|---|
| El bloque de la guía | Código de salida 0 en zsh y en bash, con la misma salida: los pesos, 31 capturas sin citar (las mismas que daban los comandos anteriores, todas descritas como archivo en sus evidencias) y 2 archivos sin importadores, `main.tsx` y `guia/main.tsx`, que son entradas de la app |
| `npm run check` | Código de salida 0; 219 pruebas unitarias |
| `npm run build` | Código de salida 0. El paquete principal mide 613,57 kB, con el aviso conocido de los 500 kB |
| `npm run test:e2e` | 66 pruebas, sin errores |

**Comprobación en Chrome.** Mismo Hasura falso, sin Neon ni los `.env`; los recorridos que muestran el aviso de éxito y usan las cifras.

| Prueba | Resultado real |
|---|---|
| La flota (`prueba-flota.mjs`) | «284 de 284 correctas» |
| Documentos (`prueba-documentos.mjs`) | «73 de 73 correctas» |
| Gastos (`prueba-gastos.mjs`) | «88 de 88 correctas» |
| Ingresos (`prueba-ingresos.mjs`) | «65 de 65 correctas» |
| Vehículos de la sesión 10 (`recorrido-vehiculos.mjs`) | «Todas las comprobaciones salieron bien.» |

**Decisiones y problemas durante el prompt.**
- **Lo que no se movió:** `EstadoDeCarga` y `useDatosRemotos` también se comparten, pero `useDatosRemotos.ts` tenía cambios sin commit del prompt 12 y `EstadoDeCarga` depende de él. Al cerrar la sesión decidí dejarlo para después de entregar el proyecto en el SENA.
- **Los cambios de la guía entraron en otro commit:** la otra conversación de Claude Code hizo el commit `085c8d5` mientras Claude Code trabajaba en este prompt, y se llevó la guía con los suyos. El código y estas notas van en `8f4da2d` y `05ef39e`.
- **Un error de Claude Code:** la primera corrida en Chrome se lanzó con Node 22 en lugar de Node 24; core-service no arrancó y los cinco recorridos fallaron sin probar nada. Se repitieron con Node 24, sin fallas, y `correr-todo.mjs` ahora se detiene con un aviso si no corre con Node 24.

### Mis comprobaciones, la revisión de Katerin y el cierre (30 de noviembre de 2026)

Texto exacto enviado:

```text
Respuestas:
Ya realicé mis comprobaciones, dieron OK
Lo referente a Safari, dejemoslo también para despues que entreguemos el proyecto junto con los otros puntos pendientes 
Ya katerin vio y aprobo los cambios que hemos realizado
Ya considero que podemos cerrar la sesión, qué me dices. 
Gracias
```

```text
Respuestas:
1. La fecha de hoy
2. El día de hoy
Graicas
```

**Mis comprobaciones.** Vi en mi navegador la pestaña con el ícono en modo oscuro, el botón de modo con el alto contraste en Windows e hice mi prueba con Neon y Hasura Cloud. Todo me dio bien.

**Katerin** vio la app con los cambios de esta sesión el 30 de noviembre de 2026 y los aprobó.

**Para después de entregar el proyecto en el SENA**, junto con el límite de la recarga doble de la sesión 9: revisar el ícono en Safari y sacar `EstadoDeCarga` y `useDatosRemotos` de la carpeta de vehículos.

**El cierre.** Cerré la sesión el 30 de noviembre de 2026. Antes de las comprobaciones, Claude Code detuvo los procesos de mis servidores de desarrollo (vite y core-service), que ocupaban los puertos de prueba, sin cerrar las terminales. `correr-todo.mjs` ahora también corre la prueba sin servidor del prompt 12.

| Comprobación | Resultado real |
|---|---|
| `npm run build` | Código de salida 0. El paquete principal mide 613,56 kB, con el aviso conocido de los 500 kB |
| `npm run check` | Código de salida 0; 219 pruebas unitarias |
| `npm run test:e2e` | 66 pruebas, sin errores |
| `npm audit` | «found 0 vulnerabilities» |
| Revisión del orden del repositorio (los comandos de la guía) | 54,8 MB confirmados (`docs/` 53,57 MB y `apps/` 0,71 MB); las mismas 31 capturas sin citar, descritas como archivo; solo `main.tsx` y `guia/main.tsx` sin importadores, que son entradas de la app |
**En Chrome**, con `correr-todo.mjs`, mismo Hasura falso, sin Neon ni los `.env`: 14 de 14 recorridos sin fallas, en 594 s. En la primera corrida, el segundo recorrido se detuvo porque el Chrome del anterior todavía no soltaba su puerto; Claude Code hizo que el script espere hasta 20 s a que se liberen los puertos entre un recorrido y otro, y la repitió completa.

| Prueba | Resultado real |
|---|---|
| Ingreso a la cuenta (`prueba-ingreso.mjs`) | 335 comprobaciones correctas, sin fallas |
| Arreglos de la revisión (`prueba-revision.mjs`) | «22 correctas, 0 fallas» |
| Sin respuesta del servidor (`prueba-sin-servidor.mjs`) | «13 correctas, 0 fallas» |
| Avisos y casillas (`prueba-avisos-casillas.mjs`) | «69 de 69 correctas» |
| Estilo «Bitácora de ruta» (`estilo.mjs`) | «1045 de 1045 correctas» |
| El ícono (`prueba-icono.mjs`) | «20 de 20 correctas» |
| La flota (`prueba-flota.mjs`) | «284 de 284 correctas» |
| Vencimientos (`prueba-vencimientos.mjs`) | «61 de 61 correctas» |
| Documentos (`prueba-documentos.mjs`) | «73 de 73 correctas» |
| Gastos (`prueba-gastos.mjs`) | «88 de 88 correctas» |
| Categorías (`prueba-categorias.mjs`) | «108 de 108 correctas» |
| Ingresos (`prueba-ingresos.mjs`) | «65 de 65 correctas» |
| Guía visual (`guia-prompt4.mjs`) | Las 5 comprobaciones correctas, con la consola sin errores |
| Vehículos de la sesión 10 (`recorrido-vehiculos.mjs`) | «Todas las comprobaciones salieron bien.» |

## 8. Pendientes y próximo paso

| Pendiente | Responsable | Fecha |
|---|---|---|
| Revisar y enviar el prompt 1 | Ivan | Hecho el 29 de noviembre de 2026 |
| Mi prueba en el navegador con Neon y Hasura Cloud | Ivan | Hecho: me dio bien; lo informé el 30 de noviembre de 2026 |
| Revisar y enviar el prompt 2, la pantalla de ingreso | Ivan | Hecho el 29 de noviembre de 2026 |
| Revisar y enviar el prompt 3, la letra Saira | Ivan | Hecho el 29 de noviembre de 2026 |
| Revisar y enviar el prompt 4, la vía del modo oscuro y la separación del ingreso | Ivan | Hecho el 29 de noviembre de 2026 |
| Revisar y enviar el prompt 5, el espacio, el mapa, su animación y la firma | Ivan | Hecho el 30 de noviembre de 2026 |
| Repetir las pruebas de avisos y casillas, vehículos y la guía visual del prompt 5 | Claude Code | Hecho el 30 de noviembre de 2026 |
| Actualizar las menciones de Barlow en AGENTS.md, el README y el contexto al cerrar la sesión | Claude Code, con Ivan | Hecho el 30 de noviembre de 2026, adelantado por la revisión de código (prompt 9) |
| Revisar y enviar el prompt 6, el ícono en modo oscuro | Ivan | Hecho el 30 de noviembre de 2026 |
| Ver en mi navegador la pestaña con el ícono en modo oscuro | Ivan | Hecho: me dio bien; lo informé el 30 de noviembre de 2026 |
| Revisar y enviar el prompt 7, el centrado del ingreso | Ivan | Hecho el 30 de noviembre de 2026 |
| Revisar el ícono en Safari, donde el borde podría seguir el tema del sistema y no el botón de la app | Ivan, con Claude Code | Después de entregar el proyecto en el SENA (decisión del 30 de noviembre de 2026); fecha por definir |
| Decidir las siguientes mejoras visuales (el ícono B en modo oscuro se decidió el 30 de noviembre de 2026) | Ivan, con Claude Code | Sin más por ahora: cerré la sesión el 30 de noviembre de 2026 |
| Decidir si el botón de modo de la pantalla de bienvenida lleva un contorno para el alto contraste de Windows | Ivan | Hecho el 30 de noviembre de 2026 (prompt 9) |
| Ver el botón de modo con el alto contraste en un Windows real | Ivan | Hecho: me dio bien; lo informé el 30 de noviembre de 2026 |
| Tomar las próximas capturas en WebP a 2×, ajustando los scripts de `Asesor_Técnico` | Claude Code | Scripts ajustados el 30 de noviembre de 2026 (prompt 11); las capturas, con la próxima |
| Decidir qué hacer con los siete detalles de la segunda revisión de código | Ivan, con Claude Code | Hecho el 30 de noviembre de 2026 (prompt 13) |
| Sacar `EstadoDeCarga` y `useDatosRemotos` de `features/vehiculos/`, porque también los usan ingresos, gastos y documentos | Claude Code, con Ivan | Después de entregar el proyecto en el SENA (decisión del 30 de noviembre de 2026); fecha por definir |
| Que Katerin vea la app con el estilo nuevo | Ivan | Hecho: vio y aprobó los cambios; lo informé el 30 de noviembre de 2026 |
| Cerrar la sesión cuando me sienta a gusto con la parte visual | Ivan, con Claude Code | Hecho el 30 de noviembre de 2026 |
| Seguir con lo que falta de la cartilla: publicar la app (semana 11), la alfa (semana 9), las pruebas y la revisión automática (semana 10) y la concurrencia (semana 8) | Ivan, con Claude Code | Por definir |

> Nota del 1 de diciembre de 2026: la concurrencia (semana 8) se hizo en la [sesión 18](evidencia-sesion-18-concurrencia.md).

## Fuentes

- [Evidencia de sesión 3](evidencia-sesion-3-diseno-pantallas.md): la pantalla 08, «Mis vehículos».
- [Evidencia de sesión 11](evidencia-sesion-11-identidad-visual.md): la letra Barlow, las imágenes del sedán y el taxi, y la pantalla de ingreso.
- [Evidencia de sesión 14](evidencia-sesion-14-bitacora-de-ruta.md): el estilo «Bitácora de ruta» y las mejoras visuales pendientes.
- [Evidencia de sesión 16](evidencia-sesion-16-documentos.md): los próximos vencimientos y los scripts de Chrome.

## Historial de versiones

| Versión | Fecha | Cambios |
|---|---|---|
| 0.1 | 29 de noviembre de 2026 | Borrador: la maqueta de «Mis vehículos», mis decisiones del 29 de noviembre, el alcance, las pruebas previstas y el prompt 1 propuesto. |
| 0.2 | 29 de noviembre de 2026 | Prompt 1 ejecutado: el archivo cambiado, la guía consultada, las comprobaciones en el repositorio y en Chrome, y seis capturas. |
| 0.3 | 29 de noviembre de 2026 | Las maquetas de la pantalla de ingreso y de la letra, mis decisiones sobre ellas, cuatro capturas y los prompts 2 y 3 propuestos. |
| 0.4 | 29 de noviembre de 2026 | Prompt 2 ejecutado: los archivos cambiados, las guías consultadas, las comprobaciones en el repositorio y en Chrome, y siete capturas. |
| 0.5 | 29 de noviembre de 2026 | Prompt 3 ejecutado: la letra Saira, el arreglo de «Registros», las comprobaciones y ocho capturas; la maqueta de la vía en modo oscuro y el prompt 4 propuesto. |
| 0.6 | 29 de noviembre de 2026 | La segunda ronda de la vía (tono D) y las maquetas del espacio y de la separación del ingreso, con mis decisiones y cuatro capturas; el prompt 4 propuesto, ahora con el tono D y la separación moderada. |
| 0.7 | 29 de noviembre de 2026 | Prompt 4 ejecutado: la vía en el tono D y la separación moderada, las comprobaciones en el repositorio y en Chrome, y cuatro capturas. |
| 0.8 | 30 de noviembre de 2026 | La maqueta del espacio, el mapa y la firma en tres rondas, mis decisiones (opción 5 con la firma en Saira y sin animación), cuatro capturas y el prompt 5 propuesto. |
| 0.9 | 30 de noviembre de 2026 | La maqueta de las animaciones, mi elección de la B (el mapa se dibuja), una captura y el prompt 5 ajustado con la animación y la firma «DazaDev». |
| 0.10 | 30 de noviembre de 2026 | Prompt 5 ejecutado: el espacio según el alto, el mapa que se dibuja y la firma; las comprobaciones en el repositorio y en Chrome, con tres pruebas pendientes de repetir, y tres capturas. |
| 0.11 | 30 de noviembre de 2026 | Las tres pruebas pendientes del prompt 5 repetidas, sin fallas. |
| 0.12 | 30 de noviembre de 2026 | La maqueta del ícono en modo oscuro, mi decisión (opciones 2 y 4: el borde fino, también en la pestaña), dos capturas y el prompt 6 propuesto. |
| 0.13 | 30 de noviembre de 2026 | Prompt 6 ejecutado: el borde del ícono en modo oscuro, también en la pestaña; las comprobaciones en el repositorio y en Chrome, y tres capturas. |
| 0.14 | 30 de noviembre de 2026 | La maqueta del centrado del ingreso, mi decisión (opción 2: la firma junto a la tarjeta y el espacio 40/60), dos capturas y el prompt 7 propuesto. |
| 0.15 | 30 de noviembre de 2026 | Prompt 7 ejecutado: la firma junto a la tarjeta y el espacio 40/60; las comprobaciones en el repositorio y en Chrome, y dos capturas. |
| 0.16 | 30 de noviembre de 2026 | Prompt 8, sin borrador: el nombre más grande, los espacios de arriba y el arreglo a 320 px; las maquetas, mis elecciones, las comprobaciones y cinco capturas. |
| 0.17 | 30 de noviembre de 2026 | El índice de evidencias pasa del README a `docs/evidencias.md`. |
| 0.18 | 30 de noviembre de 2026 | La imagen del ingreso en el README, en claro y en oscuro. |
| 0.19 | 30 de noviembre de 2026 | Prompt 9, sin borrador: la revisión de código, su maqueta, el foco de las casillas con error, el corazón en modo claro, AGENTS.md y el contexto al día, las comprobaciones y tres capturas. |
| 0.20 | 30 de noviembre de 2026 | El pendiente del prompt 9: el botón de modo en el alto contraste de Windows, sus comprobaciones y el arreglo de la prueba nueva. |
| 0.21 | 30 de noviembre de 2026 | Prompt 10, sin borrador: el orden y el peso del repositorio, las reglas nuevas en AGENTS.md, los comandos de revisión en la guía de desarrollo, los formatos de la web en `utils/` y sus comprobaciones. |
| 0.22 | 30 de noviembre de 2026 | La segunda revisión de código y las notas del prompt 11, para bajar el tiempo de trabajo. |
| 0.23 | 30 de noviembre de 2026 | Los temas que faltan para terminar, la maqueta de la app sin respuesta del servidor, mi elección (opción B) y las notas del prompt 12. |
| 0.24 | 30 de noviembre de 2026 | Las notas del prompt 13: los comandos de limpieza de la guía y el aviso de éxito y los ayudantes de cifras fuera de la carpeta de vehículos. |
| 1.0 | 30 de noviembre de 2026 | Cierre: los prompts 11 a 13 redactados completos a partir de las notas, mis comprobaciones, la revisión de Katerin, las comprobaciones repetidas y la documentación actualizada (índice de evidencias, README, contexto y AGENTS.md). |
