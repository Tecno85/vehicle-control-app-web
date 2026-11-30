# Evidencia de sesión 14: estilo «Bitácora de ruta»

| Proyecto | Integrantes y versión |
|---|---|
| VehicleControlApp Web · DazaDev | Ivan Dario Madrid Daza, trabajo individual. Versión 1.0 del 27 de noviembre de 2026. Cerrada el 27 de noviembre de 2026. |

**Por qué hago este trabajo.** Hasta ahora, la identidad visual de la web-app se basaba en la de Android, por mi decisión del 20 de noviembre de 2026, y la sesión 11 le sumó la letra Barlow y las imágenes de los carros. El 27 de noviembre de 2026, antes de cerrar la [sesión 13](evidencia-sesion-13-ingresos-completos.md), le pedí a Claude Code una maqueta de un estilo propio: «Bitácora de ruta», con tinta, papel y amarillo de ruta. Katerin y yo la vimos ese día. Mis palabras fueron: «Katerin y yo la vemos con mucho más estilo. Nos gusta mucho. Quiero que la implementemos. Esto no quiere decir que sea el diseño visual definitivo, lo vamos a ir mejorando.»

**Mis decisiones del 27 de noviembre de 2026:**
- El estilo se implementa en esta sesión, la 14. Categorías y gastos pasan a la sesión 15, y documentos a la 16, para que esas pantallas se diseñen una sola vez con el estilo nuevo.
- Antes cerré la sesión 13.
- En el celular, «Cerrar sesión» queda solo con ícono; en escritorio, con texto.
- La app tendrá un ícono nuevo, plano y en tinta y amarillo. Katerin lo ve en una maqueta antes de usarlo.

**Alcance.**
- **Se hace:**
  - los colores, la letra, los botones, los campos y el encabezado de todas las pantallas;
  - las piezas nuevas: la placa, las cifras alineadas, las etiquetas con punto, la «bahía» de cada carro y la línea de ruta;
  - la disposición que mostró la maqueta: el contenido hasta 1120 px de ancho, la flota en tres columnas, el detalle en dos y los ingresos con el formulario a la izquierda y la bitácora a la derecha;
  - la pantalla para ingresar, con los carros sobre la vía y la tarjeta como tiquete;
  - el ícono nuevo y la guía visual.
- **No cambia:**
  - los textos, las rutas, las reglas ni los campos;
  - el comportamiento: el foco, los avisos y el mes en la dirección;
  - core-service, el esquema, Neon y Hasura Cloud;
  - las dependencias.
- **No se hace en esta sesión:**
  - categorías y gastos (sesión 15) y documentos (sesión 16);
  - funciones nuevas, como mostrar los últimos ingresos en el detalle del vehículo.

**Autoría.** Escribo en primera persona lo que decidí, aprobé o pedí hacer. Claude Code hizo la maqueta y las opciones del ícono, redactó el plan, los prompts y esta evidencia, y ejecuta los prompts y las comprobaciones a medida que se los envío.

## 1. La maqueta y lo que Katerin vio

La maqueta es un lienzo privado. Su copia está en mi carpeta `Asesor_Técnico/Sesión_14/maqueta-bitacora-de-ruta/`. Muestra:
- Mis vehículos, el detalle de un vehículo, Ingresos y la pantalla para ingresar, a 1280 px en modo claro y a 360 px en modo oscuro;
- la mesa «Colores y piezas», con la paleta y sus contrastes;
- desde el 27 de noviembre, la mesa «Ícono nuevo», con tres opciones (paso 0). Ese día elegí la C y, al enviar el prompt 3, la cambié por la B.

**Qué vio Katerin.** El 27 de noviembre de 2026 vio conmigo la maqueta, antes de que tuviera las opciones del ícono. No vio el formulario de vehículo, los diálogos ni los mensajes de carga y de error con el estilo nuevo, ni la app. Su revisión no es una aprobación de pantallas, reglas ni arquitectura.

## 2. Registro de trabajo real

| Fecha real | Trabajo realizado | Comprobación o resultado | Archivos |
|---|---|---|---|
| 27 nov 2026 | Le pedí a Claude Code una maqueta del estilo «Bitácora de ruta». Katerin y yo la vimos y decidí implementarla en la sesión 14 | Maqueta en un lienzo privado | `Asesor_Técnico/Sesión_14/maqueta-bitacora-de-ruta/` |
| 27 nov 2026 | Aprobé el plan de la sesión 14. Claude Code agregó al lienzo tres opciones del ícono | Plan copiado en `Asesor_Técnico/Sesión_14/plan-bitacora-de-ruta.md` | Esta evidencia |
| 27 nov 2026 | Elegí la opción C del ícono: el carro de tinta sobre el fondo amarillo. No anoté si Katerin vio las tres opciones | Mi mensaje: «Elijo la opción C» | `maqueta-bitacora-de-ruta/project/img/icono-c.svg` |
| 27 nov 2026 | Revisé el prompt 1 y se lo envié a Claude Code, sin cambios | Mi mensaje: «El prompt 1 lo veo bien, sigamos» | Prompt 1 |
| 27 nov 2026 | Claude Code ejecutó el prompt 1: los colores, la letra, los botones, los campos y el encabezado. Detuve mis servidores para la prueba en Chrome | Compilación, lint, 157 pruebas, 42 e2e y auditoría sin errores; en Chrome, 237 de 237, 21 de 21 y 65 de 65 | `apps/web-app/src/theme/`, `AppShell.tsx` y cinco componentes |
| 27 nov 2026 | Le envié a Claude Code el prompt 2, sin cambios. A 360 px, «PARTICULARES» no cabía en la franja de conteos; entre tres opciones, elegí la letra normal en el celular | Mi mensaje: «Super, sigamos con el prompt 2» y mi respuesta: «Minúscula en el celular» | Prompt 2 y problema 3 |
| 27 nov 2026 | Claude Code ejecutó el prompt 2: la placa, las cifras, la bahía, las etiquetas con punto, Mis vehículos y el detalle | Compilación, lint, 157 pruebas, 42 e2e y auditoría sin errores; en Chrome, 449 de 449, 21 de 21 y 65 de 65 | `apps/web-app/src/components/`, `features/vehiculos/` y dos imágenes |
| 27 nov 2026 | Le envié a Claude Code el prompt 3 y cambié el ícono: la opción B en lugar de la C | Mi mensaje: «Super, sigamos con el prompt 3. Quiero saber si es posible que aunque te habia dicho que queria el ícono C, ahora me decidí por el B» | Prompt 3 |
| 27 nov 2026 | Claude Code ejecutó el prompt 3: Ingresos en dos columnas con la bitácora, la pantalla para ingresar con la vía y el tiquete, el ícono B y la guía visual. Corrigió dos errores que encontraron los recorridos de la sesión 13 | Compilación, lint, 157 pruebas, 42 e2e y auditoría sin errores; en Chrome, 493 de 493, 65 de 65, 47 de 47 y 21 de 21 | `apps/web-app/src/features/ingresos/`, `PantallaBienvenida.tsx`, `Bitacora.tsx`, `icono.svg` y la guía visual |
| 27 nov 2026 | Probé la app en mi navegador. Vi cosas visuales que mejorar y decidí dejarlas para más adelante y seguir con las funciones que faltan | Mi mensaje: «Ya la probé, hay cosas visuales que mejorar, Pero eso lo dejamos para mas adelante. Sigamos con el resto de funcionalidades.» No anoté cuáles son | — |
| 27 nov 2026 | Decidí cerrar la sesión 14 antes de empezar la 15, como hice con la 13. Claude Code hizo el commit del código y actualizó la documentación | Commit `85f3bd2` (`feat`), sin push ni etiqueta | README, contexto, guía de desarrollo, AGENTS.md y esta evidencia |

