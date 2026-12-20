# Control Vehicular

Control Vehicular es la versión web, para escritorio y celular, de VehicleControlApp, la app Android. DazaDev desarrolla el producto e Ivan Dario Madrid Daza es el responsable. El trabajo es individual. Katerin, propietaria y administradora de una pequeña flota, es la usuaria inicial.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/imagenes/ingreso-oscuro.png">
    <img src="docs/imagenes/ingreso-claro.webp" width="440" alt="Pantalla de ingreso de Control Vehicular: el nombre de la app, un sedán y un taxi sobre una vía, y la tarjeta «Ingresa a tu cuenta» con el correo, la contraseña y el botón «Ingresar».">
  </picture>
</p>

## Objetivo

Quiero pasar a una aplicación web el control de vehículos, ingresos, gastos y documentos que actualmente se lleva en un cuaderno, para consultar esa información por vehículo.

## Alcance inicial

El MVP contempla:

- Crear vehículos y clasificarlos como taxi o particular.
- Registrar los ingresos diarios: cuota del taxi, que Katerin puede cambiar, o total variable de inDrive en particulares habilitados.
- Registrar gastos por fecha, valor, descripción y categoría. Las categorías iniciales son Combustible, Lavado, Mantenimiento, Repuestos y Ahorro prima conductor.
- Registrar SOAT y tecnomecánica con su vencimiento, adjuntar un archivo y luego visualizarlo o descargarlo.
- Consultar la información por vehículo.

Por recomendación del instructor técnico (27 de octubre de 2026), la primera versión se limita a vehículos, ingresos, gastos, categorías, registro de SOAT y tecnomecánica sin archivo, consulta por vehículo e ingreso con correo y contraseña. Pasan a una fase posterior el registro propio y la recuperación de contraseña, el almacenamiento de archivos, el resumen mensual y el registro automático del ahorro diario para la prima del conductor.

## Estado actual

Es un monorepo con `apps/web-app` (React, TypeScript y Material UI) y `apps/core-service` (NestJS). En desarrollo local, la titular ingresa, gestiona sus vehículos y registra, consulta por mes, edita y elimina los ingresos y los gastos de cada vehículo, administra sus categorías de gasto y ve los totales del mes en el detalle. También registra, edita y elimina el SOAT y la tecnomecánica de cada vehículo, sin archivo, ve su estado en el detalle y ve en «Mis vehículos» los documentos vencidos o que vencen en los próximos 15 días. Probé este flujo manualmente con la cuenta de prueba conectada a Neon y Hasura Cloud. Desde la sesión 14, todas las pantallas usan el estilo «Bitácora de ruta»: tinta, papel y amarillo de ruta. Con la sesión 16, la primera versión quedó completa en desarrollo local; adjuntar archivos queda para una fase posterior. La sesión 17 renovó la parte visual, con la letra Saira y una nueva pantalla de ingreso, y si el servidor no responde, la app lleva al ingreso. Con la sesión 18, la base revisa al guardar que el vehículo siga activo y que el ingreso corresponda a su tipo, para que dos acciones al mismo tiempo no dejen datos que rompan esas reglas. Desde la sesión 19, GitHub revisa los tipos, la compilación y las pruebas en cada push, incluido un recorrido del navegador. La sesión 20 sumó el manual de uso para Katerin, la opción de volver a activar un vehículo y ajustes de tamaño en celular y escritorio. Con la sesión 21, recargar dos veces seguidas ya no cierra la sesión, la app muestra un aviso con «Recargar la página» si una pantalla falla y la web tiene pruebas unitarias de sus formularios. Con la sesión 22, la app está publicada en https://vehicle-control-flax.vercel.app: la web en Vercel y core-service en Railway, con una base y un Hasura de producción. La comprobé con la cuenta de demostración en Chrome, Safari y el celular, y el 8 de diciembre de 2026 Katerin la usó con su cuenta, desde su celular, en una validación con dos usuarios. Cómo se publica está en la [guía de desarrollo](docs/guia-desarrollo.md#publicar-en-railway-y-vercel). La sesión 23 pulió «Mis vehículos» con skills de diseño: papel gris en modo claro, los conteos en una línea, «Documentos por renovar» y los vehículos desactivados en su propio grupo; Katerin lo aprobó. Con la sesión 24, a partir de un diagnóstico técnico, la web se revisa en modo `strict`, core-service no arranca publicado sin la dirección de la web y el repositorio tiene licencia MIT. Con la sesión 25, a partir de una auditoría técnica, el ingreso tiene también un límite total de intentos, una cifra con los puntos mal puestos ya no se guarda con otro valor y GitHub prueba las reglas de la base con PostgreSQL. Con la sesión 27, la parte visual tiene detalles propios (el botón sol y luna, el carro en la ruta al cargar, el saludo según la hora y el sello al guardar) y ajustes de uso diario, espacios y accesibilidad, que Katerin aprobó. Con la sesión 28, dos revisiones de código cerraron casos en que se podía perder o repetir lo escrito, y una auditoría de UX/UI pulió mensajes, avisos y formularios.

