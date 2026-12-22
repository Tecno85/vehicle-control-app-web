# Backlog futuro y defectos conocidos

Lo que la primera versión no hace todavía, lo que conviene mejorar en el código y los límites que hay que conocer antes de usarla. Ninguna de estas cosas está terminada. Las decisiones con su fecha están en el [contexto del proyecto](contexto-proyecto.md). Las evidencias que se nombran aquí se guardan fuera del repositorio.

Estado al 22 de diciembre de 2026: la primera versión está publicada en Vercel y Railway, con una base y un Hasura de producción, aparte de los de desarrollo, que usan datos ficticios.

## 1. Defectos conocidos

No hay defectos conocidos abiertos. El 7 de diciembre de 2026 se resolvió la recarga doble, que podía cerrar la sesión, con un margen de gracia en core-service, probado también con Neon y Hasura Cloud; y desde ese mismo día, si una pantalla falla al dibujarse, la app muestra un aviso con «Recargar la página» en vez de quedar en blanco (evidencia de sesión 21). El ícono en Safari quedó como restricción conocida (apartado 5).

## 2. Mejoras para una fase posterior

Por recomendación del instructor, quedaron fuera de la primera versión. Cada una responde a una necesidad que sigue en pie.

| Mejora | De dónde viene | Qué falta decidir |
|---|---|---|
| Adjuntar el archivo de cada documento, para verlo o descargarlo | Katerin pidió adjuntos el 2 de octubre de 2026 | El almacenamiento, los formatos (PDF, Word, JPG y PNG son candidatos, no una lista cerrada), el tamaño máximo y cuánto tiempo se conservan |
| Registro propio y recuperación de la contraseña | Diseñados en la evidencia de sesión 3; hoy la cuenta la crea Ivan con un script SQL | Las reglas de la contraseña, la verificación del correo y cómo se recupera |
| Resumen mensual | Pantalla propuesta en el prototipo de la sesión 3; hoy el detalle de cada vehículo muestra los totales del mes | Qué muestra y si reúne todos los vehículos |
| Registro automático del ahorro para la prima del conductor | Los $5.000 de cada día trabajado se registran a mano como gasto de «Ahorro prima conductor». El prototipo mostró el registro automático solo como demostración | El campo `es_ahorro_prima` (necesita su migración) y si se calcula el ahorro acumulado |
| Un atajo para registrar el ahorro de la prima después de guardar el ingreso del taxi | Una propuesta de la revisión de las tareas diarias, del 18 de diciembre de 2026 | Si solo lleva al gasto o si también lo registra; se decide con Katerin después de la entrega |

## 3. Decisiones por definir

| Decisión | Hoy |
|---|---|
| Desde cuándo aplica un cambio de la cuota del taxi (Katerin quiere seguir registrando días atrasados; queda para después de entregar el proyecto en el SENA) | Cada ingreso guarda la cuota que tenía el taxi el día en que se registró. Si se registra después del cambio un ingreso de un día anterior, toma la cuota nueva |
| La segunda prueba de la app con Katerin | Por definir |

## 4. Deuda técnica

| Qué | Por qué importa | Fecha |
|---|---|---|
| El paquete principal de la web mide unos 648 kB, 200 kB comprimidos (compilación del 22 de diciembre de 2026) | Vite avisa cuando pasa de 500 kB. El 7 de diciembre de 2026, cuando pesaba 616 kB, medí dividirlo por páginas: la primera carga bajaba solo de 186,6 a 169,3 kB comprimidos, porque casi todo es React y Material UI, que la página de ingreso necesita igual. Lo descarté (evidencia de sesión 21) | Volver a medirlo si la app crece; por definir |
| Pruebas de la web-app | Hay un recorrido del navegador en el repositorio (Playwright) y, desde el 7 de diciembre de 2026, pruebas unitarias de las reglas de los formularios (evidencia de sesión 21), pero no pruebas de cada pantalla. Las pruebas visuales viven fuera del repositorio, y cuatro de ellas usan fechas fijas de noviembre de 2026 | Por definir; las fechas, solo si se vuelven a cambiar pantallas |
| El recorrido del navegador está configurado solo para el tamaño de escritorio | El celular se revisa a mano y con capturas | Después de la entrega |
| La base no exige el correo en minúsculas | Las cuentas se crean con SQL, y una con mayúsculas no podría ingresar. El 9 de diciembre de 2026 no había ninguna en producción | Migración, después de la entrega |
| Dos detalles del código de la web: el lint no revisa promesas sin esperar y un `setTimeout` de las categorías no se limpia | No causan fallas visibles | Después de la entrega |
| `npm audit` avisa de dos vulnerabilidades bajas en `minimatch`, que solo usa `@nestjs/cli` | Es una herramienta de desarrollo: no llega a la app publicada | Cuando salga una versión de `@nestjs/cli` que lo actualice |
| Falta probar la web con VoiceOver, el lector de pantalla del iPhone, en un celular real | La revisión de accesibilidad no lo pudo automatizar | Después de la entrega |

## 5. Restricciones conocidas

- **Publicada en una sola instancia.** Desde la sesión 22, la web está en Vercel y core-service en Railway. core-service toma de variables de entorno el puerto y la dirección de la web, y cuenta los intentos de ingreso por correo, porque publicado no puede saber la dirección de cada persona; publicado, no arranca si falta `JWT_SECRET` o la conexión a Hasura (A12 y A13, en el código). La cookie de la sesión exige servir la web y core-service desde el mismo sitio: Vercel reenvía `/api` a Railway. Los intentos se siguen contando en la memoria de un solo proceso, así que core-service debe correr en una sola instancia. Volver a una versión anterior está escrito en la guía de desarrollo, sin ensayar.
- **Una cuenta, una flota.** Cada cuenta ve solo sus vehículos y no hay roles para compartirlos.
- **El ícono en Safari.** En modo oscuro, la pestaña de Safari muestra el ícono sin su borde gris, porque Safari no le dice al ícono que está en modo oscuro; en Chrome y Edge sí sale. El carro y la línea amarilla se siguen viendo. Lo revisé el 7 de diciembre de 2026 y decidí dejarlo así (evidencia de sesión 21).
- **Lo escrito sin guardar.** Si la persona sale de un formulario sin guardar, lo escrito vuelve al regresar, pero solo en la memoria de la pestaña: se pierde al recargar o al dejar otro formulario a medias.
- **Lo que se revisa a mano.** La configuración de Hasura Cloud y de Neon no tiene prueba automática; se comprueba a mano, como en la evidencia de sesión 18.