## 3. Paleta y reglas

Contraste calculado contra el fondo papel, con la fórmula de WCAG. El mínimo es 4,5:1 para texto y 3:1 para los bordes de los campos y los elementos que informan.

| Uso | Claro | Oscuro | Contraste (claro / oscuro) |
|---|---|---|---|
| Fondo papel | `#F6F3EC` | `#0E1116` | — |
| Superficie de las tarjetas | `#FFFDF8` | `#171B22` | — |
| Tinta (texto) | `#14181F` | `#ECEBE6` | 16,1:1 / 15,8:1 |
| Texto secundario | `#5A5F6A` | `#A8ADB8` | 5,8:1 / 8,4:1 |
| Borde | `#E3DED2` | `#2A2F38` | Decorativo |
| Borde de campo | `#8B8578` | `#6B7080` | 3,3:1 / 3,8:1 |
| Ruta (amarillo) | `#F2B705` | `#FFC94D` | 1,6:1 / 12,3:1 |
| Texto sobre el amarillo | `#14181F` | `#14181F` | 9,8:1 / 11,6:1 |
| Éxito | `#0E7A4A` | `#3DDC97` | 4,9:1 / 10,7:1 |
| Error | `#B42318` | `#FF8A80` | 5,9:1 / 8,3:1 |
| Enlaces e información | `#1D4ED8` | `#8AA7FF` | 6,0:1 / 8,2:1 |
| Advertencia (calculada en el prompt 1) | `#B54708` | `#FFB547` | 4,9:1 / 10,8:1 |

**Reglas de uso:**
- El amarillo solo rellena el botón principal (uno por pantalla), la línea de ruta y los marcadores. Nunca es texto sobre el papel: en modo claro solo llega a 1,6:1.
- El foco del teclado es un borde de tinta. Los marcadores de la línea de ruta también llevan borde de tinta.
- El azul queda para enlaces e información. La advertencia es naranja; su tono se calculó en el prompt 1.
- El punto de la placa y de las etiquetas distingue el taxi (relleno) del particular (vacío), pero el tipo siempre va escrito.

## 4. Pruebas previstas

| Qué se prueba | Cómo |
|---|---|
| Compilación, pruebas, lint y dependencias | `npm run build`, `npm test`, `npm run test:e2e`, `npm run lint` y `npm audit` desde la raíz, con Node 24 y npm 12 |
| Que nada cambie de comportamiento | Los recorridos de vehículos e ingresos de las sesiones 10 y 13 en Chrome, con un Hasura falso y sin Neon |
| Contrastes reales | Medidos en la página: texto, botones, etiquetas, avisos, bordes de campo y foco, en claro y oscuro |
| Anchos | 360, 768 y 1280 px: sin desplazamiento horizontal y el encabezado en una línea a 360 px |
| Teclado | El foco visible en botones, enlaces, campos y el filtro |
| Cifras | Que los números tengan el mismo ancho, para que los montos queden alineados |
| Mi prueba en el navegador | Con mi cuenta de prueba en Neon y Hasura Cloud |

La vista de celular se comprueba en emulación del navegador, no en un dispositivo real.

## 5. Registro de prompts

| Rol | Quién o qué herramienta |
|---|---|
| Redacción y ejecución | Claude Code (Claude Opus 5.5) |
| Revisión y envío | Ivan Dario Madrid Daza revisa cada texto del documento y pide ejecutarlo |

### Prompt 1 · El sistema: colores, letra, botones, campos y encabezado

Texto enviado el 27 de noviembre de 2026. Lo revisé y lo envié sin cambios:

```text
[Rol] Actúa como desarrollador frontend con experiencia en React, TypeScript, Material UI y accesibilidad. Explícame las decisiones en lenguaje sencillo.

[Objetivo] Cambia el tema de la web-app a la paleta «Bitácora de ruta» (tinta, papel y amarillo de ruta) y adapta el encabezado común, sin cambiar todavía la disposición de las pantallas.

[Contexto]
- El 27 de noviembre de 2026, Katerin y yo vimos la maqueta «Bitácora de ruta» y decidí implementarla en la sesión 14. No es el diseño definitivo.
- Hoy el tema usa los colores de Android (sesión 8), con Barlow (sesión 11) y las etiquetas fijas encima de los campos.
- Material UI manda sobre cualquier guía. No se agregan dependencias.

[Datos o archivos]
- apps/web-app/src/theme: colors.ts, theme.ts y AppTheme.tsx
- apps/web-app/src/components/layout: AppShell.tsx y ColorModeToggle.tsx
- apps/web-app/src/features/auth/BotonCerrarSesion.tsx y src/features/vehiculos: Dato.tsx, PaginaVehiculo.tsx y DialogoQuitarVehiculo.tsx
- La sección 3 de docs/evidencia-sesion-14-bitacora-de-ruta.md y la maqueta en Asesor_Técnico/Sesión_14/maqueta-bitacora-de-ruta/

[Restricciones]
- Usa exactamente los colores de la sección 3 para claro y oscuro. Calcula un naranja de advertencia que llegue a 4,5:1 como texto sobre su fondo suave, y recalcula los colores de los avisos sobre sus fondos.
- primary es el amarillo, con texto de tinta, y solo rellena botones. Los botones de contorno y de texto primary usan tinta; los de error, rojo. Radio de 8 px y 44 px de alto.
- El foco del teclado es un borde de tinta de 2 px en botones, enlaces y campos.
- Tarjetas con radio de 12 y borde fino; campos con radio de 8; etiquetas con 999.
- Letra: h1 de 30/36 (26/32 en el celular), títulos de sección de 22/28, overline de 11/16 en mayúscula con espaciado, y números de ancho fijo disponibles para las cifras.
- El fondo de la página es el papel.
- Revisa cada uso de primary como texto o línea (Dato, BotonCerrarSesion, ColorModeToggle, la vía de PantallaBienvenida y los botones color="primary") y pásalo a tinta o a azul.
- Conserva los tonos antiguos (palette.tones) solo como alias provisionales para que todo compile; los prompts 2 y 3 los reemplazan.
- AppShell: encabezado de ancho completo con borde inferior y la línea de ruta discontinua (decorativa); contenido centrado hasta 1120 px. A 360 px, el nombre, el botón de modo y «Cerrar sesión» (solo ícono) caben en una línea.
- Consulta Modern Web Guidance (telemetría apagada, búsquedas sin nombres del proyecto) sobre el modo oscuro y el foco visible.
- Si a 360 px algo no cabe, detente y muéstrame la captura con opciones antes de cambiar el CSS.
- No cambies textos, rutas, reglas, core-service, Neon, Hasura Cloud ni los .env. No hagas commits ni push.

[Formato de salida] Archivos cambiados, con una frase cada uno; los comandos ejecutados; las guías consultadas y lo que apliqué; una tabla con cada comprobación y su resultado real, incluidos los contrastes medidos, y capturas.

[Criterios de aceptación]
- npm run build, npm test, npm run test:e2e y npm run lint terminan bien desde la raíz.
- En Chrome, a 360 y 1280 px, en claro y oscuro: ningún texto amarillo sobre el papel; texto y avisos con al menos 4,5:1; bordes de campo y foco con al menos 3:1; el encabezado en una línea a 360 px y sin desplazamiento horizontal.
- Los recorridos de vehículos e ingresos siguen pasando. La consola no muestra errores.
```

