# Evidencia de sesión 29: revisión independiente de la UX/UI

| Proyecto | Integrantes y versión |
|---|---|
| Control Vehicular · DazaDev | Ivan Dario Madrid Daza, trabajo individual. Versión 0.1 del 21 de diciembre de 2026 (borrador). |

**Por qué hago este trabajo.** Decidí seguir puliendo la parte visual hasta el 30 de diciembre de 2026. Le pedí a Claude Code una recomendación apoyada en las skills de diseño, y acepté las tres partes que propuso: revisar los dos detalles del 15 de diciembre que el tablero daba por pendientes, pedir una revisión independiente de cómo quedó la app después de la auditoría de la sesión 28 (la fase 3 que esa auditoría dejó preparada) y probar en mi celular lo que no se puede comprobar en emulación. Es trabajo fuera de la cartilla.

**Estado.** Borrador. Los ocho hallazgos de la revisión independiente que escogí están en el código y probados. Katerin los aprobó, según reporté el 21 de diciembre de 2026; la fecha en que los vio no quedó registrada.

**Autoría.** Escribo en primera persona lo que decidí, pedí hacer o probé. Claude Code (Claude Opus 5.5) revisó el historial, tomó las capturas, lanzó la revisión independiente con un agente aparte de Claude Code (Claude Opus 5.5) y anotó este borrador. Las decisiones son mías.

## 1. Registro de trabajo real

