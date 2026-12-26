# Requerimientos y modelo de datos de la primera versión

Qué quedó hecho de cada historia de usuario, dónde se ve en la app y qué prueba lo protege, y cómo es hoy la base de datos. Estado al 22 de diciembre de 2026. La app está publicada desde el 8 de diciembre: la web en Vercel y core-service en Railway.

Los demás documentos que pide el paquete final (las evidencias se guardan fuera del repositorio desde el 22 de diciembre de 2026):
- Las historias originales, con sus criterios BDD: evidencia de sesión 2, registro histórico.
- Las pantallas del prototipo: evidencia de sesión 3.
- Las rutas de la web: [guía de desarrollo](guia-desarrollo.md), «Vehículos en la web».
- Los contratos de core-service: [API de core-service](api-core-service.md).
- El diseño del modelo antes de programar: evidencia de sesiones 4 y 5.
- Lo que no entró en la primera versión: [backlog futuro](backlog-futuro.md).

## 1. Historias de usuario

**Pruebas.** Las e2e de vehículos, ingresos, gastos, categorías y documentos están en `vehiculos.e2e-spec.ts`. Las de core-service corren con `npm test` (unitarias) y `npm run test:e2e`; el recorrido del navegador, con `npm run test:navegador`. La revisión automática de GitHub las corre todas en cada cambio. La matriz completa está en la evidencia de sesión 19.

### HU-01 — Crear y clasificar vehículos

| Criterio | Estado | Dónde se ve | Prueba |
|---|---|---|---|
| Crear un vehículo como taxi o particular y consultarlo | Hecho (sesión 10) | «Agregar vehículo» y «Mis vehículos» | `vehiculos.spec.ts`, `vehiculos.e2e-spec.ts` |
| Sin clasificación no se guarda | Hecho: el formulario pide «Elige si es taxi o particular.» y la base lo exige | El formulario del vehículo | `vehiculos.e2e-spec.ts` |
| Pendiente de entonces: los campos obligatorios de cada tipo | Resuelto: placa, marca, modelo y tipo; en el taxi, la cuota diaria (el conductor es opcional); en el particular, si está habilitado para inDrive | El formulario del vehículo | `vehiculos.spec.ts`, `vehiculos.e2e-spec.ts` |

### HU-02 — Registrar ingresos y ajustar la cuota del taxi

| Criterio | Estado | Dónde se ve | Prueba |
|---|---|---|---|
| Ver la cuota del taxi | Hecho | «Mis vehículos» y el detalle del vehículo | `vehiculos.e2e-spec.ts` |
| Cambiar la cuota | Hecho | «Editar» en el vehículo | `vehiculos.spec.ts`, `vehiculos.e2e-spec.ts` |
| Registrar un valor menor que la cuota, o cero, con su motivo | Hecho (sesiones 12 y 13) | Los ingresos del vehículo | `ingresos.service.spec.ts`, e2e |
| Registrar el total diario de inDrive | Hecho, solo en particulares habilitados | Los ingresos del vehículo | `ingresos.service.spec.ts`, e2e |
| Pendiente de entonces: si el valor del día cambia la cuota | Resuelto: solo queda en el registro de ese día | Los ingresos del vehículo | `vehiculos.e2e-spec.ts` |
| Pendiente de entonces: desde cuándo aplica una cuota cambiada | Por definir ([backlog futuro](backlog-futuro.md)) | — | — |

Además: un solo ingreso por vehículo y fecha, sin fechas futuras. El recorrido del navegador registra el ingreso del día (`recorrido.spec.ts`).

### HU-03 — Registrar gastos y mantener categorías

| Criterio | Estado | Dónde se ve | Prueba |
|---|---|---|---|
| Registrar un gasto con fecha, valor, descripción y categoría | Hecho (sesión 15) | Los gastos del vehículo | `gastos.service.spec.ts`, e2e |
| Agregar una categoría y usarla en el gasto | Hecho: desde el gasto («Nueva categoría») o desde «Administrar» | Los gastos y las categorías | `categorias.service.spec.ts`, e2e |
| Editar una categoría | Hecho: se renombra, y los gastos que la usan muestran el nombre nuevo | «Administrar», en el formulario del gasto | `categorias.service.spec.ts` |
| Categorías iniciales | Combustible, Lavado, Mantenimiento y Repuestos, más «Ahorro prima conductor»; las crea el script SQL de la cuenta | — | — |
| Pendiente de entonces: qué pasa con una categoría usada | Resuelto: no se elimina; se desactiva y se puede volver a activar | «Administrar», en el formulario del gasto | `categorias.service.spec.ts`, e2e |

### HU-04 — Registrar y consultar documentos

| Criterio | Estado | Dónde se ve | Prueba |
|---|---|---|---|
| Guardar SOAT o tecnomecánica con nombre y vencimiento, sin archivo | Hecho (sesión 16) | Los documentos del vehículo | `documentos.service.spec.ts`, e2e |
| Sin nombre o vencimiento no se guarda | Hecho | El formulario del documento | `vehiculos.e2e-spec.ts` |
| Ver y descargar el archivo de soporte | Fase posterior ([backlog futuro](backlog-futuro.md)) | — | — |
| Pendiente de entonces: extensiones y límites de los archivos | Fase posterior | — | — |