**Archivos cambiados** (todos en `apps/web-app/src/`)

| Archivo | Qué cambió |
|---|---|
| `theme/colors.ts` | Los colores de Android se reemplazan por los de la sección 3, con el naranja de advertencia y los fondos suaves de los avisos. Los tonos antiguos quedan como alias provisionales de los colores nuevos |
| `theme/theme.ts` | El amarillo es el color principal, solo de relleno y con texto de tinta oscura. Los botones de contorno y de texto usan tinta, con 44 px de alto, radio de 8 y borde de 1,5 px. El foco es un contorno de tinta de 2 px, también en los campos. Tarjetas con radio de 12, campos con radio de 8, el h1 de 26/32 en el celular, el rótulo en mayúscula de 11/16 y todos los números con el mismo ancho. Las casillas marcadas, las etiquetas de los campos con el cursor dentro y los indicadores de carga quedan en tinta, no en amarillo |
| `components/layout/AppShell.tsx` | El encabezado ocupa todo el ancho, con borde abajo y la línea de ruta discontinua. El contenido llega hasta 1120 px. En el celular, el nombre baja a 18 px para caber en una línea |
| `components/layout/ColorModeToggle.tsx` y `features/auth/BotonCerrarSesion.tsx` | El ícono en tinta y el botón de 44 px |
| `features/vehiculos/Dato.tsx` | El nombre de cada dato pasa de azul a rótulo en mayúscula y gris, como en la maqueta |
| `components/layout/PantallaBienvenida.tsx` | La línea de la vía, en tinta transparente en lugar de azul. Es provisional hasta el prompt 3 |
| `guia/GuiaVisual.tsx` | El ajuste mínimo para que compile con los colores nuevos; el prompt 3 la rehace |

No cambiaron `AppTheme.tsx`, `PaginaVehiculo.tsx` ni `DialogoQuitarVehiculo.tsx`. Sus botones `color="primary"` quedan bien desde el tema: los de contorno salen en tinta y el de «Desactivar» del diálogo es el único amarillo de la ventana.

**Comandos ejecutados**, desde la raíz, con Node 24.22.2 y npm 12.2.3: `npm run build`, `npm test`, `npm run test:e2e`, `npm run lint`, `npm audit` y tres scripts de Chrome, desde `Asesor_Técnico/Sesión_14/scripts-prueba-estilo/navegador/`: `estilo.mjs`, `recorrido-vehiculos.mjs` y `prueba-ingresos.mjs`. Para ejecutarlos detuve mis servidores de `npm run dev`, porque core-service solo acepta la web en el puerto 5173.

**Guías de Modern Web Guidance consultadas** (telemetría apagada, búsquedas genéricas): `dark-mode`, `color` y `accessibility`.

| Guía | Lo que se aplicó | Lo que no se aplicó, y por qué |
|---|---|---|
| `dark-mode` | El modo claro u oscuro sigue en la raíz de la página: Material UI ya lo pone con `CssBaseline enableColorScheme` | `light-dark()`: Material UI ya cambia los colores con sus variables y con la clase del modo |
| `color` | Texto con 4,5:1 y bordes de campo y foco con 3:1, medidos en la página. El tipo y el estado siguen escritos, no solo con color. La línea de ruta es un fondo decorativo; si Windows fuerza sus colores, queda el borde del encabezado | `prefers-contrast`: los colores ya cumplen los mínimos |
| `accessibility` | El foco es un `outline` de tinta de 2 px separado del control con `outline-offset`, en botones, enlaces, campos y el filtro. En las tarjetas de la flota, que recortan lo que sale de su borde, el contorno va por dentro | — |

**Comprobaciones en el repositorio:**

| Comprobación | Comando | Resultado real |
|---|---|---|
| Compilación | `npm run build` | Código de salida 0. El paquete principal de la web-app pasó de 573,83 kB a 575,07 kB; Vite repite el aviso conocido de los 500 kB |
| Pruebas unitarias | `npm test` | 157 pruebas en 14 archivos, sin errores |
| Pruebas e2e | `npm run test:e2e` | 42 pruebas en 3 archivos, sin errores |
| Lint | `npm run lint` | Código de salida 0 en core-service y en la web-app |
| Dependencias | `npm audit` | «found 0 vulnerabilities». No agregué dependencias |

**Comprobación en Chrome.** Claude Code copió los scripts de las sesiones 10 y 13 a `Asesor_Técnico/Sesión_14/scripts-prueba-estilo/` y escribió `estilo.mjs`. Ese script mide en la página el contraste de cada texto visible, los bordes de campos y botones de contorno y el foco de cada control al recorrerlo con el tabulador. También revisa el ancho y el encabezado. Lo hace en la pantalla para ingresar (con y sin errores), la flota, el detalle, agregar y editar vehículo, ingresos (con y sin errores), editar ingreso y el diálogo de eliminar, a 1280 × 800 y 360 × 800, en claro y oscuro. Usa el Hasura falso, con datos ficticios; no tocó Neon, Hasura Cloud ni los `.env`.

| Qué se probó | Resultado |
|---|---|
| Contraste del texto | `estilo.mjs`: «237 de 237 correctas». Contraste mínimo de un texto: 4,62:1 en claro (el verde sobre su fondo suave, en los conteos y las etiquetas de la flota) y 6,91:1 en oscuro. Ningún texto es amarillo |
| Botón amarillo | Tinta oscura sobre amarillo: 9,8:1 en claro y 11,6:1 en oscuro (después de corregir el problema 1 de la sección 6) |
| Bordes | Campos: mínimo 3,61:1 en claro y 3,5:1 en oscuro. Botones de contorno: mínimo 6,47:1 en claro y 7,56:1 en oscuro (los de «Eliminar», en rojo) |
| Foco | Contorno de 2 px en cada control recorrido con el tabulador, con 13,44:1 o más: botones, enlaces, campos, el botón «Mostrar contraseña», la opción «Tipo» y el filtro «Mes». El diálogo empieza en «Cancelar», con su contorno |
| Anchos | Sin desplazamiento horizontal a 1280 y 360 px. A 360 px, el encabezado queda en una línea (68 px de alto), con el nombre, «Cerrar sesión» solo con ícono y el botón de modo |
| Cifras | Con los números de ancho fijo, «$ 111.111» y «$ 000.000» miden 84,8 px; sin ellos, 62,9 y 87,3 px. Barlow sí trae esos números |
| Vehículos (sesión 10) | `recorrido-vehiculos.mjs`, solo con el teclado: 21 de 21, «Todas las comprobaciones salieron bien.» |
| Ingresos (sesión 13) | `prueba-ingresos.mjs`, sin cambios: «65 de 65 correctas» |
| Consola | Sin errores ni advertencias en los tres scripts |

