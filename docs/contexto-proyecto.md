# Contexto del proyecto VehicleControlApp Web

**Estado del contexto:** 28 de noviembre de 2026
**Actividad actual:** el 28 de noviembre de 2026 cerré, en su versión 1.0, la sesión 15, categorías y gastos; la 16 trae los documentos. El 27 de noviembre de 2026 cerré, en su versión 1.0, la sesión 11, identidad visual y pantalla de ingreso; la sesión 12, registro y consulta de ingresos por vehículo; la sesión 13, ingresos completos, y la sesión 14, el estilo «Bitácora de ruta». Ese día decidí completar la primera versión antes de la semana 8 de la cartilla. Después de ver con Katerin la maqueta del estilo «Bitácora de ruta», lo implementé en la sesión 14; la 15 trae las categorías y los gastos, y la 16, los documentos. La sesión 10, el CRUD de vehículos según la semana 7 de la cartilla, la cerré el 25 de noviembre de 2026 en su versión 1.0. La sesión 9, el ingreso con correo y contraseña según la semana 6, la cerré el 23 de noviembre de 2026 en su versión 1.0. La sesión 8, base visual de la web-app con la identidad de Android, la cerré el 22 de noviembre de 2026 en su versión 1.0. Desde el 17 de noviembre de 2026 el instructor no pide entregas: el avance se revisa en las asesorías de clase, y decidí seguir documentando cada sesión igual.
**Modalidad de trabajo:** individual.

## 1. Ficha del proyecto

| Campo | Descripción |
|---|---|
| Producto | VehicleControlApp Web, versión web de VehicleControlApp con repositorio propio. |
| Empresa desarrolladora | DazaDev. |
| Desarrollador responsable | Ivan Dario Madrid Daza. |
| Usuaria inicial | Katerin, propietaria y administradora de una pequeña flota. |
| Situación actual | El control de ingresos, gastos y datos de documentos de vehículos se lleva manualmente en un cuaderno. |
| Objetivo principal | Pasar el control de vehículos de la flota —actualmente llevado manualmente en una libreta— a un sistema de software web. La solución contempla taxis y el control de ingresos diarios generados mediante inDrive. |
| Alcance del primer flujo | Crear y clasificar vehículos como taxi o particular, registrar ingresos y gastos, registrar documentos y consultar la información por vehículo. |
| Modalidad | Trabajo individual; no se registran integrantes adicionales. |

## 2. Evidencia, observaciones e hipótesis

