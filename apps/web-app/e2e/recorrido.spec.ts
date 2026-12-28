import { expect, test, type BrowserContext, type Page, type Route } from '@playwright/test'
import { CORREO, CORREO_AHORRO, CORREO_BORRADOR, CORREO_CATEGORIAS, CORREO_FECHAS, CORREO_PARTICULAR, CORREO_RENOVAR, CORREO_SEGUNDA, CORREO_VENCIDA } from './hasura-falso.ts'

// El flujo principal, como lo haría Katerin: ingresar, recargar sin volver a
// escribir la contraseña y registrar el ingreso del día de su taxi.
test('ingresa, sigue dentro al recargar y registra el ingreso del día', async ({ page }) => {
  await page.goto('/')
  await expect(page).toHaveURL(/\/ingresar/)
  await page.getByLabel('Correo').fill(CORREO)
  await page.getByLabel('Contraseña', { exact: true }).fill(process.env.CONTRASENA_E2E ?? '')
  await page.getByRole('button', { name: 'Ingresar' }).click()

  const flota = page.getByRole('heading', { level: 1, name: 'Mis vehículos' })
  await expect(flota).toBeVisible()
  await expect(page.getByText('XYZ789').first()).toBeVisible()

  // La recarga usa la cookie de renovación: no debe pedir la contraseña.
  await page.reload()
  await expect(flota).toBeVisible()

  await page.goto('/vehiculos/1/ingresos')
  await expect(page.getByRole('heading', { level: 1, name: /Ingresos de/ })).toBeVisible()
  // La fecha ya viene con la de hoy; el valor es la cuota del taxi.
  await page.getByLabel('Valor recibido').fill('60000')
  await page.getByRole('button', { name: 'Guardar ingreso' }).click()

  await expect(page.getByText(/^Ingreso guardado/)).toBeVisible()
  await expect(page.locator('main ul li').filter({ hasText: '60.000' })).toHaveCount(1)
  // El formulario vuelve a proponer hoy, que ya tiene ingreso: lo dice antes de enviar (R1 de la sesión 29).
  await expect(page.getByText(/^Ya registraste el .* \(\$\s60\.000\)\. Editar ese ingreso o elige otra fecha\.$/)).toBeVisible()
  await expect(page.getByRole('link', { name: 'Editar ese ingreso' })).toBeVisible()
})

// Hallazgo LOW-1 de la auditoría de la sesión 25: un destino disfrazado («/\otro.sitio», que el
// navegador lee como «//otro.sitio») dejaba la pantalla «Algo falló» después de ingresar.
test('con un destino de otro sitio en «volver», al ingresar va a Mis vehículos', async ({ page }) => {
  await page.goto('/ingresar?volver=/%5Cotro.sitio/vehiculos')
  await page.getByLabel('Correo').fill(CORREO)
  await page.getByLabel('Contraseña', { exact: true }).fill(process.env.CONTRASENA_E2E ?? '')
  await page.getByRole('button', { name: 'Ingresar' }).click()

  await expect(page.getByRole('heading', { level: 1, name: 'Mis vehículos' })).toBeVisible()
  await expect(page).toHaveURL('http://localhost:5173/vehiculos')
})

// Material UI 9 ignora `color="text.secondary"` en Typography y no avisa: el texto salía en tinta, como lo
// principal. El nombre que reconoce es `textSecondary` (sesión 32).
test('los textos secundarios salen en gris y no en tinta', async ({ page }) => {
  await abrirIngreso(page, '/ingresar')
  await expect(page.getByText('Organiza la información de tus vehículos en un solo lugar.')).toHaveCSS('color', 'rgb(90, 95, 106)')
})

// Sin sesión, la página de ingreso pregunta a core-service, que responde 401. Aquí se responde sin
// llegar a él, porque acepta 60 renovaciones por minuto entre todas las cuentas y el recorrido completo
// ya las pasaba (sesión 32). La primera prueba sí hace la pregunta real.
async function abrirIngreso(page: Page, direccion: string) {
  await page.route('**/api/sesion/renovar', (ruta) => ruta.fulfill({
    status: 401,
    headers: { 'Access-Control-Allow-Origin': 'http://localhost:5173', 'Access-Control-Allow-Credentials': 'true' },
    json: { codigo: 'SESION_REQUERIDA', mensaje: 'Necesitas ingresar.' },
  }), { times: 1 })
  await page.goto(direccion)
}

// El aviso para instalar la app (sesión 34). El navegador lo permite con `beforeinstallprompt`; aquí se
// simula, y sin el manifiesto Chromium no manda el suyo. Llega antes que el formulario, como en Chrome.
const PERMITIR_INSTALAR = (respuesta: 'accepted' | 'dismissed') => `{
  const evento = new Event('beforeinstallprompt', { cancelable: true })
  evento.prompt = async () => ({ outcome: '${respuesta}' })
  window.dispatchEvent(evento)
}`

async function abrirConAviso(page: Page, respuesta: 'accepted' | 'dismissed') {
  await page.route('**/manifest.webmanifest', (ruta) => ruta.abort())
  await page.addInitScript(`document.addEventListener('DOMContentLoaded', () => ${PERMITIR_INSTALAR(respuesta)})`)
  await abrirIngreso(page, '/ingresar')
  const aviso = page.getByRole('region', { name: 'Instalar la app' })
  await expect(aviso).toBeVisible()
  return {
    aviso,
    crear: aviso.getByRole('button', { name: 'Crear' }),
    ahoraNo: aviso.getByRole('button', { name: 'Ahora no' }),
    listo: page.getByRole('status').filter({ hasText: 'Listo, ya tienes el acceso directo' }),
  }
}

test('«Crear» espera en su sitio y dice «Listo» cuando la app queda instalada', async ({ page }) => {
  const { aviso, crear, listo } = await abrirConAviso(page, 'accepted')
  await crear.click()
  await expect(aviso.getByRole('button', { name: 'Creando…' })).toBeDisabled()
  await expect(listo).toHaveCount(0)
  await page.evaluate(`window.dispatchEvent(new Event('appinstalled'))`)
  await expect(listo).toBeVisible()
  await expect(aviso).toHaveCount(0)
})

test('si se cancela en la ventana del navegador, el aviso se va y no vuelve hasta recargar', async ({ page }) => {
  const { aviso, crear, listo } = await abrirConAviso(page, 'dismissed')
  await crear.click()
  await expect(aviso).toHaveCount(0)
  await page.evaluate(PERMITIR_INSTALAR('dismissed'))
  await expect(aviso).toHaveCount(0)
  await expect(listo).toHaveCount(0)
})

test('«Ahora no» quita el aviso para siempre y, con el teclado, lleva al correo', async ({ page }) => {
  const { aviso, ahoraNo } = await abrirConAviso(page, 'accepted')
  await ahoraNo.press('Enter')
  await expect(aviso).toHaveCount(0)
  await expect(page.getByLabel('Correo')).toBeFocused()
  await abrirIngreso(page, '/ingresar')
  await expect(page.getByLabel('Correo')).toBeVisible()
  await expect(aviso).toHaveCount(0)
})

// Hallazgos de la revisión de código de la sesión 34: si la instalación fallaba, «Creando…» no tenía salida.
test('si la app no termina de instalarse, el aviso se puede cerrar y se quita solo a los 30 segundos', async ({ page }) => {
  await page.clock.install()
  const { aviso, crear, ahoraNo, listo } = await abrirConAviso(page, 'accepted')
  await crear.click()
  await expect(aviso.getByRole('button', { name: 'Creando…' })).toBeVisible()
  await expect(ahoraNo).toBeEnabled()
  await page.clock.fastForward(30_000)
  await expect(aviso).toHaveCount(0)
  // Si termina después, «Listo» ya no sale: movería el formulario.
  await page.evaluate(`window.dispatchEvent(new Event('appinstalled'))`)
  await expect(listo).toHaveCount(0)
})

// Y si el permiso del navegador llegaba tarde, el aviso bajaba las casillas mientras se escribía.
test('si el permiso para instalar llega con el formulario a la vista, el aviso no sale', async ({ page }) => {
  await page.route('**/manifest.webmanifest', (ruta) => ruta.abort())
  await abrirIngreso(page, '/ingresar')
  const correo = page.getByLabel('Correo')
  await expect(correo).toBeVisible()
  const antes = await correo.boundingBox()
  await page.evaluate(PERMITIR_INSTALAR('accepted'))
  await page.waitForTimeout(300)
  await expect(page.getByRole('region', { name: 'Instalar la app' })).toHaveCount(0)
  expect(await correo.boundingBox()).toEqual(antes)
})

