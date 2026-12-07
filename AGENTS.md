# Instrucciones para trabajar en este repositorio

Aquí van las reglas vigentes. La historia de las decisiones (fechas, cambios de rumbo y quién decidió qué) está en `docs/contexto-proyecto.md`, y la de cada sesión, en su evidencia, listada en `docs/evidencias.md`.

## Producto

- Este repositorio es VehicleControlApp Web: una Web App responsive para escritorio y móvil. No modificar desde aquí el código del proyecto Android ni incluir sus pantallas o funciones en el diseño web; sus menciones históricas se conservan solo cuando explican decisiones previas.
- DazaDev es la empresa desarrolladora. Ivan Dario Madrid Daza es el desarrollador responsable. El trabajo es individual; Codex y Claude Code no son integrantes del equipo.
- El MVP contempla crear y clasificar vehículos; registrar ingresos, gastos y documentos; y consultar la información por vehículo. Cada cuenta tiene su propia flota; la persona titular accede a sus datos y no hay roles para compartir flotas.
- **Ingresos.** Los tipos iniciales son la cuota fija diaria del taxi y el total diario variable de inDrive en particulares habilitados para esa modalidad. Katerin puede cambiar la cuota de un taxi cuando lo decida y registrar un valor menor que la cuota, o cero, con su motivo; ese valor queda en el registro del día y no cambia la cuota configurada. Desde cuándo aplica un cambio de cuota queda para después de entregar el proyecto en el SENA; Katerin quiere seguir registrando días atrasados.
- **Ahorro para la prima del conductor.** Los $5.000 diarios del taxi son un ahorro que Katerin aparta cada día trabajado para pagar al conductor una prima a mitad y a final de año; no son su sueldo, y no se llaman «pago al conductor». En la primera versión se registran como gasto diario de su categoría, sin cálculo de ahorro acumulado, y la prima no se vuelve a registrar al pagarla. El sueldo del conductor no se registra. El campo propuesto `es_ahorro_prima` no entra en el modelo hasta crear y ejecutar su migración.
- **Gastos y categorías.** Los gastos tienen fecha, valor, descripción y categoría. Categorías iniciales: Combustible, Lavado, Mantenimiento y Repuestos (de Katerin) y «Ahorro prima conductor» (de Ivan). Se pueden agregar y renombrar; no se eliminan: una usada se desactiva para conservar los gastos, y una desactivada se puede volver a activar.
- **Documentos.** Para SOAT y tecnomecánica se registra nombre y vencimiento, y se pueden guardar antes de adjuntar un archivo. Renovar es registrar uno nuevo; el anterior queda como historial. core-service calcula el estado al consultar, con la fecha de hoy en Bogotá: vencido, por vencer (de hoy a 15 días), vigente o renovado (hay otro del mismo tipo que vence más tarde). La flota muestra como próximos vencimientos los vencidos y los que vencen en 15 días o menos, solo el más reciente de cada tipo y solo de vehículos activos. Se contempla un archivo por registro, para ver o descargar; su almacenamiento queda para una fase posterior. PDF, Word (.doc/.docx), JPG/JPEG y PNG son formatos candidatos, no una lista cerrada: no inventar límites, almacenamiento ni conservación.
- **Editar y eliminar.** Vehículos, ingresos, gastos y documentos se pueden editar según la evidencia de sesión 3. Un vehículo con registros se desactiva; sin registros se puede eliminar con confirmación. Un vehículo desactivado no recibe registros nuevos, pero sus ingresos, gastos y documentos se pueden editar y eliminar, y se puede volver a activar sin confirmación. Ingresos y gastos se eliminan definitivamente con confirmación. Al eliminar un documento también se elimina su archivo, con confirmación.
- **Acceso.** La primera versión solo tiene ingreso con correo y contraseña a una cuenta creada previamente, con los valores aprobados en la evidencia de sesión 9. El registro propio, la verificación del correo y la recuperación de contraseña están diseñados (evidencia de sesión 3) y quedan para una fase posterior, con sus reglas pendientes. La cuenta de prueba y sus cinco categorías se crean con un script SQL, y su contraseña real no se guarda en el repositorio. No inventar roles, permisos compartidos ni políticas de autenticación distintas de las aprobadas.
- **Fase posterior.** Por recomendación del instructor, quedan fuera de la primera versión el registro propio, la recuperación de contraseña, el almacenamiento de archivos, el resumen mensual y el registro automático del ahorro para la prima. No presentarlos como parte de la primera versión ni descartar las necesidades de Katerin que los originaron.