Además, agregado en la sesión 16: el estado de cada documento (vigente, por vencer, vencido o renovado), calculado con la fecha de Bogotá, y «Documentos por renovar» en «Mis vehículos», con los vencidos y los que vencen en 15 días o menos.

### HU-05 — Consultar información por vehículo

| Criterio | Estado | Dónde se ve | Prueba |
|---|---|---|---|
| Ver los registros de un vehículo | Hecho: el detalle, con los totales del mes, y las páginas de ingresos, gastos y documentos de ese vehículo, con filtro por mes | El detalle del vehículo | `vehiculos.e2e-spec.ts` |
| Sin un vehículo, los movimientos no aparecen como de un vehículo | Hecho: los ingresos, gastos y documentos solo se consultan dentro de su vehículo | — | — |

### Lo que se agregó fuera de las historias

| Qué | De dónde viene | Prueba |
|---|---|---|
| Ingresar con correo y contraseña; cada cuenta ve solo su flota | Pedido del instructor; sesión 9 | `acceso.e2e-spec.ts`, `vehiculos.e2e-spec.ts` |
| Editar y eliminar vehículos, ingresos, gastos y documentos, con confirmación | Reglas de la sesión 3 | Unitarias y e2e de cada dominio |
| Un vehículo con registros se desactiva en lugar de eliminarse | Reglas de la sesión 3 | `vehiculos.spec.ts`, e2e |
| Volver a activar un vehículo desactivado | Pedido de Katerin del 3 de diciembre de 2026, para un carro en el taller; sesión 20 | `vehiculos.spec.ts`, `vehiculos.e2e-spec.ts` |

## 2. Modelo de datos actual

La base tiene siete tablas. Las seis del diseño de las sesiones 4 y 5 se crearon tal como se diseñaron (migración `modelo_inicial`). La sesión 9 agregó `sesiones`, y la sesión 18, reglas que la base revisa al guardar. La sesión 32 agregó `es_ahorro_prima` y `ingreso_id`, para el ahorro automático de la prima (migración `ahorro_prima`).

```mermaid
erDiagram
  usuarios ||--o{ vehiculos : tiene
  usuarios ||--o{ categorias_gasto : tiene
  usuarios ||--o{ sesiones : abre
  vehiculos ||--o{ ingresos : recibe
  vehiculos ||--o{ gastos : tiene
  vehiculos ||--o{ documentos : tiene
  categorias_gasto ||--o{ gastos : clasifica
  ingresos |o--o| gastos : "crea el ahorro"
```

| Tabla | Qué guarda | Reglas que revisa la base |
|---|---|---|
| `usuarios` | La cuenta: nombre, correo, el hash de la contraseña y si está activa | Correo único |
| `vehiculos` | Placa, marca, modelo, tipo, conductor, cuota diaria, si trabaja en inDrive y si está activo | Placa en mayúsculas y única en cada cuenta; tipo TAXI o PARTICULAR; solo el taxi tiene conductor y cuota (obligatoria); solo un particular se habilita para inDrive. Si tiene ingresos, no cambia a un tipo que ya no les corresponda (sesión 18) |
| `ingresos` | Fecha, valor, tipo (TAXI o INDRIVE), la cuota de ese día, motivo y nota | Uno por vehículo y fecha; valor de cero o más; en el taxi, motivo cuando el valor es distinto de la cuota. Que el vehículo esté activo y que el ingreso corresponda a su tipo (sesión 18) |
| `categorias_gasto` | Las categorías de cada cuenta, si están activas y cuál es la del ahorro para la prima | Nombre único en la cuenta, sin distinguir mayúsculas; una sola categoría del ahorro por cuenta |
| `gastos` | Fecha, valor, descripción, categoría y, en el ahorro automático, el ingreso que lo creó | Valor mayor que cero; que el vehículo esté activo (sesión 18); un ahorro por ingreso, que se elimina con él |
| `documentos` | Tipo (SOAT o TECNOMECANICA), nombre y vencimiento | Que el vehículo esté activo (sesión 18) |
| `sesiones` | Las renovaciones de cada ingreso: un resumen (hash) del token, su familia y sus vencimientos | Token único; ninguna renovación vence después que su familia |

core-service revisa además lo que la base no puede: que cada registro sea de la cuenta con sesión, que la fecha no sea futura y que la categoría esté activa. El estado de los documentos y los totales del mes no se guardan: core-service los calcula al consultar.

**Dónde está.** Las tablas, en `infra/hasura/migrations/default/`; los datos de ejemplo, en `infra/hasura/seeds/default/`; la configuración de Hasura, en `infra/hasura/metadata/metadata.json`. Cómo reconstruir la base desde cero está en la [guía de desarrollo](guia-desarrollo.md).