Esta comprobación fue en emulación del navegador, no en un dispositivo real. No probé a 768 px: este prompt no cambia la disposición; queda para los prompts 2 y 3.

**Lo que se ve todavía igual.** Este prompt solo cambia el sistema: la disposición de las pantallas es la de antes. El ícono sigue siendo el azul hasta el prompt 3. La franja de la pantalla para ingresar y los conteos de la flota todavía usan los tonos antiguos, ahora con los colores nuevos.

**Capturas.** Datos ficticios, con el Hasura falso; los anchos de 1280 y 360 px son emulación del navegador. Las cinco están en `docs/evidencia-sesion-14/capturas/`. El script guardó 31 en `Asesor_Técnico/Sesión_14/scripts-prueba-estilo/navegador/capturas-estilo/`; esa carpeta se volvió a generar en el prompt 2.

**Captura 01.** Mis vehículos en modo claro, a 1280 × 800: el encabezado con la línea de ruta, el botón amarillo y los botones de contorno en tinta.

![Mis vehículos en modo claro a 1280 px: encabezado de ancho completo con la línea de ruta amarilla discontinua, «Cerrar sesión» en tinta, «Agregar vehículo» en amarillo y tres tarjetas de vehículos](evidencia-sesion-14/capturas/01-flota-1280-claro.png)

**Captura 02.** Ingresos con un error en el formulario, en modo claro, a 1280 × 800.

![Ingresos de XYZ789 en modo claro a 1280 px: el campo «Valor recibido» en rojo con su mensaje, «Guardar ingreso» en amarillo y la lista con «Editar» en tinta y «Eliminar» en rojo](evidencia-sesion-14/capturas/02-ingresos-errores-1280-claro.png)

**En el celular.**

**Captura 03.** El detalle de un taxi en modo oscuro, a 360 × 800: el encabezado en una línea y los rótulos en mayúscula.

![Detalle de XYZ789 en modo oscuro a 360 px: el encabezado en una línea con los botones de cerrar sesión y de modo, «Registrar ingreso» en amarillo con texto oscuro, y los datos con rótulos en mayúscula](evidencia-sesion-14/capturas/03-detalle-360-oscuro.png)

**Captura 04.** El diálogo para eliminar un ingreso, en modo oscuro, a 360 × 800, con el foco en «Cancelar».

![El diálogo «¿Eliminar el ingreso del 25 de noviembre de 2026?» en modo oscuro a 360 px, con «Cancelar» enfocado y «Eliminar» en rojo](evidencia-sesion-14/capturas/04-dialogo-eliminar-360-oscuro.png)

**Pantalla para ingresar.**

**Captura 05.** La pantalla para ingresar con errores, en modo oscuro, a 360 × 800. La franja de arriba es provisional hasta el prompt 3.

![La pantalla para ingresar en modo oscuro a 360 px, con los campos Correo y Contraseña en rojo y sus mensajes, y «Ingresar» en amarillo](evidencia-sesion-14/capturas/05-ingresar-errores-360-oscuro.png)

### Prompt 2 · Las piezas y las pantallas de vehículos

Texto enviado el 27 de noviembre de 2026, sin cambios:

```text
[Rol] Actúa como desarrollador frontend con experiencia en React, TypeScript, Material UI y accesibilidad. Explícame las decisiones en lenguaje sencillo.

[Objetivo] Crea las piezas del estilo «Bitácora de ruta» y aplícalas a Mis vehículos y al detalle del vehículo, como en la maqueta.

[Contexto]
- El prompt 1 dejó el tema con la paleta nueva.
- La maqueta muestra la flota con una franja de conteos y una rejilla de tarjetas, y el detalle con una ficha, los botones y dos columnas.
- Katerin vio la maqueta, no la app.

[Datos o archivos]
- apps/web-app/src/components: StatusChip.tsx, SectionCard.tsx y EmptyState.tsx
- apps/web-app/src/features/vehiculos: PaginaFlota.tsx, PaginaVehiculo.tsx, IconoVehiculo.tsx, EtiquetasVehiculo.tsx, Dato.tsx y vehiculo-formato.ts
- apps/web-app/src/assets/marca/imagenes.ts
- Las mesas «Mis vehículos», «Detalle del vehículo» y «Colores y piezas» de la maqueta

[Restricciones]
- Crea Placa.tsx: la placa con borde de 2 px, letra espaciada, números de ancho fijo y un punto decorativo, relleno para el taxi y vacío para el particular; tamaño normal y grande.
- Crea Cifra.tsx: los montos con formatearPesos, números de ancho fijo y sin partirse.
- Crea Bahia.tsx: el carro en su espacio de parqueo, con líneas laterales decorativas y en gris si el vehículo está desactivado. Reemplaza a IconoVehiculo.tsx.
- Cambia StatusChip para que muestre el punto en Taxi y Particular, inDrive sin punto e Inactivo con borde discontinuo, siempre con texto de tinta.
- PaginaFlota: la franja de conteos en una sola tarjeta; la rejilla en 3, 2 o 1 columnas según el ancho; cada tarjeta con su bahía, la placa, la marca y el modelo, las etiquetas y, en el taxi, el conductor y la cuota. Toda la tarjeta sigue siendo un enlace.
- PaginaVehiculo: la ficha con la bahía, la placa grande y las etiquetas; «Registrar ingreso» o «Ver ingresos» en amarillo, Editar y Desactivar en tinta, y Eliminar en rojo; «Datos del vehículo» y «Registros» en dos columnas desde la tableta.
- El título de cada página sigue siendo un h1 con la placa, y el foco después de desactivar sigue llegando a él.
- Quita los alias de palette.tones que ya no use nadie.
- Si a 360 px algo no cabe, detente y muéstrame la captura con opciones antes de cambiar el CSS.
- No cambies textos, rutas, reglas, core-service, Neon, Hasura Cloud ni los .env. No hagas commits ni push.

[Formato de salida] Archivos creados o cambiados, con una frase cada uno; los comandos ejecutados; una tabla con cada comprobación y su resultado real, y capturas.

[Criterios de aceptación]
- npm run build, npm test, npm run test:e2e y npm run lint terminan bien desde la raíz.
- En Chrome, a 360, 768 y 1280 px, en claro y oscuro: el recorrido de vehículos de la sesión 10 sigue pasando; los montos de igual cantidad de dígitos miden lo mismo; las etiquetas y la placa tienen al menos 4,5:1; no hay desplazamiento horizontal.
- El teclado recorre las tarjetas y los botones con el foco visible. La consola no muestra errores.
```

**Archivos creados o cambiados** (todos en `apps/web-app/src/`)

