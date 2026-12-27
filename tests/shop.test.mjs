import test from 'node:test'
import assert from 'node:assert/strict'
import {
  balance,
  catalog,
  extras,
  firstAvailable,
  initialConfig,
  orderMessage,
  phoneDigits,
  templates,
  total,
  waLink,
  weekOf,
} from '../src/data/shop.ts'
test('anticipación exacta a las 9 de Lima y semana de lunes a domingo', () => {
  assert.equal(firstAvailable(48, Date.parse('2026-12-30T14:00Z')), '2027-01-01')
  assert.equal(firstAvailable(48, Date.parse('2026-12-30T14:01Z')), '2027-01-02')
  assert.equal(firstAvailable(6, Date.parse('2026-12-30T23:00Z')), '2026-12-31')
  assert.deepEqual(weekOf('2027-01-03'), ['2026-12-28', '2027-01-03'])
})
test('estimados con extras, modelo y cambio de tamaño', () => {
  assert.equal(total(initialConfig, 1, [], catalog[0]), 145)
  assert.equal(total(initialConfig, 0, [extras[0].name], catalog[0]), 105)
  assert.equal(
    total(
      initialConfig,
      0,
      extras.map((e) => e.name),
    ),
    134,
  )
  assert.equal(balance({ settled: false, finalPrice: 123.3, deposit: 65.2 }), 58.1)
  assert.equal(balance({ settled: true, finalPrice: 123, deposit: 65 }), 0)
})
test('mensaje y formatos peruanos de contacto', () => {
  const o = {
    date: '2027-01-03',
    code: 'VC-AA25',
    customer: 'Isabel',
    phone: '911111111',
    size: 0,
    extras: [],
    idea: 'Lila & rosa',
    estimate: 95,
    finalPrice: 120,
    deposit: 60,
    payment: 'Yape',
  }
  assert.equal(phoneDigits('+51 911 111 111'), '911111111')
  const msg = orderMessage(o)
  assert.ok([o.code, o.customer, o.idea, 'S/ 95'].every((s) => msg.includes(s)))
  assert.equal(new URL(waLink(o.phone, msg)).searchParams.get('text'), msg)
  assert.match(templates(o, { ...initialConfig, plin: o.phone })[0], /Plin al 911111111/)
})

import { notifyAgent, readOrder, pedido } from '../src/data/pedido.ts'
test('un pedido antiguo sigue legible y los cuatro pesos se conservan', () => {
  const old = { code: 'VC-ABC3', phone: '911111111', status: 'nuevo', size: 1 }
  assert.equal(readOrder(old).legacy, true)
  for (const [size, weight] of ['½ kilo', '1 kilo', '1 ½ kilos', '2 kilos'].entries()) {
    const payload = pedido({ ...old, size })
    assert.equal(payload.tamanoPeso, weight)
    assert.equal(readOrder(payload).size, size)
    assert.equal(readOrder(payload).phone, old.phone)
  }
})
test('n8n vacío o sin conexión no interrumpe el pedido', async (t) => {
  const send = t.mock.method(globalThis, 'fetch', async () => {
    throw Error('sin conexión')
  })
  await notifyAgent(undefined, {})
  await notifyAgent('  ', {})
  assert.equal(send.mock.callCount(), 0)
  await notifyAgent('https://example.invalid', {})
  assert.equal(send.mock.callCount(), 1)
})