| Fecha | Tipo | Contenido | Alcance y límite |
|---|---|---|---|
| 28 sep 2026 | Validación inicial del flujo reportada por DazaDev | Katerin revisó la secuencia web de cuatro capacidades, comentó que inicialmente le gusta y que está abierta a modificarla si hace falta más adelante. | La revisó antes de definir el login y la carga de archivos; esos elementos no fueron parte de esta validación. No es una aprobación definitiva de pantallas, reglas o arquitectura. |
| 28 sep 2026 | Caso de consulta del SOAT reportado por DazaDev | Katerin buscó en otras páginas la fecha de vencimiento del SOAT de un vehículo y encontró el documento original. Los registros de la flota se llevan manualmente en un cuaderno. | Confirma que salió a otra página y encontró el soporte. La necesidad es poder consultar el original desde la app. |
| 2 oct 2026 | Retroalimentación de Katerin documentada por DazaDev | Katerin pidió que se pueda cargar el documento correspondiente al registro para visualizarlo o descargarlo después. | La retroalimentación concreta la necesidad de adjuntar y acceder al archivo desde el registro. |
| 8 oct 2026 | Conversación de validación reportada por DazaDev | Katerin, propietaria y administradora de la flota, indicó que considera adecuado el proceso actual. Revisó lo realizado en la app Android y manifestó que le gustó el trabajo hasta ese momento. | No se hicieron preguntas formales en esta conversación. La validación corresponde al proceso actual y al estado de Android, no a una aprobación del login o de todas las funciones web. |
| 12 oct 2026 | Consulta breve de requerimientos realizada por Ivan | Katerin respondió preguntas sobre el proceso web, los ingresos de taxi e inDrive, gastos y categorías, documentos de vehículos y la información a consultar. | Los acuerdos se resumen en el alcance web y se detallan en la [evidencia de sesión 2](evidencia-sesion-2-requerimientos-backlog.md). No se debe atribuir esta consulta a la conversación del 8 de octubre. |
| 16 oct 2026 | Decisiones de diseño acordadas con Ivan | Se definió el modelo de cuentas independientes, el registro propio, el ingreso con correo y contraseña, la recuperación por correo y reglas de edición y eliminación para el MVP. | Son decisiones para diseñar el flujo; la autenticación y las funciones web no están implementadas. Se documentan en la [evidencia de sesión 3](evidencia-sesion-3-diseno-pantallas.md). |
| 18 oct 2026 | Alcance responsive y publicación documentados por Ivan | Se confirmó que el producto de este repositorio es una Web App para escritorio y móvil; la vista móvil es responsive y no se desarrollará una aplicación nativa. Se publicó el prototipo de sesión 3 en GitHub Pages. | La publicación permite revisar el prototipo; en esa fecha no significaba que las funciones estuvieran implementadas en el producto ni que Katerin ya lo hubiera probado. |
| 20 oct 2026 | Prueba del prototipo con Katerin | Katerin recorrió el prototipo publicado y revisó sus hojas de cálculo actuales. Validó el flujo general, revisó la identidad visual y propuso ajustes: estimado mensual, filtro por mes, creación de categoría desde el formulario de gasto y pago al conductor. | Los resultados y ajustes están en la [evidencia de sesión 3](evidencia-sesion-3-diseno-pantallas.md), §9. La prueba no implementa persistencia, autenticación ni subida real de archivos. |
| 26 oct 2026 | Decisiones de modelo de datos tomadas por Ivan | Una sola tabla de ingresos con tipo taxi o inDrive; un ingreso por vehículo y fecha; placa única por cuenta; categorías propias de cada cuenta, con las cuatro iniciales al crearla y «Conductor» con el primer pago; el pago al conductor se conecta con su ingreso y su gasto se elimina si ese día no se pagó. | Son decisiones de diseño, no de Katerin, y no están implementadas. Se detallan en la [evidencia de sesiones 4 y 5](evidencia-sesion-4-modelo-datos-servicios.md). |
| 27 oct 2026 | Retroalimentación del instructor técnico sobre la evidencia de sesión 3 | Destacó la coherencia de los mockups y el valor de la prueba con Katerin. Recomendó reducir el alcance de implementación: priorizar vehículos, ingresos, gastos, categorías, registro de SOAT y tecnomecánica y consulta por vehículo, y dejar para una fase posterior la autenticación completa, la recuperación de contraseña, el almacenamiento de archivos, el resumen mensual y las automatizaciones contables. | Es una recomendación de alcance, no un cambio en las necesidades de Katerin. No impide continuar con el modelo de datos y los contratos de API. |
| 28 oct 2026 | Ajuste de alcance de la primera versión decidido por Ivan | Acepté la recomendación: ingreso con correo y contraseña a una cuenta creada previamente; pago al conductor registrado a mano como gasto; documentos con nombre y vencimiento, sin archivo. La primera versión usa 26 de las 35 pantallas de la sesión 3. Las decisiones del 26 de octubre sobre el pago automático pasan a la fase posterior. | Se detalla en la versión 0.3 de la [evidencia de sesiones 4 y 5](evidencia-sesion-4-modelo-datos-servicios.md). No está implementado. |
| 28 oct 2026 | Modelo cargado en Neon y Hasura Cloud por indicación del instructor | Ejecuté el script del modelo en un proyecto de Neon y conecté Hasura Cloud, con las seis tablas y sus relaciones. Una prueba con datos ficticios guardó el caso del taxi XYZ789 y rechazó un ingreso sin motivo. | No hay servicios, autenticación ni permisos, y la aplicación no está conectada. Las credenciales no se guardan en el repositorio. Detalle en la [evidencia de sesiones 4 y 5](evidencia-sesion-4-modelo-datos-servicios.md). |
| 29 oct 2026 | Aclaración de Katerin sobre los $5.000 diarios del taxi | Los $5.000 no son el sueldo del conductor: son un ahorro que aparta cada día trabajado para pagarle una prima a mitad y a final de año. El sueldo es aparte. | En la primera versión el ahorro se registra como gasto diario, la prima no se registra otra vez y el sueldo no se registra. Detalle en la [evidencia de sesiones 4 y 5](evidencia-sesion-4-modelo-datos-servicios.md). |
| 30 oct 2026 | Cambio de fechas y quinta categoría inicial | El instructor trasladó la revisión de los apartados 1 y 2 del 29 al 30 de octubre, y la entrega completa del 5 al 6 de noviembre de 2026. Decidí que «Ahorro prima conductor» se cree con la cuenta, como quinta categoría inicial. | Cómo reconocer esa categoría si la titular le cambia el nombre se define con los servicios de la semana 5. Detalle en la versión 0.6 de la [evidencia de sesiones 4 y 5](evidencia-sesion-4-modelo-datos-servicios.md). |
| 30 oct 2026 | Servicios y revisión del diseño (apartados 3 y 4) | El instructor indicó continuar con los apartados 3 y 4; aún no había revisado los apartados 1 y 2. Definí los servicios S01 a S12 con sus contratos y decidí que un vehículo con ingresos no cambia de tipo, que la categoría del ahorro se reconocerá con la marca propuesta `es_ahorro_prima` y que un vehículo de otra cuenta responde 404. | Es diseño: no hay servicios programados y la marca no está cargada en Neon. Detalle en la versión 0.7 de la [evidencia de sesiones 4 y 5](evidencia-sesion-4-modelo-datos-servicios.md). |
| 31 oct 2026 | Ajustes a los servicios tras revisar la evidencia | Decidí que los ingresos y los gastos no acepten una fecha posterior al día actual. Amplié la consulta (S06) con las listas de ingresos, gastos y documentos por mes y los próximos vencimientos de la flota, que usan pantallas de la primera versión. | Es diseño: la regla de fechas la validaría el servicio y no está en la base cargada en Neon; el prototipo todavía permite fechas futuras. Detalle en la versión 0.7 de la [evidencia de sesiones 4 y 5](evidencia-sesion-4-modelo-datos-servicios.md). |
| 6 nov 2026 | Entrega de la evidencia de sesiones 4 y 5 | Entregué la versión 0.8: alcance y proceso del MVP, modelo de datos, servicios S01 a S12 y revisión del diseño. | Es diseño: no hay servicios programados y la aplicación no está conectada a Hasura. Detalle en la [evidencia de sesiones 4 y 5](evidencia-sesion-4-modelo-datos-servicios.md). |
| 7 nov 2026 | Monorepo de la sesión 6 | Por indicación del instructor, organicé el repositorio como monorepo con `apps/web-app` (React, TypeScript, Vite y MUI) y `apps/core-service` (NestJS). Los conecta la prueba de salud `GET /api/health`, y un panel en React muestra éxito, error y recuperación. Registré tres prompts con sus comprobaciones. Decidí usar NestJS 12 con Node 24 LTS, las versiones estables recomendadas. | Es una base técnica: no hay funciones del MVP, acceso ni conexión con Hasura o Neon. Detalle en la [evidencia de sesión 6](evidencia-sesion-6-monorepo-react-nestjs.md). |
| 12 nov 2026 | Encuentro que no se realizó y comunicación del instructor por WhatsApp, reportados por Ivan | No hubo encuentro con el instructor y él no pidió entregar la evidencia de sesión 6. Por WhatsApp indicó seguir avanzando con el desarrollo del proyecto. | La evidencia queda en la versión 0.1. La fecha del próximo encuentro está por definir. |
| 15 a 17 nov 2026 | Conexión de core-service con Hasura (sesión 7), decidida por Ivan tras la indicación del instructor | Versioné en `infra/hasura/` la migración del modelo, los datos de prueba ficticios y la metadata exportada de Hasura Cloud. core-service tiene un cliente interno de Hasura y la consulta de prueba `GET /api/health/hasura`, y la web, un cliente HTTP hacia core-service. En la prueba real, Hasura Cloud respondió el conteo de vehículos. | Es una conexión técnica: no hay servicios del MVP, acceso ni pantallas que usen datos. Detalle en la [evidencia de sesión 7](evidencia-sesion-7-conexion-hasura.md). |
| 17 nov 2026 | Audio del instructor por WhatsApp, reportado por Ivan | Indicó que ya no hay que hacer entregas: el avance del proyecto se documenta y organiza en el repositorio, y se revisa en las asesorías de clase. | Decidí seguir documentando cada sesión como hasta ahora. Desde la sesión 8, una sesión se cierra en lugar de entregarse. |
| 20 nov 2026 | Entrega de la evidencia de sesión 7 | Registré la entrega de la versión 1.0, con su PDF. Antes de cerrarla reconstruí el entorno en un proyecto nuevo y pasé el monorepo a npm 12. | Es una conexión técnica: no hay servicios del MVP, acceso ni pantallas que usen datos. |
| 20 nov 2026 | Decisión sobre la parte visual | Decidí trabajar la parte visual real de la web-app antes de seguir con la cartilla, y basarla en la identidad de la app Android: colores, letra Roboto, tarjetas, etiquetas y modo claro u oscuro. El nombre visible es «Control Vehicular». Ese día quedaron el tema, la estructura común, el panel y una guía visual solo para desarrollo, y me gustó el diseño. | Es una base visual: no hay pantallas del MVP ni datos. Cambia la identidad del prototipo que Katerin revisó el 20 de octubre, y ella todavía no ha visto la nueva. El número de sesión está por definir. |
| 20 nov 2026 | Retroalimentación del instructor por Google Classroom sobre la evidencia de sesiones 4 y 5, reportada por Ivan | Dijo que el modelo está bien alineado con el MVP ajustado: las seis tablas, sus relaciones, la pertenencia por cuenta y los servicios responden al proceso principal. Le pareció acertado manejar taxi e inDrive en una sola tabla de ingresos con el campo `tipo`, conservar la cuota de referencia y guardar los valores en pesos enteros. También, que React consuma solo las APIs de NestJS y que core-service valide antes de ir a Hasura. Hizo dos recomendaciones. Primero, definir cómo se crean la cuenta de prueba y sus cinco categorías, por ejemplo con un script SQL, y dejar el registro de cuentas y la recuperación de contraseña para después. Segundo, no incluir `es_ahorro_prima` en el modelo hasta crear y ejecutar su migración. | Indicó que las recomendaciones no impiden avanzar a la implementación. Decidí que, en la primera versión, el ahorro para la prima sea un gasto más de su categoría, sin cálculo de ahorro acumulado. El script de datos ficticios de la sesión 7 ya crea la cuenta de prueba con sus cinco categorías, pero sin una contraseña válida (apartado 8). |
| 22 nov 2026 | Numeración de las sesiones, decidida por Ivan | Numeré las sesiones en el orden en que vengo trabajando: la base visual es la sesión 8, y el ingreso con correo y contraseña, la 9. | No esperé una indicación del instructor, que revisa el avance en las asesorías de clase. |
| 21 a 23 nov 2026 | Ingreso con correo y contraseña (sesión 9), según la semana 6 de la cartilla | Con Claude Code agregué la tabla `sesiones`, una segunda cuenta ficticia, el ingreso, la renovación y el cierre de la sesión en core-service, y la página de ingreso con rutas protegidas. Con Neon y Hasura Cloud, cada cuenta recibió 404 al pedir el vehículo de la otra, y en Edge ingresé con las dos cuentas a la vez. También lo probé en Safari. | Funciona en desarrollo, en mi equipo; no está publicado. No hay registro propio ni recuperación de contraseña. Las contraseñas reales de las cuentas de prueba no están en el repositorio. |
| 23 nov 2026 | Límite conocido del ingreso, decidido por Ivan | Recargar dos veces en menos de un segundo puede cerrar la sesión. Decidí dejarlo como límite conocido y resolverlo después de presentar el trabajo final en el SENA, porque voy a seguir trabajando en el proyecto. | Solo obliga a escribir otra vez la contraseña; no expone datos. La solución propuesta, un margen de gracia en core-service, está en la evidencia de sesión 9. |
| 23 nov 2026 | Cierre de las sesiones 8 y 9, decidido por Ivan | Cerré la sesión 8 con la fecha del 22 de noviembre y la 9 con la del 23, los últimos días en que trabajé en cada una, en su versión 1.0 y con su PDF. Subí los commits a GitHub, con las etiquetas `sesion-8-v1.0` y `sesion-9-v1.0`. | Son cierres sin entrega. Si el instructor las revisa en una asesoría, anoto esa fecha. |
| 23 nov 2026 | Depuración del repositorio, decidida por Ivan | Antes de la semana 7 quité lo que el proyecto no usa: en core-service, restos de la plantilla de NestJS (`source-map-support`, la medición de cobertura, Prettier y cuatro scripts), y en el prototipo de sesión 3, la preparación para publicarlo en Sites, porque se publica en GitHub Pages. | El código de las dos apps no tenía archivos ni funciones sin uso. El panel de verificación y `GET /api/health/hasura` se quitarán en la semana 7, cuando el inicio muestre la lista de vehículos. |
| 23 nov 2026 | Revisión del cierre de las sesiones 8 y 9, pedida por Ivan | Le pedí a Claude Code revisar el cierre como revisor independiente. Encontró 14 hallazgos; ninguno bloquea la presentación en el SENA. Decidí no reabrir esas sesiones y corregir siete en la sesión 10; A1 y A5 pasan a la sesión 11. | El informe está fuera del repositorio, en `Asesor_Técnico/Sesión_9`. |
| 23 a 25 nov 2026 | CRUD de vehículos (sesión 10), según la semana 7 de la cartilla | Con Claude Code corregí siete hallazgos de la revisión y agregué el CRUD de vehículos en core-service y sus pantallas en la web-app. Para la parte visual usé la skill Modern Web Guidance, con el visto bueno del instructor. Con Neon y Hasura Cloud, la demostración dio 32 de 32, y en mi navegador creé, recargué, edité y eliminé un vehículo de prueba. | Funciona en desarrollo, en mi equipo; no está publicado. Por ahora, un vehículo desactivado no se reactiva. Faltan ingresos, gastos, documentos y categorías. |
| 25 nov 2026 | Cierre de la sesión 10, decidido por Ivan | Cerré la sesión 10 con la fecha del 25 de noviembre, el día en que terminé el trabajo, en su versión 1.0 y con su PDF. Subí los commits a GitHub, con la etiqueta `sesion-10-v1.0`. Claude Code guardó los scripts de prueba en `Asesor_Técnico/Sesión_10`. | Es un cierre sin entrega. Si el instructor la revisa en una asesoría, anoto esa fecha. |
| 25 nov 2026 | Reorganización del README, decidida por Ivan | El README crecía con cada sesión. Decidí dejarlo como puerta de entrada: qué es el proyecto, su estado, cómo ejecutarlo, los enlaces a la documentación y la tabla «Evidencias». Le pedí a Claude Code pasar el detalle, casi sin cambios, a la [guía de desarrollo](guia-desarrollo.md) y a la [API de core-service](api-core-service.md). | Las evidencias anteriores citan secciones del README de su momento, como «Solución de problemas» o «Conectar core-service con Hasura»; ahora están en la guía de desarrollo. No las cambié, porque son registro histórico. |
| 26 nov 2026 | Revisión de identidad visual y pantalla de ingreso (sesión 11) | Katerin revisó la propuesta visual y dijo que le parecía adecuada. | La revisión no aprueba las reglas del producto, el acceso ni todas las pantallas; la evidencia sigue en borrador. |
| 26 nov 2026 | Registro y consulta de ingresos (sesión 12) | Implementé el registro y la consulta por vehículo. Comprobé manualmente en desarrollo local, con la cuenta de prueba conectada a Neon y Hasura Cloud, los casos de taxi e inDrive, la persistencia al recargar y las vistas clara y oscura en escritorio y en emulación móvil. | Los resultados se detallan en la [evidencia de sesión 12](evidencia-sesion-12-ingresos.md). La app no está publicada ni probada en producción. La cerré el 27 de noviembre de 2026. |
| 27 nov 2026 | Decisiones para completar la primera versión | Decidí hacer primero lo que falta de la primera versión y después la semana 8 de la cartilla, sin esperar la asesoría con el instructor. Orden: cerrar las sesiones 11 y 12; sesión 13, ingresos completos; sesión 14, categorías y gastos; sesión 15, documentos. Decidí también que los ingresos, gastos y documentos de un vehículo desactivado se puedan editar y eliminar, y que la flota muestre como próximos vencimientos los documentos que vencen dentro de 15 días. | Los 15 días son tentativos. Falta decidir si también se muestran los documentos ya vencidos. |
| 27 nov 2026 | Imágenes de los vehículos y etiquetas de los campos (sesión 11) | Generé con IA las imágenes del sedán (ChatGPT) y del taxi (Gemini), sin logos ni nombres de fabricantes, y reemplazaron los dibujos en el ingreso y las tarjetas de vehículos. El ícono sigue siendo un dibujo. Katerin aprobó las imágenes. Pedí también que las etiquetas de todos los formularios queden fijas encima de su casilla. | Katerin vio las imágenes, no las pantallas de la app con ellas. |
| 27 nov 2026 | Cierre de las sesiones 11 y 12, decidido por Ivan | Probé en Edge, con Neon y Hasura Cloud, el ingreso, la flota con las imágenes nuevas y los formularios, en claro y oscuro, y todo salió bien. Cerré las dos sesiones con la fecha del 27 de noviembre, en su versión 1.0 y con su PDF. La evidencia de sesión 12 ahora indica que Codex ejecutó sus prompts. | Es un cierre sin entrega. Si el instructor las revisa en una asesoría, anoto esa fecha. |
| 27 nov 2026 | Ingresos completos (sesión 13) | Agregué la edición y la eliminación de ingresos, con confirmación, y el filtro por mes con su total. Probé en mi navegador, con Neon y Hasura Cloud, registrar, filtrar, editar y eliminar un ingreso nuevo, y todo salió bien. Cerré la sesión en su versión 1.0. | Los resultados se detallan en la [evidencia de sesión 13](evidencia-sesion-13-ingresos-completos.md). Falta una prueba completa con el teclado y una en un celular real. |
| 27 nov 2026 | Estilo visual «Bitácora de ruta» | Claude Code me hizo una maqueta con tinta, papel y amarillo de ruta. Katerin y yo la vimos y nos pareció que tiene mucho más estilo. Decidí implementarla en la sesión 14, con un ícono nuevo que Katerin verá antes en una maqueta, y «Cerrar sesión» solo con ícono en el celular. Categorías y gastos pasan a la sesión 15, y documentos a la 16. | Deja la identidad basada en la de Android del 20 de noviembre. No es el diseño definitivo: lo seguiremos mejorando. Katerin vio la maqueta, no la app. |
| 27 nov 2026 | Estilo «Bitácora de ruta» implementado (sesión 14) | Claude Code aplicó el estilo a todas las pantallas en tres prompts. Al enviar el tercero cambié el ícono: elegí la opción B (el carro de lado sobre la línea de ruta) en lugar de la C. Probé la app en mi navegador: vi cosas visuales que mejorar y decidí dejarlas para más adelante y seguir con las funciones que faltan. Cerré la sesión en su versión 1.0. | No anoté cuáles son esas mejoras. En modo oscuro, el cuadro del ícono casi no se distingue del fondo. No sé si Katerin vio las opciones del ícono, y aún no ha visto la app. |
| 27 y 28 nov 2026 | Categorías y gastos (sesión 15) | Decidí que las categorías se creen desde el formulario del gasto y también en su propia página, que el detalle muestre los totales del mes (ingresos, gastos y neto), que las listas de toda la cuenta queden para otra sesión y que una categoría desactivada se pueda volver a activar. Claude Code lo implementó en tres prompts. Probé en mi navegador, con Neon y Hasura Cloud, el nombre repetido de una categoría y registrar, editar y eliminar un gasto con sus totales, y todo salió bien. Cerré la sesión en su versión 1.0. | Reactivar una categoría es nuevo respecto al servicio S09. Los resultados se detallan en la [evidencia de sesión 15](evidencia-sesion-15-categorias-gastos.md). La app no está publicada. |
| Sin fecha especificada | Observación previa de Katerin sobre Android | El término “Registro de documentos” le resultó confuso; también sugirió adjuntar imágenes de facturas. | Mantener como observación distinta de la retroalimentación del 2 de octubre. La propuesta de facturas no se incorpora automáticamente al alcance inicial. |
| Fechas y condiciones distintas, no detalladas aquí | Antecedente de pruebas Android | Katerin y Jean Carlos probaron el MVP Android en momentos y condiciones distintos. | No combinar sus pruebas ni atribuir resultados específicos sin evidencia separada. |

