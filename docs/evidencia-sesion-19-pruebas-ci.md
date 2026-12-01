# Evidencia de sesión 19: pruebas y CI

| Proyecto | Integrantes y versión |
|---|---|
| VehicleControlApp Web · DazaDev | Ivan Dario Madrid Daza, trabajo individual. Versión 0.1 del 1 de diciembre de 2026. Fecha de cierre: Por definir. |

**Por qué hago este trabajo.** El 1 de diciembre de 2026 decidí hacer, antes de publicar, la semana 8 de la cartilla en la [sesión 18](evidencia-sesion-18-concurrencia.md) y la semana 10 en esta. La semana 10 pide probar el flujo, las reglas y la integración de core-service con Hasura: pruebas de permisos y errores, un recorrido E2E del navegador con Playwright y CI (integración continua: una revisión automática en GitHub que instala, revisa el código y los tipos, corre las pruebas y compila en cada cambio). Su criterio: «Tipos, build y pruebas pasan en CI».

**Mis decisiones del 1 de diciembre de 2026**, después de que Claude Code verificara las sugerencias de otro agente revisor:
- Agregar Playwright para un recorrido E2E del navegador dentro del repositorio, porque la cartilla lo pide.
- Si la app se publica en un solo servicio o en dos, y en qué proveedor, lo decido cuando el instructor me dé su recomendación. Hasta entonces no se prepara nada de publicar.
- Sin necesidad de decidirlo yo, según la recomendación de Claude Code: el error de tipos de `vehiculos.spec.ts` se arregla como primer cambio; el CI corre en cada push a `main` y en los pull requests; las fechas fijas de los recorridos de Chrome de la sesión 17 se aplazan, salvo que volvamos a cambiar pantallas.

## 1. Registro de trabajo real

| Fecha real | Trabajo realizado | Comprobación o resultado | Archivos |
|---|---|---|---|
| 1 dic 2026 | Le pasé a Claude Code el encargo de otro agente revisor para verificar cinco hallazgos contra el repositorio, sin modificar archivos. Después le pedí separar lo realmente necesario y respondí las tres decisiones | Se confirmaron los cinco. `tsc --noEmit` en core-service sale con código 1 por `vehiculos.spec.ts(164,75)`; `tsconfig.build.json` excluye las pruebas; `.github/workflows/` solo tiene el flujo del prototipo; las fechas fijas de los recorridos están en el Hasura falso (8) y en tres scripts; la cartilla (páginas 24 a 27) pide Playwright y CI y no nombra proveedor | — |
| 1 dic 2026 | Abrí la sesión. Primer cambio: el arreglo de tipos en `apps/core-service/src/vehiculos/vehiculos.spec.ts`, que tipa como `Array<() => Promise<unknown>>` las tres llamadas que se prueban con un id no válido | Con Node 24.22.2: `npx tsc --noEmit -p apps/core-service/tsconfig.json`, código de salida 0; `npm run check`, 226 de 226. Una primera corrida falló porque Claude Code la lanzó con Node 22 | `apps/core-service/src/vehiculos/vehiculos.spec.ts` |

## 7. Registro de prompts

### Prompt 1 · notas: la revisión del otro agente y mis decisiones (1 de diciembre de 2026)

Notas, según la regla de AGENTS.md; la redacción completa se hace al cerrar la sesión.

Texto exacto enviado, con el encargo del otro agente revisor pegado:

