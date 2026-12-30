# Instrucciones para trabajar en este repositorio

Aquí van solo las reglas vigentes. La historia de las decisiones y las fechas están en `docs/contexto-proyecto.md`; el trabajo de cada sesión, en su evidencia, fuera del repositorio (`Asesor_Técnico/Evidencias/`).

## Producto

- Control Vehicular (antes VehicleControlApp Web) es una Web App responsive para escritorio y móvil. Desde aquí no se modifica el proyecto Android ni se incluyen sus pantallas o funciones.
- DazaDev es la empresa desarrolladora e Ivan Dario Madrid Daza, el desarrollador responsable. El trabajo es individual; las herramientas de IA no son integrantes del equipo.
- **Cuentas.** Cada cuenta tiene su propia flota y su titular solo ve sus datos. No hay roles ni flotas compartidas.
- **Ingresos.** Son la cuota fija diaria del taxi y el total diario variable de inDrive en particulares habilitados. Katerin puede cambiar la cuota cuando quiera, y registrar un valor menor o cero con su motivo: queda en ese día y no cambia la cuota configurada. También registra días atrasados. Desde cuándo aplica un cambio de cuota se decide después de la entrega al SENA.
- **Ahorro para la prima del conductor.** Los $5.000 de cada día trabajado del taxi son un ahorro de Katerin para la prima de mitad y final de año. No son el sueldo del conductor, que no se registra, ni se llaman «pago al conductor». Son un gasto diario de su categoría, y la prima no se vuelve a registrar al pagarla. La ficha del taxi muestra el total ahorrado del semestre (enero a junio y julio a diciembre), que empieza en cero en cada uno, y el del anterior. core-service lo crea con cada ingreso del taxi de $5.000 o más, aunque no se complete la cuota; el ingreso conserva su valor completo. Ese gasto se cambia solo desde su ingreso (reglas en `docs/api-core-service.md`).
- **Gastos y categorías.** Un gasto tiene fecha, valor, descripción y categoría. Categorías iniciales: Combustible, Lavado, Mantenimiento, Repuestos y «Ahorro prima conductor». Se agregan, renombran, desactivan y vuelven a activar; no se eliminan.
- **Documentos.** SOAT y tecnomecánica, con nombre y vencimiento. Renovar es registrar uno nuevo; el anterior queda como historial. core-service calcula el estado con la fecha de hoy en Bogotá: vencido, por vencer (de hoy a 15 días), vigente o renovado (hay otro del mismo tipo que vence más tarde). La flota muestra los vencidos y por vencer, solo el más reciente de cada tipo y de vehículos activos.
- **Editar y eliminar.** Un vehículo con registros se desactiva; sin registros se puede eliminar. Desactivado no recibe registros nuevos, pero los que tiene se editan y eliminan, y se vuelve a activar sin confirmación. Ingresos, gastos y documentos se eliminan definitivamente, con confirmación; con un documento se elimina también su archivo.
- **Acceso.** Solo ingreso con correo y contraseña a una cuenta creada antes con un script SQL. No inventar roles, permisos ni políticas de autenticación distintas de las aprobadas (evidencia de sesión 9).
- **Fase posterior.** Quedan fuera de la primera versión, sin descartarse, el registro propio, la recuperación de contraseña, los archivos y el resumen mensual. Se contempla un archivo por documento; no inventar formatos, límites, almacenamiento ni conservación.

## Estado actual

- La primera versión está completa y publicada: la web en Vercel y core-service en Railway, con una base de Neon y un Hasura Cloud de producción, aparte de los de desarrollo. **Cada push a `main` publica**: comprobar antes de subir. Cómo se publica y se recupera está en `docs/guia-desarrollo.md`.
- Monorepo con `apps/web-app` (React, TypeScript, Vite y Material UI) y `apps/core-service` (NestJS). La web solo habla con core-service, y core-service consulta Hasura.
- Sin respuesta del servidor al cargar una página, la web insiste sola hasta 30 segundos sin salir de ella; si no responde, lleva al ingreso con «Reintentar» y sin el formulario. Guardar nunca se repite solo: el formulario conserva lo escrito.
- La entrega sería la primera o la segunda semana de febrero de 2027: es tentativa, y el SENA no ha confirmado el día.
- El prototipo de la sesión 3 ya no está en el repositorio. Fue una demostración, no arquitectura.

## Identidad visual

