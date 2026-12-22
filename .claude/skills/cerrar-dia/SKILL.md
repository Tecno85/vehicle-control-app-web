---
name: cerrar-dia
description: Procedimiento para terminar un día de trabajo en Control Vehicular - revisar los cambios pendientes, hacer el commit y el push si Ivan los pide, comprobar GitHub y la copia de seguridad, y actualizar el estado del proyecto. Usar cuando Ivan diga que terminó por hoy o pida el push del final del día.
---

# Cerrar el día

Las reglas generales están en `AGENTS.md`; aquí va solo el paso a paso. Cerrar el día no cierra la sesión: para eso está la skill `cerrar-sesion`.

## 1. Cambios pendientes

Revisar `git status -sb`, `git diff` y los commits sin subir (`git log origin/main..`). Si hay cambios que no son de esta conversación, decírselo a Ivan antes de incluirlos: pueden ser de otra herramienta que sigue trabajando.

## 2. Comprobaciones

Si hay código sin commit, correr `npm run check`, la compilación, las e2e y el recorrido del navegador (`npm run test:navegador`). Si solo cambió texto, basta `git diff --check`.

## 3. Commit y push

Solo lo que Ivan haya pedido. Si no lo pidió, mostrarle qué falta y preguntarle. Si GitHub rechaza el push, no forzarlo: revisar qué cambió en el remoto y contárselo.

## 4. Revisión automática y publicación

Después del push, esperar el resultado de la revisión del último commit (`gh run list --limit 1` y `gh run watch <id> --exit-status`). Si falla, decir qué paso falló.

Cada push a `main` publica la app. Comprobar también:

- Vercel y Railway: `gh api repos/{owner}/{repo}/commits/<sha>/status` muestra el estado de cada uno. Railway solo despliega si cambió core-service.
- Que la app publicada responda: `/api/health`, en la dirección que da `docs/guia-desarrollo.md`, debe decir «ok».

Si algo falla, avisarle a Ivan de inmediato: la guía explica cómo volver a la versión anterior.

## 5. Estado del proyecto

Actualizar `Asesor_Técnico/Estado_del_proyecto/estado-del-proyecto.md` y su PDF como indica su apartado «Cómo se actualiza». Va después del push para que diga qué quedó subido.

## 6. Copia de seguridad

`Asesor_Técnico` no está en GitHub, y ahí están las evidencias: su única copia es Time Machine.

- `tmutil isexcluded <ruta de Asesor_Técnico>` debe responder `[Included]`.
- `defaults read /Library/Preferences/com.apple.TimeMachine | grep ReferenceLocalSnapshotDate` muestra la fecha de la última copia, en hora UTC (cinco horas más que en Colombia).

Si está excluida o la última copia no es de hoy, avisarle a Ivan. Con los dos discos conectados, la copia se inicia con `tmutil startbackup`.

## 7. Resumen

Decirle a Ivan, en pocas líneas, qué quedó hecho, qué falta subir y por dónde seguir.
