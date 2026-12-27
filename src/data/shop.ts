export const categories = [
  'Todos',
  'Cumpleaños',
  'Bautizos & Comuniones',
  'Bodas & Aniversarios',
  'Infantiles',
  'Tortas Clásicas',
]
export const occasions = ['Cumpleaños', 'Bautizo', 'Boda', 'Infantil', 'Aniversario', 'Otro']
export const officialWhatsApp = '51919719683'
export const sizes = [
  { name: 'Mini / Íntima', weight: '½ kilo', portions: '10–12' },
  { name: 'Clásica', weight: '1 kilo', portions: '20–25' },
  { name: 'Celebración', weight: '1 ½ kilos', portions: '35–40' },
  { name: 'Evento / 2 Pisos', weight: '2 kilos', portions: '50–60+' },
]
export const portionLabel = (i: number) => sizes[i].weight + ' (' + sizes[i].portions + ' porciones)'
export const extras = [
  { name: 'Topper personalizado', price: 15 },
  { name: '6 cupcakes a juego', price: 36 },
  { name: 'Velas especiales', price: 8 },
]
export const initialConfig = {
  prices: [75, 130, 200, 320],
  leadHours: 48,
  flavors: ['Chocolate húmedo', 'Vainilla artesanal', 'Red Velvet', 'Zanahoria con nueces'],
  fillings: ['Manjarblanco de olla', 'Fudge de chocolate', 'Buttercream', 'Frutos rojos'],
  disabled: [] as string[],
  whatsapp: officialWhatsApp,
  yape: '',
  plin: '',
}
export type Config = typeof initialConfig
export interface Cake {
  id: string
  name: string
  image: string
  category: string
  occasion: string
  size: number
  price: number
  position: number
  sample: boolean
  hidden: boolean
}
function cake(
  id: string,
  name: string,
  category: number,
  occasion: number,
  size: number,
  price: number,
  position: number,
): Cake {
  const sample = id !== 'hero-cake'
  return {
    id,
    name,
    image: '/images/' + id + (sample ? '.webp' : '.png'),
    category: categories[category],
    occasion: occasions[occasion],
    size,
    price,
    position,
    sample,
    hidden: false,
  }
}
export const catalog = [
  cake('cerezas', 'Vintage de cerezas', 1, 0, 1, 145, 1),
  cake('bautizo', 'Cielo de algodón', 2, 1, 1, 150, 2),
  cake('boda', 'Jardín de rosas', 3, 2, 3, 360, 3),
  cake('osito', 'Osito en la luna', 4, 3, 1, 165, 4),
  cake('chocolate', 'Trufa y frutos rojos', 5, 5, 0, 85, 5),
  cake('hero-cake', 'Cumpleaños de Victoria', 4, 3, 3, 350, 6),
  cake('durazno', 'Pétalos de durazno', 1, 0, 0, 95, 7),
  cake('fresas', 'Vainilla y fresas', 5, 4, 1, 135, 8),
]
export const statuses = {
  nuevo: 'Nuevos',
  cotizado: 'Cotizados',
  confirmado: 'Confirmados (50%)',
  produccion: 'En producción',
  entregado: 'Entregados',
  cancelado: 'Cancelados',
}
export type Status = keyof typeof statuses
export const statusNames: Record<Status, string> = {
  nuevo: 'Nuevo',
  cotizado: 'Cotizado',
  confirmado: 'Confirmado',
  produccion: 'En producción',
  entregado: 'Entregado',
  cancelado: 'Cancelado',
}
export interface Order {
  code: string
  date: string
  occasion: string
  reference: string
  size: number
  flavor: string
  filling: string
  extras: string[]
  specifications?: string
  legacy?: boolean
  idea: string
  advice: boolean
  photo: string
  customer: string
  phone: string
  delivery: string
  address: string
  estimate: number
  status: Status
  finalPrice: number | null
  deposit: number
  payment: string
  settled: boolean
  createdAt?: { seconds: number }
}
export const busy = (o: Order) => o.status === 'confirmado' || o.status === 'produccion'
export const money = (value: number) =>
  'S/ ' +
  value.toLocaleString('es-PE', {
    minimumFractionDigits: Number.isInteger(value) ? 0 : 2,
    maximumFractionDigits: 2,
  })