// Al abrir desde el ícono de Android, el carrito va sobre la tinta; en el navegador sigue la bienvenida (sesión 34).
test('abierta desde el ícono en Android, la app comprueba la sesión con el carrito sobre la tinta', async ({ browser }) => {
  const contexto = await browser.newContext({ userAgent: 'Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Mobile Safari/537.36' })
  const pagina = await contexto.newPage()
  let responder = () => {}
  await pagina.route('**/api/sesion/renovar', async (ruta) => {
    await new Promise<void>((listo) => { responder = listo })
    await responderTokenVencido(ruta)
  })
  const barra = pagina.locator('meta[name="theme-color"]').first()
  const bienvenida = pagina.getByText('Organiza la información de tus vehículos en un solo lugar.')

  await pagina.goto('/')
  await expect(pagina.getByText('Comprobando tu sesión…')).toBeVisible()
  await expect(bienvenida).toBeVisible()
  await expect(pagina.locator('link[rel="manifest"]')).toHaveAttribute('href', '/manifest-android.webmanifest')

  await pagina.addInitScript(`{
    const original = window.matchMedia.bind(window)
    window.matchMedia = (consulta) => consulta === '(display-mode: standalone)' ? { matches: true } : original(consulta)
  }`)
  await pagina.goto('/')
  await expect(pagina.getByText('Comprobando tu sesión…')).toBeVisible()
  await expect(bienvenida).toHaveCount(0)
  await expect(pagina.getByRole('main')).toHaveCSS('background-color', 'rgb(20, 24, 31)')
  await expect(barra).toHaveAttribute('content', '#14181F')

  // Al terminar, la barra vuelve al papel.
  responder()
  await expect(pagina.getByRole('heading', { name: 'Ingresa a tu cuenta' })).toBeVisible()
  await expect(barra).toHaveAttribute('content', '#F1F2F4')
  await contexto.close()
})

async function ingresar(page: Page, correo: string) {
  await abrirIngreso(page, '/ingresar')
  await llenarIngreso(page, correo)
  await expect(page.getByRole('heading', { level: 1, name: 'Mis vehículos' })).toBeVisible()
}

async function llenarIngreso(page: Page, correo: string) {
  await page.getByLabel('Correo').fill(correo)
  await page.getByLabel('Contraseña', { exact: true }).fill(process.env.CONTRASENA_E2E ?? '')
  await page.getByRole('button', { name: 'Ingresar' }).click()
}

// R4 de la revisión independiente de la sesión 29: si la sesión vence con algo escrito, la página de
// ingreso dice que se conserva y que no hay que recargar.
const SESION_CON_BORRADOR = 'Tu sesión terminó. Vuelve a ingresar: lo que estabas escribiendo te espera en el formulario. No recargues la página.'

// La respuesta de core-service cuando ya pasaron los 15 minutos del token.
function responderTokenVencido(ruta: Route) {
  return ruta.fulfill({
    status: 401,
    headers: { 'Access-Control-Allow-Origin': 'http://localhost:5173', 'Access-Control-Allow-Credentials': 'true' },
    json: { codigo: 'SESION_REQUERIDA', mensaje: 'Necesitas ingresar para ver esta información.' },
  })
}

// Hallazgo A-01 de la revisión del 19/12/2026: la cookie es una sola para todo el navegador, y lo
// escrito en una cuenta se guardaba en la que se abrió después en otra pestaña.
test('si en otra pestaña se ingresa con otra cuenta, lo escrito no se guarda en ella', async ({ page, context }) => {
  await ingresar(page, CORREO)
  await page.goto('/vehiculos/nuevo')
  await page.getByLabel('Particular').check()
  await page.getByLabel('Placa').fill('NUE111')
  await page.getByLabel('Marca').fill('Marca de ejemplo')
  await page.getByLabel('Modelo').fill('Modelo de ejemplo')

  const otra = await context.newPage()
  // Entra sin contraseña: las dos pestañas comparten la cookie.
  await otra.goto('/vehiculos')
  await otra.getByRole('button', { name: 'Cerrar sesión' }).click()
  await expect(otra).toHaveURL(/\/ingresar/)
  await ingresar(otra, CORREO_SEGUNDA)

  const envios: string[] = []
  await page.route('**/api/vehiculos', async (ruta) => {
    if (ruta.request().method() !== 'POST') return ruta.continue()
    envios.push(ruta.request().url())
    if (envios.length > 1) return ruta.continue()
    return responderTokenVencido(ruta)
  })
  await page.getByRole('button', { name: 'Guardar' }).click()

  await expect(page).toHaveURL(/\/ingresar/)
  await expect(page.getByText('En otra pestaña se ingresó con otra cuenta. Vuelve a ingresar.')).toBeVisible()
  expect(envios).toHaveLength(1)
  await otra.reload()
  await expect(otra.getByRole('heading', { level: 1, name: 'Mis vehículos' })).toBeVisible()
  await expect(otra.getByText('NUE111')).toHaveCount(0)
})

// Hallazgo M-01 de la misma revisión: la base guardaba, la respuesta se perdía y el reintento
// dejaba dos gastos iguales.
test('si se pierde la respuesta al guardar un gasto, el reintento no lo repite', async ({ page }) => {
  await ingresar(page, CORREO)
  await page.goto('/vehiculos/1/gastos')
  await page.getByLabel('Valor').fill('20000')
  await page.getByRole('combobox', { name: 'Categoría' }).selectOption({ label: 'Lavado' })
  await page.getByLabel('Descripción').fill('Lavado de prueba')

  let envios = 0
  await page.route('**/api/vehiculos/1/gastos', async (ruta) => {
    if (ruta.request().method() !== 'POST') return ruta.continue()
    envios += 1
    await ruta.fetch()
    return ruta.abort()
  })
  await page.getByRole('button', { name: 'Guardar gasto' }).click()
  await expect(page.getByText('No se pudo conectar con el servidor. Vuelve a intentarlo.')).toBeVisible()
  await expect(page.getByLabel('Descripción')).toHaveValue('Lavado de prueba')

  await page.getByRole('button', { name: 'Guardar gasto' }).click()
  await expect(page.getByText('Gasto guardado.')).toBeVisible()
  await expect(page.locator('main ul li').filter({ hasText: 'Lavado de prueba' })).toHaveCount(1)
  expect(envios).toBe(1)
})

// Hallazgo M-02 de la misma revisión: un formulario abierto hace rato enviaba todos sus campos y
// devolvía la cuota a su valor anterior al corregir solo el conductor.
test('corregir el conductor no devuelve la cuota que se cambió en otra pestaña', async ({ page, context }) => {
  await ingresar(page, CORREO)
  await page.goto('/vehiculos/1/editar')
  await expect(page.getByLabel('Cuota diaria')).toHaveValue('60.000')

  const otra = await context.newPage()
  await otra.goto('/vehiculos/1/editar')
  await otra.getByLabel('Cuota diaria').fill('65000')
  await otra.getByRole('button', { name: 'Guardar' }).click()
  await expect(otra.getByText('Vehículo guardado.')).toBeVisible()

  await page.getByLabel('Conductor (opcional)').fill('Otro conductor')
  await page.getByRole('button', { name: 'Guardar' }).click()
  await expect(page.getByText('Vehículo guardado.')).toBeVisible()
  await page.goto('/vehiculos/1/editar')
  await expect(page.getByLabel('Conductor (opcional)')).toHaveValue('Otro conductor')
  await expect(page.getByLabel('Cuota diaria')).toHaveValue('65.000')
})

// Hallazgo M-03 de la misma revisión: con la página abierta de un día para otro, el gasto y el
// ingreso nuevos se guardaban con la fecha de ayer.
for (const registro of ['gastos', 'ingresos']) {
  test(`una página de ${registro} abierta desde ayer propone la fecha de hoy`, async ({ page }) => {
    const UN_DIA = 24 * 60 * 60 * 1000
    const enBogota = (momento: number) =>
      new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Bogota' }).format(momento)
    const ahora = Date.now()
    const volverALaPagina = () => page.evaluate(`document.dispatchEvent(new Event('visibilitychange'))`)
    await page.clock.setFixedTime(ahora - UN_DIA)
    await ingresar(page, CORREO_FECHAS)
    await page.goto(`/vehiculos/3/${registro}`)
    const fecha = page.getByLabel('Fecha')
    await expect(fecha).toHaveValue(enBogota(ahora - UN_DIA))

    await page.clock.setFixedTime(ahora)
    await volverALaPagina()
    await expect(fecha).toHaveValue(enBogota(ahora))

    // Una fecha escogida a mano se conserva.
    await fecha.fill('2026-12-01')
    await page.clock.setFixedTime(ahora + UN_DIA)
    await volverALaPagina()
    await expect(fecha).toHaveValue('2026-12-01')
  })
}

// Hallazgo M-04 de la misma revisión: si la sesión vencía al guardar, se perdía lo escrito y, después
// de ingresar, la app abría «Mis vehículos».
async function vencerLaSesionAlGuardar(page: Page, metodo: 'POST' | 'PATCH', direccion: string) {
  // Sin la cookie no hay renovación: core-service responde 401, como a los 7 días sin uso.
  await page.context().clearCookies()
  let vencida = false
  await page.route(direccion, (ruta) => {
    if (vencida || ruta.request().method() !== metodo) return ruta.fallback()
    vencida = true
    return responderTokenVencido(ruta)
  })
}