| Archivo | Qué cambió |
|---|---|
| `components/Placa.tsx` | Nuevo: la placa con borde de tinta de 2 px (2,5 px la grande), letra gruesa y espaciada y el punto del tipo. También exporta `PuntoTipo`, el punto relleno de amarillo para el taxi y vacío para el particular, que es decorativo y lleva borde, no sombra |
| `components/Cifra.tsx` | Nuevo: un monto con `formatearPesos`, números del mismo ancho, en negrita y sin partirse |
| `components/Bahia.tsx` | Nuevo: el carro en su espacio de parqueo, con dos líneas a los lados. Ocupa todo el ancho de arriba en las tarjetas y es un recuadro en la ficha del detalle. Si el vehículo está desactivado, el carro se ve en gris. Es decorativo |
| `features/vehiculos/IconoVehiculo.tsx` | Eliminado: lo reemplaza `Bahia.tsx` |
| `assets/marca/taxi-276.webp` y `particular-276.webp` | Nuevos: los carros a 276 px (13,8 kB y 11,8 kB). En la bahía se ven a 138 px, y en pantallas de alta densidad la versión de 138 px se vería borrosa |
| `assets/marca/imagenes.ts` | Cada carro con sus dos tamaños: el navegador elige el de 276 px en pantallas de alta densidad |
| `components/StatusChip.tsx` | La etiqueta pasa a tinta sobre un fondo claro, con el punto en Taxi y Particular; inDrive va sin punto, e Inactivo, sin fondo, en gris y con borde discontinuo |
| `features/vehiculos/EtiquetasVehiculo.tsx` | Usa la etiqueta nueva |
| `features/vehiculos/PaginaFlota.tsx` | Los conteos van en una franja de una sola tarjeta, con una línea entre cada uno. La rejilla tiene 1 columna en el celular, 2 desde 600 px y 3 desde 900 px. Cada tarjeta lleva la bahía, la placa, la marca y el modelo, las etiquetas y, en el taxi, el conductor y la cuota. Toda la tarjeta sigue siendo un enlace |
| `features/vehiculos/PaginaVehiculo.tsx` | La ficha con la bahía, la placa grande dentro del h1 y las etiquetas. «Datos del vehículo» y «Registros» van en dos columnas desde 600 px, y los registros son cifras grandes con una línea entre cada una |
| `features/vehiculos/Dato.tsx` | El valor de cada dato, en seminegrita, como en la maqueta |
| `components/SectionCard.tsx` | El título de sección, de 22/28 |
| `components/EmptyState.tsx` | El recuadro con el fondo de la bahía. Antes tenía el mismo color del papel y no se distinguía |
| `theme/colors.ts` y `theme/theme.ts` | Los fondos de la bahía y de las etiquetas. De los tonos antiguos solo queda el azul, que usa todavía la franja de la pantalla para ingresar |
| `guia/GuiaVisual.tsx` | El ajuste mínimo para usar las etiquetas y la bahía nuevas; el prompt 3 la rehace |

No cambiaron `FormularioVehiculo`, `PaginaFormularioVehiculo`, `DialogoQuitarVehiculo`, `EstadoDeCarga`, `AvisoExito` ni `CargandoSesion`: heredan el estilo del tema.

**Las imágenes de 276 px** las generó Claude Code con `Asesor_Técnico/Sesión_14/imagenes-bahia/procesar-276.py`. El script parte de las imágenes sin fondo de la sesión 11 y usa el mismo ajuste (Lanczos y WebP con calidad 88). No es una dependencia nueva.

**Comandos ejecutados**, desde la raíz, con Node 24.22.2 y npm 12.2.3: `npm run build`, `npm test`, `npm run test:e2e`, `npm run lint`, `npm audit` y los tres scripts de Chrome de `Asesor_Técnico/Sesión_14/scripts-prueba-estilo/navegador/`. A `estilo.mjs` se le agregaron, para este prompt:
- el ancho de 768 px;
- el detalle de un particular;
- un vehículo desactivado;
- la medida de cada monto de la página con sus dígitos en 1 y en 0;
- las columnas de la flota y del detalle.

**Guías de Modern Web Guidance.** No hice consultas nuevas: el prompt no las pedía. Seguí aplicando la regla de la guía `color` revisada en el prompt 1: el punto de las placas y etiquetas lleva borde y no sombra, porque las sombras desaparecen cuando Windows fuerza sus propios colores.

**Comprobaciones en el repositorio:**

| Comprobación | Comando | Resultado real |
|---|---|---|
| Compilación | `npm run build` | Código de salida 0. El paquete principal de la web-app pasó de 575,07 kB a 566,11 kB. Las dos imágenes nuevas van aparte (13,80 kB y 11,83 kB) |
| Pruebas unitarias | `npm test` | 157 pruebas en 14 archivos, sin errores |
| Pruebas e2e | `npm run test:e2e` | 42 pruebas en 3 archivos, sin errores |
| Lint | `npm run lint` | Código de salida 0 en core-service y en la web-app |
| Dependencias | `npm audit` | «found 0 vulnerabilities». No agregué dependencias |

**Comprobación en Chrome**, con el Hasura falso y datos ficticios, a 1280 × 800, 768 × 800 y 360 × 800, en claro y oscuro:

| Qué se probó | Resultado |
|---|---|
| `estilo.mjs` completo | «449 de 449 correctas» |
| Etiquetas y placa | Tinta sobre el fondo de la etiqueta: 14,8:1 en claro y 12,5:1 en oscuro. «Inactivo», en gris sobre la tarjeta: 6,3:1 y 7,7:1. La placa, tinta sobre la tarjeta: 17,5:1 y 14,5:1 |
| Texto de toda la página | Mínimo medido: 5,72:1 en claro y 7,56:1 en oscuro. Ningún texto es amarillo |
| Montos | Cada monto de la flota y del detalle, con sus dígitos en 1 y en 0, mide lo mismo (diferencia de 0,00 px) |
| Flota | 3 columnas a 1280 px, 2 a 768 px y 1 a 360 px. La franja de conteos queda en una fila |
| Detalle | «Datos del vehículo» y «Registros» en dos columnas a 1280 y 768 px, y uno debajo del otro a 360 px |
| Teclado | El tabulador recorre las tarjetas de la flota y los botones del detalle con un contorno de 2 px, de 13,44:1 o más |
| Vehículo desactivado | El carro se ve en gris, «Inactivo» con borde discontinuo y el botón dice «Ver ingresos». Al desactivarlo, el foco llega al título con la placa |
| Anchos | Sin desplazamiento horizontal en ninguna pantalla. A 360 px, el encabezado queda en una línea |
| Vehículos (sesión 10) | `recorrido-vehiculos.mjs`, solo con el teclado: 21 de 21 |
| Ingresos (sesión 13) | `prueba-ingresos.mjs`: «65 de 65 correctas» |
| Consola | Sin errores ni advertencias |

Esta comprobación fue en emulación del navegador, no en un dispositivo real.

**Capturas.** Datos ficticios, con el Hasura falso; los anchos son emulación del navegador. Están en `docs/evidencia-sesion-14/capturas/`, y todas las del script, en `Asesor_Técnico/Sesión_14/scripts-prueba-estilo/navegador/capturas-estilo/`.

**Captura 06.** Mis vehículos en modo claro, a 1280 × 800: la franja de conteos y la rejilla de tres columnas, con la bahía, la placa y las etiquetas con punto.

![Mis vehículos en modo claro a 1280 px: la franja con Vehículos 3, Taxi 1 y Particulares 2, y tres tarjetas con el carro en su bahía, la placa con su punto, la marca y las etiquetas; el taxi muestra el conductor y la cuota](evidencia-sesion-14/capturas/06-flota-1280-claro.png)