## Estado actual

- La primera versión está completa en desarrollo local (sesión 16) y la última sesión cerrada es la 21, pendientes antes de la entrega (fuera de la cartilla). La fila de cada sesión y su estado están en `docs/evidencias.md`.
- Monorepo con `apps/web-app` (React, TypeScript, Vite y Material UI) y `apps/core-service` (NestJS). La web-app solo habla con core-service, y core-service consulta Hasura Cloud (sobre Neon, con datos ficticios) con un cliente interno para el ingreso, la sesión, el perfil, los vehículos, los ingresos, los gastos, las categorías y los documentos de la cuenta con sesión. `GET /api/health` es la prueba de salud. No hay servicios para archivos.
- Nada está publicado: las comprobaciones con Neon se hicieron en desarrollo local. No afirmar que la aplicación o la autenticación están publicadas o probadas en producción.
- Sin respuesta del servidor al abrir o cargar una página, la web lleva a la página de ingreso; al guardar, el formulario conserva lo escrito. Si una página falla al dibujarse, la web muestra un aviso con «Recargar la página».
- La entrega del proyecto sería la primera semana de febrero de 2027, según nueva información del instructor; el día exacto está por definir. La recarga doble se resolvió con un margen de gracia de 10 segundos en core-service, probado también con Neon (evidencia de sesión 21). En Safari, el ícono de la pestaña no muestra el borde gris en modo oscuro: es un límite conocido, no un pendiente.
- El prototipo de la sesión 3 está congelado. Sus ajustes posteriores a la prueba del 20 de octubre de 2026 (filtro por mes, nueva categoría desde el gasto, motivo cuando el taxi difiere de la cuota y registro automático de los $5.000) son de demostración, no de un producto con persistencia. Sus rutas (sección 4 de la evidencia de sesión 3) y la pantalla «Resumen mensual» son propuestas de diseño, no arquitectura final.

## Identidad visual

- El estilo vigente es «Bitácora de ruta»: tinta, papel y amarillo de ruta, con modo claro y oscuro y contraste según WCAG. Saira es la única letra de la app.
- El amarillo de ruta solo rellena el botón principal, la línea de ruta y los marcadores; nunca es texto ni borde, y sobre él va siempre la tinta oscura.
- El ícono de la pestaña y del encabezado es un dibujo: el carro de lado sobre la línea de ruta, en un cuadro de tinta, con borde gris en modo oscuro. Las imágenes del sedán y el taxi las generó Ivan con IA, sin logos ni nombres de fabricantes. Las etiquetas de los campos van fijas encima de su casilla. En el celular, «Cerrar sesión» va solo con ícono.
- Katerin vio la app con los cambios de la sesión 17 el 30 de noviembre de 2026 y los aprobó. No presentar como revisado por Katerin lo que no se le ha mostrado.
- La parte visual puede apoyarse en la skill Modern Web Guidance, con consultas que no incluyan nombres del proyecto ni de personas. Material UI y la identidad vigente mandan cuando una guía choque con ellas.

## Fuentes y precisión