| Fecha real | Trabajo realizado | Comprobación o resultado | Archivos |
|---|---|---|---|
| 21 dic 2026 | Pedí seguir puliendo la parte visual con las skills. Claude Code revisó el tablero y las evidencias 27 y 28, y recomendó tres pasos: los dos detalles del 15 de diciembre, una revisión independiente con la crítica de `impeccable` y una lista de pruebas en mi celular con `mobile-native`. Acepté los tres y que la revisión la haga un agente aparte | — | — |
| 21 dic 2026 | Los dos detalles del 15 de diciembre (las ayudas pequeñas en el celular y el borde doble de un campo con error en modo oscuro) ya se habían resuelto el 16 de diciembre, en el commit `3f64847`, como anotó la evidencia 27 el 18 de diciembre; el tablero los seguía dando por pendientes | En el código, la ayuda y los errores de los campos van a 14 px (`theme/theme.ts`, `MuiFormHelperText`) y un campo con error y con foco no lleva el anillo suave (`theme/theme.ts`, `MuiOutlinedInput`). En la captura del gasto con errores a 360 px en modo oscuro se ve el borde rojo con el contorno de tinta por fuera, sin tercera línea, como lo decidí el 30 de noviembre | — |
| 21 dic 2026 | Claude Code copió los dos scripts de captura de la auditoría de la sesión 28 y capturó la app actual con el Hasura falso: 16 páginas a 1280 y 360 px en claro y en oscuro, y 26 estados a 1280 px en claro y a 360 px en oscuro. Los puertos estaban libres | 122 capturas. Páginas: 85 s, sin desborde horizontal, sin campos de menos de 16 px y sin errores en la consola. Estados: 47 y 44 s, sin errores en la consola | Fuera del repositorio, en `Asesor_Técnico/Sesión_29/revision-independiente/`: `capturas-paginas.mjs`, `capturas-estados.mjs`, `medidas-*.txt`, `capturas/` |
| 21 dic 2026 | Claude Code lanzó un agente aparte para la revisión independiente, con la crítica de la skill `impeccable`, sobre esas capturas y el código, sin cambiar nada. Le dio como contexto la crítica del 19 de diciembre (28/40) y el resumen de lo aplicado y lo descartado, para que no repita lo decidido | El agente usó 75 herramientas en unos 7 minutos. Puntaje: 34/40, frente a 28/40 del 19 de diciembre, sin P1 y sin cambios de identidad. Ocho hallazgos: R1 (P2, el formulario propone un día que ya tiene ingreso) y R2 a R8 (P3). La revisión fue en un solo contexto, sin el detector de la skill, porque los puertos estaban reservados para las capturas | Fuera del repositorio: `Asesor_Técnico/Sesión_29/revision-independiente/critica.md` |
| 21 dic 2026 | Claude Code verificó los ocho hallazgos en el código y en las capturas, como hallazgos por verificar | Los ocho se confirmaron. R1: si no hay día libre antes de hoy, la fecha propuesta es hoy (`ingreso-formulario.ts:60`) y el ingreso del día solo se usa después de enviar (`FormularioIngreso.tsx:139`). R8: no hay `useBlocker` ni `beforeunload` en la web. R5 cambia un texto que escogí en UX3 | — |
| 21 dic 2026 | Claude Code armó la maqueta con los ocho hallazgos: cómo se ven hoy y la propuesta (o las opciones A y B en R1, R2, R7 y R8), aplicada solo en Chrome, a 1280 px en claro y a 360 px en oscuro (R3, a 360 px en oscuro y en claro, porque en escritorio no cambia), con un selector por hallazgo | Tres corridas (51, 43 y 18 s) más la repetición de R8, que recortaba mal el diálogo; 40 capturas, sin errores en la consola. R8 se comprobó en la corrida: con un gasto escrito, «Volver» y atrás dejan el formulario vacío | Fuera del repositorio, en `Asesor_Técnico/Sesión_29/maqueta-revision/`: `capturar.mjs`, `puntos.mjs`, `armar.mjs`, `index.html`, `resultado.json` |
| 21 dic 2026 | Revisé la maqueta y escogí aplicar los ocho: R1, R2 y R8 con la opción A, R7 con la B, y R3, R4, R5 y R6 | — | — |
| 21 dic 2026 | Claude Code aplicó los ocho. R1) Si la fecha del formulario ya tiene un ingreso en la lista, un aviso gris bajo «Fecha» lo dice antes de enviar, con el valor y el enlace «Editar ese ingreso»; después de enviar sigue el error rojo de UX9. R2) El documento pide Tipo, Vencimiento y Nombre, en ese orden; al pulsar «Renovar», el foco va al vencimiento, el campo que ahora sigue al tipo. R3) La regla de UX20 pasó al tema: en el celular, el botón de cualquier aviso va debajo del mensaje, también en la página de ingreso. R4) Si la sesión vence con algo escrito, la página de ingreso dice «Tu sesión terminó. Vuelve a ingresar: lo que estabas escribiendo te espera en el formulario. No recargues la página.»; sin nada escrito, el texto de antes. R5) El formato inesperado dice «Esta página no pudo leer tus datos. Recárgala para seguir.». R6) La dirección desconocida dice «Revisa que la dirección esté completa o vuelve a tus vehículos.». R7) Si la lista de ingresos o de gastos no carga, «Mes» no aparece hasta que cargue. R8) Al salir de un formulario sin guardar (por «Volver», «Cancelar», «Administrar» o el gesto atrás), lo escrito se conserva en la memoria de la pestaña y vuelve al regresar a esa página, con el aviso «Lo que escribiste antes de salir sigue aquí. Revísalo y pulsa «…».»; no se conserva lo que ya se guardó, lo que ya venía escogido (el tipo al renovar) ni un campo que quedó como estaba. Límites de R8: al recargar la página se pierde, hay uno solo (salir de otro formulario lo reemplaza), y si se cierra la sesión con algo escrito y se vuelve a ingresar con la misma cuenta en la misma pestaña, vuelve al abrir ese formulario; con otra cuenta no vuelve | `npm run check`: lint y tipos sin errores (los 4 avisos de siempre), 247 pruebas de core-service y 89 de la web. `npm run build`: sin errores, 647,73 kB (200,16 kB comprimido), con el aviso conocido de los 500 kB. `npm run test:e2e`: 81 pasaron. `npm run test:navegador`: la primera corrida falló en 3 pruebas que esperaban el texto anterior de la sesión vencida (prueba de que R4 funciona), y la prueba nueva de R8 falló porque pulsaba atrás antes de que la ficha reemplazara la página de gastos (el cambio de página va en una transición); con las 3 pruebas al día y la nueva esperando que se quite la página de gastos, pasaron las 14 | `apps/web-app/src/`: `features/ingresos/FormularioIngreso.tsx`, `features/documentos/FormularioDocumento.tsx`, `features/documentos/documento-formulario.ts`, `theme/theme.ts`, `components/EstadoDeCarga.tsx`, `features/auth/PaginaIngreso.tsx`, `features/auth/acceso-context.ts`, `features/auth/AccesoProvider.tsx`, `api/api-client.ts`, `app/routes/AppRoutes.tsx`, `features/ingresos/PaginaIngresos.tsx`, `features/gastos/PaginaGastos.tsx`, `utils/useBorrador.ts`, `components/AvisoBorrador.tsx`, los formularios de gasto y de vehículo, `features/gastos/NuevaCategoria.tsx`; `apps/web-app/e2e/recorrido.spec.ts` |
| 21 dic 2026 | Claude Code capturó el resultado en la app con el Hasura falso, con el mismo recorrido de la maqueta, y agregó la vista «Después» a la maqueta | 16 capturas, de 12 a 77 KB, sin errores en la consola (36 s). R3 va a 360 px en oscuro y en claro, porque en escritorio no cambia | `docs/evidencia-sesion-29/capturas/` (`r1` a `r8`); fuera del repositorio, `Asesor_Técnico/Sesión_29/maqueta-revision/index.html` |
| 21 dic 2026 | Al pedir el commit, reporté que Katerin aprobó los cambios y que la prueba en el celular quedó validada («Todo OK»). Claude Code hizo el commit del código, las pruebas, las capturas y esta evidencia, sin push | Lo reporté yo: la fecha en que Katerin vio los cambios y el resultado de cada paso de la lista del celular no quedaron registrados | — |
| 21 dic 2026 | Con la skill `mobile-native`, Claude Code preparó la lista de pruebas en mi celular con lo que la sesión 28 dejó para un teléfono real | Reporté que la prueba quedó validada (fila anterior), sin el detalle de cada paso | Fuera del repositorio: `Asesor_Técnico/Sesión_29/prueba-en-celular.md` |