En las filas del 20, 26 y 28 de octubre, «pago al conductor» corresponde a lo que desde la aclaración de Katerin del 29 de octubre se llama ahorro para la prima del conductor. Las filas se conservan como se escribieron.

### Interpretación de la evidencia

- **Necesidad respaldada:** poder conservar el soporte documental asociado a un registro de SOAT o tecnomecánica y acceder a él desde la aplicación.
- **Consecuencia observada:** para consultar el soporte original del SOAT, Katerin tuvo que buscarlo en otras páginas y lo encontró.
- **Necesidad expresada:** consultar el soporte original desde la app, sin salir a buscarlo cada vez.
- **Hipótesis de impacto:** guardar el archivo junto al registro puede reducir demoras y complicaciones. No se midió el tiempo de búsqueda ni el ahorro esperado.
- **Pendiente de validación:** si la carga de facturas u otros documentos, además de SOAT y tecnomecánica, debe entrar en el primer alcance web.

La validación del flujo del 28 de septiembre, la retroalimentación sobre adjuntos del 2 de octubre y la conversación del 8 de octubre son contactos distintos con Katerin. En esas conversaciones no se hicieron preguntas formales. La consulta breve se realizó después, el 12 de octubre, y sus respuestas se registran en la evidencia de sesión 2.