- Separar hechos reportados, observaciones de Katerin, decisiones confirmadas, hipótesis y propuestas. No presentar hipótesis de ahorro de tiempo como resultados medidos.
- No inventar usuarios, integrantes, resultados de pruebas ni decisiones técnicas. Antes de añadir datos que dependan de la experiencia de Katerin o de una decisión del responsable del producto, pedir confirmación o marcarlos como pendientes.
- Cuando no haya una fecha acordada para un pendiente, escribir «Por definir». No asignar fechas supuestas.
- Mantener separadas las observaciones de Katerin y de Jean Carlos sobre Android. Jean Carlos no utilizará la aplicación web.
- Fechas de Katerin que no se combinan ni se cambian: validó el flujo el 28 de septiembre de 2026 y ese mismo día, en un caso distinto, buscó y encontró el SOAT; pidió adjuntos el 2 de octubre; revisó Android el 8 de octubre; respondió la consulta de requerimientos el 12 de octubre; y probó el prototipo web el 20 de octubre, donde la identidad visual le pareció adecuada. Le gusta el flujo inicial y está abierta a cambiarlo con nueva evidencia; la revisión del 20 de octubre no aprueba de forma definitiva pantallas, reglas, ingreso ni arquitectura.
- La segunda prueba del prototipo web con Katerin no se realizó («Por definir»): no atribuirle resultados. La verificación móvil de la evidencia de sesión 3 fue en emulación de navegador a 360 × 800 px, no en un dispositivo real.
- Para cada tema, usar la evidencia de su sesión (índice en `docs/evidencias.md`). Si dos evidencias difieren, respetar las fechas y aclarar el cambio posterior, sin borrar la historia. `docs/evidencia-sesion-1.md` es el registro histórico de la semana 1, y las tablas y campos de la evidencia de sesión 4 son un diseño previo a la programación.

## Código

- Por indicación del instructor: npm workspaces, React con TypeScript, Vite y Material UI en `apps/web-app`, y NestJS en `apps/core-service`. Se ejecuta con Node 24 LTS (`.node-version`) y npm 12. npm 12 bloquea los scripts de instalación de las dependencias: si una nueva los trae, decidir en `allowScripts` de `package.json` si se permiten. El prototipo de la sesión 3 conserva Node 22 y su propio npm y `package-lock.json` para el flujo de GitHub Pages.
- Usar la versión estable recomendada de cada herramienta (la etiqueta `latest` de npm o la LTS de Node), aunque la clase muestre otra. Comprobar que funciona antes de adoptarla y registrar el cambio en la evidencia.
- No crear tablas, permisos, migraciones, servicios, pantallas del MVP ni acceso, ni adelantar actividades, sin solicitud expresa. Los cambios del esquema van en migraciones nuevas en `infra/hasura/migrations/default/`; `docs/evidencia-sesion-4/modelo-inicial.sql` se conserva como parte de esa evidencia.
- No guardar en el repositorio cadenas de conexión, secretos ni otras credenciales. Los `.env` no se versionan; solo `.env.example`, sin secretos. El secreto de Hasura solo vive en `apps/core-service/.env`, nunca en la web-app ni en variables `VITE_`.
- La guía visual (`apps/web-app/guia-visual.html`) es solo para desarrollo: usa datos ficticios y no entra en la compilación.
- Antes de cambiar código, revisar la estructura y las convenciones existentes y seguirlas. Proponer cambios de arquitectura solo cuando hagan falta y estén dentro del alcance.
- Código sencillo y legible: nombres claros, responsabilidades acotadas, sin duplicación, abstracciones innecesarias ni dependencias sin justificación. No agregar herramientas, dependencias, carpetas `hooks/`, archivos barrel ni patrones de arquitectura por costumbre.
- Comentarios solo para explicar por qué existe una decisión, una regla o una excepción difícil de deducir, en lenguaje sencillo y al día.
- Validar los datos en los límites de entrada y manejar los errores con claridad. No incluir contraseñas, credenciales, archivos privados ni datos sensibles en el código, los mensajes de error o los registros.
- En pantallas y formularios: etiquetas comprensibles, navegación por teclado, foco visible, contraste suficiente, uso desde distintos tamaños y mensajes claros de carga, éxito, vacío y error.
- No presentar una función como terminada ni una comprobación como realizada si no se implementó o verificó; explicar cualquier límite pendiente.
- No modificar el prototipo ni el CSS para obtener o mejorar una captura. Si una captura revela un problema de layout, reportarlo antes de tocar el código.
- Para trabajar más rápido: al revisar o cambiar código, no buscar en `docs/` ni en `prototipo-web-sesion-3/` salvo que el tema sea ese, no abrir capturas y leer de un documento largo solo la sección necesaria. La comprobación rápida después de cada cambio es `npm run check`; la compilación y las e2e, cuando el cambio lo pide y antes de un commit.

