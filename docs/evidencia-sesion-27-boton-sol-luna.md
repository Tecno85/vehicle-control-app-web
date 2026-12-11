# Evidencia de sesión 27: botón sol y luna con movimiento

| Proyecto | Integrantes y versión |
|---|---|
| VehicleControlApp Web · DazaDev | Ivan Dario Madrid Daza, trabajo individual. Versión 0.1 del 11 de diciembre de 2026 (borrador). |

**Por qué hago este trabajo.** Quise que el botón para cambiar entre modo claro y oscuro tuviera un ícono del sol y la luna con movimiento, y que no se viera tan genérico como los íconos de Material UI. Después pedí otros detalles que le den autenticidad a la parte visual. Es trabajo fuera de la cartilla.

**Estado.** El 11 de diciembre de 2026 confirmé como seleccionados el botón sol y luna («Sello de tinta», 26 px en pantallas grandes y 20 px en el celular, con unos segundos de movimiento propio al abrir y al cambiar), el carro en la ruta mientras carga y el saludo según la hora de Bogotá. Probé el botón en Safari y en el celular antes de que existieran la carga y el saludo (resultado que reporto yo). Katerin todavía no los ha visto.

**Autoría.** Escribo en primera persona lo que decidí, pedí hacer o probé. Claude Code (Claude Opus 5.5) hizo las maquetas, programó el cambio, ejecutó las comprobaciones y anotó este borrador. Las decisiones son mías.

## 1. Registro de trabajo real