## 3. Recorrido actual y referencia Android

### Registro manual actual

Está confirmado que el cuaderno contiene una sección específica por vehículo donde Katerin registra o busca la información que necesita. Para consultar el documento SOAT original, buscó en otras páginas y encontró el archivo. 

**Recorrido actual respaldado:** Katerin abre la sección del vehículo en el cuaderno y registra o busca allí la información. En el caso del 28 de septiembre, buscó la fecha de vencimiento del SOAT en otras páginas y encontró el documento original.

Todavía no he documentado el paso a paso para registrar cada tipo de ingreso, gasto u otro documento. Lo dejo como tema para una conversación posterior y no lo completo por inferencia.

### Aplicación Android existente

La app Android es antecedente funcional, no especificación automática de la web. Según el contexto proporcionado:

- Corresponde a la versión candidata 1.0.0-rc1, compilada y probada manualmente según la documentación del proyecto original; usa almacenamiento local Room/SQLite.
- Incluye vehículos, gastos, novedades y documentos; vencimientos y recordatorios internos; historial por vehículo; resumen económico diario para taxis y reportes básicos.
- Abre en una lista de vehículos sin login. Presenta conteos por tipo, próximos vencimientos, vehículos registrados y acceso a Reportes. Desde allí se agrega un vehículo o se abre su detalle.
- El detalle del vehículo reúne información del vehículo, documentos y vencimientos, gastos, novedades, resúmenes económicos y acciones rápidas para registrar gasto, novedad o documento y ver historial.
- El formulario del vehículo captura placa, marca, modelo, tipo y estado; para taxis agrega conductor e ingreso fijo diario.
- El ingreso de inDrive guarda fecha, total del día y nota opcional; la opción aparece solo para vehículos habilitados para inDrive.
- Los gastos guardan fecha, categoría, valor y descripción. Las novedades guardan fecha, tipo, prioridad y descripción, con ajuste de ingreso para taxis.
- Los documentos registran tipo (SOAT, tecnomecánica o impuestos), vencimiento y notas, sin adjuntar archivos.
- El historial agrupa por fecha ingresos de inDrive, gastos, novedades y documentos. Reportes resume la flota, algunos ingresos y vencimientos.