## Orden y peso del repositorio

- El código del producto va en `apps/<app>`. El prototipo de la sesión 3 queda aparte, con su propio npm.
- El repositorio se mantiene ligero. Las capturas se guardan en el formato y el tamaño en que se usan; los originales a mayor resolución no se versionan. Las capturas nuevas van en WebP a 2× (calidad 82); las anteriores se quedan en PNG.
- Antes de crear una carpeta o un archivo, comprobar si cabe en uno que ya existe. Una carpeta con un solo archivo se evita, salvo que tenga un motivo claro. Las carpetas que pide la cartilla del instructor se conservan aunque tengan un solo archivo.
- Lo que comparten varios dominios no vive dentro de uno de ellos: va a `components/` o a `utils/`.
- Las carpetas técnicas van en inglés (`components/`, `features/`, `utils/`…) y las de dominio en español, como los archivos nuevos. Los nombres existentes no se cambian por gusto, porque cada renombrado toca todos los imports.
- No se versionan artefactos locales: dependencias, compilados, archivos del sistema ni configuración de herramientas atada a una máquina.
- Lo que no se usa se retira con evidencia: archivos sin importadores, documentación que ya no describe el proyecto, configuración muerta. Se avisa antes y se conserva lo que sostenga una entrega ya hecha.
- Cada cosa tiene un lugar. En el repositorio, que es público: el código, las migraciones y la documentación en Markdown con sus capturas. En `Asesor_Técnico`: los PDF, los planes, las maquetas, los scripts de prueba visual y los materiales del instructor. Los secretos, solo en los `.env` locales.
- `Asesor_Técnico` no está en GitHub: su copia de seguridad es Time Machine y su disco debe seguir incluido en ella.
- Cada sesión cierra con el repositorio igual o más ordenado que como lo encontró.

## Git

- No hacer commits ni push salvo que Ivan lo solicite.
- Prefijos de los mensajes: `docs`, `feat`, `fix` y `chore`. No reescribir los commits anteriores para unificarlos.
- Durante una sesión, un commit por cambio terminado y probado, con el código y su nota de la evidencia juntos, con el prefijo de lo que cambió (`feat`, `fix` o `chore`); sin commits solo para registrar el avance. Al cerrar, un solo commit `docs` con la evidencia completa y los documentos que cambiaron. Los cambios de orden de una misma revisión van en un solo `chore`. Si trabajan dos herramientas a la vez, solo una hace los commits. El push, cuando Ivan lo pida, de preferencia al final del día o al cerrar la sesión.
- Al hacer el commit de un cierre o de una entrega, crear una etiqueta anotada con la sesión y la versión del documento (por ejemplo `sesion-4-v0.1`), solo cuando Ivan lo pida.
- La rama `main` está protegida en GitHub: no se borra ni se sobrescribe su historial. No quitar esa protección ni forzar un push.
- Para terminar un día de trabajo, seguir el procedimiento de `.claude/skills/cerrar-dia/SKILL.md`.

## Documentación y evidencias

