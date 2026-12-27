import { useState } from 'react'
import { doc, updateDoc } from 'firebase/firestore'
import { ChevronDown, MessageCircle } from 'lucide-react'
import {
  balance,
  formatDate,
  money,
  round,
  portionLabel,
  statusNames,
  templates,
  waLink,
  type Config,
  type Order,
  type Status,
} from '../data/shop'
import { orders } from '../config/firebase'
import { Summary } from '../components/Shared'

export default function OrderCard({ order: o, config }: { order: Order; config: Config }) {
  const [open, setOpen] = useState(false)
  const [price, setPrice] = useState(String(o.finalPrice ?? o.estimate))
  const [deposit, setDeposit] = useState(String(o.deposit || ''))
  const [payment, setPayment] = useState(o.payment || 'Yape')
  const [settled, setSettled] = useState(o.settled)
  const [pending, setPending] = useState(false)
  const [feedback, setFeedback] = useState('')
  const finalPrice = round(Number(price))
  const paid = round(Number(deposit))
  const draft = { finalPrice, deposit: paid, payment: paid ? payment : '', settled }
  const valid = finalPrice > 0 && finalPrice <= 100000 && paid >= 0 && paid <= finalPrice
  const changed =
    o.finalPrice !== finalPrice || o.deposit !== paid || o.payment !== draft.payment || o.settled !== settled
  const messages = templates(o, config)
  function expand() {
    if (!open) {
      setPrice(String(o.finalPrice ?? o.estimate))
      setDeposit(String(o.deposit || ''))
      setPayment(o.payment || 'Yape')
      setSettled(o.settled)
      setFeedback('')
    }
    setOpen(!open)
  }
  async function save(status: Status) {
    if (!valid) {
      setFeedback('Revisa el precio y el adelanto.')
      return
    }
    if (
      ['confirmado', 'produccion', 'entregado'].includes(status) &&
      !settled &&
      paid < round(finalPrice / 2)
    ) {
      setFeedback('Registra al menos el 50% para confirmar este pedido.')
      return
    }
    setPending(true)
    setFeedback('')
    try {
      await updateDoc(doc(orders, o.code), { ...draft, ...(o.legacy ? { status } : { estado: status }) })
      setFeedback('Cambios guardados.')
    } catch {
      setFeedback('No se guardaron los cambios. Inténtalo otra vez.')
    } finally {
      setPending(false)
    }
  }
  return (
    <article className="panel order">
      <button className="order-header" onClick={expand} aria-expanded={open}>
        <div>
          <small>
            {o.code} · {statusNames[o.status]}
          </small>
          <h3>{o.customer}</h3>
          <p>
            {formatDate(o.date)} · {o.occasion} · {portionLabel(o.size)}
          </p>
          <p>
            {o.flavor} con {o.filling}
          </p>
        </div>
        <span>
          {money(o.finalPrice ?? o.estimate)}
          <ChevronDown className={open ? 'rotate-180' : ''} size={17} />
        </span>
      </button>
      {open && (
        <div className="order-detail">
          <Summary order={o} />
          <div className="stack">
            <div className="pair">
              <label>
                Precio final (S/)
                <input
                  type="number"
                  min="0.01"
                  step="0.01"
                  inputMode="decimal"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                />
              </label>
              <label>
                Adelanto (S/)
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  inputMode="decimal"
                  value={deposit}
                  placeholder="0"
                  onChange={(e) => setDeposit(e.target.value)}
                />
              </label>
            </div>
            <label>
              Medio del adelanto
              <select value={payment} onChange={(e) => setPayment(e.target.value)}>
                {['Yape', 'Plin', 'Efectivo'].map((p) => (
                  <option key={p}>{p}</option>
                ))}
              </select>
            </label>
            <label className="check">
              <input type="checkbox" checked={settled} onChange={(e) => setSettled(e.target.checked)} />
              Saldo cobrado en su totalidad
            </label>
            <strong>
              Saldo pendiente · {valid ? money(balance({ ...o, ...draft })) : 'Revisa los importes'}
            </strong>
            <button
              className="button"
              onClick={() => void save(o.status)}
              disabled={pending || !changed || !valid}
            >
              Guardar importes
            </button>
            <fieldset>
              <legend>Actualizar estado y guardar importes</legend>
              <div className="choices">
                {(Object.keys(statusNames) as Status[]).map((s) => (
                  <button
                    key={s}
                    disabled={pending}
                    onClick={() => void save(s)}
                    aria-pressed={s === o.status}
                  >
                    {statusNames[s]}
                  </button>
                ))}
              </div>
            </fieldset>
            {feedback && (
              <p className="caption" role="status">
                {feedback}
              </p>
            )}
            <div className="templates">
              <strong>WhatsApp · {o.phone}</strong>
              {changed && <p className="caption">Guarda los importes antes de enviar mensajes.</p>}
              {[
                'Enviar cotización y datos de pago',
                'Confirmar adelanto y fecha',
                'Avisar que está lista',
              ].map((text, i) => {
                const disabled =
                  changed || pending || (i === 1 && (!o.deposit || o.deposit < round(finalPrice / 2)))
                return (
                  <a
                    key={text}
                    aria-disabled={disabled}
                    target="_blank"
                    rel="noreferrer"
                    href={disabled ? undefined : waLink(o.phone, messages[i])}
                  >
                    <MessageCircle size={16} />
                    {text}
                  </a>
                )
              })}
            </div>
          </div>
        </div>
      )}
    </article>
  )
}
