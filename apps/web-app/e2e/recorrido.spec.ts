import { expect, test, type Page } from '@playwright/test'
import { CORREO, CORREO_FECHAS, CORREO_SEGUNDA } from './hasura-falso.ts'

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

  await expect(page.getByText('Ingreso guardado.')).toBeVisible()
  await expect(page.locator('main ul li').filter({ hasText: '60.000' })).toHaveCount(1)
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

async function ingresar(page: Page, correo: string) {
  await page.goto('/ingresar')
  await page.getByLabel('Correo').fill(correo)
  await page.getByLabel('Contraseña', { exact: true }).fill(process.env.CONTRASENA_E2E ?? '')
  await page.getByRole('button', { name: 'Ingresar' }).click()
  await expect(page.getByRole('heading', { level: 1, name: 'Mis vehículos' })).toBeVisible()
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

  // El primer envío responde como si ya hubieran pasado los 15 minutos del token.
  const envios: string[] = []
  await page.route('**/api/vehiculos', async (ruta) => {
    if (ruta.request().method() !== 'POST') return ruta.continue()
    envios.push(ruta.request().url())
    if (envios.length > 1) return ruta.continue()
    return ruta.fulfill({
      status: 401,
      headers: { 'Access-Control-Allow-Origin': 'http://localhost:5173', 'Access-Control-Allow-Credentials': 'true' },
      json: { codigo: 'SESION_REQUERIDA', mensaje: 'Necesitas ingresar para ver esta información.' },
    })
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