**Captura 07.** El detalle del taxi en modo oscuro, a 1280 × 800: la ficha, los botones y las dos columnas.

![Detalle de XYZ789 en modo oscuro a 1280 px: la ficha con la bahía y la placa grande, «Registrar ingreso» en amarillo, «Editar» y «Desactivar» en tinta, y las tarjetas «Datos del vehículo» y «Registros» lado a lado](evidencia-sesion-14/capturas/07-detalle-1280-oscuro.png)

**En el celular y la tableta.**

**Captura 08.** Mis vehículos en modo claro, a 360 × 800: la franja con las etiquetas en letra normal (problema 3) y las tarjetas en una columna.

![Mis vehículos en modo claro a 360 px: la franja con «Vehículos», «Taxi» y «Particulares» en letra normal y tres tarjetas una debajo de otra](evidencia-sesion-14/capturas/08-flota-360-claro.png)

**Captura 09.** El detalle de un particular con inDrive en modo claro, a 768 × 800: el punto vacío, el botón «Eliminar» en rojo y las dos columnas.

![Detalle de QWE456 en modo claro a 768 px: la placa con el punto vacío, las etiquetas «Particular» e «inDrive», «Eliminar» en rojo y las dos tarjetas lado a lado](evidencia-sesion-14/capturas/09-detalle-particular-768-claro.png)

**Vehículo desactivado.**

**Captura 10.** El taxi recién desactivado, en modo claro, a 1280 × 800: el carro en gris, «Inactivo» y «Ver ingresos».

![Detalle de XYZ789 desactivado en modo claro a 1280 px: el aviso «Vehículo desactivado.», el carro en gris, la etiqueta «Inactivo» con borde discontinuo y el botón «Ver ingresos»](evidencia-sesion-14/capturas/10-detalle-inactivo-1280-claro.png)

### Prompt 3 · Ingresos, la pantalla para ingresar, el ícono y la guía visual

Texto enviado el 27 de noviembre de 2026. Al enviarlo cambié el ícono: elegí la opción B en lugar de la C. El texto ya lleva ese cambio:

```text
[Rol] Actúa como desarrollador frontend con experiencia en React, TypeScript, Material UI y accesibilidad. Explícame las decisiones en lenguaje sencillo.

[Objetivo] Aplica el estilo «Bitácora de ruta» a los ingresos, a la pantalla para ingresar y a la guía visual, y cambia el ícono por el que elegí.

[Contexto]
- Los prompts 1 y 2 dejaron el tema y las piezas: Placa, Cifra, Bahia y las etiquetas con punto.
- La maqueta muestra Ingresos en dos columnas, con el total del mes en grande y la lista como una bitácora con su línea de ruta, y la pantalla para ingresar con los carros sobre la vía y la tarjeta como tiquete.
- Elegí la opción B de la mesa «Ícono nuevo» de la maqueta: el carro de lado sobre la línea de ruta, en un cuadro de tinta (project/img/icono-b.svg). En la maqueta se anotó que a 16 px pierde detalles.

[Datos o archivos]
- apps/web-app/src/features/ingresos: PaginaIngresos.tsx, PaginaEditarIngreso.tsx, FormularioIngreso.tsx y DialogoEliminarIngreso.tsx
- apps/web-app/src/components/layout/PantallaBienvenida.tsx y src/features/auth/PaginaIngreso.tsx
- apps/web-app/src/assets/marca/icono.svg, apps/web-app/index.html y src/guia/GuiaVisual.tsx
- Las mesas «Ingresos», «Ingresar» e «Ícono nuevo» de la maqueta

[Restricciones]
- PaginaIngresos: el título «Ingresos de» con la placa grande; desde unos 900 px, el formulario a la izquierda (380 px) y la lista a la derecha; el total del mes en grande con el número de ingresos y el filtro «Mes» dentro de <search>.
- Conserva el h2 «Ingresos registrados», con el foco después de eliminar, y el resumen en una sola región role="status" que se lea completo.
- La lista como bitácora: la línea de ruta y marcadores con borde de tinta, ambos decorativos; en cada fila, la fecha, la cifra alineada a la derecha, el detalle, el motivo, la nota y los botones Editar (tinta) y Eliminar (rojo).
- PaginaEditarIngreso y DialogoEliminarIngreso solo cambian de estilo.
- Pantalla para ingresar: los carros sobre una vía oscura con la línea amarilla discontinua, la tarjeta como tiquete con un corte discontinuo y dos muescas, y el botón de modo arriba a la derecha.
- Reemplaza icono.svg por el ícono elegido, que también es el de la pestaña, y comprueba que se lea a 16 px.
- Actualiza la guía visual con la paleta, sus contrastes y las piezas, en claro y oscuro, con datos ficticios.
- Quita palette.tones y el tipo Tone si ya no los usa nadie.
- Si a 360 px algo no cabe, detente y muéstrame la captura con opciones antes de cambiar el CSS.
- No cambies textos, rutas, reglas, core-service, Neon, Hasura Cloud ni los .env. No hagas commits ni push.

[Formato de salida] Archivos creados o cambiados, con una frase cada uno; los comandos ejecutados; las guías consultadas y lo que apliqué; una tabla con cada comprobación y su resultado real, y capturas para esta evidencia.

[Criterios de aceptación]
- npm run build, npm test, npm run test:e2e y npm run lint terminan bien desde la raíz.
- En Chrome, a 360, 768 y 1280 px, en claro y oscuro: los recorridos de ingresos de la sesión 13 y de la pantalla para ingresar de la sesión 11 siguen pasando; el resumen del mes se anuncia completo; las cifras quedan alineadas; los contrastes se cumplen; no hay desplazamiento horizontal.
- El foco y el teclado funcionan en el formulario, el filtro, el diálogo y el regreso desde la edición. La consola no muestra errores.
```

**Archivos creados o cambiados** (todos en `apps/web-app/`)

