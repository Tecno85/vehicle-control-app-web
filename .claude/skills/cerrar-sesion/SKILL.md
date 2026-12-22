---
name: cerrar-sesion
description: Procedimiento para cerrar una sesión de trabajo de Control Vehicular - redactar la evidencia en su versión 1.0 a partir de las notas, poner al día los documentos, revisar el orden del repositorio, generar el PDF y preparar el commit docs. Usar cuando Ivan pida cerrar una sesión o preparar su evidencia para el cierre o una entrega.
---

# Cerrar una sesión

Las reglas generales están en `AGENTS.md`; aquí va solo el paso a paso. Ivan decide la fecha de cierre: no cerrar ni poner fecha sin que lo pida.

## 1. Código

Si queda un cambio de código sin commit, hacerlo primero (un commit por cambio, con el prefijo de lo que cambió), cuando Ivan lo pida. Correr antes `npm run check`, la compilación, las e2e y el recorrido del navegador (`npm run test:navegador`).

## 2. Evidencia de la sesión

La evidencia vive en `Asesor_Técnico/Evidencias/`, fuera del repositorio. A partir de las notas que se tomaron durante la sesión (mensajes exactos de Ivan y filas del registro de trabajo):

- Redactar cada prompt completo: sus siete elementos (rol, objetivo, contexto, datos o archivos, restricciones, formato de salida y criterios de aceptación), el texto exacto enviado y las comprobaciones con su resultado real. Si un dato no quedó anotado, no se inventa: se dice que no quedó registrado. Se redactan aquí, o antes si Ivan lo pide.
- Indicar qué redactó o ejecutó cada herramienta de IA.
- Capturas: por cambio, a 1280 px en modo claro y a 360 px en modo oscuro, en WebP a 2×. Las que se repitan no borran las anteriores.
- Las fichas de pantalla conservan objetivo, usuario/HU, acción principal, regreso y capturas. Las variantes no capturadas se describen en el mapa y en las fichas. Compactar una evidencia no puede reducir el mapa de pantallas ni la cobertura de historias.
- Pendientes con responsable y fecha, o «Por definir».
- Encabezado con versión 1.0 y fecha de cierre; nueva fila en el historial de versiones.

## 3. Documentos que pueden haber cambiado

Revisar y poner al día, en este orden:

1. `Asesor_Técnico/Evidencias/evidencias.md`: la fila de la sesión, con su semana de la cartilla o «Fuera de la cartilla» y su estado, «Cerrada (versión 1.0)». Si el instructor la revisó en una asesoría, también esa fecha.
2. `README.md`: solo el párrafo de estado, si cambió el estado del proyecto. No agregar secciones.
3. `docs/guia-desarrollo.md`, si cambió cómo se ejecuta o se prueba.
4. `docs/api-core-service.md`, si cambió lo que responde core-service.
5. `docs/contexto-proyecto.md`: una fila por cada decisión confirmada de la sesión, con su fecha.
6. `AGENTS.md`: solo si cambió una regla o el estado actual. Sin historia, métricas, hashes ni rutas absolutas.

Después: que los enlaces apunten a documentos que existen, que no haya fechas ni decisiones contradictorias, que nada planeado aparezca como implementado y que ninguna fecha vencida quede como futura. Si un pendiente de una evidencia anterior se resolvió, agregar en ella una nota o referencia, sin reescribirla.

## 4. Revisión de orden del repositorio

Correr los comandos de la sección «Revisar el orden del repositorio» de `docs/guia-desarrollo.md` (peso, archivos sin importadores) y el de capturas sin citar de `Asesor_Técnico/Evidencias/LEEME.md`, y reportar a Ivan lo que encuentren. Lo que haya que retirar se avisa antes y se conserva lo que sostenga una entrega. El repositorio debe quedar igual o más ordenado que al empezar la sesión.

## 5. Comprobaciones

Las del paso 1 no se repiten si el código no cambió desde que pasaron; `git diff --stat <commit probado> -- apps infra package.json package-lock.json` debe salir vacío. Si cambió, correrlas otra vez. A eso se suman `git diff --check` y los recorridos de Chrome de `Asesor_Técnico` que toquen lo que cambió. Anotar en la evidencia el resultado real de cada uno.

## 6. PDF

- Generarlo con la herramienta de `Asesor_Técnico/estilo-pdf-evidencias/` (su `LEEME.md` explica el formato), con el estilo «libro de a bordo» y el encabezado «Cerrada el <fecha>».
- Guardarlo en `Asesor_Técnico/Sesión_N/`, o donde indique Ivan. El Markdown es la fuente de verdad y el PDF, un derivado.
- Revisarlo página por página: cada ficha junto a sus capturas, capturas al 66 % del ancho, tablas sin filas duplicadas ni filas huérfanas.

## 7. Commit, push y etiqueta

Cuando Ivan lo pida: un solo commit `docs` con los documentos del repositorio que cambiaron, si los hay; el push; y la etiqueta anotada `sesion-N-v1.0` (o la de la versión que se entrega). Después, anotar la fecha real de cierre en el índice de evidencias y en el contexto si no quedó antes.

## 8. Fuera del repositorio

Mover el plan de la sesión, si existe, a `Asesor_Técnico/Sesión_N/`. La evidencia no está en GitHub: el paso 6 de `cerrar-dia` comprueba que la copia de seguridad la incluya.

Después, seguir los pasos 4 a 7 de la skill `cerrar-dia`. En el estado del proyecto, cambiar también la sesión en curso, en el título y en su apartado 1.
