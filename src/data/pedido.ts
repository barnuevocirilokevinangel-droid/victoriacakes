import { phoneDigits, sizes, type Order } from './shop.ts'

// Contrato compartido por Firestore y el agente. Los datos internos del taller se guardan aparte.
export function pedido(o: Order) {
  return {
    codigo: o.code,
    clienteNombre: o.customer,
    clienteWhatsapp: '51' + phoneDigits(o.phone),
    fechaEntrega: o.date,
    ocasion: o.occasion,
    tamanoPeso: sizes[o.size].weight,
    saborKeke: o.flavor,
    relleno: o.filling,
    extras: o.extras,
    ideaDiseno: o.idea,
    modalidadEntrega: o.delivery,
    precioEstimado: o.estimate,
    estado: o.status,
    especificacionesAlergias: o.specifications || '',
    modelo: o.reference,
    asesoriaDiseno: o.advice,
    direccion: o.address,
  }
}

type Saved = ReturnType<typeof pedido> &
  Pick<Order, 'photo' | 'deposit' | 'payment' | 'finalPrice' | 'settled' | 'createdAt'>

export function readOrder(data: Record<string, unknown>): Order {
  if (!data.codigo) return { ...(data as unknown as Order), legacy: true }
  const p = data as Saved
  return {
    code: p.codigo,
    customer: p.clienteNombre,
    phone: phoneDigits(p.clienteWhatsapp),
    date: p.fechaEntrega,
    occasion: p.ocasion,
    size: sizes.findIndex((s) => s.weight === p.tamanoPeso),
    flavor: p.saborKeke,
    filling: p.relleno,
    extras: p.extras,
    idea: p.ideaDiseno,
    delivery: p.modalidadEntrega,
    estimate: p.precioEstimado,
    status: p.estado,
    specifications: p.especificacionesAlergias,
    reference: p.modelo,
    advice: p.asesoriaDiseno,
    address: p.direccion,
    photo: p.photo,
    deposit: p.deposit,
    payment: p.payment,
    finalPrice: p.finalPrice,
    settled: p.settled,
    createdAt: p.createdAt,
  }
}

export async function notifyAgent(url: string | undefined, data: ReturnType<typeof pedido>) {
  if (!url?.trim()) return
  try {
    await fetch(url.trim(), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...data, createdAt: new Date().toISOString() }),
      keepalive: true,
      credentials: 'omit',
      referrerPolicy: 'no-referrer',
    })
  } catch {
    /* El pedido ya está guardado y el cliente puede continuar. */
  }
}