// UX8 de la auditoría de UX/UI de la sesión 28: ir a «Administrar» categorías y volver dejaba vacío el
// gasto a medio escribir.
test('al volver de «Administrar», el gasto a medio escribir sigue igual', async ({ page }) => {
  await ingresar(page, CORREO_CATEGORIAS)
  await page.goto('/vehiculos/5/gastos')
  await page.getByLabel('Valor').fill('45000')
  await page.getByRole('combobox', { name: 'Categoría' }).selectOption({ label: 'Lavado' })
  await page.getByLabel('Descripción').fill('Cambio de aceite')
  await page.getByRole('link', { name: 'Administrar categorías' }).click()
  await expect(page.getByRole('heading', { level: 1, name: 'Categorías de gasto' })).toBeVisible()
  await page.getByRole('button', { name: 'Volver' }).click()

  await expect(page.getByLabel('Descripción')).toHaveValue('Cambio de aceite')
  await expect(page.getByLabel('Valor')).toHaveValue('45.000')
  await expect(page.getByRole('combobox', { name: 'Categoría' })).toHaveValue('5')
  // No es la sesión que venció: el aviso dice que salió (R8 de la sesión 29).
  await expect(page.getByText('antes de que se cerrara la sesión', { exact: false })).toHaveCount(0)
  await expect(page.getByText('Lo que escribiste antes de salir sigue aquí. Revísalo y pulsa «Guardar gasto».')).toBeVisible()
})

// El cambio de página va en una transición: la URL cambia antes de que se quite la página anterior.
async function saleDeGastos(page: Page) {
  await expect(page).toHaveURL(/\/vehiculos\/5$/)
  await expect(page.getByRole('heading', { level: 1, name: /^Gastos de/ })).toHaveCount(0)
}

// R8 de la revisión independiente de la sesión 29: «Volver» o el gesto atrás descartaban lo escrito.
// Lo que ya se guardó no vuelve.
test('al salir de un gasto sin guardar y regresar, lo escrito sigue ahí', async ({ page }) => {
  await ingresar(page, CORREO_CATEGORIAS)
  await page.goto('/vehiculos/5/gastos')
  await page.getByLabel('Valor').fill('30000')
  await page.getByRole('combobox', { name: 'Categoría' }).selectOption({ label: 'Lavado' })
  await page.getByLabel('Descripción').fill('Lavado completo')
  await page.getByRole('button', { name: 'Volver' }).click()
  await saleDeGastos(page)
  await page.goBack()

  await expect(page.getByLabel('Descripción')).toHaveValue('Lavado completo')
  await expect(page.getByLabel('Valor')).toHaveValue('30.000')
  await expect(page.getByText('Lo que escribiste antes de salir sigue aquí.', { exact: false })).toBeVisible()
  await page.getByRole('button', { name: 'Guardar gasto' }).click()
  await expect(page.getByText('Gasto guardado.')).toBeVisible()

  await page.getByRole('button', { name: 'Volver' }).click()
  await saleDeGastos(page)
  await page.goBack()
  await expect(page.getByLabel('Descripción')).toHaveValue('')
  await expect(page.getByText('Lo que escribiste antes de salir', { exact: false })).toHaveCount(0)
})

test('si la sesión vence al guardar un gasto, al ingresar sigue en la misma página con lo escrito', async ({ page }) => {
  await ingresar(page, CORREO_VENCIDA)
  await page.goto('/vehiculos/4/gastos')
  await page.getByLabel('Valor').fill('20000')
  await page.getByRole('combobox', { name: 'Categoría' }).selectOption({ label: 'Lavado' })
  await page.getByLabel('Descripción').fill('Gasto con la sesión vencida')
  await vencerLaSesionAlGuardar(page, 'POST', '**/api/vehiculos/4/gastos')
  await page.getByRole('button', { name: 'Guardar gasto' }).click()
  await expect(page.getByText(SESION_CON_BORRADOR)).toBeVisible()

  await llenarIngreso(page, CORREO_VENCIDA)
  await expect(page).toHaveURL(/\/vehiculos\/4\/gastos$/)
  // Con sus puntos de miles, que se ponen al salir del campo (UX4), y el aviso de por qué está lleno (UX2).
  await expect(page.getByLabel('Valor')).toHaveValue('20.000')
  await expect(page.getByText('Lo que escribiste antes de que se cerrara la sesión sigue aquí.', { exact: false })).toBeVisible()
  await expect(page.getByRole('combobox', { name: 'Categoría' })).toHaveValue('4')
  await page.getByRole('button', { name: 'Guardar gasto' }).click()
  await expect(page.getByText('Gasto guardado.')).toBeVisible()
  await expect(page.locator('main ul li').filter({ hasText: 'Gasto con la sesión vencida' })).toHaveCount(1)
  // Lo recuperado se usa una sola vez, y quien cierra su sesión no deja a dónde volver.
  await expect(page.getByLabel('Descripción')).toHaveValue('')
  await page.getByRole('button', { name: 'Cerrar sesión' }).click()
  await expect(page).toHaveURL('http://localhost:5173/ingresar')
})

test('al recuperar la edición de un vehículo, la cuota que cambió mientras tanto no se devuelve', async ({ page }) => {
  await ingresar(page, CORREO_VENCIDA)
  await page.goto('/vehiculos/4/editar')
  await page.getByLabel('Conductor (opcional)').fill('Otro conductor')
  await vencerLaSesionAlGuardar(page, 'PATCH', '**/api/vehiculos/4')
  await page.getByRole('button', { name: 'Guardar' }).click()
  await expect(page.getByText(SESION_CON_BORRADOR)).toBeVisible()

  // Como si la cuota hubiera cambiado en otro equipo.
  await page.route('**/api/vehiculos/4', async (ruta) => {
    if (ruta.request().method() !== 'GET') return ruta.fallback()
    const respuesta = await ruta.fetch()
    return ruta.fulfill({ response: respuesta, json: { ...(await respuesta.json()), cuota_diaria: 65000 } })
  })
  await llenarIngreso(page, CORREO_VENCIDA)
  await expect(page.getByLabel('Conductor (opcional)')).toHaveValue('Otro conductor')
  await expect(page.getByLabel('Cuota diaria')).toHaveValue('65.000')
})

test('lo escrito en una cuenta no aparece si después ingresa otra', async ({ page }) => {
  await ingresar(page, CORREO_VENCIDA)
  await page.goto('/vehiculos/nuevo')
  await page.getByLabel('Particular').check()
  await page.getByLabel('Placa').fill('OTR555')
  await page.getByLabel('Marca').fill('Marca de ejemplo')
  await page.getByLabel('Modelo').fill('Modelo de ejemplo')
  await vencerLaSesionAlGuardar(page, 'POST', '**/api/vehiculos')
  await page.getByRole('button', { name: 'Guardar' }).click()
  await expect(page.getByText(SESION_CON_BORRADOR)).toBeVisible()

  await llenarIngreso(page, CORREO_SEGUNDA)
  await expect(page).toHaveURL(/\/vehiculos\/nuevo$/)
  await expect(page.getByLabel('Placa')).toHaveValue('')
})

// Hallazgo B-01 de la misma revisión: si la categoría ya no se podía usar y fallaba la recarga de la
// lista, el formulario desaparecía con lo escrito.
for (const caso of ['nuevo', 'editado']) {
  test(`si falla la recarga de categorías, el gasto ${caso} conserva lo escrito`, async ({ page }) => {
    await ingresar(page, CORREO_FECHAS)
    await page.goto('/vehiculos/3/gastos')
    await page.getByLabel('Valor').fill('20000')
    await page.getByRole('combobox', { name: 'Categoría' }).selectOption({ label: 'Lavado' })
    await page.getByLabel('Descripción').fill(`Gasto ${caso}`)
    if (caso === 'editado') {
      await page.getByRole('button', { name: 'Guardar gasto' }).click()
      await expect(page.getByText('Gasto guardado.')).toBeVisible()
      await page.getByRole('listitem').getByRole('button', { expanded: false }).first().click()
      await page.getByRole('link', { name: /^Editar/ }).first().click()
      await expect(page.getByRole('heading', { level: 1, name: /Editar gasto de/ })).toBeVisible()
      await expect(page.getByLabel('Descripción')).toHaveValue('Gasto editado')
      await page.getByLabel('Descripción').fill('Gasto editado otra vez')
    }

    const cabeceras = { 'Access-Control-Allow-Origin': 'http://localhost:5173', 'Access-Control-Allow-Credentials': 'true' }
    const mensaje = 'Elige una categoría activa.'
    await page.route(/\/api\/(vehiculos\/3\/gastos|gastos\/\d+)$/, (ruta) =>
      ['POST', 'PATCH'].includes(ruta.request().method())
        ? ruta.fulfill({ status: 422, headers: cabeceras, json: { codigo: 'CATEGORIA_NO_VALIDA', mensaje, campos: { categoria_id: mensaje } } })
        : ruta.fallback(),
    )
    let recargas = 0
    await page.route('**/api/categorias', (ruta) => {
      recargas += 1
      return ruta.fulfill({ status: 503, headers: cabeceras, json: { codigo: 'SERVICIO_NO_DISPONIBLE', mensaje: 'Vuelve a intentarlo.' } })
    })
    await page.getByRole('button', { name: /^Guardar/ }).click()
    await expect.poll(() => recargas).toBe(1)
    await expect(page.getByText(mensaje)).toBeVisible()
    await expect(page.getByLabel('Descripción')).toHaveValue(caso === 'nuevo' ? 'Gasto nuevo' : 'Gasto editado otra vez')
  })
}