**Nota de precisión:** según lo reportado, el código Android contiene el formulario y la ruta de ingreso de inDrive. `docs/04-flujo-navegacion.md` no menciona esa pantalla y está desactualizado en ese punto. Este repositorio web no modifica el código Android.

**Decisión de trabajo para la web:** priorizaré por etapas las funciones acordadas para el producto web y mantendré el MVP como primera etapa. El alcance de este repositorio es una Web App responsive para escritorio y móvil; no desarrollaré una aplicación nativa.

**Identidad visual:** desde el 20 de noviembre de 2026, la identidad visual de la web-app se basa en la de Android, con el contraste ajustado para que el texto se lea bien. Sus pantallas y funciones siguen siendo un antecedente, no parte del diseño web.

## 4. Alcance web inicial

### Capacidades confirmadas

1. Crear un vehículo y clasificarlo como taxi o particular.
2. Registrar ingresos y gastos asociados a un vehículo.
3. Registrar documentos asociados a un vehículo.
4. Consultar la información guardada por vehículo.

**Alcance de la primera versión:** por recomendación del instructor técnico del 27 de octubre de 2026, la primera versión incluye vehículos, ingresos, gastos, categorías, registro de SOAT y tecnomecánica sin archivo, consulta por vehículo e ingreso con correo y contraseña a una cuenta creada previamente. Pasan a una fase posterior el registro propio y la recuperación de contraseña, el almacenamiento de archivos, el resumen mensual y el registro automático del ahorro para la prima del conductor. Las necesidades de Katerin se conservan; solo cambia la fase en que se implementan.

En el alcance web incluiré la **cuota fija diaria de cada taxi** y el **total variable diario de inDrive** en vehículos particulares habilitados para esa modalidad. Katerin podrá cambiar la cuota del taxi cuando lo decida. También acordamos que pueda registrar el valor recibido si es menor que la cuota esperada o es cero, y anotar el motivo. Ese valor queda en el registro del día y no cambia la cuota configurada, como se decidió en la [evidencia de sesión 3](evidencia-sesion-3-diseno-pantallas.md). Debo definir desde cuándo surte efecto un cambio de cuota. Taxi/particular son clasificaciones de vehículo; inDrive es una modalidad de ingreso.

Incluiré en los gastos la fecha, el valor, la descripción y la categoría. Las categorías iniciales que indicó Katerin son **Combustible, Lavado, Mantenimiento y Repuestos**; desde el 30 de octubre de 2026 se suma **Ahorro prima conductor**, para registrar el ahorro diario para la prima. Katerin podrá agregar y renombrar categorías; si una categoría ya está usada, se desactiva para conservar los gastos anteriores. En el modelo de datos, cada cuenta tiene sus propias categorías.

Para el primer alcance documental se consideran **SOAT y tecnomecánica**. Cada registro conserva nombre y vencimiento, y admite un archivo de soporte que se pueda visualizar o descargar. Está acordado que el registro puede guardarse antes de adjuntar el archivo y que después se añade el soporte; se plantea un archivo por registro. En la primera versión el registro se guarda sin archivo; la carga del soporte queda para la fase posterior.

PDF es el formato de soporte más común que indicó Katerin. PDF, documentos de Word (.doc/.docx) e imágenes comunes (JPG/JPEG y PNG) son formatos candidatos; antes de implementar la carga, debo definir la lista técnica, los límites de tamaño, el almacenamiento y la conservación.

### Recorrido principal propuesto

