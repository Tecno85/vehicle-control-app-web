# Backlog futuro y defectos conocidos

Lo que la primera versión no hace todavía, lo que conviene mejorar en el código y los límites que hay que conocer antes de usarla. Ninguna de estas cosas está terminada. Las decisiones con su fecha están en el [contexto del proyecto](contexto-proyecto.md), y el detalle, en la evidencia de cada sesión ([índice](evidencias.md)).

Estado al 3 de diciembre de 2026: la primera versión funciona en desarrollo local, conectada a Neon y Hasura Cloud con datos ficticios. No está publicada.

## 1. Defectos conocidos

Ninguno impide completar el recorrido principal.

| Defecto | Qué pasa | Qué se hará | Fecha |
|---|---|---|---|
| Recarga doble | Recargar la página dos veces en menos de un segundo puede cerrar la sesión, y hay que volver a ingresar. Pasa cuando dos renovaciones de la sesión llegan a la vez (pendiente A5 de la revisión de las sesiones 8 y 9) | Un margen de gracia en core-service: dentro de ese margen, la segunda renovación recibe la misma sesión nueva y no una distinta, para no debilitar la detección de un token robado (A11). Detalle en la [evidencia de sesión 9](evidencia-sesion-9-acceso.md), apartado 6 | Después de entregar el proyecto en el SENA; por definir |
| El ícono en Safari | Falta revisar cómo se ve el ícono de la pestaña en Safari: ese navegador no sigue el modo claro u oscuro de la página en todos los casos ([evidencia de sesión 17](evidencia-sesion-17-mejoras-visuales.md)) | Revisarlo en Safari y ajustar si hace falta | Después de entregar el proyecto en el SENA; por definir |

## 2. Mejoras para una fase posterior

Por recomendación del instructor, quedaron fuera de la primera versión. Cada una responde a una necesidad que sigue en pie.

| Mejora | De dónde viene | Qué falta decidir |
|---|---|---|
| Adjuntar el archivo de cada documento, para verlo o descargarlo | Katerin pidió adjuntos el 2 de octubre de 2026 | El almacenamiento, los formatos (PDF, Word, JPG y PNG son candidatos, no una lista cerrada), el tamaño máximo y cuánto tiempo se conservan |
| Registro propio y recuperación de la contraseña | Diseñados en la [evidencia de sesión 3](evidencia-sesion-3-diseno-pantallas.md); hoy la cuenta la crea Ivan con un script SQL | Las reglas de la contraseña, la verificación del correo y cómo se recupera |
| Resumen mensual | Pantalla propuesta en el prototipo de la sesión 3; hoy el detalle de cada vehículo muestra los totales del mes | Qué muestra y si reúne todos los vehículos |
| Registro automático del ahorro para la prima del conductor | Los $5.000 de cada día trabajado se registran a mano como gasto de «Ahorro prima conductor». El prototipo mostró el registro automático solo como demostración | El campo `es_ahorro_prima` (necesita su migración) y si se calcula el ahorro acumulado |

## 3. Decisiones por definir

| Decisión | Hoy |
|---|---|
| Desde cuándo aplica un cambio de la cuota del taxi (Katerin quiere seguir registrando días atrasados; queda para después de entregar el proyecto en el SENA) | Cada ingreso guarda la cuota que tenía el taxi el día en que se registró. Si se registra después del cambio un ingreso de un día anterior, toma la cuota nueva |
| La segunda prueba de la app con Katerin | Por definir |

## 4. Deuda técnica

| Qué | Por qué importa | Fecha |
|---|---|---|
| Sacar `EstadoDeCarga` y `useDatosRemotos` de `features/vehiculos/` | Los usan todos los dominios; deberían estar en `components/` o `utils/` | Después de entregar el proyecto en el SENA; por definir |
| El paquete principal de la web mide unos 614 kB (614,20 kB en la compilación del 3 de diciembre de 2026) | Vite avisa cuando pasa de 500 kB. Dividirlo haría más rápida la primera carga, sobre todo en el celular | Por definir |
| Pruebas de la web-app | Hay un recorrido del navegador en el repositorio (Playwright), pero no pruebas de cada pantalla ni pruebas unitarias de la web: la revisión de código del 7 de diciembre de 2026 propuso empezar por los validadores de los formularios. Las pruebas visuales viven fuera del repositorio, y cuatro de ellas usan fechas fijas de noviembre de 2026 | Por definir; las fechas, solo si se vuelven a cambiar pantallas |
| Un aviso cuando una pantalla falla | Si una pantalla tiene un error al dibujarse, la app queda en blanco, sin mensaje: no hay un componente que atrape ese error y ofrezca recargar. No hay ningún error así conocido (revisión de código del 7 de diciembre de 2026) | Con la publicación; por definir |
| Retirar el prototipo de la sesión 3 | Ya no guía el trabajo; queda guardado en la etiqueta `sesion-3-prototipo` | Después del 17 de diciembre de 2026; por definir |

## 5. Restricciones conocidas

- **Sin publicar.** La app se probó en desarrollo local. Para publicarla hay que mover a variables de entorno el origen de la web, que hoy está escrito en el código; contar los intentos de ingreso detrás de un proxy, porque hoy se cuentan en la memoria de un solo proceso; servir la web y core-service desde el mismo sitio, porque la cookie de la sesión lo exige; y no arrancar core-service si falta `JWT_SECRET`, porque la prueba de salud diría que todo está bien con el ingreso roto (pendientes A12 y A13). Dónde y cómo se publica espera la orientación del instructor.
- **Una cuenta, una flota.** Cada cuenta ve solo sus vehículos y no hay roles para compartirlos.
- **Lo que se revisa a mano.** La configuración de Hasura Cloud y de Neon no tiene prueba automática; se comprueba a mano, como en la [evidencia de sesión 18](evidencia-sesion-18-concurrencia.md).