// Salto de Gastos (sesión 29, 22/12/2026): el formulario aparecía cuando llegaban las categorías y, en
// el celular, empujaba la lista. Ahora está desde el principio y solo la categoría espera.
test('mientras cargan las categorías se puede escribir el gasto, y la lista no se mueve', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 })
  await ingresar(page, CORREO_CATEGORIAS)
  let soltar = () => {}
  const espera = new Promise<void>((resolver) => {
    soltar = resolver
  })
  await page.route('**/api/categorias', async (ruta) => {
    await espera
    await ruta.fallback()
  })
  await page.goto('/vehiculos/5/gastos')
  const categoria = page.getByRole('combobox', { name: 'Categoría' })
  await expect(categoria).toBeDisabled()
  await expect(categoria).toContainText('Cargando las categorías…')
  await expect(page.getByRole('button', { name: 'Guardar gasto' })).toBeDisabled()
  await page.getByLabel('Valor').fill('12000')
  await page.getByLabel('Descripción').fill('Escrito mientras carga')
  const lista = page.getByRole('heading', { level: 2, name: 'Gastos registrados' })
  // Se mide desde el título de la página, para que no cuente si la página se desplazó.
  const titulo = page.getByRole('heading', { level: 1, name: /^Gastos de/ })
  const arriba = async () => Math.round(((await lista.boundingBox())?.y ?? NaN) - ((await titulo.boundingBox())?.y ?? NaN))
  await page.evaluate('document.fonts.ready.then(() => true)')
  const antes = await arriba()
  expect(antes).toBeGreaterThan(500)

  soltar()
  await expect(categoria).toBeEnabled()
  expect(await arriba()).toBe(antes)
  await expect(page.getByLabel('Descripción')).toHaveValue('Escrito mientras carga')
  await categoria.selectOption({ label: 'Lavado' })
  await page.getByRole('button', { name: 'Guardar gasto' }).click()
  await expect(page.getByText('Gasto guardado.')).toBeVisible()
})

test('si las categorías no cargan, se reintenta sin perder lo escrito', async ({ page }) => {
  await ingresar(page, CORREO_CATEGORIAS)
  let falla = true
  await page.route('**/api/categorias', (ruta) =>
    falla
      ? ruta.fulfill({
          status: 503,
          headers: { 'Access-Control-Allow-Origin': 'http://localhost:5173', 'Access-Control-Allow-Credentials': 'true' },
          json: { codigo: 'SERVICIO_NO_DISPONIBLE', mensaje: 'Vuelve a intentarlo.' },
        })
      : ruta.fallback(),
  )
  await page.goto('/vehiculos/5/gastos')
  await expect(page.getByText('Vuelve a intentarlo.')).toBeVisible()
  await expect(page.getByRole('button', { name: 'Guardar gasto' })).toBeDisabled()
  await page.getByLabel('Descripción').fill('Escrito con el error a la vista')

  falla = false
  await page.getByRole('button', { name: 'Reintentar' }).click()
  await expect(page.getByRole('combobox', { name: 'Categoría' })).toBeEnabled()
  await expect(page.getByLabel('Descripción')).toHaveValue('Escrito con el error a la vista')
})

// Los cinco hallazgos de la revisión de código del 22/12/2026 (sesión 29).

function haceDias(dias: number) {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Bogota' }).format(Date.now() - dias * 24 * 60 * 60 * 1000)
}

// Entra directo a la página: core-service acepta 60 renovaciones de sesión por minuto entre todas las
// cuentas, y cada carga de página usa una.
// Ingresa una vez por cuenta y después usa la misma sesión: core-service acepta 30 ingresos por minuto
// entre todas, y el recorrido completo ya los pasaba.
const sesiones = new Map<string, Awaited<ReturnType<BrowserContext['cookies']>>>()

async function ingresarEn(page: Page, correo: string, direccion: string) {
  const guardada = sesiones.get(correo)
  if (guardada) {
    await page.context().addCookies(guardada)
    await page.goto(direccion)
    await expect(page.getByRole('button', { name: 'Cerrar sesión' })).toBeVisible()
  } else {
    await abrirIngreso(page, `/ingresar?volver=${direccion}`)
    await llenarIngreso(page, correo)
  }
  await expect(page).toHaveURL(`http://localhost:5173${direccion}`)
  if (!guardada) sesiones.set(correo, await page.context().cookies('http://localhost:3000/api/sesion/renovar'))
}

// Guarda y devuelve la lista que core-service entrega después: el mensaje de éxito no demuestra qué quedó.
// Espera la petición y no la respuesta: la de la lista que se pidió al abrir puede llegar justo al tocar el botón.
async function guardarYLeer(page: Page, boton: string, direccion: string) {
  const [peticion] = await Promise.all([
    page.waitForRequest((p) => p.url().endsWith(`/api${direccion}`) && p.method() === 'GET'),
    page.getByRole('button', { name: boton }).click(),
  ])
  const respuesta = await peticion.response()
  return (await respuesta!.json()) as Record<string, unknown>[]
}

// Sale con «Volver» y espera a que la página anterior se quite, como `saleDeGastos`.
async function volverALaFicha(page: Page, titulo: RegExp) {
  await page.getByRole('button', { name: 'Volver' }).click()
  await expect(page).toHaveURL(/\/vehiculos\/\d+$/)
  await expect(page.getByRole('heading', { level: 1, name: titulo })).toHaveCount(0)
}

// core-service guarda el primer envío, pero su respuesta se pierde; los demás pasan. Devuelve cuántos hubo.
async function perderLaPrimeraRespuesta(page: Page, direccion: string) {
  let envios = 0
  await page.route(direccion, async (ruta) => {
    if (ruta.request().method() !== 'POST') return ruta.fallback()
    envios += 1
    if (envios > 1) return ruta.fallback()
    expect((await ruta.fetch()).status()).toBe(201)
    return ruta.abort()
  })
  return () => envios
}

test('si la sesión vence con un día atrasado propuesto, el ingreso se guarda en ese día y no hoy', async ({ page }) => {
  await ingresarEn(page, CORREO_BORRADOR, '/vehiculos/6/ingresos')
  const fecha = page.getByLabel('Fecha')
  await fecha.fill(haceDias(5))
  await page.getByRole('button', { name: 'Guardar ingreso' }).click()
  await expect(page.getByText(/^Ingreso guardado/)).toBeVisible()
  await expect(fecha).toHaveValue(haceDias(4))

  await vencerLaSesionAlGuardar(page, 'POST', '**/api/vehiculos/6/ingresos')
  await page.getByRole('button', { name: 'Guardar ingreso' }).click()
  await expect(page.getByText(SESION_CON_BORRADOR)).toBeVisible()
  await llenarIngreso(page, CORREO_BORRADOR)
  await expect(page.getByText('Lo que escribiste antes de que se cerrara la sesión sigue aquí.', { exact: false })).toBeVisible()
  const ingresos = await guardarYLeer(page, 'Guardar ingreso', '/vehiculos/6/ingresos')
  const fechas = ingresos.map((ingreso) => ingreso.fecha)
  expect(fechas.sort()).toEqual([haceDias(5), haceDias(4)])
})

test('al salir y regresar, el día atrasado propuesto sigue con lo escrito', async ({ page }) => {
  await ingresarEn(page, CORREO_BORRADOR, '/vehiculos/6/ingresos')
  const fecha = page.getByLabel('Fecha')
  await fecha.fill(haceDias(20))
  await page.getByRole('button', { name: 'Guardar ingreso' }).click()
  await expect(fecha).toHaveValue(haceDias(19))

  // Si la persona solo cambia la fecha propuesta, también se conserva.
  await fecha.fill(haceDias(17))
  await volverALaFicha(page, /^Ingresos de/)
  await page.goBack()
  await expect(fecha).toHaveValue(haceDias(17))
  await page.getByRole('button', { name: 'Guardar ingreso' }).click()
  await expect(fecha).toHaveValue(haceDias(16))

  await page.getByLabel('Valor recibido').fill('45000')
  await volverALaFicha(page, /^Ingresos de/)
  await page.goBack()
  await expect(page.getByLabel('Valor recibido')).toHaveValue('45.000')
  await expect(fecha).toHaveValue(haceDias(16))
})