Para el MVP, la usuaria crea su cuenta o ingresa y luego consulta la lista de vehículos. Desde allí crea o selecciona un vehículo, registra ingresos o gastos y registra SOAT o tecnomecánica. Puede adjuntar el soporte antes o después de guardar los datos y después consultar la información del vehículo y visualizar o descargar el archivo. En la primera versión el recorrido empieza con el ingreso a una cuenta creada previamente y termina en la consulta del vehículo, sin adjuntar archivos.

Propongo que, después del acceso, se muestre la lista de vehículos como pantalla principal de la Web App responsive. El recorrido está representado en el diseño de Figma y en un prototipo publicado en GitHub Pages, hecho con HTML, CSS y JavaScript; aún no es una función del producto ni ha sido aprobado definitivamente por Katerin. La pantalla de acceso contempla correo y contraseña, creación de cuenta propia y recuperación por correo. Cada cuenta tendrá su propia flota; el MVP considera a la persona titular con acceso a sus propios datos y no incorpora roles para compartir una flota. El login forma parte del diseño de sesión 3 porque el instructor pidió incluirlo en esta entrega; no está implementado. Katerin revisó la identidad visual y el flujo general el 20 de octubre de 2026; esa revisión no es una aprobación definitiva de todas las pantallas ni del login.

El prototipo de sesión 3 también refleja que los vehículos se editan; los que tienen registros asociados se desactivan para conservarlos y los que no tienen registros se pueden eliminar con confirmación. Los ingresos y gastos se editan y se eliminan definitivamente con confirmación. Los documentos se pueden editar, reemplazar y eliminar con su archivo; las categorías usadas se pueden renombrar o desactivar de acuerdo con las reglas descritas en la [evidencia de sesión 3](evidencia-sesion-3-diseno-pantallas.md). La fecha desde la que aplica una cuota nueva de taxi sigue pendiente.

Después de la prueba del 20 de octubre de 2026, el prototipo incluye además: filtro por mes en las listas de ingresos, gastos y documentos; creación de categoría desde el formulario de gasto; motivo obligatorio cuando el valor recibido del taxi difiere de la cuota; y registro automático de $5.000 para el conductor (el ahorro para su prima, según la aclaración de Katerin del 29 de octubre de 2026) al guardar un ingreso de taxi mayor que cero. Son ajustes de demostración y siguen sin persistencia ni autenticación real.

## 5. Backlog vigente

El backlog de sesión 2 contiene cinco historias de usuario priorizadas para el MVP: crear y clasificar vehículos; registrar ingresos y ajustar la cuota del taxi; registrar gastos y administrar categorías; registrar documentos y consultar sus soportes; y consultar la información por vehículo. Los criterios BDD y sus pendientes están detallados en la [evidencia de requerimientos y backlog](evidencia-sesion-2-requerimientos-backlog.md).

El login se incluyó como pantalla y recorrido del prototipo de sesión 3, a solicitud del instructor. Desde la sesión 9, el ingreso con correo y contraseña funciona en desarrollo, en mi equipo; el registro propio y la recuperación de contraseña siguen sin implementar. Las funciones que queden fuera del MVP se priorizarán para etapas posteriores; este repositorio no incluye una aplicación nativa.

Tras la retroalimentación del 27 de octubre de 2026, HU-04 se implementa primero sin archivo de soporte, y el acceso de la primera versión se limita al ingreso con correo y contraseña.

## 6. Organización y evidencias

- El trabajo es individual. DazaDev es la empresa desarrolladora e Ivan Dario Madrid Daza es el desarrollador responsable.
- La [evidencia de semana 1](evidencia-sesion-1.md) conserva el registro de esa actividad, que se entregó el 8 de octubre de 2026.
- En la [evidencia de sesión 2](evidencia-sesion-2-requerimientos-backlog.md) registré la consulta breve que realicé con Katerin el 12 de octubre. La entregué el 15 de octubre de 2026.
- La [evidencia de sesión 3](evidencia-sesion-3-diseno-pantallas.md) documenta el diseño de pantallas, los prototipos visuales y los acuerdos posteriores sobre cuentas y edición/eliminación. Ya se entregó; la fecha indicada era el 22 de octubre de 2026. La prueba con Katerin se realizó el 20 de octubre de 2026 y sus resultados están en esa evidencia.
- La [evidencia de sesiones 4 y 5](evidencia-sesion-4-modelo-datos-servicios.md) documenta el proceso del MVP, el modelo de datos, los servicios principales y la revisión del diseño. La versión 0.8 completa los cuatro apartados y se entregó el 6 de noviembre de 2026.
- La [evidencia de sesión 6](evidencia-sesion-6-monorepo-react-nestjs.md) documenta la base del monorepo, la prueba de conexión entre React y NestJS y el registro de tres prompts. Queda en la versión 0.1: el 12 de noviembre de 2026 no hubo encuentro con el instructor y él no pidió entregarla. Ese día indicó por WhatsApp seguir avanzando con el desarrollo del proyecto.
- La [evidencia de sesión 7](evidencia-sesion-7-conexion-hasura.md) documenta la conexión de core-service con Hasura, siguiendo la semana 5 de la cartilla del instructor. Se entregó el 20 de noviembre de 2026 en su versión 1.0.
- La [evidencia de sesión 8](evidencia-sesion-8-base-visual.md) documenta la base visual de la web-app con la identidad de Android: tema, estructura común, panel y guía visual solo para desarrollo. La cerré el 22 de noviembre de 2026, en su versión 1.0.
- La [evidencia de sesión 9](evidencia-sesion-9-acceso.md) documenta el ingreso con correo y contraseña, la sesión, la matriz de autorización y el registro de tres prompts, siguiendo la semana 6 de la cartilla del instructor. La cerré el 23 de noviembre de 2026, en su versión 1.0.
- La [evidencia de sesión 10](evidencia-sesion-10-crud-vehiculos.md) documenta el CRUD de vehículos por core-service, siguiendo la semana 7 de la cartilla del instructor, con el paso 0 de la revisión del cierre de las sesiones 8 y 9 y el registro de tres prompts. La cerré el 25 de noviembre de 2026, en su versión 1.0.
- La [evidencia de sesión 11](evidencia-sesion-11-identidad-visual.md) documenta la identidad visual (letra Barlow, imágenes de los vehículos y etiquetas de los campos), la pantalla de ingreso, las revisiones de Katerin del 26 y 27 de noviembre y el registro de cuatro prompts. La cerré el 27 de noviembre de 2026, en su versión 1.0.
- La [evidencia de sesión 12](evidencia-sesion-12-ingresos.md) documenta el registro y la consulta de ingresos, sus comprobaciones automatizadas y manuales y el registro de dos prompts, ejecutados con Codex. La cerré el 27 de noviembre de 2026, en su versión 1.0.
- La [evidencia de sesión 13](evidencia-sesion-13-ingresos-completos.md) documenta la edición, la eliminación y el filtro por mes de los ingresos, sus comprobaciones, mi prueba con Neon y Hasura Cloud y el registro de dos prompts. La cerré el 27 de noviembre de 2026, en su versión 1.0.
- La [evidencia de sesión 14](evidencia-sesion-14-bitacora-de-ruta.md) documenta el estilo «Bitácora de ruta»: la maqueta y lo que Katerin vio, la paleta con sus contrastes, el ícono B, las comprobaciones en Chrome y el registro de tres prompts. La cerré el 27 de noviembre de 2026, en su versión 1.0.
- La [evidencia de sesión 15](evidencia-sesion-15-categorias-gastos.md) documenta las categorías y los gastos: su contrato en core-service, los gastos por vehículo, la página de categorías, los totales del mes en el detalle, mi prueba con Neon y Hasura Cloud y el registro de tres prompts. La cerré el 28 de noviembre de 2026, en su versión 1.0.
- Desde el 25 de noviembre de 2026, el README presenta el proyecto, su estado, cómo ejecutarlo y la tabla «Evidencias». Cómo trabajar en el proyecto está en la [guía de desarrollo](guia-desarrollo.md), y las rutas y contratos de core-service, en la [API de core-service](api-core-service.md).
- Katerin revisó inicialmente el flujo web el 28 de septiembre, pidió adjuntar soportes el 2 de octubre, validó el proceso y el avance Android el 8 de octubre, respondió preguntas breves el 12 de octubre y probó el prototipo web el 20 de octubre; en esa prueba revisó la identidad visual y le pareció adecuada. Estos contactos no se deben combinar.