| Archivo | Qué cambió |
|---|---|
| `src/components/Bitacora.tsx` | Nuevo: la lista como bitácora. `Bitacora` dibuja la línea de ruta discontinua a la izquierda y `Asiento`, el marcador amarillo con borde de tinta de cada fila. Los dos son decorativos y usan bordes, no sombras |
| `src/features/ingresos/PaginaIngresos.tsx` | El título «Ingresos de» con la placa grande; el h1 se sigue leyendo «Ingresos de XYZ789». Desde 900 px, el formulario de 380 px a la izquierda y la bitácora a la derecha. Arriba de la lista, el rótulo «Ingresos registrados» (el mismo h2, con su foco después de eliminar), el resumen con el total en grande y el filtro «Mes» dentro de `<search>`. El resumen sigue en una sola región `role="status"`: a la vista el total va en su propia línea, y el separador « · » solo lo oye el lector de pantalla, para que lea la frase completa. Cada fila lleva la fecha, el monto a la derecha, el detalle, el motivo, la nota y los botones Editar (tinta) y Eliminar (rojo) |
| `src/components/layout/PantallaBienvenida.tsx` | El nombre y los carros sobre el papel, con el botón de modo arriba a la derecha. Los carros bajan sobre una vía oscura con la línea amarilla discontinua, y la tarjeta se monta 20 px sobre la vía. Exporta `CorteTiquete`: la línea discontinua de borde a borde de la tarjeta, con una muesca del color del papel en cada lado. La vía y el corte son decorativos |
| `src/features/auth/PaginaIngreso.tsx` | El corte del tiquete debajo de «Ingresa a tu cuenta». Los campos y los mensajes no cambiaron |
| `src/assets/marca/icono.svg` | El ícono B: el carro de lado sobre la línea de ruta, en un cuadro de tinta. Es también el de la pestaña |
| `index.html` y `guia-visual.html` | El color de la barra del navegador en el celular pasa al papel: `#F6F3EC` en claro y `#0E1116` en oscuro |
| `src/guia/GuiaVisual.tsx` | Rehecha: la marca (los carros sobre la vía y el ícono a 16, 32 y 48 px sobre el papel claro y el oscuro), una tabla con cada color en los dos modos y su contraste, la letra (con el rótulo `overline`), las piezas (placa, cifras y bitácora), los botones, las etiquetas y la tarjeta de vehículo con la bahía. La tabla se desplaza a lo ancho en el celular: su contenedor se puede enfocar con el teclado y tiene nombre |
| `src/theme/colors.ts` y `src/theme/theme.ts` | Quité los tonos antiguos (`palette.tones` y el tipo `Tone`), que ya nadie usaba, y agregué el color de la vía |

No cambiaron `PaginaEditarIngreso`, `FormularioIngreso`, `DialogoEliminarIngreso` ni `CargandoSesion`: heredan el estilo del tema y de `PantallaBienvenida`.

**Comandos ejecutados**, desde la raíz, con Node 24.22.2 y npm 12.2.3: `npm run build`, `npm test`, `npm run test:e2e`, `npm run lint`, `npm audit` y cuatro scripts de Chrome de `Asesor_Técnico/Sesión_14/scripts-prueba-estilo/navegador/`. `prueba-ingreso.mjs` es una copia del recorrido de la pantalla para ingresar de la sesión 11. En la copia, Claude Code cambió solo la medida de la forma, porque la vía y la tarjeta cambiaron de lugar, y la del foco de los campos (problema 6). Sumó, además, el alto de la vía, cuánto bajan los carros sobre ella y el corte del tiquete. A `estilo.mjs` se le agregaron, para este prompt:
- las dos columnas de Ingresos;
- que los montos de la bitácora terminen en el mismo borde derecho;
- que haya una sola región de resumen y que diga la frase completa;
- la guía visual en claro y oscuro;
- el ícono de la pestaña, capturado a escala 1 sobre los dos papeles.

**Guías de Modern Web Guidance.** Busqué, sin nombres del proyecto y con la telemetría apagada, cómo hacer accesible con el teclado una tabla que se desplaza a lo ancho, y apliqué la guía `responsive-table` a la tabla de colores de la guía visual: el contenedor lleva `tabindex="0"`, `role="region"` y un nombre. También seguí la regla de la guía `color` del prompt 1: la línea de ruta, los marcadores y el corte del tiquete usan bordes y fondos, no sombras.

**Comprobaciones en el repositorio:**

| Comprobación | Comando | Resultado real |
|---|---|---|
| Compilación | `npm run build` | Código de salida 0. El paquete principal de la web-app pasó de 566,11 kB a 568,03 kB |
| Pruebas unitarias | `npm test` | 157 pruebas en 14 archivos, sin errores |
| Pruebas e2e | `npm run test:e2e` | 42 pruebas en 3 archivos, sin errores |
| Lint | `npm run lint` | Código de salida 0 en core-service y en la web-app |
| Dependencias | `npm audit` | «found 0 vulnerabilities». No agregué dependencias |

**Comprobación en Chrome**, con el Hasura falso y datos ficticios, a 1280 × 800, 768 × 800 y 360 × 800, en claro y oscuro:

| Qué se probó | Resultado |
|---|---|
| `estilo.mjs` completo | «493 de 493 correctas» |
| Ingresos | El formulario (380 px) y la bitácora lado a lado a 1280 px; uno debajo del otro a 768 y 360 px. Los montos de la bitácora terminan en el mismo borde (diferencia de 0,00 px) y, con sus dígitos en 1 y en 0, miden lo mismo |
| Resumen del mes | Una sola región de estado, con la frase completa: «Noviembre de 2026: 2 ingresos · $ 100.000». En un mes vacío: «No hay ingresos en septiembre de 2026.» |
| Texto | Mínimo medido en las pantallas: 5,72:1 en claro y 7,56:1 en oscuro. En la pantalla para ingresar, 9,79:1 y 11,62:1. Ningún texto es amarillo |
| Foco | Contorno de tinta de 2 px en el formulario, el filtro, los botones de cada fila y el diálogo, con 14,46:1 o más |
| Pantalla para ingresar (sesión 11) | `prueba-ingreso.mjs`: 47 de 47. La vía mide 72 px (56 en el celular), los carros bajan 30 px (22) sobre ella, la tarjeta se monta 20 px y el corte va de borde a borde. Ninguna imagen se expone al lector de pantalla |
| Ingresos (sesión 13) | `prueba-ingresos.mjs`: «65 de 65 correctas», con el regreso desde la edición y el foco después de eliminar |
| Vehículos (sesión 10) | `recorrido-vehiculos.mjs`, solo con el teclado: 21 de 21 |
| Guía visual | Texto con 4,62:1 o más en claro y 5,78:1 o más en oscuro, y el foco de tinta en los 9 controles |
| Anchos | Sin desplazamiento horizontal en ninguna pantalla. A 360 px, el encabezado queda en una línea |
| Consola | Sin errores ni advertencias |

Esta comprobación fue en emulación del navegador, no en un dispositivo real.

**El ícono B a 16 px.** A ese tamaño se reconocen el carro blanco y las tres rayas amarillas, pero se pierden las ventanas, como anotaba la maqueta. Sobre el papel claro, el cuadro de tinta se ve completo (16,06:1). Sobre el papel oscuro, el cuadro casi desaparece (1,06:1) y se ven solo el carro y las rayas. Igual pasaría en una pestaña oscura. No lo cambié: es la opción que elegí y sigue leyéndose como un carro.

**Capturas.** Datos ficticios, con el Hasura falso; los anchos son emulación del navegador.

**Captura 11.** Ingresos del taxi en modo claro, a 1280 × 800: el formulario a la izquierda y la bitácora a la derecha, con el total del mes en grande.

![Ingresos de XYZ789 en modo claro a 1280 px: a la izquierda «Registrar ingreso» con sus campos y el botón amarillo; a la derecha «Ingresos registrados», «Noviembre de 2026: 2 ingresos», «$ 100.000» en grande, el filtro «Mes» y dos asientos con su marcador amarillo, la fecha, el monto a la derecha y los botones Editar y Eliminar](evidencia-sesion-14/capturas/11-ingresos-1280-claro.png)

**Captura 12.** La pantalla para ingresar en modo claro, a 1280 × 800: los carros sobre la vía y la tarjeta como tiquete.