export const round = (n: number) => Math.round(n * 100) / 100
export const balance = (o: Order) => (o.settled ? 0 : round((o.finalPrice ?? o.estimate) - o.deposit))
export function basePrice(config: Config, size: number, cake?: Cake) {
  const premium = cake ? Math.max(0, cake.price - config.prices[cake.size]) : 0
  return round(config.prices[size] + premium)
}
export function total(config: Config, size: number, selected: string[], cake?: Cake) {
  return round(
    basePrice(config, size, cake) +
      extras.reduce((sum, e) => sum + (selected.includes(e.name) ? e.price : 0), 0),
  )
}
export const phoneDigits = (n: string) => n.replace(/\D/g, '').replace(/^51(?=9\d{8}$)/, '')
export const validPhone = (n: string) => /^9\d{8}$/.test(phoneDigits(n))
export const waLink = (n: string, text: string) =>
  'https://wa.me/' + (validPhone(n) ? '51' + phoneDigits(n) : '') + '?text=' + encodeURIComponent(text)
export const dayKey = (date: Date) => date.toISOString().slice(0, 10)
export const day = (key: string) => new Date(key + 'T00:00:00Z')
export const shift = (key: string, days: number) => dayKey(new Date(day(key).getTime() + days * 86400000))
export const limaToday = (now = Date.now()) => dayKey(new Date(now - 5 * 3600000))
// La primera entrega del día se programa para las 9 a. m. de Lima (14:00 UTC).
export function firstAvailable(hours: number, now = Date.now()) {
  const limit = now + hours * 3600000
  const date = limaToday(limit)
  return limit > Date.parse(date + 'T14:00:00Z') ? shift(date, 1) : date
}
export function formatDate(key: string, monthOnly = false) {
  const date = day(key).toLocaleDateString('es-PE', {
    timeZone: 'UTC',
    day: monthOnly ? undefined : 'numeric',
    month: 'long',
    year: 'numeric',
  })
  return date[0].toUpperCase() + date.slice(1)
}
export function weekOf(key: string) {
  const monday = shift(key, -((day(key).getUTCDay() + 6) % 7))
  return [monday, shift(monday, 6)]
}
export const toggle = (list: string[], key: string) =>
  list.includes(key) ? list.filter((i) => i !== key) : [...list, key]
export function details(o: Order): [string, string][] {
  return [
    ['Fecha', formatDate(o.date)],
    ['Ocasión', o.occasion],
    ['Modelo', o.reference || 'Personalizado'],
    ['Tamaño', sizes[o.size].name + ' · ' + portionLabel(o.size)],
    ['Keke', o.flavor],
    ['Relleno', o.filling],
    ['Extras', o.extras.join(', ') || 'Sin extras'],
    ['Especificaciones y alergias', o.specifications || 'Sin indicaciones'],
    [
      'Idea',
      [o.idea, o.advice && 'Quiero asesoría de diseño', o.photo && 'Foto de referencia adjunta al pedido']
        .filter(Boolean)
        .join(' · ') || 'Por definir',
    ],
    ['Entrega', [o.delivery, o.address].filter(Boolean).join(' · ')],
    ['Estimado', money(o.estimate)],
    ['Nombre', o.customer],
    ['WhatsApp', '+51 ' + o.phone],
  ]
}
export function orderMessage(o: Order) {
  return [
    '¡Hola, Ruth! Me gustaría reservar mi torta 🎂',
    '*Código:* ' + o.code,
    ...details(o).map(([k, v]) => '*' + k + ':* ' + v),
    '¿Me confirmas el precio final y los datos para separar mi fecha con el 50%?',
  ].join('\n')
}
export function templates(o: Order, config: Config) {
  const greeting =
    '¡Hola, ' + o.customer + '! Soy Ruth de Victoria Cakes. 🤍 ' + o.code + ' · ' + formatDate(o.date) + '\n'
  const payment = [config.yape && 'Yape al ' + config.yape, config.plin && 'Plin al ' + config.plin]
    .filter(Boolean)
    .join(' o ')
  const price = o.finalPrice ?? o.estimate
  return [
    greeting +
      'Tu torta de ' +
      o.flavor +
      ' con ' +
      o.filling +
      ', de ' +
      portionLabel(o.size) +
      ',' +
      ' queda en ' +
      money(price) +
      '. Para separar la fecha puedes adelantar el 50% (' +
      money(round(price / 2)) +
      ')' +
      (payment ? ' por ' + payment + '.' : '. Escríbeme para coordinar el pago por Yape o Plin.') +
      ' ¡Gracias por elegirnos!',
    greeting +
      'Recibimos tu adelanto de ' +
      money(o.deposit) +
      ' por ' +
      o.payment +
      '. ¡Tu fecha ya está separada! Saldo pendiente de ' +
      money(balance(o)) +
      '.',
    greeting +
      '¡Tu torta está lista! ' +
      (o.delivery === 'Delivery'
        ? 'Coordinemos la entrega a domicilio.'
        : 'Te esperamos para el recojo en el taller.') +
      (balance(o) ? ' Queda un saldo de ' + money(balance(o)) + '.' : ' ¡Gracias por tu compra!'),
  ]
}
