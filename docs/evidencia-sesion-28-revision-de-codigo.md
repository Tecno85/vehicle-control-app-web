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
| 18 dic 2026 | Hallazgo 1. Si la cuota del taxi cambia en otra pestaña o en otro equipo mientras el formulario está abierto, core-service pide el motivo aunque el valor sea igual a la cuota que cargó la página. Ahora, cuando core-service lo pide, «Motivo» aparece, recibe el foco y queda obligatorio. Si para la página el valor es igual a la cuota, el mensaje explica: «La cuota de este taxi cambió. Cuenta el motivo o recarga la página para ver la cuota nueva.» | Prueba en el navegador: valor ya escrito 60.000; en otra pestaña la cuota pasó de 60.000 a 65.000. Antes: al pulsar «Guardar ingreso», «Motivo» no apareció y no había ningún aviso (el recorrido falló al buscar el campo: «Cannot read properties of null (reading 'focus')»). Después: «Motivo» apareció, con el foco, obligatorio y con el mensaje nuevo; con el motivo escrito, el ingreso se guardó (422 y después 201) | `apps/web-app/src/features/ingresos/FormularioIngreso.tsx` |

## 2. Mis mensajes, tal como los escribí

1. `/code-review high` (el comando, sin otro texto)
2. «Si, gracias» (a la pregunta «¿Abro la sesión 28 y arreglo estos cinco problemas?»)

## 3. Pendientes

| Pendiente | Responsable | Fecha |
|---|---|---|
| Pasar Railway al plan Free o al Hobby | Ivan | Antes del 6 de enero de 2027 |
| Subir los commits de esta sesión | Ivan | Por definir |

## Historial de versiones

| Versión | Fecha | Cambios |
|---|---|---|
| 0.1 | 18 de diciembre de 2026 | Apertura: los cinco arreglos de la revisión de código, con sus pruebas antes y después |