![Pantalla para ingresar en modo claro a 1280 px: «Control Vehicular», los dos carros apoyados en la vía oscura con la línea amarilla discontinua y la tarjeta «Ingresa a tu cuenta» montada sobre la vía, con el corte discontinuo y sus muescas](evidencia-sesion-14/capturas/12-ingresar-1280-claro.png)

**En el celular.**

**Captura 13.** Ingresos del taxi en modo oscuro, a 360 × 800: el formulario arriba y la bitácora debajo.

![Ingresos de XYZ789 en modo oscuro a 360 px: el formulario, luego el resumen con «$ 100.000», el filtro «Mes» y dos asientos de la bitácora](evidencia-sesion-14/capturas/13-ingresos-360-oscuro.png)

**Captura 14.** La pantalla para ingresar en modo oscuro, a 360 × 800, con el botón de modo arriba a la derecha.

![Pantalla para ingresar en modo oscuro a 360 px: el nombre, el botón de modo arriba a la derecha, los carros sobre la vía y la tarjeta como tiquete con el botón «Ingresar» en amarillo](evidencia-sesion-14/capturas/14-ingresar-360-oscuro.png)

**El ícono.**

**Captura 15.** El ícono a 16, 32 y 48 px sobre el papel claro, a escala 1: los mismos píxeles de la pestaña.

![El ícono B a 16, 32 y 48 px sobre el papel claro: el cuadro de tinta con el carro blanco y tres rayas amarillas](evidencia-sesion-14/capturas/15-icono-papel-claro.png)

**Captura 16.** El mismo ícono sobre el papel oscuro, también a escala 1.

![El ícono B a 16, 32 y 48 px sobre el papel oscuro: el cuadro de tinta casi no se distingue del fondo y se ven el carro y las rayas](evidencia-sesion-14/capturas/16-icono-papel-oscuro.png)

## 6. Problemas encontrados

1. **El texto del botón amarillo en modo oscuro.** La primera medición dio 1,28:1 en «Agregar vehículo», «Registrar ingreso» y los demás botones amarillos en modo oscuro. El tema usaba como texto la tinta del modo activo, que en oscuro es clara (`#ECEBE6`). La sección 3 dice que sobre el amarillo va siempre `#14181F`. Claude Code agregó ese color aparte (`onRoute`) y la nueva medición dio 11,6:1.
2. **Tres errores del script de medición, no de la app.** El script buscaba el contorno del foco en el lugar equivocado: en la caja del campo cuando el foco estaba en «Mostrar contraseña», en el campo de la opción «Tipo» en lugar de su botón, y en el filtro «Mes», que es una lista nativa. Además medía el diálogo antes de que el foco llegara a «Cancelar». Claude Code corrigió el script, sin bajar lo que comprueba, y lo repitió completo.
3. **«PARTICULARES» no cabía a 360 px (prompt 2).** En la franja de conteos, la etiqueta en mayúscula y espaciada mide 92 px, y cada casilla deja unos 80 px: se partía en «PARTICULAR / ES». Claude Code se detuvo y me mostró tres opciones con sus medidas: letra normal en el celular (64 px), una fila por conteo o menos margen y espaciado (cabía por 3 px). Elegí la letra normal en el celular. En la tableta y el escritorio la franja sigue en mayúscula.
4. **La lista de ingresos se desplazaba a lo ancho (prompt 3).** El recorrido de la sesión 13 midió el documento en 1998 px a 1280 px y en 605 px a 360 px. La causa era el separador « · » que solo oye el lector de pantalla: en Material UI, `width: 1` significa el 100 % y no 1 px, así que esa pieza invisible medía todo el ancho. Claude Code le puso las medidas en píxeles y la nueva medición dio el ancho de la pantalla.
5. **Un mes sin ingresos mostraba «Cargando los ingresos…» (prompt 3).** Al separar el resumen de la lista, en un mes vacío la lista no tenía contenido y el componente de carga lo tomaba como si los datos no hubieran llegado. La página mostraba a la vez, en dos regiones de estado, «No hay ingresos en septiembre de 2026.» y «Cargando los ingresos…». Claude Code hizo que, con los datos cargados, la lista siempre tenga contenido, aunque esté vacía. El recorrido de la sesión 13 volvió a dar 65 de 65.
6. **Dos medidas de los scripts y la tabla de la guía visual (prompt 3).** El recorrido de la sesión 11 medía el foco de los campos en su borde, que desde el prompt 1 se queda en 1 px porque el foco es un contorno de tinta en la casilla; Claude Code lo midió en la casilla. Y la captura del ícono no lo encontraba, porque en desarrollo el SVG va incrustado en la página; lo buscó por su tamaño. Además, la medición de estilo encontró que, a 360 px, la tabla de colores de la guía visual se podía enfocar con el anillo propio de Chrome, de 1 px. Le dio nombre y el foco de tinta.

## 7. Pendientes y próximo paso

| Pendiente | Responsable | Fecha |
|---|---|---|
| Confirmar si Katerin vio las opciones del ícono antes de usarlo | Ivan | Por definir |
| Decidir si el ícono B se queda así en modo oscuro, donde el cuadro de tinta casi no se distingue del papel | Ivan | Por definir. Nota posterior: lo decidí el 30 de noviembre de 2026, con un borde fino gris en modo oscuro (prompt 6 de la [evidencia de sesión 17](evidencia-sesion-17-mejoras-visuales.md)) |
| Anotar y hacer las mejoras visuales que vi en mi prueba | Ivan, con Claude Code | Por definir |
| Que Katerin vea la app con el estilo nuevo | Ivan | Por definir |
| Sesión 15: categorías y gastos | Ivan, con Claude Code | Por definir |

## Fuentes

- [Evidencia de sesión 8](evidencia-sesion-8-base-visual.md): la base visual con la identidad de Android.
- [Evidencia de sesión 11](evidencia-sesion-11-identidad-visual.md): la letra Barlow, las imágenes de los carros y las etiquetas de los campos.
- [Evidencia de sesión 13](evidencia-sesion-13-ingresos-completos.md): las pantallas de ingresos y el cambio de numeración.
- La maqueta, en `Asesor_Técnico/Sesión_14/maqueta-bitacora-de-ruta/`.

## Historial de versiones

| Versión | Fecha | Cambios |
|---|---|---|
| 0.1 | 27 de noviembre de 2026 | Borrador: decisiones del 27 de noviembre, la maqueta, la paleta, las pruebas previstas y los tres prompts propuestos. |
| 0.2 | 27 de noviembre de 2026 | La elección del ícono C, el prompt 1 enviado con sus resultados, el naranja de advertencia, los problemas 1 y 2 y cinco capturas. |
| 0.3 | 27 de noviembre de 2026 | El prompt 2 enviado con sus resultados, el problema 3 con mi decisión y las capturas 06 a 10. |
| 0.4 | 27 de noviembre de 2026 | El prompt 3 enviado con el ícono B y sus resultados, los problemas 4 a 6, la observación del ícono a 16 px y las capturas 11 a 16. |
| 0.5 | 27 de noviembre de 2026 | Mi prueba en el navegador y la decisión de dejar las mejoras visuales para más adelante. |
| 1.0 | 27 de noviembre de 2026 | Cierre: el commit del código, la documentación actualizada (README, contexto, guía de desarrollo y AGENTS.md) y el PDF. |