## 7. Base técnica y orientación

**Lo implementado.** En la sesión 6, por indicación del instructor, el repositorio pasó a ser un monorepo con npm workspaces:
- `apps/web-app`, con React, TypeScript, Vite y Material UI.
- `apps/core-service`, con NestJS.

React consume core-service por HTTP, con el cliente de `src/api/api-client.ts`. Hasta la sesión 9 usaba la prueba de salud `GET /api/health`, el ingreso, la sesión y el perfil. Desde la sesión 10 usa el ingreso, la sesión y los vehículos; desde la sesión 12 también registra y consulta ingresos. `GET /api/health` y `GET /api/perfil` siguen en core-service.

En la sesión 7, core-service se conectó a Hasura Cloud:
- Su cliente interno, en `src/hasura/`, envía consultas GraphQL con el secreto de administración. El secreto solo vive en `apps/core-service/.env`, que no se versiona. El cliente tiene un tiempo límite y errores claros.
- La consulta de prueba `GET /api/health/hasura` contaba los vehículos; desde la sesión 9 exigía sesión. Se retiró en la sesión 10, junto con el panel de verificación de la web.
- La base de datos y la configuración de Hasura quedaron versionadas en `infra/hasura/`.
- La web no habla con Hasura.

El 20 de noviembre de 2026, la web-app recibió una base visual con la identidad de Android:
- un tema en modo claro y oscuro, con la letra Roboto, que la sesión 11 cambió por Barlow;
- una estructura común con el nombre «Control Vehicular» y el botón para cambiar de modo;
- componentes comunes, como tarjetas con título, etiquetas y estado vacío;
- una guía visual en `guia-visual.html`, solo para desarrollo, que no entra en la compilación.

Del 21 al 23 de noviembre de 2026, en la sesión 9, se agregó el ingreso con correo y contraseña:
- la tabla `sesiones`, en una migración nueva, y una segunda cuenta ficticia con un vehículo particular;
- contraseñas con Argon2id. Las de las cuentas de prueba se crean con un script y no se guardan en el repositorio;
- en core-service, el ingreso, la renovación en una cookie que cambia en cada uso, el cierre de la sesión, el perfil y la consulta de un vehículo de la propia cuenta, con una revisión que exige sesión en las demás rutas;
- en la web-app, la página de ingreso, el inicio protegido y el botón para cerrar sesión, con React Router.

Funciona en desarrollo, en mi equipo; no está publicado ni probado en producción. Tiene un límite conocido: recargar dos veces en menos de un segundo puede cerrar la sesión. Decidí resolverlo después de presentar el trabajo final en el SENA.

Del 23 al 25 de noviembre de 2026, en la sesión 10, se agregó el CRUD de vehículos:
- un paso 0 con siete hallazgos de la revisión del cierre de las sesiones 8 y 9: validación de los datos con class-validator y errores siempre con `{ codigo, mensaje }`; una cuenta desactivada deja de recibir datos en un minuto como máximo; la web espera hasta 15 segundos, avisa si no pudo comprobar o cerrar la sesión y solo renueva cuando el token venció;
- en core-service, `GET`, `POST`, `PATCH` y `DELETE` en `/api/vehiculos`, siempre filtrados por la cuenta de la sesión, con las reglas de placa, tipo, cuota e inDrive;
- en la web-app, «Mis vehículos», el detalle y el formulario para agregar o editar, con confirmación para desactivar o eliminar;
- se retiraron el panel de verificación, la tarjeta «Tu cuenta» y `GET /api/health/hasura`.

El 27 y 28 de noviembre de 2026, en la sesión 15, agregué las categorías y los gastos:
- core-service crea, renombra, desactiva y vuelve a activar las categorías de la cuenta, y registra, lista, edita y elimina los gastos de cada vehículo con sus reglas;
- el detalle del vehículo muestra los totales del mes: ingresos, gastos y el neto, con el signo menos escrito cuando es negativo;
- la web-app muestra los gastos de cada vehículo por mes, crea una categoría desde el formulario del gasto y administra las categorías en su página;
- probé estos casos en desarrollo local, con Neon y Hasura Cloud.

El 27 de noviembre de 2026, en la sesión 14, apliqué el estilo «Bitácora de ruta»:
- tinta, papel y amarillo de ruta en el tema; el amarillo solo rellena el botón principal, la línea de ruta y los marcadores, y nunca es texto;
- las piezas nuevas: la placa, las cifras alineadas, la bahía de cada carro y las etiquetas con punto;
- la flota en tres columnas, el detalle en dos, los ingresos con el formulario al lado de la bitácora y la pantalla para ingresar con la vía y la tarjeta como tiquete;
- el ícono B y la guía visual con la paleta y sus contrastes;
- sin cambios en los textos, las rutas, las reglas ni core-service.

