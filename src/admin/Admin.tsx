import { readOrder } from '../data/pedido'
import { useEffect, useState, type FormEvent } from 'react'
import { onAuthStateChanged, signInWithEmailAndPassword, signOut, type User } from 'firebase/auth'
import { deleteDoc, doc, onSnapshot, orderBy, query, setDoc } from 'firebase/firestore'
import { CalendarDays, ClipboardList, LogOut, Settings2, Store, LockKeyhole } from 'lucide-react'
import { adminEmail, adminUid, auth } from '../config/auth'
import { dates, orders, paymentDoc, seedShop } from '../config/firebase'
import { useNow, useShop, type Shop } from '../config/useShop'
import {
  balance,
  busy,
  formatDate,
  limaToday,
  money,
  portionLabel,
  statusNames,
  statuses,
  weekOf,
  type Order,
  type Status,
} from '../data/shop'
import { Brand } from '../components/Shared'
import Calendar from '../components/Calendar'
import OrderCard from './OrderCard'
import { CatalogEditor, Settings } from './Editors'
import './admin.css'

const tabs = ['Pedidos', 'Agenda', 'Catálogo', 'Ajustes'] as const
const icons = [ClipboardList, CalendarDays, Store, Settings2]

export default function Admin() {
  const [user, setUser] = useState<User | null>()
  const [pending, setPending] = useState(false)
  const [error, setError] = useState('')
  useEffect(() => {
    document.title = 'Taller · Victoria Cakes'
    return onAuthStateChanged(auth, (u) => setUser(u?.uid === adminUid ? u : null))
  }, [])
  async function login(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setPending(true)
    const pin = new FormData(e.currentTarget).get('pin') as string
    try {
      const result = await signInWithEmailAndPassword(auth, adminEmail, pin)
      if (result.user.uid !== adminUid) {
        await signOut(auth)
        throw Error()
      }
      setError('')
    } catch {
      setError('No pudimos iniciar sesión. Revisa el PIN o vuelve a intentarlo en unos minutos.')
    } finally {
      setPending(false)
    }
  }
  if (user === undefined) return <p className="p-10 text-center">Abriendo el taller…</p>
  if (user) return <Dashboard />
  return (
    <main className="login">
      <form className="panel stack" onSubmit={login}>
        <Brand />
        <LockKeyhole className="mx-auto text-gold" />
        <h2>Acceso al taller</h2>
        <label>
          PIN de administración
          <input
            name="pin"
            autoFocus
            required
            type="password"
            pattern="[0-9]{6,12}"
            inputMode="numeric"
            maxLength={12}
            autoComplete="current-password"
            placeholder="••••••••"
          />
        </label>
        {error && (
          <p className="notice" role="alert">
            {error}
          </p>
        )}
        <button className="button" disabled={pending}>
          {pending ? 'Verificando…' : 'Entrar al taller'}
        </button>
        <a href="/" className="caption">
          Volver a la tienda
        </a>
      </form>
    </main>
  )
}