| Fecha real | Trabajo realizado | Comprobación o resultado | Archivos |
|---|---|---|---|
| 11 dic 2026 | Le pregunté a Claude Code si era viable un ícono con movimiento del sol y la luna. Revisó `ColorModeToggle.tsx` (dos íconos de Material UI que se cambian sin transición) y `MapaDeRuta.tsx` (ya respeta «reducir movimiento»). Respondió que sí, solo con CSS, sin dependencias, en tinta y quieto con «reducir movimiento» | — | — |
| 11 dic 2026 | Maqueta 1, fuera del repositorio (`Asesor_Técnico/Sesión_27/maqueta-sol-luna/`): tres movimientos, A · Eclipse, B · Giro y C · Horizonte, en el encabezado de la app y en grande, con cámara lenta y simulación de «reducir movimiento». Escogí la C | Capturas en Chrome sin pantalla, en reposo, a mitad y al final. En la C el dibujo quedaba corrido 1 px (SVG de 44 px dentro de un botón de 42 px por dentro); se corrigió a 42 px | — |
| 11 dic 2026 | Maqueta 2 (`Asesor_Técnico/Sesión_27/maqueta-sol-luna-originales/`): cuatro dibujos propios con el movimiento de la C (1 · Atardecer en la ruta, 2 · Rosa de los vientos, 3 · Curvas de nivel y 4 · Sello de tinta), y la C con los íconos de hoy como referencia. Escogí la 4 | Vista de cerca de los diez dibujos: el rayo de abajo del sol de la 1 chocaba con las marcas de ruta y las puntas de la luna de la 3 se cruzaban; se corrigieron antes de mostrármela | — |
| 11 dic 2026 | Claude Code aplicó la variante 4 en el botón: un SVG propio con el sol (disco con un anillo de puntos) y la luna (media luna con dos cráteres y dos estrellas) en lados opuestos de una rueda con centro debajo del botón, que da media vuelta en 650 ms al cambiar de modo. El botón recorta el recorrido en su borde redondo. Sin movimiento si el equipo pide reducirlo. Se conservan la etiqueta, el título, los 44 px y la versión flotante de la bienvenida | `npm run check`: lint y tipos sin errores, 246 pruebas de core-service y 59 de la web. En la app real con el Hasura falso y datos ficticios, en Chrome sin pantalla: bienvenida a 1280 px en claro, a mitad del giro y en oscuro; «Mis vehículos» a 1280 px en claro y a 360 px en oscuro, sin errores en la consola. Capturas en `Asesor_Técnico/Sesión_27/prueba-boton/capturas/`. No probado en Safari ni en un celular | `apps/web-app/src/components/layout/ColorModeToggle.tsx` |
| 11 dic 2026 | Le pedí que el sol y la luna fueran un poco más grandes y llenaran más el círculo del botón. Claude Code subió el dibujo de 20 a 26 px dentro del mismo botón de 44 px, ajustando solo el `viewBox` del SVG; el recorrido de la rueda no cambió | `npm run check`: lint y tipos sin errores, 246 pruebas de core-service y 59 de la web. Mismas capturas en la app real con el Hasura falso, sin errores en la consola; las de 20 px quedaron con el sufijo `-20px` para comparar | `apps/web-app/src/components/layout/ColorModeToggle.tsx` |
| 11 dic 2026 | Le confirmé el tamaño de 26 px y le pregunté si el sol y la luna podían tener movimiento propio. Claude Code explicó que un movimiento continuo de más de 5 segundos sin forma de pausarlo no cumple WCAG 2.2.2 e hizo la maqueta 3 (`Asesor_Técnico/Sesión_27/maqueta-sol-luna-vivos/`): el anillo de puntos del sol gira y el disco late, la luna se mece y sus estrellas titilan, en cuatro momentos: A · al cambiar de modo, B · al pasar el cursor, C · unos segundos al abrir y al cambiar, y D · siempre, despacio | Capturas en Chrome sin pantalla, en reposo, a mitad del cambio, al final y 2 segundos después: los puntos giran centrados en el disco y la luna se mece sobre su centro, sin salirse del botón | — |
| 11 dic 2026 | Escogí la C de la maqueta 3, pero sin el movimiento del cambio de sol a luna. Claude Code quitó la media vuelta: el sol y la luna se cambian directo y solo tienen su movimiento propio (los puntos del sol giran y el disco late; la luna se mece y sus estrellas titilan), al abrir la página y después de cada cambio, y se detiene a los 4,4 segundos. Como el botón se vuelve a montar al cambiar de página, recuerda cuándo empezó el movimiento, igual que el mapa de la bienvenida, para no repetirlo | `npm run check`: lint y tipos sin errores, 246 pruebas de core-service y 59 de la web. En la pantalla de ingreso de la web encendida, con Chrome sin pantalla, contando las animaciones en curso: al abrir (0,6 s), 3; a los 5,6 s, 0; 0,4 s después de cambiar a oscuro, 2; 5,4 s después, 0; con «reducir movimiento», 0. Capturas `8-` y `9-` en `prueba-boton/capturas/`, sin errores en la consola | `apps/web-app/src/components/layout/ColorModeToggle.tsx` |
| 11 dic 2026 | Le pedí que el sol se moviera un poco menos y por menos tiempo, porque se nota más que la luna. Claude Code dejó los puntos en un cuarto de vuelta en 2,2 s (antes, una vuelta en 4 s; el anillo termina igual porque los puntos se repiten cada 45°) y el disco en dos latidos de 1,1 s al 92 % (antes, tres de 1,3 s al 88 %). La luna quedó igual | `npm run check`: lint y tipos sin errores, 246 pruebas de core-service y 59 de la web. En la web encendida: 0,4 s después de cambiar a oscuro, 2 animaciones en curso; 2,6 s después, 0. Al abrir, la luna sigue con 3 y a los 5,6 s, 0; con «reducir movimiento», 0 | `apps/web-app/src/components/layout/ColorModeToggle.tsx` |
| 11 dic 2026 | Reporté que probé los cambios en Safari y en el celular y que todo se ve bien, y le pregunté qué otro detalle de autenticidad se le puede dar a la parte visual. Claude Code revisó la carga (`EstadoDeCarga`, con el círculo de Material UI), los estados vacíos (`EmptyState`, solo texto), el saludo de «Mis vehículos» («Hola, …») y la placa, y me propuso opciones | Prueba en Safari y en el celular: resultado que yo reporté; Claude Code no la vio | — |
| 11 dic 2026 | Le pedí bajar el dibujo del botón a unos 22 px en el celular, donde se veía grande, y le dejé darme sugerencias. Claude Code sugirió 22 px en el celular, junto al ícono de 20 px de «Cerrar sesión», y 26 px en pantallas grandes, el tamaño que ya me gustaba, y lo aplicó | `npm run check`: lint y tipos sin errores, 246 pruebas de core-service y 59 de la web. En la web encendida, el dibujo midió 22 px a 360 px de ancho y 26 px a 1280 px | `apps/web-app/src/components/layout/ColorModeToggle.tsx` |
| 11 dic 2026 | Le pedí empezar por lo que me recomendó. Claude Code hizo la maqueta 4 (`Asesor_Técnico/Sesión_27/maqueta-carga-saludo/`): el carro del ícono sobre la línea de ruta en lugar del círculo de carga de Material UI, en dos formas (A · el carro avanza y B · la vía corre), quieto con «reducir movimiento»; y el saludo de «Mis vehículos» según la hora de Bogotá (Buenos días de 5:00 a. m. a 11:59 a. m., Buenas tardes de 12:00 m. a 6:59 p. m. y Buenas noches de 7:00 p. m. a 4:59 a. m., cortes por confirmar) | Capturas en Chrome sin pantalla, en claro a 1280 px y en oscuro con las tarjetas a 360 px, sin errores en la consola | — |
| 11 dic 2026 | Viéndolo en el celular, le pedí dejarlo en 20 px. Claude Code lo dejó en 20 px en el celular, como el ícono de «Cerrar sesión» que va al lado, y en 26 px en pantallas grandes | `npm run check`: lint y tipos sin errores, 246 pruebas de core-service y 59 de la web. En la web encendida, el dibujo midió 20 px a 360 px de ancho y 26 px a 1280 px | `apps/web-app/src/components/layout/ColorModeToggle.tsx` |
| 11 dic 2026 | Escogí la forma B de la carga, pero le dije que el carro parecía ir en reversa, y me gustó el saludo según la hora. El carro del ícono mira a la izquierda y las marcas corrían también a la izquierda; Claude Code las hizo correr a la derecha. Programó `Cargando` en `EstadoDeCarga.tsx`: el carro del ícono en tinta sobre la línea de ruta amarilla, con un rebote leve y quieto con «reducir movimiento»; lo usan la carga de las páginas, «Comprobando tu sesión…» y la guía visual, en lugar del círculo de Material UI. El texto sigue anunciando la carga; el dibujo es decorativo. Agregó `saludoSegunHora` en `utils/fechas.ts`, con los cortes de la maqueta, y «Mis vehículos» saluda con «Buenos días», «Buenas tardes» o «Buenas noches» en lugar de «Hola». En la primera captura, «Comprobando tu sesión…» se partía en dos líneas a 360 px; en la tarjeta de la bienvenida, en el celular, el carro quedó encima del texto | `npm run check`: lint y tipos sin errores, 246 pruebas de core-service y 62 de la web (3 nuevas: los cortes de 5:00, 11:59, 12:00, 18:59, 19:00, 0:00 y 4:59). En la app real con el Hasura falso y 2,5 s de demora: las marcas de la vía pasaron de 14,1 px a 0,7 px en 150 ms (avanzan a la derecha y vuelven a empezar cada 20 px); el saludo decía «Buenas tardes, Titular de prueba». Capturas en `Asesor_Técnico/Sesión_27/prueba-carga-saludo/capturas/`: carga a 1280 px en claro, «Mis vehículos» en claro, «Comprobando tu sesión…» y la carga de la flota a 360 px en oscuro, sin errores en la consola. No se midió con «reducir movimiento» | `apps/web-app/src/components/EstadoDeCarga.tsx`, `features/auth/CargandoSesion.tsx`, `features/vehiculos/PaginaFlota.tsx`, `utils/fechas.ts`, `utils/fechas.spec.ts` (nuevo), `guia/GuiaVisual.tsx` |
| 11 dic 2026 | Confirmé como seleccionados el botón, el carro en la ruta y el saludo, le pedí quitar el ajuste del círculo de carga que ya no se usaba y hacer el commit. Claude Code quitó `MuiCircularProgress` del tema: ningún componente de la web usa ya el círculo ni botones con `loading`. Para correr el recorrido del navegador detuvo los `dev:api` y `dev:web` que había encendido | `npm run check`: lint y tipos sin errores, 246 pruebas de core-service y 62 de la web. `npm run build` de la web sin errores, con el aviso conocido de los 500 kB. `npm run test:navegador`: «2 passed» | `apps/web-app/src/theme/theme.ts` |