```text
Aqui te paso:

Actúa como revisor del avance de VehicleControlApp Web, no como implementador.
Hoy es 1 de diciembre de 2026 y la entrega en el SENA es el 17 de diciembre de 2026.

Contexto verificado:
- La sesión 18 (reglas y concurrencia, semana 8) está cerrada en versión 1.0:
  commit 7f06193, etiqueta sesion-18-v1.0, árbol de Git limpio.
- La próxima sesión es la 19 (semana 10: revisión automática, recorrido e2e del
  navegador dentro del repositorio y pruebas de permisos que falten). Después
  sigue publicar (semana 11).
- La evidencia de sesión 18 ya deja estos pendientes: fechas relativas en los
  recorridos de Chrome, corregir el error de tipos de vehiculos.spec.ts, y la
  sesión 19 con GitHub Actions.

Quiero que verifiques cada hallazgo contra el repositorio real, no que los des
por ciertos. Para cada uno dime: si se confirma o no, la prueba (archivo:línea o
salida de comando), la propuesta, y qué decisión depende de mí.

Hallazgos a verificar:

1. Error de tipos TS2345. Corre `tsc --noEmit` en apps/core-service. Hoy da
   error en src/vehiculos/vehiculos.spec.ts:164 por tipar el arreglo de llamadas
   como Promise<void> y Promise<Vehiculo>. Confirma que `npm run build` excluye
   las pruebas y que el CI de la sesión 19 lo va a atrapar. Propón el arreglo
   mínimo (por ejemplo tipar como Array<() => Promise<unknown>>) y confirma que
   no cambia el comportamiento de las 226 pruebas.

2. Recorridos visuales clavados en noviembre. Revisa los scripts en
   Asesor_Técnico/Sesión_17/scripts-prueba-visual/navegador (fuera del
   repositorio). Cuenta las referencias a «2026-11» y «noviembre de 2026» en
   prueba-categorias.mjs, prueba-gastos.mjs y prueba-ingresos.mjs, y revisa si
   prueba-estilo.mjs también falla. La evidencia dice que fallan cuatro. Propón
   cómo generar los datos relativos a la fecha de hoy o congelar la fecha en el
   script, y qué implica cada opción.

3. Proveedor de publicación sin decidir. Revisa la cartilla del instructor
   (semana 11 y anexo C): pide HTTPS, Hasura solo para core-service con su
   secreto privado, secretos por entorno, revisar costos y ensayar respaldo y
   restauración, pero no nombra proveedor. Prepara una comparación de opciones
   con criterios concretos (HTTPS, compatibilidad con Neon/Hasura, manejo de
   secretos, costo, esfuerzo de configuración) y dime cuál recomiendas y por qué.
   No asumas un proveedor.

4. CI inexistente. Revisa .github/workflows: solo está
   publish-session-3-prototype.yml. Propón el pipeline de la sesión 19, que debe
   incluir `tsc --noEmit`, lint, unitarias y e2e. Indica qué falta y en qué orden
   montarlo.

5. Recorrido e2e del navegador dentro del repositorio. Hoy los recorridos viven
   fuera del repositorio (Carpeta Sesión_17). Dime qué hace falta para que uno de
   ellos entre al repositorio y corra en el CI, sin versionar capturas ni datos
   sensibles.

Reglas del encargo:
- No modifiques archivos ni hagas commits. Primero verificas y propones; yo
  decido qué se aplica.
- No inventes fechas, proveedores, resultados ni decisiones. Lo que no conste,
  dilo y márcalo como pendiente.
- Separa con claridad: (a) se arregla ya, (b) va en la sesión 19, (c) es para
  después de entregar, (d) se descarta.
- Usa lenguaje sencillo y en español, como en la documentación del proyecto.

Formato de salida:
1. Una tabla con: hallazgo, ¿se confirma?, prueba, propuesta.
2. El detalle de cada punto, con el comando o archivo:línea que lo respalda.
3. Una lista final: qué propongo aplicar ya, qué en la sesión 19, qué después y
   qué descartar.
4. Las preguntas concretas que necesitan mi decisión, una por una.
```

```text
Quiero que analicemos de lo que me propones a decidir que es realmente necesario. Lo que sea realmente necesario me haces el favor de explicarmelo mejor para que tomemos la decisión. Gracias
```

```text
Respeustas:
1. Si.
2. Esperemos hasta que el instructor nos comente.
3. También esperemos la recomendación del instructor.
Gracias
```

```text
Abramosla ya. Apenas tenga respeusta por parte del instructor te confirmo. Gracias
```

Después del arreglo de tipos, Claude Code me propuso el plan del resto de la sesión (script de tipos, prueba de que Hasura no permite lectura anónima, recorrido con Playwright, CI, matriz de pruebas y documentos) y me preguntó si hacía el commit del arreglo. Respondí:

```text
Si, si aportan realmente al proyecto. Gracias
```

Las tres preguntas eran: 1, agregar Playwright; 2, publicar en un solo servicio; 3, escoger el proveedor después de revisar juntos los precios vigentes.

## Historial de versiones

| Versión | Fecha | Cambios |
|---|---|---|
| 0.1 | 1 de diciembre de 2026 | Apertura: la revisión del otro agente, mis decisiones y el registro de mis mensajes. |