// Sesión 32 (26/12/2026): el aviso se quita de la navegación 100 ms después de guardar. Si justo antes se
// tocaba «Volver», esa limpieza regresaba a la página. La prueba retiene esa espera para forzar el orden.
test('al tocar «Volver» apenas se guarda, el aviso no regresa a la página', async ({ page }) => {
  await page.addInitScript(`
    const esperar = window.setTimeout
    window.retenidas = []
    window.setTimeout = (accion, ms, ...datos) => (ms === 100 ? window.retenidas.push(accion) : esperar(accion, ms, ...datos))
  `)
  await ingresarEn(page, CORREO_BORRADOR, '/vehiculos/6/ingresos')
  const fecha = page.getByLabel('Fecha')
  await fecha.fill(haceDias(40))
  await page.getByRole('button', { name: 'Guardar ingreso' }).click()
  await expect(fecha).toHaveValue(haceDias(39))

  // La dirección cambia antes de que React quite la página: ahí ocurría el error.
  const soltadas = await page.evaluate(`(async () => {
    [...document.querySelectorAll('button')].find((boton) => boton.textContent === 'Volver').click()
    for (let i = 0; i < 50 && location.pathname.endsWith('/ingresos'); i += 1) await Promise.resolve()
    const pendientes = window.retenidas.splice(0)
    pendientes.forEach((accion) => accion())
    return pendientes.length
  })()`)
  expect(soltadas).toBe(1)
  await expect(page.getByRole('heading', { level: 1, name: /^Ingresos de/ })).toHaveCount(0)
  await expect(page).toHaveURL(/\/vehiculos\/6$/)
})

test('si se pierde la respuesta de un gasto, salir y regresar no lo repite', async ({ page }) => {
  await ingresarEn(page, CORREO_RENOVAR, '/vehiculos/7/gastos')
  const escribir = async () => {
    await page.getByLabel('Valor').fill('20000')
    await page.getByRole('combobox', { name: 'Categoría' }).selectOption({ label: 'Lavado' })
    await page.getByLabel('Descripción').fill('Lavado sin respuesta')
  }
  const enLaLista = page.locator('main ul li').filter({ hasText: 'Lavado sin respuesta' })
  const envios = await perderLaPrimeraRespuesta(page, '**/api/vehiculos/7/gastos')
  await escribir()
  await page.getByRole('button', { name: 'Guardar gasto' }).click()
  await expect(page.getByText('No se pudo conectar con el servidor. Vuelve a intentarlo.')).toBeVisible()

  await volverALaFicha(page, /^Gastos de/)
  await page.goBack()
  await expect(page.getByLabel('Descripción')).toHaveValue('Lavado sin respuesta')
  await expect(enLaLista).toHaveCount(1)
  await page.getByRole('button', { name: 'Guardar gasto' }).click()
  await expect(page.getByText('Gasto guardado.')).toBeVisible()
  expect(envios()).toBe(1)

  // Dos gastos iguales son válidos: con el formulario vacío, uno escrito a propósito sí se guarda.
  await volverALaFicha(page, /^Gastos de/)
  await page.goBack()
  await expect(page.getByLabel('Descripción')).toHaveValue('')
  await escribir()
  expect(await guardarYLeer(page, 'Guardar gasto', '/vehiculos/7/gastos')).toHaveLength(2)
  await expect(enLaLista).toHaveCount(2)
})

test('si se pierde la respuesta de un documento, salir y regresar no lo repite', async ({ page }) => {
  await ingresarEn(page, CORREO_BORRADOR, '/vehiculos/6/documentos')
  const envios = await perderLaPrimeraRespuesta(page, '**/api/vehiculos/6/documentos')
  await page.getByLabel('Tipo').selectOption('SOAT')
  await page.getByLabel('Vencimiento').fill('2027-03-15')
  await page.getByRole('button', { name: 'Guardar documento' }).click()
  await expect(page.getByText('No se pudo conectar con el servidor. Vuelve a intentarlo.')).toBeVisible()

  await volverALaFicha(page, /^Documentos de/)
  await page.goBack()
  await expect(page.getByLabel('Vencimiento')).toHaveValue('2027-03-15')
  await expect(page.locator('main ul li').filter({ hasText: 'SOAT 2027' })).toHaveCount(1)
  const documentos = await guardarYLeer(page, 'Guardar documento', '/vehiculos/6/documentos')
  await expect(page.getByText('Documento guardado.')).toBeVisible()
  expect(envios()).toBe(1)
  expect(documentos).toHaveLength(1)
})

test('al pedir la tecnomecánica desde la ficha, no aparece el SOAT que quedó a medias', async ({ page }) => {
  await ingresarEn(page, CORREO_RENOVAR, '/vehiculos/7/documentos')
  await page.getByLabel('Tipo').selectOption('SOAT')
  await page.getByLabel('Vencimiento').fill('2027-12-19')

  // Si se pide el mismo tipo, lo escrito sigue.
  await volverALaFicha(page, /^Documentos de/)
  await page.getByRole('link', { name: 'Registrar el SOAT' }).click()
  await expect(page.getByLabel('Vencimiento')).toHaveValue('2027-12-19')
  await expect(page.getByLabel('Nombre')).toHaveValue('SOAT 2027')

  await volverALaFicha(page, /^Documentos de/)
  await page.getByRole('link', { name: 'Registrar la tecnomecánica' }).click()
  await expect(page.getByRole('heading', { level: 1, name: /^Documentos de/ })).toBeVisible()
  await expect(page.getByLabel('Tipo')).toHaveValue('TECNOMECANICA')
  await expect(page.getByLabel('Vencimiento')).toHaveValue('')
  await expect(page.getByLabel('Nombre')).toHaveValue('')
  await expect(page.getByText('Lo que escribiste antes de salir', { exact: false })).toHaveCount(0)

  await page.getByLabel('Vencimiento').fill('2028-05-10')
  expect(await guardarYLeer(page, 'Guardar documento', '/vehiculos/7/documentos')).toMatchObject([
    { tipo: 'TECNOMECANICA', nombre: 'Tecnomecánica 2028', vencimiento: '2028-05-10' },
  ])
})

for (const forma of ['borrando la fecha', 'con el teclado']) {
  test(`al cambiar el año del vencimiento ${forma}, el nombre propuesto cambia`, async ({ page }) => {
    await ingresarEn(page, CORREO_RENOVAR, '/vehiculos/7/documentos')
    const vencimiento = page.getByLabel('Vencimiento')
    const nombre = page.getByLabel('Nombre')
    const pasarA2028 = async () => {
      if (forma === 'borrando la fecha') {
        await vencimiento.fill('')
        await vencimiento.fill('2028-12-19')
      } else {
        // Mes, día y año: el año se escribe cifra por cifra, y pasa por fechas que no son válidas.
        await vencimiento.blur()
        await vencimiento.focus()
        await page.keyboard.press('ArrowRight')
        await page.keyboard.press('ArrowRight')
        await page.keyboard.type('2028')
      }
      await expect(vencimiento).toHaveValue('2028-12-19')
    }
    await page.getByLabel('Tipo').selectOption('SOAT')
    await vencimiento.fill('2027-12-19')
    await expect(nombre).toHaveValue('SOAT 2027')
    await pasarA2028()
    await expect(nombre).toHaveValue('SOAT 2028')

    // El que escribió la persona no se toca.
    await vencimiento.fill('2027-12-19')
    await nombre.fill('Seguro del taxi')
    await pasarA2028()
    await expect(nombre).toHaveValue('Seguro del taxi')
  })
}

test('si el día se registró en otra pestaña, el aviso muestra ese ingreso y lleva a editarlo', async ({ page, context }) => {
  await ingresarEn(page, CORREO_BORRADOR, '/vehiculos/6/ingresos')
  await page.getByLabel('Fecha').fill(haceDias(30))

  const otra = await context.newPage()
  await otra.goto('/vehiculos/6/ingresos')
  await otra.getByLabel('Fecha').fill(haceDias(30))
  await otra.getByRole('button', { name: 'Guardar ingreso' }).click()
  await expect(otra.getByText(/^Ingreso guardado/)).toBeVisible()

  await page.getByRole('button', { name: 'Guardar ingreso' }).click()
  await expect(page.getByText(/^Ya hay un ingreso/)).toBeVisible()
  await expect(page.getByText(/^Ya hay un ingreso del .* \(\$\s60\.000\)\. Edítalo en la lista o elige otra fecha\./)).toBeVisible()
  await page.getByRole('link', { name: 'Editar ese ingreso' }).click()
  await expect(page.getByRole('heading', { level: 1, name: /^Editar ingreso/ })).toBeVisible()
  await expect(page.getByLabel('Fecha')).toHaveValue(haceDias(30))
})

