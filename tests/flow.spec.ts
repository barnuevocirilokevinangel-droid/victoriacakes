import { test, expect, type Page } from '@playwright/test'
import { firstAvailable, shift } from '../src/data/shop'

const uid = '7NGvoywzglThpKWB9m1UHBJGrj53'
const pin = '00001234'
const button = (p: Page, name: string) => p.getByRole('button', { name, exact: true })
const click = (p: Page, name: string) => button(p, name).click()
const fits = async (p: Page) =>
  expect(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
test('reserva, cierre en WhatsApp, agenda y cobro sincronizados', async ({ page, browser, request }) => {
  const owner = { Authorization: 'Bearer owner' }
  const emulator = 'http://127.0.0.1:9198'
  await request.delete(emulator + '/emulator/v1/projects/demo-victoriacakes/accounts', { headers: owner })
  const setup = await request.post(
    emulator + '/identitytoolkit.googleapis.com/v1/accounts:signUp?key=demo-key',
    {
      headers: owner,
      data: { email: 'taller@victoriacakes-chimbote.firebaseapp.com', password: pin, localId: uid },
    },
  )
  expect(setup.ok()).toBeTruthy()
  const admin = await browser.newPage({ viewport: { width: 390, height: 844 } })
  const errors: string[] = []
  for (const p of [admin, page]) p.on('pageerror', (e) => errors.push(e.message))
  await admin.goto('http://127.0.0.1:5187/admin')
  await admin.getByLabel('PIN de administración').fill(pin)
  await click(admin, 'Entrar al taller')
  await expect(admin.getByText('Hola, Ruth')).toBeVisible()

  await fits(admin)
  await click(admin, 'Ajustes')
  await expect(admin.getByLabel('WhatsApp de Ruth')).toHaveValue('51919719683')
  await admin.getByLabel('Yape').fill('933333333')
  await click(admin, 'Guardar ajustes')
  await expect(admin.getByText('Ajustes guardados.')).toBeVisible()
  const messages: Record<string, unknown>[] = []
  await page.route('**/prueba-n8n', async (route) => {
    expect(route.request().method()).toBe('POST')
    messages.push(route.request().postDataJSON())
    await route.abort()
  })
  await page.goto('/')
  await expect(page.locator('.wa-float')).toHaveAttribute('href', /wa.me\/51919719683/)
  await click(page, 'Guía de porciones')
  await expect(page.locator('.portion-options')).toContainText('1 ½ kilos (35–40 porciones)')
  await click(page, 'Guía de porciones')
  await fits(page)
  await click(page, 'Cumpleaños')
  await expect(page.locator('.product')).toHaveCount(2)
  await page.locator('.product-text button').first().click()
  await expect(page.locator('.model')).toContainText('Vintage de cerezas')
  await expect(button(page, 'Cumpleaños').last()).toHaveAttribute('aria-pressed', 'true')
  const date = firstAvailable(48)
  const select = '[data-date="' + date + '"]'
  await click(admin, 'Agenda')
  if (!(await admin.locator(select).count())) await click(admin, 'Mes siguiente')
  await admin.locator(select).click()
  await click(admin, 'Bloquear fecha')
  await expect(page.locator(select)).toBeDisabled()
  await click(admin, 'Desbloquear fecha')
  await expect(page.locator(select)).toBeEnabled()
  const earlier = page.locator('[data-date="' + shift(date, -1) + '"]')
  if (await earlier.count()) await expect(earlier).toBeDisabled()
  await page.locator(select).click()
  await click(page, 'Continuar')
  await expect(page.locator('.size-list [aria-pressed=true]')).toContainText('Clásica')
  await click(page, 'Continuar')
  await page.getByLabel('Sabor de keke').selectOption('Red Velvet')
  await page.getByRole('combobox', { name: 'Relleno', exact: true }).selectOption('Frutos rojos')
  await page.getByRole('button', { name: /Especificaciones y alergias/ }).click()
  await page.getByLabel('¿Qué debemos tener en cuenta?').fill('Consultar por nueces')
  await page.getByRole('button', { name: /Extras/ }).click()
  await page.locator('.extra').first().click()
  await expect(page.locator('.wizard-foot strong')).toHaveText('S/ 160')
  await click(page, 'Continuar')
  await page.getByLabel('Cuéntanos tu idea').fill('Rosa y crema, para Sofía')
  await page.locator('input[type=file]').setInputFiles('public/images/boda.webp')
  await expect(page.getByAltText('Vista previa')).toBeVisible()
  await page.getByLabel('Nombre', { exact: true }).fill('Sofía Prueba')
  await page.getByLabel('WhatsApp', { exact: true }).fill('+51 944 444 444')
  await click(page, 'Delivery')
  await page.getByPlaceholder('El envío se cotiza por separado').fill('Nuevo Chimbote')
  await expect(page.locator('.reassurance')).toContainText('No pagas nada')
  await click(page, 'Confirmar pedido')
  await expect(page.locator('.done>strong')).toHaveText(/^VC-[A-Z2-9]{4}$/)
  const code = await page.locator('.done>strong').innerText()
  const link = await page.getByRole('link', { name: 'Confirmar por WhatsApp' }).getAttribute('href')
  expect(link).toContain('wa.me/51919719683')
  await expect.poll(() => messages.length).toBe(1)
  expect(messages[0]).toMatchObject({
    codigo: code,
    clienteNombre: 'Sofía Prueba',
    clienteWhatsapp: '51944444444',
    fechaEntrega: date,
    ocasion: 'Cumpleaños',
    tamanoPeso: '1 kilo',
    saborKeke: 'Red Velvet',
    relleno: 'Frutos rojos',
    extras: ['Topper personalizado'],
    ideaDiseno: 'Rosa y crema, para Sofía',
    modalidadEntrega: 'Delivery',
    precioEstimado: 160,
    estado: 'nuevo',
    createdAt: expect.any(String),
    especificacionesAlergias: 'Consultar por nueces',
  })
  expect(messages[0]).not.toHaveProperty('photo')
  const saved = await request.get(
    'http://127.0.0.1:8189/v1/projects/demo-victoriacakes/databases/(default)/documents/vc_pedidos/' + code,
    { headers: owner },
  )
  const doc = (await saved.json()).fields
  expect(doc.codigo.stringValue).toBe(code)
  expect(doc.tamanoPeso.stringValue).toBe('1 kilo')
  expect(doc.estado.stringValue).toBe('nuevo')
  expect(doc.createdAt.timestampValue).toBeTruthy()
  expect(new URL(link!).searchParams.get('text')).toContain(code)
  await click(admin, 'Pedidos')
  await admin.getByText('Sofía Prueba', { exact: true }).click()
  await expect(admin.getByText('Consultar por nueces')).toBeVisible()
  await expect(admin.getByAltText('Referencia del cliente')).toBeVisible()
  await admin.getByLabel('Precio final (S/)').fill('180')
  await admin.getByLabel('Adelanto (S/)').fill('90')
  await click(admin, 'Confirmado')
  await admin.getByRole('button', { name: /Confirmados.*1/ }).click()
  await admin.getByText('Sofía Prueba', { exact: true }).click()
  await expect(admin.getByText('Saldo pendiente · S/ 90')).toBeVisible()
  expect(
    decodeURIComponent((await admin.locator('.templates a').first().getAttribute('href')) || ''),
  ).toContain('Yape al 933333333')
  await fits(admin)
  await click(admin, 'Agenda')
  await expect(admin.locator(select + ' b')).toHaveText('1')
  await click(admin, 'Catálogo')
  await admin.getByLabel('Chocolate húmedo').uncheck()
  await click(admin, 'Guardar precios y sabores')
  await expect(admin.getByText('Catálogo guardado.')).toBeVisible()
  await click(admin, 'Agregar')
  await admin.getByLabel('Nombre del modelo').fill('Primavera')
  await admin.locator('input[type=file]').setInputFiles('public/images/fresas.webp')
  await click(admin, 'Guardar modelo')
  await expect(admin.getByText('Primavera', { exact: false })).toBeVisible()
  await click(page, 'Cerrar')
  await expect(page.locator('.product')).toHaveCount(3)
  await page.setViewportSize({ width: 1440, height: 900 })
  await fits(page)
  await expect(button(page, 'Abrir menú')).toBeHidden()
  await click(page, 'Cotizar ahora')
  await page.locator(select).click()
  await page.locator('dialog').getByText('Boda', { exact: true }).click()
  await click(page, 'Continuar')
  await page.locator('.size-list button').first().click()
  await click(page, 'Continuar')
  await expect(page.locator('option').filter({ hasText: 'Chocolate húmedo' })).toHaveCount(0)
  await click(admin, 'Salir')
  await expect(admin.getByText('Acceso al taller')).toBeVisible()
  expect(errors).toEqual([])
  await admin.close()
})
