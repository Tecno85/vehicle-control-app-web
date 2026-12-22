# Control Vehicular

Control Vehicular es una aplicación web, para computador y celular, que lleva las cuentas de una pequeña flota de taxis y particulares: los ingresos de cada día, los gastos y los vencimientos del SOAT y la tecnomecánica.

**Está publicada en https://vehicle-control-flax.vercel.app.** Se ingresa con una cuenta creada antes; todavía no hay registro propio.

La desarrolla DazaDev, y yo, Ivan Dario Madrid Daza, soy el responsable; el trabajo es individual. Es la versión web de VehicleControlApp, la app Android. La usuaria inicial es Katerin, propietaria y administradora de la flota.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/imagenes/ingreso-oscuro.png">
    <img src="docs/imagenes/ingreso-claro.webp" width="440" alt="Pantalla de ingreso de Control Vehicular: el nombre de la app, un sedán y un taxi sobre una vía, y la tarjeta «Ingresa a tu cuenta» con el correo, la contraseña y el botón «Ingresar».">
  </picture>
</p>

## Objetivo

Quiero pasar a una aplicación web el control que Katerin llevaba en un cuaderno cuando empezó el proyecto, para consultar la información de cada vehículo en un solo lugar.

## Alcance inicial

Por recomendación del instructor técnico (27 de octubre de 2026), la primera versión se limita a lo principal:

- **Vehículos:** se clasifican como taxi o particular, y se consulta la información de cada uno.
- **Ingresos diarios:** la cuota del taxi, que Katerin puede cambiar, o el total de inDrive en los particulares habilitados.
- **Gastos:** con fecha, valor, descripción y categoría.
- **Documentos:** el SOAT y la tecnomecánica, con su vencimiento y sin archivo.
- **Acceso:** con correo y contraseña. Cada cuenta ve solo su propia flota.

Quedan para una fase posterior el registro propio, la recuperación de la contraseña, los archivos de los documentos, el resumen mensual y el registro automático del ahorro para la prima del conductor. El detalle está en el [backlog futuro](docs/backlog-futuro.md).

## Estado actual

La primera versión está completa y publicada desde el 8 de diciembre de 2026, con todo lo del alcance inicial. Además, la app muestra los totales de cada mes, avisa de los documentos vencidos o que vencen en los próximos 15 días y permite corregir o eliminar lo registrado.

<p align="center">
  <img src="docs/imagenes/manual/mis-vehiculos.webp" width="720" alt="«Mis vehículos», con datos de ejemplo: arriba, los documentos por renovar; debajo, una tarjeta por vehículo con su placa y el botón para registrar.">
</p>

**Cómo está hecha.** La web (React, TypeScript, Vite y Material UI) solo habla con core-service (NestJS), que revisa la sesión y las reglas y consulta la base de datos, PostgreSQL en Neon, a través de Hasura Cloud. La web está en Vercel y core-service, en Railway; cómo se publican está en la [guía de desarrollo](docs/guia-desarrollo.md#publicar-en-railway-y-vercel).

**Cómo se comprueba.** En cada push, GitHub revisa el estilo, los tipos, la compilación y las pruebas, incluidos un recorrido del navegador y las reglas de la base con PostgreSQL. Katerin la usó con su cuenta, desde su celular, el 8 de diciembre de 2026, y después aprobó los cambios que le fui mostrando.

Los acuerdos, las decisiones con su fecha y lo pendiente están en el [contexto del proyecto](docs/contexto-proyecto.md).

## Cómo ejecutarlo

Necesitas Node.js 24 LTS y npm 12. Si usas fnm, `fnm use` toma la versión del archivo `.node-version`.

1. Descarga el proyecto e instala sus dependencias:

   ```sh
   git clone https://github.com/Tecno85/vehicle-control-app-web.git
   cd vehicle-control-app-web
   npm install
   ```

2. Crea el archivo de entorno de la web: `cp apps/web-app/.env.example apps/web-app/.env`.
3. Crea y completa el de core-service, como explica la guía en [Conectar core-service con Hasura](docs/guia-desarrollo.md#conectar-core-service-con-hasura).
4. En una terminal, arranca core-service: `npm run dev:api`. En otra, la web: `npm run dev:web`.
5. Abre http://localhost:5173 e ingresa con una cuenta de prueba, creada como explica [Ingresar con las cuentas de prueba](docs/guia-desarrollo.md#ingresar-con-las-cuentas-de-prueba).

Para revisar el código no hacen falta la base ni claves: después del paso 1, todos estos comandos funcionan con datos ficticios.

| Comando | Qué hace |
|---|---|
| `npm run check` | La comprobación rápida: el estilo, los tipos y las pruebas unitarias de las dos apps |
| `npm run test:e2e` | Las pruebas de core-service, con un Hasura simulado |
| `npm run test:navegador` | El recorrido en un navegador real, con Playwright. La primera vez, `npx playwright install chromium` desde `apps/web-app` |
| `npm run build` | Compila las dos apps |

Si algo falla, mira [Solución de problemas](docs/guia-desarrollo.md#solución-de-problemas) en la guía.

## Documentación

| Documento | Qué tiene |
|---|---|
| [Manual de uso](docs/manual-de-uso.md) | Cómo usar la app, en palabras sencillas, para la titular de la flota |
| [Requerimientos y modelo de datos](docs/requerimientos-y-modelo.md) | Qué quedó hecho de cada historia, dónde se ve y qué prueba lo protege, y las tablas de la base |
| [Backlog futuro y defectos conocidos](docs/backlog-futuro.md) | Lo que falta, lo que conviene mejorar y los límites de la primera versión |
| [Guía de desarrollo](docs/guia-desarrollo.md) | Requisitos, solución de problemas, conexión con Hasura y cómo reconstruirla, cuentas de prueba, publicación, pantallas de la web, guía visual y versiones comprobadas |
| [API de core-service](docs/api-core-service.md) | Qué permite cada ruta, cómo funciona la sesión, los errores y el contrato de cada recurso |
| [Contexto del proyecto](docs/contexto-proyecto.md) | Alcance, acuerdos con Katerin y con el instructor, y decisiones pendientes |

## Organización del repositorio

```text
.
├── apps/
│   ├── core-service/          # NestJS: ingreso, sesión, vehículos con sus registros y cliente de Hasura
│   └── web-app/               # React, TypeScript, Vite y Material UI
├── docs/                      # Manual, guía, API, requerimientos, contexto y backlog
├── infra/hasura/              # Migraciones, reglas de la base, datos de prueba y metadata
├── .github/workflows/         # Revisión automática
├── .node-version              # Node 24 para el monorepo
├── LICENSE                    # Licencia MIT
├── AGENTS.md                  # Reglas del proyecto para las herramientas de IA
└── package.json               # Workspaces de npm y atajos del monorepo
```

Es un monorepo con npm workspaces. Las tecnologías principales las indicó el instructor.