// C6 de la sesión 29: el fundido de las páginas también corría al guardar, sin cambiar de página, y lo
// que se escribía mientras tanto se borraba.
test('lo que se escribe apenas se guarda no se borra, y el fundido queda para el cambio de página', async ({ page }) => {
  await page.addInitScript(`
    window.fundidos = 0
    const original = Document.prototype.startViewTransition
    Document.prototype.startViewTransition = function (...datos) {
      window.fundidos += 1
      return original.apply(this, datos)
    }`)
  const fundidos = () => page.evaluate<number>('window.fundidos')
  await ingresarEn(page, CORREO_FECHAS, '/vehiculos/3/gastos')
  await page.getByLabel('Valor').fill('20000')
  await page.getByRole('combobox', { name: 'Categoría' }).selectOption({ label: 'Lavado' })
  const descripcion = page.getByLabel('Descripción')
  await descripcion.fill('Primer gasto seguido')
  const antes = await fundidos()
  await page.getByRole('button', { name: 'Guardar gasto' }).click()
  await expect(descripcion).toHaveValue('')
  // Letra por letra durante un segundo, como una persona: cubre lo que tardaban los fundidos.
  await descripcion.pressSequentially('Segundo gasto seguido', { delay: 50 })
  await expect(descripcion).toHaveValue('Segundo gasto seguido')
  await expect(page.getByText('Gasto guardado.')).toBeVisible()
  expect(await fundidos()).toBe(antes)

  await volverALaFicha(page, /^Gastos de/)
  expect(await fundidos()).toBeGreaterThan(antes)
})

// M1 a M4 de la maqueta del 22/12/2026 (sesión 29): los avisos salían arriba de la página y, en el
// celular, no se veían o sacaban de la lista.
const ORIGEN_WEB = { 'Access-Control-Allow-Origin': 'http://localhost:5173', 'Access-Control-Allow-Credentials': 'true' }

test('en el celular, el aviso de una categoría se ve junto a ella y al agregar no mueve la casilla', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 })
  // Una lista más larga que la pantalla, como la de una cuenta real; las escrituras cambian esta copia.
  const categorias = ['Ahorro prima conductor', 'Combustible', 'Lavado', 'Mantenimiento', 'Parqueadero', 'Repuestos']
    .map((nombre, i) => ({ id: 900 + i, nombre, activo: true }))
  let falla = true
  await page.route(/\/api\/categorias(\/\d+)?$/, async (ruta) => {
    const metodo = ruta.request().method()
    if (metodo === 'GET') return ruta.fulfill({ headers: ORIGEN_WEB, json: categorias })
    if (metodo === 'POST') {
      const nueva = { id: 990, nombre: 'Seguros', activo: true }
      categorias.push(nueva)
      return ruta.fulfill({ status: 201, headers: ORIGEN_WEB, json: nueva })
    }
    if (metodo !== 'PATCH') return ruta.fallback()
    await new Promise((listo) => setTimeout(listo, 500))
    if (falla) return ruta.abort()
    const categoria = categorias.find((c) => ruta.request().url().endsWith(`/${c.id}`))
    Object.assign(categoria ?? {}, ruta.request().postDataJSON())
    return ruta.fulfill({ headers: ORIGEN_WEB, json: categoria })
  })
  await ingresarEn(page, CORREO_FECHAS, '/gastos/categorias')

  // Agregar: la casilla donde se escribe la siguiente no se mueve.
  const casilla = page.getByLabel('Nombre')
  await casilla.fill('Seguros')
  const antes = await casilla.boundingBox()
  await casilla.press('Enter')
  await expect(page.getByText('Agregaste la categoría «Seguros».')).toBeInViewport({ ratio: 1 })
  expect((await casilla.boundingBox())?.y).toBe(antes?.y)

  // Con un error, el aviso verde de la anterior se quita.
  await casilla.press('Enter')
  await expect(page.getByText('Agregaste la categoría «Seguros».')).toBeHidden()

  // Desactivar: los dos botones siguen en un renglón mientras responde.
  const fila = page.getByRole('listitem').filter({ hasText: 'Repuestos' })
  await fila.getByRole('button', { name: /^Desactivar/ }).click()
  const dialogo = page.getByRole('dialog')
  await dialogo.getByRole('button', { name: 'Desactivar' }).click()
  const enCurso = await dialogo.getByRole('button', { name: 'Desactivando…' }).boundingBox()
  expect((await dialogo.getByRole('button', { name: 'Cancelar' }).boundingBox())?.y).toBe(enCurso?.y)
  await expect(dialogo.getByRole('alert')).toBeVisible()

  // Si sale bien, el aviso queda completo a la vista en la fila, que bajó a «Desactivadas».
  falla = false
  await dialogo.getByRole('button', { name: 'Desactivar' }).click()
  await expect(fila.getByText(/^Desactivaste/)).toBeInViewport({ ratio: 1 })

  // Si falla al activar, el error también se ve ahí.
  falla = true
  await fila.getByRole('button', { name: /^Activar/ }).click()
  await expect(fila.getByRole('alert')).toBeInViewport({ ratio: 1 })
  falla = false
  await fila.getByRole('button', { name: /^Activar/ }).click()
  await expect(fila.getByText(/^Activaste/)).toBeInViewport({ ratio: 1 })
  await expect(fila.getByRole('alert')).toHaveCount(0)
})

test('en el celular, al eliminar un gasto la página se queda en la lista, con su aviso', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 })
  await ingresarEn(page, CORREO_FECHAS, '/vehiculos/3/gastos')
  await page.getByLabel('Valor').fill('18000')
  await page.getByRole('combobox', { name: 'Categoría' }).selectOption({ label: 'Lavado' })
  await page.getByLabel('Descripción').fill('Gasto para eliminar')
  await page.getByRole('button', { name: 'Guardar gasto' }).click()
  await expect(page.getByText('Gasto guardado.')).toBeInViewport()

  const fila = page.getByRole('listitem').filter({ hasText: 'Gasto para eliminar' })
  // La fila es corta: sus botones aparecen al tocarla, en cualquier parte (sesión 32).
  await expect(fila.getByRole('button', { name: /^Eliminar/ })).toHaveCount(0)
  await fila.click({ position: { x: 60, y: 45 } })
  await expect(fila.getByRole('button', { expanded: true })).toBeVisible()
  await expect(fila.getByRole('link', { name: /^Editar/ })).toBeVisible()
  await fila.getByRole('button', { name: /^Eliminar/ }).click()
  await page.getByRole('dialog').getByRole('button', { name: 'Eliminar' }).click()
  await expect(fila).toHaveCount(0)

  const lista = page.getByRole('region', { name: 'Gastos registrados' })
  await expect(lista.getByText(/^Eliminaste/)).toBeInViewport({ ratio: 1 })
  await expect(page.getByRole('heading', { name: 'Gastos registrados' })).toBeInViewport()
  await expect(page.getByRole('heading', { name: 'Gastos registrados' })).toBeFocused()
  // El aviso del guardado anterior no se queda arriba.
  await expect(page.getByText('Gasto guardado.')).toHaveCount(0)
})

// Sesión 29, 22/12/2026: al salir de un campo con el ratón, el error aparecía con el botón todavía
// presionado, corría lo que se estaba tocando y el clic se perdía.
test('el error que aparece al salir de un campo no hace perder el clic', async ({ page }) => {
  // Presiona y suelta en el mismo punto, con una pausa, como una persona: click() no la hace.
  async function clicConPausa(nombre: string) {
    const caja = await page.getByRole('button', { name: nombre }).boundingBox()
    if (!caja) throw new Error(`No está el botón «${nombre}»`)
    await page.mouse.move(caja.x + caja.width / 2, caja.y + caja.height / 2)
    await page.mouse.down()
    await page.waitForTimeout(120)
    await page.mouse.up()
  }
  await ingresarEn(page, CORREO_FECHAS, '/vehiculos/3/ingresos')
  const valor = page.getByLabel('Valor recibido')
  await valor.fill('')
  await clicConPausa('Agregar una nota')
  await expect(page.getByLabel('Nota (opcional)')).toBeFocused()
  await expect(page.getByText('Escribe el valor recibido. Puede ser 0.')).toBeVisible()

  // Con el teclado, el error sale apenas se deja el campo.
  await valor.fill('5000')
  await expect(page.getByText('Escribe el valor recibido. Puede ser 0.')).toBeHidden()
  await valor.fill('')
  await valor.press('Tab')
  await expect(page.getByText('Escribe el valor recibido. Puede ser 0.')).toBeVisible()
})