El avance de cada sesión está en el [índice de evidencias](docs/evidencias.md), y los acuerdos y decisiones pendientes, en el [contexto del proyecto](docs/contexto-proyecto.md). El [prototipo de la sesión 3](https://tecno85.github.io/vehicle-control-app-web/) sigue publicado en GitHub Pages para recorrer las pantallas; sus acciones son simuladas y no guarda nada.

## Cómo ejecutarlo

Necesitas Node.js 24 LTS y npm 12. Si usas fnm, `fnm use` toma la versión del archivo `.node-version`.

1. Instala las dependencias desde la raíz: `npm install`.
2. Crea el archivo de entorno de la web: `cp apps/web-app/.env.example apps/web-app/.env`.
3. Crea y completa el de core-service, como explica la [guía de desarrollo](docs/guia-desarrollo.md) en «Conectar core-service con Hasura».
4. En una terminal, arranca core-service: `npm run dev:api`. En otra, la web: `npm run dev:web`.
5. Abre http://localhost:5173 e ingresa con una cuenta de prueba («Ingresar con las cuentas de prueba», en la guía).

| Comando | Qué hace |
|---|---|
| `npm run build` | Compila las dos apps |
| `npm test` | Pruebas unitarias de las dos apps: las reglas de core-service y, en la web, las de los formularios y el acceso |
| `npm run test:e2e` | Pruebas de core-service con un Hasura simulado |
| `npm run lint` | Revisión de estilo con oxlint en las dos apps |
| `npm run check` | El lint, los tipos y las pruebas unitarias de las dos apps juntos, en unos segundos |
| `npm run test:navegador` | El recorrido del navegador con Playwright. La primera vez, `npx playwright install chromium` desde `apps/web-app` |

Si algo falla, la guía de desarrollo tiene una tabla de «Solución de problemas».

## Documentación

| Documento | Qué tiene |
|---|---|
| [Manual de uso](docs/manual-de-uso.md) | Cómo usar la app, en palabras sencillas, para la titular de la flota |
| [Requerimientos y modelo de datos](docs/requerimientos-y-modelo.md) | Qué quedó hecho de cada historia, dónde se ve y qué prueba lo protege, y las tablas de la base |
| [Backlog futuro y defectos conocidos](docs/backlog-futuro.md) | Lo que falta, lo que conviene mejorar y los límites de la primera versión |
| [Guía de desarrollo](docs/guia-desarrollo.md) | Requisitos, solución de problemas, conexión con Hasura y cómo reconstruirla, cuentas de prueba, pantallas de vehículos, guía visual, prototipo y versiones comprobadas |
| [API de core-service](docs/api-core-service.md) | Qué permite cada ruta, cómo funciona la sesión, los errores y el contrato de vehículos |
| [Contexto del proyecto](docs/contexto-proyecto.md) | Alcance, acuerdos con Katerin y con el instructor, y decisiones pendientes |
| [Evidencias](docs/evidencias.md) | El índice de las sesiones, con su semana de la cartilla, fecha, estado y el enlace a cada evidencia, con sus prompts y comprobaciones |

## Organización del repositorio

```text
.
├── apps/
│   ├── core-service/          # NestJS: ingreso, sesión, vehículos y cliente de Hasura
│   └── web-app/               # React, TypeScript, Vite y Material UI
├── docs/                      # Guía, API, contexto, evidencias y su índice
│   └── evidencia-sesion-N/    # Capturas y recursos de cada evidencia
├── infra/hasura/              # Migraciones, datos de prueba y metadata de Hasura
├── prototipo-web-sesion-3/    # Prototipo de revisión, con su propio npm
├── .github/workflows/         # Revisión automática y publicación manual del prototipo
├── .node-version              # Node 24 para el monorepo
├── LICENSE                    # Licencia MIT
└── package.json               # Workspaces de npm y atajos del monorepo
```

Por indicación del instructor en la sesión 6, el monorepo usa React con TypeScript, Vite y Material UI, NestJS y npm workspaces.
