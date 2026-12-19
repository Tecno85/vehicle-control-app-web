# Evidencia de sesión 28: arreglos de una revisión de código

| Proyecto | Integrantes y versión |
|---|---|
| Control Vehicular · DazaDev | Ivan Dario Madrid Daza, trabajo individual. Versión 0.1 del 18 de diciembre de 2026 (borrador). |

**Por qué hago este trabajo.** Después de cerrar la sesión 27, corrí una revisión de código de Claude Code (`/code-review high`). Señaló cinco problemas en código de la sesión 27, y le pedí a Claude Code abrir esta sesión y arreglarlos. Es trabajo fuera de la cartilla.

**Estado.** Los cinco arreglos están en el código y se probaron en la app con el Hasura falso, antes y después del cambio. Ninguno se ve en el uso de todos los días: salen en casos poco comunes o con el teclado. No hay cambios en core-service ni en el modelo de datos. Katerin no los ha visto.

**Autoría.** Escribo en primera persona lo que decidí, pedí hacer o probé. La revisión la hizo un subagente de Claude Code (Claude Opus 5.5) que lancé con el comando. Claude Code (Claude Opus 5.5) leyó cada hallazgo en el código, programó los arreglos, escribió el recorrido de Chrome que los prueba, ejecutó las comprobaciones y anotó este borrador. Las decisiones son mías.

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
| 19 dic 2026 | Le pedí a Claude Code una segunda revisión de código, de nivel alto y de todo el proyecto, sin cambiar nada. Señaló seis problemas: uno alto, cuatro medios y uno bajo. Recomendó empezar por A-01 y M-01, y le pedí hacerlo así | El informe está fuera del repositorio, en `Asesor_Técnico/Sesión_29/revision-codigo/hallazgos.md`. Repitió cuatro de los seis con una prueba temporal y siguió los otros dos en el código. `npm run check` sin errores | — |
| 19 dic 2026 | Hallazgo A-01. La cookie de renovación es una sola para todo el navegador. Si en otra pestaña se ingresaba con otra cuenta, al vencer el token de la primera la web renovaba con la otra cuenta y guardaba en ella lo que se había escrito. Ahora cada pestaña recuerda su cuenta: si la renovación trae otra, no repite la petición y pasa a la página de ingreso con «En otra pestaña se ingresó con otra cuenta. Vuelve a ingresar.» Lo que no se había guardado se pierde | Recorrido del navegador con dos pestañas, dos cuentas y un 401 simulado, como si el token hubiera vencido. Antes: falló, la app abrió `/vehiculos/2`, el vehículo recién creado en la otra cuenta. Después: un solo envío, la página de ingreso con el aviso y ningún vehículo en la otra cuenta | `acceso-reglas.ts`, `AccesoProvider.tsx` y su prueba, en `apps/web-app/src/features/auth/`; `apps/web-app/e2e/` |

## 2. Mis mensajes, tal como los escribí

1. `/code-review high` (el comando, sin otro texto)
2. «Si, gracias» (a la pregunta «¿Abro la sesión 28 y arreglo estos cinco problemas?»)
3. «Listo, sube los commits. Gracias»
4. El encargo de la revisión de todo el proyecto, que empieza: «Haz una revisión de código de nivel alto de todo el proyecto, como revisor independiente. No implementes cambios.» (el texto completo queda por copiar al cerrar)
5. «Si, hagamoslo asi. Gracias» (a la recomendación de arreglar primero A-01 y M-01)
6. «Si, gracias» (a la pregunta «¿Hago los dos commits, uno por arreglo, en `main` y sin push?»)

## 3. Pendientes

| Pendiente | Responsable | Fecha |
|---|---|---|
| Pasar Railway al plan Free o al Hobby | Ivan | Antes del 6 de enero de 2027 |
| Subir los commits del 19 de diciembre | Ivan | Por definir |
| Decidir si se arreglan M-02, M-03, M-04 y B-01 de la revisión del 19 de diciembre | Ivan | Por definir |

## Historial de versiones

| Versión | Fecha | Cambios |
|---|---|---|
| 0.1 | 18 de diciembre de 2026 | Apertura: los cinco arreglos de la revisión de código, con sus pruebas antes y después |