// Un particular sin inDrive no registra ingresos: su ficha solo habla de los gastos, y al habilitarlo
// para inDrive vuelven los ingresos y el neto (sesión 29).
// Se mueve con los enlaces: cada recarga renueva la sesión, y core-service limita cuántas acepta por minuto.
test('la ficha de un particular sin inDrive no muestra ingresos ni neto', async ({ page }) => {
  await ingresar(page, CORREO_PARTICULAR)
  const principal = page.getByRole('main')
  await principal.locator('a[href="/vehiculos/8"]').click()
  await expect(page.getByText('Aún no tiene gastos. Cuando registres uno, aquí verás el total del mes.')).toBeVisible()
  await expect(principal.getByRole('link', { name: 'Gastos' })).toBeVisible()
  await expect(principal.getByRole('link', { name: 'Ingresos' })).toHaveCount(0)

  await principal.getByRole('link', { name: 'Registrar gasto' }).first().click()
  await page.getByLabel('Valor').fill('45000')
  await page.getByRole('combobox', { name: 'Categoría' }).selectOption({ label: 'Lavado' })
  await page.getByLabel('Descripción').fill('Lavado completo')
  await page.getByRole('button', { name: 'Guardar gasto' }).click()
  await expect(page.getByText('Gasto guardado.')).toBeVisible()

  await page.getByRole('button', { name: 'Volver' }).click()
  const total = principal.locator('dl > div').filter({ hasText: 'Total de gastos' })
  await expect(total).toContainText('45.000')
  await expect(principal.getByText('Neto', { exact: true })).toHaveCount(0)
  await expect(principal.getByRole('link', { name: 'Ingresos' })).toHaveCount(0)

  await principal.getByRole('link', { name: 'Editar' }).click()
  await page.getByLabel(/inDrive/).check()
  await page.getByRole('button', { name: 'Guardar cambios' }).click()
  await expect(principal.getByRole('link', { name: 'Ingresos' })).toBeVisible()
  await expect(principal.getByText('Neto', { exact: true })).toBeVisible()
})

// Si core-service responde con un error al comprobar la sesión, el aviso dice qué pasó y no que falta
// la conexión; «Reintentar» recupera la sesión sin pedir la contraseña (sesión 29).
test('si se llega al límite de solicitudes al recargar, el aviso lo dice y «Reintentar» vuelve a la página', async ({ page }) => {
  await ingresar(page, CORREO_PARTICULAR)
  await page.route('**/api/sesion/renovar', (ruta) => ruta.fulfill({
    status: 429,
    headers: { 'Access-Control-Allow-Origin': 'http://localhost:5173', 'Access-Control-Allow-Credentials': 'true' },
    json: { codigo: 'DEMASIADOS_INTENTOS', mensaje: 'Hay demasiadas solicitudes en este momento.' },
  }))
  await page.goto('/vehiculos/8')
  await expect(page.getByText('Hay demasiadas solicitudes en este momento. Espera un minuto y pulsa «Reintentar».')).toHaveCount(1)
  await expect(page.getByRole('heading', { name: 'No pudimos conectarnos' })).toHaveCount(0)
  // El servidor sí respondió: las casillas siguen, porque todavía se puede ingresar (sesión 32).
  await expect(page.getByLabel('Correo')).toBeVisible()

  await page.unroute('**/api/sesion/renovar')
  await page.getByRole('button', { name: 'Reintentar' }).click()
  await expect(page.getByRole('heading', { level: 1, name: /PAR888/ })).toBeVisible()
})

// Con el servidor dormido, la primera respuesta puede ser un 502 del alojamiento, sin el cuerpo de
// core-service. La web insiste sola, explica la demora y no saca de la página (sesión 32).
function despiertaDespues(veces: number) {
  let faltan = veces
  return (ruta: Route) => faltan-- > 0
    ? ruta.fulfill({ status: 502, headers: { 'Access-Control-Allow-Origin': 'http://localhost:5173', 'Access-Control-Allow-Credentials': 'true' }, body: '' })
    : ruta.fallback()
}

test('si el servidor está dormido al abrir, la app espera y entra sola', async ({ page }) => {
  await ingresar(page, CORREO_PARTICULAR)
  await page.route('**/api/sesion/renovar', despiertaDespues(2))
  await page.goto('/vehiculos/8')
  await expect(page.getByText('El servidor está despertando')).toBeVisible()
  await expect(page).toHaveURL(/\/vehiculos\/8$/)
  await expect(page.getByRole('heading', { level: 1, name: /PAR888/ })).toBeVisible({ timeout: 10_000 })
})

test('si el servidor se durmió con la app abierta, se queda en la página; si no despierta, ofrece reintentar', async ({ page }) => {
  await ingresar(page, CORREO_PARTICULAR)
  await page.route('**/api/vehiculos/8', despiertaDespues(2))
  await page.getByRole('main').locator('a[href="/vehiculos/8"]').click()
  await expect(page.getByText('El servidor está despertando')).toBeVisible()
  await expect(page.getByRole('button', { name: 'Cerrar sesión' })).toBeVisible()
  await expect(page.getByRole('heading', { level: 1, name: /PAR888/ })).toBeVisible({ timeout: 10_000 })

  // Sin internet no insiste: pasa a la página de ingreso, sin las casillas, y recuerda a dónde volver.
  await page.context().setOffline(true)
  await page.getByRole('main').getByRole('link', { name: 'Gastos' }).click()
  await expect(page.getByRole('heading', { name: 'No pudimos conectarnos' })).toBeVisible()
  await expect(page).toHaveURL(/\/ingresar\?volver=/)
  await expect(page.getByLabel('Correo')).toHaveCount(0)
  await page.context().setOffline(false)
  await page.getByRole('button', { name: 'Reintentar' }).click()
  await expect(page.getByRole('heading', { level: 1, name: /Gastos de/ })).toBeVisible()
})

// Si la lista se rinde mientras se guarda, pasar a la página de ingreso quitaría el formulario sin
// decir si se guardó (revisión de código del 26/12/2026).
test('si la lista no carga mientras se guarda un ingreso, el formulario sigue con lo escrito', async ({ page }) => {
  await ingresar(page, CORREO_AHORRO)
  let soltarLista = () => {}
  let soltarEnvio = () => {}
  const listaRetenida = new Promise<void>((seguir) => { soltarLista = seguir })
  const envioRetenido = new Promise<void>((seguir) => { soltarEnvio = seguir })
  await page.route('**/api/vehiculos/9/ingresos', async (ruta) => {
    await (ruta.request().method() === 'POST' ? envioRetenido : listaRetenida)
    return ruta.abort()
  })
  await page.goto('/vehiculos/9/ingresos')
  await page.getByLabel('Valor recibido').fill('50000')
  await page.getByLabel('Motivo').fill('Sin respuesta')
  await page.getByRole('button', { name: 'Guardar ingreso' }).click()
  await expect(page.getByRole('button', { name: 'Guardando…' })).toBeVisible()

  // Sin internet la lista se rinde de una vez, sin esperar los 30 segundos.
  await page.evaluate(() => Object.defineProperty(navigator, 'onLine', { value: false, configurable: true }))
  soltarLista()
  await expect(page.getByRole('button', { name: 'Reintentar' })).toBeVisible()
  await expect(page).toHaveURL(/\/vehiculos\/9\/ingresos$/)
  soltarEnvio()
  await expect(page.getByRole('button', { name: 'Guardar ingreso' })).toBeEnabled()
  await expect(page.getByLabel('Valor recibido')).toHaveValue(/^50\.?000$/)
  await expect(page.getByLabel('Motivo')).toHaveValue('Sin respuesta')
})

// Con la categoría desactivada, el ingreso se guarda sin ahorro: se avisa al desactivarla y al guardar. Y
// si la lista se demora después de eliminar, dice que no está al día (sesión 32).
test('sin la categoría del ahorro, lo avisa; y una lista que tarda dice que no está al día', async ({ page }) => {
  await ingresarEn(page, CORREO_AHORRO, '/gastos/categorias')
  await page.getByRole('button', { name: /^Desactivar .*Ahorro prima conductor/ }).click()
  const confirmar = page.getByRole('dialog')
  await expect(confirmar.getByText(/Los ingresos del taxi dejarán de guardar los \$\s5\.000 para la prima/)).toBeVisible()
  await confirmar.getByRole('button', { name: 'Desactivar', exact: true }).click()
  await expect(page.getByRole('button', { name: /^Activar .*Ahorro prima conductor/ })).toBeVisible()

  await page.goto('/vehiculos/9/ingresos')
  await page.getByRole('button', { name: 'Guardar ingreso' }).click()
  await expect(page.getByText('Ingreso guardado, sin ahorro para la prima: su categoría está desactivada.')).toBeVisible()

  const fila = page.locator('main ul li').filter({ hasText: '60.000' })
  await fila.getByRole('button').first().click()
  await fila.getByRole('button', { name: /^Eliminar/ }).click()
  await page.route('**/api/vehiculos/9/ingresos', despiertaDespues(2))
  await page.getByRole('dialog').getByRole('button', { name: 'Eliminar', exact: true }).click()
  await expect(page.getByText('El servidor está tardando: lo que ves puede no estar al día.')).toBeVisible()
  await expect(fila).toHaveCount(1)
  await expect(fila).toHaveCount(0, { timeout: 10_000 })
  await expect(page.getByText('Actualizando la lista…')).toHaveCount(0)

  await page.goto('/gastos/categorias')
  await page.getByRole('button', { name: /^Activar .*Ahorro prima conductor/ }).click()
  await expect(page.getByRole('button', { name: /^Desactivar .*Ahorro prima conductor/ })).toBeVisible()
  // Cada recarga renovó la cookie: la prueba que sigue usa esta misma cuenta.
  sesiones.set(CORREO_AHORRO, await page.context().cookies('http://localhost:3000/api/sesion/renovar'))
})