- El estilo es «Bitácora de ruta»: tinta, papel y amarillo de ruta, con modo claro y oscuro y contraste según WCAG. Saira es la única letra.
- El amarillo de ruta solo rellena el botón principal, la línea de ruta y los marcadores; nunca es texto ni borde, y sobre él va siempre la tinta oscura.
- El ícono es un dibujo: el carro de lado sobre la línea de ruta, en un cuadro de tinta, con borde gris en modo oscuro. La vista previa del enlace y la app instalada en el computador llevan la placa «CVH 001»; la instalada en Android, el carrito de carga sobre la tinta. Las imágenes de vehículos van sin logos ni nombres de fabricantes.
- Las etiquetas van fijas encima de su casilla. En el celular, «Cerrar sesión» va solo con ícono.
- Las aprobaciones de Katerin están en `docs/contexto-proyecto.md`. No presentar como visto o aprobado por Katerin lo que no conste ahí o en una evidencia.
- **Cambios visuales.** Seguir `.claude/skills/cambio-visual/SKILL.md`: qué skill usar, la maqueta y las comprobaciones.
- **Skills de diseño.** Modern Web Guidance (con consultas sin nombres del proyecto ni de personas), `impeccable`, `mobile-native`, `break-ui` y `fix-layout-shift`, solo en el equipo de Ivan: sin hook, sin telemetría y sin archivos en el repositorio. Sus propuestas van a una maqueta fuera del repositorio, aunque choquen con Material UI o la identidad, e Ivan decide; mientras tanto rige lo aprobado. Lo que toque la letra, la paleta, la regla del amarillo o el ícono se marca «cambio de identidad» y se muestra junto a cómo se ve hoy. Ajustes medidos, no rediseños, salvo que Ivan los pida.

## Fuentes y precisión

- Separar hechos reportados, observaciones de Katerin, decisiones confirmadas, hipótesis y propuestas. Un ahorro de tiempo supuesto no es un resultado medido.
- No inventar usuarios, integrantes, resultados, usos, aprobaciones ni decisiones. Lo que dependa de Katerin o de Ivan se pregunta o se marca como pendiente; sin fecha acordada, «Por definir».
- Cada contacto con Katerin tiene su fecha y no se combina con otro (lista en `docs/contexto-proyecto.md`, sección 6). La segunda prueba del prototipo no se realizó. La verificación móvil de la sesión 3 fue en emulación, no en un teléfono.
- Jean Carlos solo opinó sobre Android y no usará la web: no mezclar sus observaciones con las de Katerin.
- Para cada tema, usar la evidencia de su sesión. Si dos difieren, respetar las fechas y aclarar el cambio posterior.

## Código

- npm workspaces, React con TypeScript, Vite y Material UI, y NestJS, por indicación del instructor. Node 24 LTS (`.node-version`) y npm 12, que bloquea los scripts de instalación: si una dependencia los trae, decidir en `allowScripts` de `package.json`.
- Usar la versión estable recomendada de cada herramienta, aunque la clase muestre otra; comprobarla y registrar el cambio en la evidencia.
- No crear tablas, permisos, migraciones, servicios, pantallas ni acceso, ni adelantar actividades, sin solicitud expresa. Los cambios del esquema van en migraciones nuevas en `infra/hasura/migrations/default/`.
- No guardar en el repositorio credenciales, secretos ni cadenas de conexión; solo `.env.example`, sin secretos. El secreto de Hasura solo vive en `apps/core-service/.env` y en las variables de Railway; nunca en la web ni en variables `VITE_`.
- Antes de cambiar código, revisar las convenciones existentes y seguirlas. Proponer cambios de arquitectura solo si hacen falta.
- Código sencillo: nombres claros, responsabilidades acotadas, sin duplicación ni abstracciones innecesarias. No agregar dependencias, herramientas, carpetas `hooks/`, archivos barrel ni patrones por costumbre.
- Comentarios solo para explicar por qué existe una decisión, una regla o una excepción, en lenguaje sencillo y al día.
- Validar los datos en los límites de entrada. Sin contraseñas, credenciales ni datos sensibles en el código, los errores o los registros.
- En pantallas y formularios: etiquetas claras, teclado, foco visible, contraste, distintos tamaños y mensajes de carga, éxito, vacío y error.
- No presentar como terminado o comprobado lo que no se implementó o verificó; explicar los límites.
- No modificar el CSS para mejorar una captura: si revela un problema, reportarlo antes.
- La guía visual (`apps/web-app/guia-visual.html`) es solo para desarrollo, con datos ficticios.
- Comprobación rápida después de cada cambio: `npm run check`. La compilación, las e2e y el recorrido del navegador, cuando el cambio lo pide y antes de un commit.
- Para ir más rápido, no buscar en `docs/` ni en las evidencias salvo que el tema sea ese, no abrir capturas y leer solo la sección necesaria.

