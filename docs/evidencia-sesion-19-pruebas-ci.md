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
| 1 dic 2026 | Script `typecheck` en core-service y en la raíz, sumado a `npm run check`. Prueba nueva `src/hasura/metadata.spec.ts`: lee `infra/hasura/metadata/metadata.json` y falla si alguna tabla da permisos a un rol, porque la cartilla pide que Hasura no permita lectura anónima. Vigila el archivo del repositorio, no la configuración del proyecto en Hasura Cloud | `npm run check`: código de salida 0, 227 de 227, en unos 3 s. Comprobación de que detecta un permiso: con un `select_permissions` agregado un momento a la metadata, la prueba falló y señaló `.metadata.sources[0].tables[5].select_permissions`; la metadata se restauró con `git checkout` | `package.json`, `apps/core-service/package.json`, `apps/core-service/src/hasura/metadata.spec.ts`, `README.md`, `docs/guia-desarrollo.md` |
| 1 dic 2026 | Recorrido del navegador con Playwright (`@playwright/test` 1.65.1, la etiqueta `latest`, sin scripts de instalación bloqueados por npm 12): `apps/web-app/playwright.config.ts`, `e2e/hasura-falso.ts` (Hasura falso con el simulado de core-service y una contraseña nueva en cada corrida), `e2e/recorrido.spec.ts` (ingresar, recargar, registrar el ingreso del día) y `e2e/tsconfig.json` para sus tipos. Script `test:navegador`; `test-results/` y `playwright-report/` en `.gitignore`. Para correrlo, Claude Code detuvo mis servidores de desarrollo (vite, core-service y su `nest start --watch`), que ocupaban los puertos, sin cerrar las terminales | «1 passed (8.1s)». Comprobación de que detecta un fallo: con la renovación rota un momento en el Hasura simulado, falló en la línea 19, al recargar, porque no apareció «Mis vehículos»; el archivo se restauró con `git checkout`. `npm run typecheck` revisa también el recorrido; sin su `tsconfig.json`, la regla `erasableSyntaxOnly` de la web rechazaba las clases de core-service que importa | `apps/web-app/`, `package.json`, `package-lock.json`, `.gitignore` |
| 1 dic 2026 | Revisión automática en `.github/workflows/revision.yml`: en cada push a `main` y en cada pull request, con Node de `.node-version` y npm 12, corre `npm ci`, lint, tipos, unitarias, e2e de core-service, compilación y el recorrido; si el recorrido falla, guarda su captura y su rastro 7 días. Versiones de las acciones consultadas en GitHub: `checkout` v7, `setup-node` v7, `upload-artifact` v7 | Los mismos pasos en local, en orden, con Node 24.22.2: `npm ci` (7 s), lint, tipos, unitarias (227), e2e (71) y compilación con código 0; el recorrido pasó después de detener el `nest start --watch` que volvía a ocupar el puerto 3000. En GitHub todavía no ha corrido: falta el push | `.github/workflows/revision.yml`, `docs/guia-desarrollo.md`, `README.md` |


## 2. Matriz de pruebas

El paso 1 de la semana 10 pide una matriz de pruebas desde las historias, las reglas y los riesgos. Cada fila dice qué se protege y qué prueba falla si se rompe. «Unitarias» y «e2e» son las de core-service (`npm test` y `npm run test:e2e`, con el Hasura simulado); «Navegador» es el recorrido con Playwright.

| Qué se protege | Por qué importa | Prueba |
|---|---|---|
| Ingresar con correo y contraseña; el mismo mensaje para un correo inexistente, una contraseña equivocada o una cuenta desactivada; 429 al sexto intento en un minuto | Que nadie adivine cuentas ni pruebe contraseñas sin límite | e2e: `acceso.e2e-spec.ts` |
| La sesión: renovar, reutilizar una renovación (cierra ese ingreso), el límite de 30 días, cerrar sesión y el 403 desde otro sitio | Que una sesión robada o vieja no sirva | e2e: `acceso.e2e-spec.ts`; unitarias: `sesion.service.spec.ts` |
| Recargar la página sin volver a pedir la contraseña | Lo que Katerin hace todos los días | Navegador: `recorrido.spec.ts` |
| Un token de acceso vencido o alterado responde 401 | La cartilla: «tokens vencidos» | e2e: `acceso.e2e-spec.ts` |
| Cada cuenta ve solo lo suyo: vehículos, ingresos, gastos, categorías y documentos de otra cuenta responden 404 y no cambian | La cartilla: «un recurso ajeno … confirma rechazo» | e2e: `vehiculos.e2e-spec.ts` y `acceso.e2e-spec.ts` |
| Un id mal escrito responde 400 sin consultar Hasura; un campo de más responde 400 con «Este campo no está permitido.» | La cartilla: «cambios de id» y «body con campos extra» | Unitarias: `vehiculos.spec.ts`; e2e: `vehiculos.e2e-spec.ts` |
| Hasura con error, caído o lento responde 503, sin el secreto ni la dirección de Hasura | La cartilla: «errores/timeout de Hasura» | Unitarias: `hasura.service.spec.ts` |
| Hasura sin permisos para ningún rol en la metadata del repositorio | La cartilla: «Hasura no permite lectura anónima» | Unitarias: `metadata.spec.ts` |
| Vehículos: placa única por cuenta, datos según el tipo, con ingresos no cambia de tipo, con registros se desactiva en lugar de eliminarse | Reglas de la evidencia de sesión 3 | Unitarias: `vehiculos.spec.ts`; e2e: `vehiculos.e2e-spec.ts` |
| Ingresos: uno por vehículo y fecha, motivo si el taxi difiere de la cuota, inDrive solo en particulares habilitados, sin fechas futuras | Reglas de Katerin y de la sesión 13 | Unitarias: `ingresos.service.spec.ts`; e2e; navegador |
| Gastos y categorías: categoría de la cuenta y activa, una categoría usada se desactiva y no se elimina | Reglas de la sesión 15 | Unitarias: `gastos.service.spec.ts` y `categorias.service.spec.ts`; e2e |
| Documentos: estado calculado con la fecha de Bogotá y próximos vencimientos de la flota | Reglas de la sesión 16 | Unitarias: `documentos.service.spec.ts`; e2e |
| Dos acciones a la vez no rompen las reglas (vehículo desactivado, tipo, eliminar) | Semana 8 | e2e con carreras simuladas; PostgreSQL con dos transacciones reales ([sesión 18](evidencia-sesion-18-concurrencia.md)) |
| Los tipos de core-service y del recorrido, la compilación y todo lo anterior en cada cambio | La cartilla: «Tipos, build y pruebas pasan en CI» | Revisión automática: `.github/workflows/revision.yml` |

**Lo que no cubre ninguna prueba automática:** la configuración del proyecto en Hasura Cloud y en Neon (se comprueba a mano, como en la sesión 18), la parte visual (los recorridos de Chrome de la sesión 17, fuera del repositorio, con sus fechas fijas aplazadas) y la app publicada, que todavía no existe.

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

Después de Playwright, el CI y la matriz, Claude Code me preguntó si hacía los commits y el push, para que la revisión corriera por primera vez en GitHub. Respondí:

```text
Si, por favor. Gracias
```

Las tres preguntas eran: 1, agregar Playwright; 2, publicar en un solo servicio; 3, escoger el proveedor después de revisar juntos los precios vigentes.

## Historial de versiones

| Versión | Fecha | Cambios |
|---|---|---|
| 0.1 | 1 de diciembre de 2026 | Apertura: la revisión del otro agente, mis decisiones y el registro de mis mensajes. |