function Dashboard() {
  const [tab, setTab] = useState<(typeof tabs)[number]>('Pedidos')
  const [status, setStatus] = useState<Status | 'todos'>('nuevo')
  const [queryText, setQueryText] = useState('')
  const [list, setList] = useState<Order[]>([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)
  const [payments, setPayments] = useState<{ yape: string; plin: string }>()
  const shop = useShop()
  const today = limaToday(useNow())
  useEffect(() => {
    const fail = () => setError('No se pudo sincronizar el taller. Revisa la conexión y los permisos.')
    void seedShop().catch(fail)
    const stopPayments = onSnapshot(
      paymentDoc,
      (snap) => {
        setPayments({ yape: snap.data()?.yape ?? '', plin: snap.data()?.plin ?? '' })
      },
      fail,
    )
    const stopOrders = onSnapshot(
      query(orders, orderBy('createdAt', 'desc')),
      (snap) => {
        setLoading(false)
        setList(snap.docs.map((d) => readOrder(d.data())))
      },
      fail,
    )
    return () => {
      stopPayments()
      stopOrders()
    }
  }, [])
  const active = list.filter((o) => o.status !== 'cancelado')
  const [monday, sunday] = weekOf(today)
  const metrics = [
    ['Pedidos por confirmar', list.filter((o) => ['nuevo', 'cotizado'].includes(o.status)).length],
    [
      'Entregas de esta semana',
      active.filter((o) => (busy(o) || o.status === 'entregado') && o.date >= monday && o.date <= sunday)
        .length,
    ],
    ['Adelantos cobrados', money(active.reduce((s, o) => s + o.deposit, 0))],
    [
      'Saldos por cobrar',
      money(active.filter((o) => busy(o) || o.status === 'entregado').reduce((s, o) => s + balance(o), 0)),
    ],
  ]
  const filtered = list.filter(
    (o) =>
      (status === 'todos' || status === o.status) &&
      [o.code, o.customer, o.phone, o.date].join(' ').toLowerCase().includes(queryText.trim().toLowerCase()),
  )
  const todayOrders = list.filter((o) => busy(o) && o.date === today)
  return (
    <div className="admin">
      <header>
        <div className="admin-wrap">
          <Brand />
          <button onClick={() => void signOut(auth)}>
            Salir <LogOut size={17} />
          </button>
        </div>
      </header>
      <main className="admin-wrap">
        <div className="flex items-center justify-between gap-2">
          <h1>Hola, Ruth</h1>
          <p className="caption">{formatDate(today)}</p>
        </div>
        <nav className="admin-nav" aria-label="Taller">
          {tabs.map((t, i) => {
            const Icon = icons[i]
            return (
              <button key={t} aria-pressed={tab === t} onClick={() => setTab(t)}>
                <Icon size={18} />
                {t}
              </button>
            )
          })}
        </nav>
        {(error || shop.error) && <p className="notice">{error || 'Error de conexión con el taller.'}</p>}
        {!shop.ready && !shop.error && <p className="notice">Sincronizando con el taller…</p>}
        {shop.ready && !shop.config.whatsapp && tab !== 'Ajustes' && (
          <button className="notice w-full text-left" onClick={() => setTab('Ajustes')}>
            Agrega el WhatsApp de Ruth en Ajustes para recibir mensajes directos.
          </button>
        )}
        {tab === 'Pedidos' && (
          <>
            <div className="metrics">
              {metrics.map(([title, value]) => (
                <div key={title}>
                  <span>{title}</span>
                  <strong>{loading ? '…' : value}</strong>
                </div>
              ))}
            </div>
            <button className="today" onClick={() => setTab('Agenda')}>
              <CalendarDays size={18} />
              Hoy ·{' '}
              {todayOrders.length ? todayOrders.map((o) => o.customer).join(', ') : 'Sin entregas pendientes'}
            </button>
            <div className="tabs">
              {(Object.keys(statuses) as Status[]).map((s) => (
                <button key={s} aria-pressed={s === status} onClick={() => setStatus(s)}>
                  {statuses[s]} · {list.filter((o) => o.status === s).length}
                </button>
              ))}
              <button aria-pressed={status === 'todos'} onClick={() => setStatus('todos')}>
                Todos
              </button>
            </div>
            <input
              type="search"
              placeholder="Nombre, código, fecha o celular"
              aria-label="Buscar pedidos"
              value={queryText}
              onChange={(e) => {
                setQueryText(e.target.value)
                if (e.target.value) setStatus('todos')
              }}
            />
            <div className="stack mt-5">
              {!loading && !filtered.length && (
                <div className="panel py-12 text-center">
                  <ClipboardList size={30} className="mx-auto mb-4 text-gold" />
                  <h3>Sin pedidos en esta vista</h3>
                </div>
              )}
              {filtered.map((o) => (
                <OrderCard key={o.code} order={o} config={{ ...shop.config, ...payments }} />
              ))}
            </div>
          </>
        )}
        {tab === 'Agenda' && <Agenda list={list} shop={shop} today={today} />}
        {tab === 'Catálogo' && shop.ready && <CatalogEditor shop={shop} />}
        {tab === 'Ajustes' && shop.ready && payments && <Settings config={{ ...shop.config, ...payments }} />}
      </main>
    </div>
  )
}

function Agenda({ list, shop, today }: { list: Order[]; shop: Shop; today: string }) {
  const [date, setDate] = useState(today)
  const [pending, setPending] = useState(false)
  const [error, setError] = useState('')
  const counts: Record<string, number> = {}
  for (const order of list.filter(busy)) counts[order.date] = (counts[order.date] || 0) + 1
  const full = shop.blocked.includes(date)
  const dayOrders = list.filter((o) => o.date === date && o.status !== 'cancelado')
  async function change() {
    setPending(true)
    setError('')
    try {
      const ref = doc(dates, date)
      if (full) await deleteDoc(ref)
      else await setDoc(ref, { full: true })
    } catch {
      setError('No se pudo actualizar la fecha.')
    } finally {
      setPending(false)
    }
  }
  return (
    <div className="agenda">
      <div className="panel stack">
        <h2>Agenda de producción</h2>
        <Calendar min={today} blocked={shop.blocked} counts={counts} selected={date} onChoose={setDate} />
        <p className="caption">
          El contador incluye pedidos confirmados y en producción. Bloquear un día mantiene sus pedidos
          actuales.
        </p>
      </div>
      <div className="stack">
        <div className="panel stack">
          <h3>{formatDate(date)}</h3>
          <span>
            {counts[date] || 0} tortas por entregar · {full ? 'Sin cupo' : 'Sin bloqueo'}
          </span>
          <button disabled={pending || date < today || !shop.ready} className="button" onClick={change}>
            {full ? 'Desbloquear fecha' : 'Bloquear fecha'}
          </button>
          {error && <p className="notice">{error}</p>}
        </div>
        {dayOrders.map((o) => (
          <div className="panel" key={o.code}>
            <small>
              {statusNames[o.status]} · {o.code}
            </small>
            <h3>{o.customer}</h3>
            <p>{portionLabel(o.size)}</p>
            {o.specifications && <p className="notice">Especificaciones y alergias · {o.specifications}</p>}
            <p>
              {o.flavor} · {o.filling}
            </p>
            <p>
              {o.reference} {o.idea}
            </p>
            <p>
              {o.delivery} {o.address}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}