- Documentación en español, con lenguaje sencillo, claro y natural, también en los textos de interfaz, los mensajes y los comentarios. Explicar una sola vez, en palabras sencillas, cada término técnico que haga falta. No cambiar el texto exacto de los prompts, los comandos, los resultados, los mensajes de las herramientas o de la aplicación ni las palabras textuales de Katerin o del instructor.
- Primera persona cuando el texto exprese la voz, las decisiones o el trabajo de Ivan, incluido el hecho a su pedido, indicando qué redactó o ejecutó una herramienta de IA. En la interfaz, hablar directamente con la usuaria. En historias de usuario, criterios BDD, tablas y especificaciones, conservar la estructura que facilite la comprensión.
- En criterios BDD, cada escenario completo con **Dado**, **Cuando** y **Entonces**; las notas pendientes, reglas y criterios de calidad van fuera de los escenarios.
- El README es la puerta de entrada: qué es el proyecto, su estado en un párrafo, cómo ejecutarlo y los enlaces a la documentación. No se le agregan secciones. Cómo trabajar en el proyecto va en `docs/guia-desarrollo.md`; las rutas y contratos de core-service, en `docs/api-core-service.md`; el índice de evidencias, en `docs/evidencias.md`; las decisiones con su fecha, en `docs/contexto-proyecto.md`.
- Sincronizar README, contexto y evidencias cuando cambien decisiones confirmadas. Si cambia cómo se ejecuta o se prueba el proyecto, o lo que responde core-service, actualizar la guía de desarrollo o la API.
- AGENTS.md guarda solo reglas estables: sin historia de decisiones, métricas, hashes de commit ni rutas absolutas.
- Cada evidencia nueva va en `docs/evidencia-sesion-N-tema.md`, y sus recursos en `docs/evidencia-sesion-N/` (las capturas, en `capturas/`). Las anteriores conservan su nombre y ruta, porque los PDF entregados enlazan a ellas. Fuera del repositorio, cada sesión tiene su carpeta en `Asesor_Técnico/Sesión_N`, con los materiales del instructor y el PDF; en la raíz de `Asesor_Técnico` solo va lo que abarca varias sesiones.
- Las sesiones se numeran en el orden en que trabaja Ivan y su número no se cambia. Cada una suma su fila en `docs/evidencias.md`, con la semana de la cartilla o «Fuera de la cartilla». El instructor no pide entregas desde el 17 de noviembre de 2026: una sesión se cierra en la fecha que decide Ivan («Por definir» mientras tanto), con estado «Cerrada (versión 1.0)», y si el instructor la revisa en una asesoría también se anota esa fecha. No presentar como entregado lo que el instructor no recibió.
- Las evidencias anteriores son registros históricos: no se reescriben para hacerlas parecer contemporáneas; si un pendiente antiguo se resolvió, se añade una nota o referencia. Se conservan las capturas antiguas no referenciadas. Las evidencias tienen versión y fecha en el encabezado e historial de versiones al final: 0.x para borradores, 1.0 para el cierre o la entrega.
- Durante una sesión se anota en cada cambio, de inmediato, el texto exacto de los mensajes de Ivan y una fila en el registro de trabajo con los resultados reales de las comprobaciones. La redacción completa de cada prompt (sus siete elementos: rol, objetivo, contexto, datos o archivos, restricciones, formato de salida y criterios de aceptación; el texto exacto; las comprobaciones) se hace al cerrar la sesión, o antes si Ivan lo pide, a partir de esas notas, sin inventar lo que no quedó anotado.
- Por defecto, cada cambio lleva dos capturas del resultado: a 1280 px en modo claro y a 360 px en modo oscuro. Las maquetas llevan las que necesiten las opciones que Ivan compara.
- El Markdown es la fuente de verdad; el PDF es un derivado para el cierre, no se versiona y va en la ruta que indique Ivan. Las fichas de pantalla conservan objetivo, usuario/HU, acción principal, regreso y capturas. Compactar una evidencia no puede reducir el mapa de pantallas ni la cobertura de historias.
- Para cerrar una sesión, seguir el procedimiento de `.claude/skills/cerrar-sesion/SKILL.md` (Claude Code lo usa como skill; Codex lo lee como documento).