// La regla de Katerin (25/12/2026): de cada ingreso del taxi deja $5.000 para la prima, aunque no se
// complete la cuota. Como registraba ese gasto a mano, la app avisa si ya está.
test('el ingreso del taxi guarda el ahorro de la prima, que se ve en los gastos y se cambia desde el ingreso', async ({ page }) => {
  await ingresarEn(page, CORREO_AHORRO, '/vehiculos/9/ingresos')
  await expect(page.getByText(/Es la cuota diaria completa: no le restes el ahorro de la prima/)).toBeVisible()
  await page.getByLabel('Valor recibido').fill('50000')
  await page.getByLabel('Motivo').fill('No completó la cuota')
  await page.getByRole('button', { name: 'Guardar ingreso' }).click()
  await expect(page.getByText(/^Ingreso guardado, con \$\s5\.000 de ahorro para la prima\.$/)).toBeVisible()

  // La ficha suma lo del semestre.
  await page.getByRole('button', { name: 'Volver' }).click()
  const total = page.locator('section').filter({ has: page.getByRole('heading', { name: 'Ahorro para la prima' }) })
  await expect(total.getByText(/^\$\s5\.000$/)).toBeVisible()
  await expect(total.getByText(/^1 día con ahorro\. El total empieza en cero cada enero y cada julio\.$/)).toBeVisible()

  await page.goto('/vehiculos/9/gastos')
  const fila = page.locator('main ul li').filter({ hasText: 'Ahorro para la prima del conductor' })
  await expect(fila).toHaveCount(1)
  await page.getByRole('combobox', { name: 'Categoría' }).selectOption({ label: 'Ahorro prima conductor' })
  await expect(page.getByText(/^Este día ya tiene \$\s5\.000 de ahorro para la prima/)).toBeVisible()
  await fila.getByRole('button').first().click()
  await expect(fila.getByText('Se creó con el ingreso de ese día.')).toBeVisible()
  await expect(fila.getByRole('button', { name: /Eliminar/ })).toHaveCount(0)

  // Sin ingreso ese día, el ahorro se quita.
  await fila.getByRole('link', { name: /Editar el ingreso/ }).click()
  await expect(page.getByRole('heading', { level: 1, name: /Editar ingreso/ })).toBeVisible()
  await page.getByLabel('Valor recibido').fill('0')
  await page.getByRole('button', { name: 'Guardar cambios' }).click()
  await expect(page.getByText('Ingreso actualizado, sin ahorro para la prima.')).toBeVisible()

  // Con la cuota vuelve, y al eliminar el ingreso se va con él.
  const ingreso = page.locator('main ul li').filter({ hasText: 'No completó la cuota' })
  await ingreso.getByRole('button').first().click()
  await ingreso.getByRole('link', { name: /Editar/ }).click()
  await expect(page.getByRole('heading', { level: 1, name: /Editar ingreso/ })).toBeVisible()
  await page.getByLabel('Valor recibido').fill('60000')
  await page.getByRole('button', { name: 'Guardar cambios' }).click()
  await expect(page.getByText(/^Ingreso actualizado, con \$\s5\.000 de ahorro para la prima\.$/)).toBeVisible()
  const conCuota = page.locator('main ul li').filter({ hasText: '60.000' })
  await conCuota.getByRole('button').first().click()
  await conCuota.getByRole('button', { name: /^Eliminar/ }).click()
  const dialogo = page.getByRole('dialog')
  await expect(dialogo.getByText(/junto con su ahorro de \$\s5\.000 para la prima/)).toBeVisible()
  await dialogo.getByRole('button', { name: 'Eliminar', exact: true }).click()
  await expect(page.getByText(/^Eliminaste el ingreso/)).toBeVisible()
  await page.goto('/vehiculos/9/gastos')
  await expect(page.getByText(/^Aún no hay gastos|^No hay gastos en/)).toBeVisible()
  // Las dos pruebas que siguen usan esta sesión: otro ingreso pasaría los 30 por minuto.
  sesiones.set(CORREO_AHORRO, await page.context().cookies('http://localhost:3000/api/sesion/renovar'))
})

// Los contadores de la ficha son para consultar: en el celular abrían la página en el formulario y la
// lista quedaba fuera de la pantalla (M2 de la sesión 33).
test('en el celular, los contadores de la ficha llevan a la lista y «Registrar» al formulario', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 })
  await ingresarEn(page, CORREO_AHORRO, '/vehiculos/9/ingresos')
  await page.getByLabel('Valor recibido').fill('60000')
  await page.getByRole('button', { name: 'Guardar ingreso' }).click()
  await expect(page.getByText(/^Ingreso guardado/)).toBeVisible()
  await page.getByRole('button', { name: 'Volver' }).click()

  const principal = page.getByRole('main')
  const formulario = page.getByRole('heading', { name: 'Registrar ingreso' })
  const lista = page.getByRole('heading', { name: 'Ingresos registrados' })
  await principal.getByRole('link', { name: 'Ingresos', exact: true }).click()
  await expect(lista).toBeFocused()
  await expect(principal.getByRole('listitem').first()).toBeInViewport({ ratio: 1 })
  await expect(formulario).not.toBeInViewport()

  // Al regresar de editar con el «atrás» del celular no vuelve a llevar el foco a la lista.
  await principal.getByRole('listitem').first().getByRole('button').first().click()
  await principal.getByRole('link', { name: /^Editar el ingreso/ }).click()
  await expect(page.getByRole('heading', { level: 1, name: /Editar ingreso/ })).toBeVisible()
  await page.goBack()
  await expect(principal.getByRole('listitem').first()).toBeVisible()
  await expect(lista).not.toBeFocused()

  await page.getByRole('button', { name: 'Volver' }).click()
  await principal.getByRole('link', { name: 'Registrar ingreso' }).click()
  await expect(principal.getByRole('listitem').first()).toBeVisible()
  await expect(formulario).toBeInViewport()
  await expect(lista).not.toBeInViewport()
  sesiones.set(CORREO_AHORRO, await page.context().cookies('http://localhost:3000/api/sesion/renovar'))
})

// Con el primer registro del mes nuevo, el neto del mes que terminó dejaba de verse (M1 de la sesión 33).
test('las flechas de la ficha muestran los totales de otros meses, sin pasar del actual', async ({ page }) => {
  await ingresarEn(page, CORREO_AHORRO, '/vehiculos')
  // Las respuestas de los meses pasados se cambian aquí; la del mes actual es la de core-service.
  let falla = true
  await page.route(/\/api\/vehiculos\/9\?mes=/, async (ruta) => {
    const respuesta = await ruta.fetch()
    const datos = await respuesta.json()
    if (falla) return ruta.fulfill({ response: respuesta, status: 503, json: { codigo: 'DATOS_NO_DISPONIBLES', mensaje: 'No pudimos consultar tus datos.' } })
    return ruta.fulfill({ response: respuesta, json: { ...datos, totales: { ...datos.totales, ingresos: 1500000, gastos: 585000, neto: 915000, registros: { ingresos: 25, gastos: 27 } } } })
  })
  await page.route(/\/api\/vehiculos\/9$/, async (ruta) => {
    const respuesta = await ruta.fetch()
    const datos = await respuesta.json()
    return ruta.fulfill({ response: respuesta, json: { ...datos, registros: { ingresos: 2, gastos: 1, documentos: 0 }, totales: { ...datos.totales, ingresos: 120000, gastos: 10000, neto: 110000, registros: { ingresos: 2, gastos: 1 } } } })
  })
  const principal = page.getByRole('main')
  await principal.locator('a[href="/vehiculos/9"]').click()
  const neto = principal.locator('dl > div').filter({ hasText: 'Neto' })
  await expect(neto).toContainText('110.000')
  const siguiente = page.getByRole('button', { name: 'Mes siguiente' })
  await expect(siguiente).toHaveAttribute('aria-disabled', 'true')

  // Si falla la consulta, lo dice y no deja a la vista las cifras del otro mes.
  await page.getByRole('button', { name: 'Mes anterior' }).click()
  await expect(principal.getByRole('alert')).toContainText('No pudimos consultar tus datos.')
  await expect(neto).toHaveCount(0)
  falla = false
  await principal.getByRole('button', { name: 'Reintentar' }).click()
  await expect(neto).toContainText('915.000')
  await expect(principal.getByRole('status').filter({ hasText: /neto, \$\s915\.000/ })).toHaveCount(1)

  await siguiente.click()
  await expect(neto).toContainText('110.000')
  await expect(siguiente).toHaveAttribute('aria-disabled', 'true')
  await expect(siguiente).toBeFocused()
})
