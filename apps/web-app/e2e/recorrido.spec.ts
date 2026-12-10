import { expect, test } from '@playwright/test'
import { CORREO } from './hasura-falso.ts'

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
