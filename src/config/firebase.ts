import { pedido, notifyAgent } from '../data/pedido'
import { initializeApp } from 'firebase/app'
import {
  collection,
  connectFirestoreEmulator,
  doc,
  getDocsFromServer,
  getFirestore,
  limit,
  query,
  serverTimestamp,
  setDoc,
  writeBatch,
} from 'firebase/firestore'
import { catalog, initialConfig, type Order } from '../data/shop'

const env = import.meta.env
export const emulating = env.DEV && env.VITE_USE_EMULATORS === 'true'
export const app = initializeApp(
  emulating
    ? { projectId: 'demo-victoriacakes', apiKey: 'demo-key', appId: 'demo' }
    : {
        apiKey: env.VITE_FIREBASE_API_KEY,
        authDomain: env.VITE_FIREBASE_AUTH_DOMAIN,
        projectId: env.VITE_FIREBASE_PROJECT_ID,
        storageBucket: env.VITE_FIREBASE_STORAGE_BUCKET,
        messagingSenderId: env.VITE_FIREBASE_MESSAGING_SENDER_ID,
        appId: env.VITE_FIREBASE_APP_ID,
      },
)
export const db = getFirestore(app)
if (emulating) connectFirestoreEmulator(db, '127.0.0.1', 8189)

export const orders = collection(db, 'vc_pedidos')
export const cakes = collection(db, 'vc_catalogo')
export const dates = collection(db, 'vc_fechas_bloqueadas')
const settings = collection(db, 'vc_config')
export const shopDoc = doc(settings, 'taller')
export const paymentDoc = doc(settings, 'pagos')

// Solo se ejecuta con una sesión autorizada. Las lecturas públicas jamás escriben el catálogo.
export async function seedShop() {
  const [items, configs] = await Promise.all(
    [cakes, settings].map((c) => getDocsFromServer(query(c, limit(1)))),
  )
  if (!items.empty && !configs.empty) return
  const batch = writeBatch(db)
  if (items.empty) for (const item of catalog) batch.set(doc(cakes, item.id), item)
  if (configs.empty) {
    const { yape, plin, ...publicConfig } = initialConfig
    batch.set(shopDoc, publicConfig)
    batch.set(paymentDoc, { yape, plin })
  }
  await batch.commit()
}

function orderCode() {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  return 'VC-' + Array.from(crypto.getRandomValues(new Uint8Array(4)), (n) => alphabet[n % 32]).join('')
}

export async function createOrder(data: Order) {
  // El código es la clave única. Las reglas impiden sobrescribir un pedido existente.
  for (let n = 0; ; n++) {
    const order = { ...data, code: orderCode() }
    try {
      const payload = pedido(order)
      const { photo, deposit, payment, settled, finalPrice } = order
      await setDoc(doc(orders, order.code), {
        ...payload,
        photo,
        deposit,
        payment,
        settled,
        finalPrice,
        createdAt: serverTimestamp(),
      })
      void notifyAgent(env.VITE_N8N_WEBHOOK_URL, payload)
      return order
    } catch (e) {
      if (n === 2 || (e as { code?: string }).code !== 'permission-denied') throw e
    }
  }
}