El 27 de noviembre de 2026, en la sesión 13, completé los ingresos:
- core-service lee, edita y elimina un ingreso de la cuenta con sesión, con las mismas reglas del registro y la cuota de referencia que tenía ese día;
- la web-app filtra la lista de cada vehículo por mes, con su total; edita en una página aparte y elimina después de confirmar;
- los ingresos de un vehículo desactivado se consultan, editan y eliminan, pero no se registran nuevos;
- probé estos casos en desarrollo local, con Neon y Hasura Cloud, sobre un ingreso nuevo.

El 26 de noviembre de 2026, en la sesión 12, agregué el registro y la consulta de ingresos por vehículo:
- core-service valida las reglas de taxi e inDrive y guarda y consulta los ingresos de la cuenta con sesión en Hasura;
- la web-app permite registrar el ingreso diario y revisar el listado del vehículo;
- probé manualmente los casos de ingreso y la persistencia con datos ficticios, en desarrollo local conectado a Neon y Hasura Cloud.

Del 25 al 27 de noviembre de 2026, en la sesión 11, renové la identidad visual:
- la letra Barlow en todas las páginas y un ícono propio en la pestaña y el encabezado;
- la página de ingreso con una franja de bienvenida y errores debajo de cada campo;
- las imágenes del sedán y el taxi, generadas con IA, en el ingreso y en las tarjetas de vehículos;
- las etiquetas de todos los formularios, fijas encima de su casilla.

**Versiones.** Decidí usar las versiones estables recomendadas: NestJS 12 con Node 24 LTS y, desde el 20 de noviembre de 2026, npm 12.

**Lo pendiente.** Los documentos (sesión 16), con los próximos vencimientos; las listas de ingresos y gastos de toda la cuenta, y las mejoras visuales que vi al probar el estilo «Bitácora de ruta». La app no está publicada ni probada en producción.

## 8. Decisiones abiertas antes de implementar

- **Cuota e ingreso diario del taxi:** acordamos permitir cambiar la cuota y registrar el valor real del día, incluso si es menor o cero, con su motivo. El valor diario afecta solo el registro de ese día y no cambia la cuota configurada; el modelo de datos de sesión 4 guarda la cuota de referencia en cada ingreso. Debo definir desde cuándo aplica una cuota modificada.
- **Ingresos de inDrive:** el 26 de octubre de 2026 decidí, para el modelo de datos, que se guarde un solo ingreso por vehículo y fecha y que se corrija editando el registro. La sesión 12 aplicó el ingreso único por vehículo y fecha, y la sesión 13 agregó la edición.
- **Formularios:** la [evidencia de sesiones 4 y 5](evidencia-sesion-4-modelo-datos-servicios.md) propone los campos obligatorios y las reglas de cada tabla. Los servicios de la semana 5 los usan como reglas de validación, con el código de respuesta de cada rechazo; falta aplicarlos en los formularios al implementar.
- **Categorías de gastos:** acordamos los campos y las categorías iniciales, además de permitir agregar y renombrar categorías. Si una categoría ya está usada, se desactiva para conservar los gastos anteriores. Resuelto en la sesión 15: no se eliminan categorías, se desactivan, y el 27 de noviembre de 2026 decidí que una desactivada se pueda volver a activar.
- **Ahorro para la prima del conductor:** por recomendación del instructor del 20 de noviembre de 2026, el campo propuesto `es_ahorro_prima` queda fuera del modelo hasta crear y ejecutar su migración. En la primera versión, el ahorro es un gasto más de la categoría «Ahorro prima conductor», sin cálculo de ahorro acumulado.
- **Archivos:** acordamos permitir un archivo por registro y guardar primero los datos. PDF es el formato más común señalado; debo definir los formatos finales, el tamaño máximo, el almacenamiento y la conservación. Interpreto provisionalmente “.Docs” como Word (.doc/.docx). El almacenamiento de archivos queda para la fase posterior a la primera versión.
- **Autenticación:** se acordó crear cuentas independientes con registro propio, correo y contraseña, y recuperación mediante correo. El MVP considera a la persona titular con acceso a su flota; no se definieron roles para compartir datos. Las políticas técnicas de contraseña, verificación del correo y validez del enlace de recuperación siguen pendientes. El flujo está representado en el diseño de Figma y en el prototipo local. La primera versión solo incluye el ingreso con correo y contraseña a una cuenta creada previamente: desde la sesión 9 funciona en desarrollo, con los valores de acceso que aprobé en esa evidencia. El registro propio, la verificación y la recuperación pasan a la fase posterior.
- **Cuenta de prueba:** el 20 de noviembre de 2026, el instructor recomendó crear la cuenta de prueba y sus cinco categorías con un script SQL. El script de datos ficticios de la sesión 7 ya lo hace, pero deja una contraseña que no sirve para entrar, porque todavía no había login. En la sesión 9 lo resolví: creo la contraseña de cada cuenta con el script `npm run contrasena`, que imprime solo el hash, y lo guardo en Neon con un `update`. La contraseña real no está en el repositorio.
- **Reactivar un vehículo:** por ahora, un vehículo desactivado no se reactiva. Decidirlo sigue «Por definir».
- **Registros de un vehículo desactivado:** el 27 de noviembre de 2026 decidí que sus ingresos, gastos y documentos se puedan editar y eliminar, como en el prototipo. Sigue sin recibir registros nuevos.
- **Próximos vencimientos:** el 27 de noviembre de 2026 decidí, de forma tentativa, que la flota muestre los documentos que vencen dentro de 15 días. Falta decidir si también muestra los ya vencidos.
- **Recarga doble:** recargar dos veces en menos de un segundo puede cerrar la sesión. El 23 de noviembre de 2026 decidí resolverlo después de presentar el trabajo final en el SENA, con un margen de gracia en core-service. Fecha: por definir.

Para ampliar las reglas de edición y eliminación y revisar cada pantalla, consulta la [evidencia de diseño de sesión 3](evidencia-sesion-3-diseno-pantallas.md). La evidencia de sesión 2 se conserva como registro histórico de esa actividad.

La consulta breve con Katerin se realizó el 12 de octubre de 2026. No quedan preguntas de esa consulta pendientes; los asuntos anteriores son reglas de producto y decisiones técnicas por precisar antes de implementar. Sus respuestas se detallan en la [evidencia de sesión 2](evidencia-sesion-2-requerimientos-backlog.md).