## Orden y peso del repositorio

- El código va en `apps/<app>`. Las carpetas técnicas van en inglés y las de dominio, en español, como los archivos nuevos. Lo que comparten varios dominios va en `components/` o `utils/`. No renombrar por gusto.
- Antes de crear un archivo o una carpeta, comprobar si cabe en uno que ya existe. Se evitan las carpetas con un solo archivo, salvo las que pide la cartilla.
- No se versionan dependencias, compilados, archivos del sistema ni configuración de una máquina. Lo que no se usa se retira con evidencia y avisando antes; se conserva lo que sostenga una entrega.
- En el repositorio, que es público: código, migraciones y la documentación del producto. En `Asesor_Técnico`, que solo tiene copia en Time Machine y debe seguir incluido en ella: evidencias, PDF, planes, maquetas, scripts de prueba visual y materiales del instructor. Los secretos, solo en los `.env` locales.
- Cada sesión cierra con el repositorio igual o más ordenado.

## Git

- No hacer commits, push ni etiquetas salvo que Ivan lo pida.
- Prefijos `docs`, `feat`, `fix` y `chore`. Un commit por cambio terminado y probado. Debe entenderse solo, porque el instructor revisa los commits: en el cuerpo, en pocas líneas, qué cambió, por qué y cómo se probó, sin datos privados; sin commits solo para registrar el avance. Los cambios de orden de una revisión van en un solo `chore`, y los documentos del cierre, en un solo `docs`. Con dos herramientas a la vez, solo una hace commits.
- `main` está protegida: no quitar la protección, forzar un push ni reescribir el historial.
- Después de cualquier push, comprobar la revisión automática y la publicación (paso 4 de `.claude/skills/cerrar-dia/SKILL.md`). Para terminar el día, seguir esa skill completa.

## Documentación y evidencias

- En español, con lenguaje sencillo y natural, también en la interfaz, los mensajes y los comentarios. Explicar una vez cada término técnico. No cambiar el texto exacto de prompts, comandos, resultados o mensajes, ni las palabras textuales de Katerin o del instructor.
- Primera persona para la voz y las decisiones de Ivan, indicando qué hizo una herramienta de IA. En la interfaz, hablar directamente con la usuaria. En criterios BDD, cada escenario con **Dado**, **Cuando** y **Entonces**.
- Cada documento tiene su papel: `README.md`, la entrada, sin secciones nuevas; `docs/guia-desarrollo.md`, cómo trabajar; `docs/api-core-service.md`, rutas y contratos; `docs/contexto-proyecto.md`, las decisiones con fecha. Se ponen al día cuando cambia lo que describen. AGENTS.md guarda solo reglas: sin historia, aprobaciones, métricas, hashes ni rutas absolutas.
- **Las evidencias no van en el repositorio.** Están en `Asesor_Técnico/Evidencias/`, con su índice, `evidencias.md`. Cada una es `evidencia-sesion-N-tema.md`, con sus recursos en `evidencia-sesion-N/`. Lleva versión, fecha e historial: 0.x en borrador y 1.0 al cerrar. No enlazarlas desde el repositorio.
- **Durante una sesión**, anotar en su evidencia, en cada cambio y de inmediato, el texto exacto de los mensajes de Ivan y una fila en el registro de trabajo con los resultados reales. Por defecto, dos capturas del resultado en WebP a 2× (calidad 82): a 1280 px en claro y a 360 px en oscuro.
- Las sesiones se numeran en el orden en que trabaja Ivan y no se renumeran. Las evidencias anteriores son registros históricos: no se reescriben; si un pendiente se resolvió, se agrega una nota.
- El instructor no pide entregas desde el 17 de noviembre de 2026: Ivan decide la fecha de cierre. No presentar como entregado lo que el instructor no recibió.
- Para cerrar una sesión, seguir `.claude/skills/cerrar-sesion/SKILL.md` (Codex la lee como documento).