## 2. Mis mensajes, tal como los escribí

1. «Sigamos puliendo la parte visual. La idea es nos apoyemos con las skills que tenemos para tal fin. Qué me recomiendas hacer. Gracias»
2. «Si a todo, gracias» (a las preguntas «¿Abro la sesión 29 y empiezo por el punto 1, con su maqueta? ¿Lanzo también el agente aparte para la revisión del punto 2?»)
3. Mis decisiones, copiadas de la maqueta:
   - R1: Aplicar A (aviso bajo «Fecha»)
   - R2: Aplicar A (Tipo, Vencimiento, Nombre)
   - R3: Aplicar
   - R4: Aplicar
   - R5: Aplicar
   - R6: Aplicar
   - R7: Aplicar B (sin «Mes» mientras falla)
   - R8: Aplicar A (conservar en silencio)
4. «Si, haz el commit. Ya katerin aprobó los cambios y valido la prueba en el celular. Todo OK. Gracias» (a la pregunta «¿Hago el commit en `main` con estos cambios, sin subirlo a GitHub?»)

## 3. Pendientes

| Pendiente | Responsable | Fecha |
|---|---|---|
| Al cerrar la sesión: el manual de uso (al renovar, ahora se escribe la fecha y se revisa el nombre; lo escrito se conserva al salir sin guardar) y la lista de pruebas del navegador en la guía de desarrollo | Claude Code | Al cerrar la sesión |
| Pasar Railway al plan Free o al Hobby | Ivan | Antes del 6 de enero de 2027 |

## Historial de versiones

| Versión | Fecha | Cambio |
|---|---|---|
| 0.1 | 21 de diciembre de 2026 | Borrador: la recomendación, los dos detalles del 15 de diciembre ya resueltos, la revisión independiente, su maqueta y los ocho cambios aplicados |