## 2. Mis mensajes, tal como los escribí

1. «Claude, quiero colocar un icono con movimiento del sol y la luna en la app. Lo ves viable. Gracias»
2. «Si, haz la maqueta. Gracias»
3. «Me gustó la C. Quiero que hagas una maqueta con iconos distintos. Quiero íconos que sean lo más originales posibles. La idea es que no se vea tan geenrica. Gracias»
4. «Me gustó la 4. Apliquemosla para ver como la veo. La idea es que si me gusta te confirme y la dejemos establecida como la seleccionada. Gracias»
5. «Me gustaria que el sol y la luna fueran un poco más grandes, que cuparan más espacio del circulo que los cubre. No se si me hice explicar. Gracias»
6. «Ese tamaño esta bien, me gusta. Es posible darme movimiento a la luna y al sol como tal. Gracias»
7. «Me gustó la C. Pero pienso que queda con mucho movimiento. Veamos como queda quitandole el movimiento del cambio de sol a luna. Gracias»
8. «Solo cambiaría que el sol se moviera un poco menos la animación del sol sea un poco más corta, dado que se aprecia más que la de la luna se nota más. gracias»
9. «Ya probé los cambios en Safari y en movil. Todo se ve bien. Qué otro detalle de autenticidad podemos darle a la parte visual de la aplciación. graicas»
10. «En movil veo que el tamaño se aprecia grande, pienso que podemos reducirlo como a 22 px, pero igual dejo que me des sugerencias. En referencia a lo otro, empecemos por lo que me recomiendas. Gracias»
11. «Viendolo en el movil, pienso que de 20px está bien. graicas»
12. «Respeustas:
    1. La forma B, pero veo que el carro parece que guere en reversa.
    2. SI, me gustó el detalle de la hora de saludo.
    Gracias»
13. «Respuestas:
    1. Si.
    2. Si.
    3. Si.
    Depués que realices el commit podemos seguir con los otros puntos o qué me recomiendas.»

## 3. Pendientes

| Pendiente | Responsable | Fecha |
|---|---|---|
| Mostrarle a Katerin el botón, la carga y el saludo | Ivan | Por definir |
| Dibujos en los estados vacíos y sello al guardar (las otras dos propuestas) | Ivan decide | Por definir |
| Pasar Railway al plan Free o al Hobby | Ivan | Antes del 6 de enero de 2027 |

## Historial de versiones

| Versión | Fecha | Cambios |
|---|---|---|
| 0.1 | 11 de diciembre de 2026 | Apertura: el botón sol y luna (maquetas, variante 4, tamaño y movimiento propio), el carro en la ruta mientras carga y el saludo según la hora, con sus comprobaciones |
