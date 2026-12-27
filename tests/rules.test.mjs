import { pedido } from '../src/data/pedido.ts'
import test from 'node:test'
import { readFileSync } from 'node:fs'
import { initializeTestEnvironment, assertFails, assertSucceeds } from '@firebase/rules-unit-testing'
import { getDoc, setDoc, doc, deleteDoc, serverTimestamp, updateDoc, setLogLevel } from 'firebase/firestore'
import { initialConfig, shift, limaToday } from '../src/data/shop.ts'

setLogLevel('silent')
test('permisos del taller y validación al guardar', async (t) => {
  const env = await initializeTestEnvironment({
    projectId: 'demo-victoriacakes',
    firestore: { host: '127.0.0.1', port: 8189, rules: readFileSync('firestore.rules', 'utf8') },
  })
  t.after(() => env.cleanup())
  await env.clearFirestore()
  const shop = env.authenticatedContext('7NGvoywzglThpKWB9m1UHBJGrj53').firestore()
  const publicDb = env.unauthenticatedContext().firestore()
  const date = shift(limaToday(), 5)
  const legacy = {
    code: 'VC-23AB',
    date,
    occasion: 'Boda',
    reference: '',
    customer: 'Ana',
    phone: '911111111',
    delivery: 'Delivery',
    address: '',
    size: 0,
    flavor: initialConfig.flavors[0],
    filling: initialConfig.fillings[0],
    idea: '',
    advice: true,
    extras: [],
    photo: '',
    estimate: 75,
    status: 'nuevo',
    finalPrice: null,
    deposit: 0,
    payment: '',
    settled: false,
    createdAt: serverTimestamp(),
  }
  const data = {
    ...pedido(legacy),
    deposit: 0,
    finalPrice: null,
    payment: '',
    settled: false,
    photo: '',
    createdAt: serverTimestamp(),
  }
  const path = 'vc_pedidos/' + data.codigo
  const order = doc(publicDb, path)
  const blocked = 'vc_fechas_bloqueadas/' + date
  const config = 'vc_config/taller'
  await assertSucceeds(setDoc(doc(shop, config), initialConfig))
  await assertFails(setDoc(doc(publicDb, config), initialConfig))
  await assertSucceeds(getDoc(doc(publicDb, config)))
  await assertSucceeds(setDoc(doc(shop, 'vc_config/pagos'), { yape: '', plin: '' }))
  await assertFails(getDoc(doc(publicDb, 'vc_config/pagos')))
  await assertFails(setDoc(doc(publicDb, 'vc_catalogo/test'), {}))
  await assertFails(setDoc(doc(publicDb, blocked), {}))
  await assertSucceeds(setDoc(doc(shop, blocked), {}))
  await assertSucceeds(getDoc(doc(publicDb, blocked)))
  await assertFails(setDoc(order, data))
  await deleteDoc(doc(shop, blocked))
  for (const change of [
    { fechaEntrega: limaToday() },
    { fechaEntrega: '2029-02-31' },
    { deposit: 30 },
    { estado: 'confirmado' },
    { foo: 'extra' },
    { tamanoPeso: '10 kilos' },
    { clienteWhatsapp: '987654321' },
    { especificacionesAlergias: 'x'.repeat(401) },
    { photo: 'http://example.com' },
  ])
    await assertFails(setDoc(order, { ...data, ...change }))
  await assertFails(setDoc(order, legacy))
  await assertSucceeds(setDoc(order, data))
  await assertFails(getDoc(order))
  await assertFails(getDoc(doc(env.authenticatedContext('otra-cuenta').firestore(), path)))
  await assertFails(setDoc(order, data))
  await assertSucceeds(getDoc(doc(shop, path)))
  await assertSucceeds(
    updateDoc(doc(shop, path), { deposit: 38, finalPrice: 76, estado: 'confirmado', payment: 'Yape' }),
  )
  await env.clearFirestore()
})
