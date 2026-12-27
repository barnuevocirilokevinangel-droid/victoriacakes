import { useEffect, useRef, useState, type FormEvent } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  CirclePlus,
  ImagePlus,
  MessageCircle,
  Store,
  Truck,
  X,
} from 'lucide-react'
import {
  basePrice,
  extras,
  firstAvailable,
  formatDate,
  money,
  occasions,
  orderMessage,
  phoneDigits,
  portionLabel,
  sizes,
  toggle,
  total,
  validPhone,
  waLink,
  type Cake as Model,
  type Order,
} from '../data/shop'
import { createOrder } from '../config/firebase'
import { saveReference, thumbnail } from '../config/photos'
import { useNow, type Shop } from '../config/useShop'
import Calendar from './Calendar'
import { Disclosure, PortionIcon, Summary } from './Shared'

const titles = ['¿Cuándo celebramos?', '¿Cuántos serán?', 'Elige tus sabores', 'Los últimos detalles']
type Props = { cake?: Model; corporate?: boolean; shop: Shop; close: () => void }

function Options({
  title,
  options,
  value,
  choose,
}: {
  title: string
  options: string[]
  value: string
  choose: (value: string) => void
}) {
  return (
    <fieldset>
      <legend>{title}</legend>
      <div className="choices">
        {options.map((option) => (
          <button key={option} type="button" aria-pressed={option === value} onClick={() => choose(option)}>
            {option}
          </button>
        ))}
      </div>
    </fieldset>
  )
}

export default function Wizard({ cake, corporate, shop, close }: Props) {
  const { config, blocked, ready } = shop
  const [step, setStep] = useState(0)
  const [date, setDate] = useState('')
  const [occasion, setOccasion] = useState(cake?.occasion || (corporate ? 'Otro' : ''))
  const [size, setSize] = useState(cake?.size ?? (corporate ? 3 : -1))
  const [flavor, setFlavor] = useState('')
  const [filling, setFilling] = useState('')
  const [selected, setSelected] = useState<string[]>([])
  const [specifications, setSpecifications] = useState('')
  const [idea, setIdea] = useState(corporate ? 'Pedido para empresa. ' : '')
  const [advice, setAdvice] = useState(false)
  const [photo, setPhoto] = useState('')
  const [photoHint, setPhotoHint] = useState('')
  const [customer, setCustomer] = useState('')
  const [phone, setPhone] = useState('')
  const [delivery, setDelivery] = useState('Recojo en taller')
  const [address, setAddress] = useState('')
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [order, setOrder] = useState<Order>()
  const dialog = useRef<HTMLDialogElement>(null)
  const body = useRef<HTMLDivElement>(null)
  const now = useNow()
  const min = firstAvailable(config.leadHours, now)
  const enabled = (name: string) => !config.disabled.includes(name)
  const flavors = config.flavors.filter(enabled)
  const fillings = config.fillings.filter(enabled)
  const validDate = date >= min && !blocked.includes(date)
  const validTaste = flavors.includes(flavor) && fillings.includes(filling)
  const estimate = total(config, Math.max(size, 0), selected, cake)
  const validNumber = validPhone(config.whatsapp)

  useEffect(() => {
    const modal = dialog.current!
    modal.showModal()
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      modal.close()
      document.body.style.overflow = prev
    }
  }, [])
  useEffect(() => {
    body.current?.scrollTo(0, 0)
    body.current?.focus()
  }, [step, order])
  useEffect(() => {
    if (step && !order && !saving && date && !validDate) {
      setStep(0)
      setError('Esta fecha ya no está disponible. Elige otra y conservaremos tus datos.')
      setDate('')
    }
  }, [step, order, date, validDate, saving])
  const go = (next: number) => {
    setStep(next)
    setError('')
  }

  async function attach(file?: File) {
    if (!file) return
    setPhoto('')
    setPhotoHint('Preparando vista previa…')
    try {
      setPhoto(await thumbnail(file))
      setPhotoHint('')
    } catch {
      setPhotoHint('Podrás enviar esta foto por WhatsApp al terminar.')
    }
  }
  async function submit(e: FormEvent) {
    e.preventDefault()
    if (saving) return
    if (!validDate || date < firstAvailable(config.leadHours) || !occasion) {
      setStep(0)
      setError('Elige una fecha disponible y una ocasión.')
      return
    }
    if (step === 0) return go(1)
    if (size < 0) return setError('Selecciona un tamaño para tu torta.')
    if (step === 1) return go(2)
    if (!validTaste) {
      setStep(2)
      setError('Elige un sabor y un relleno disponibles.')
      return
    }
    if (step === 2) return go(3)
    if (customer.trim().length < 2 || !validPhone(phone))
      return setError('Ingresa tu nombre y un celular peruano de 9 dígitos.')
    setSaving(true)
    setError('')
    try {
      const saved = await createOrder({
        code: '',
        date,
        occasion,
        reference: cake?.name || '',
        size,
        flavor,
        filling,
        extras: selected,
        idea: idea.trim(),
        specifications: specifications.trim(),
        advice,
        photo: await saveReference(photo),
        customer: customer.trim(),
        phone: phoneDigits(phone),
        delivery,
        address: delivery === 'Delivery' ? address.trim() : '',
        estimate,
        status: 'nuevo',
        finalPrice: null,
        deposit: 0,
        payment: '',
        settled: false,
      })
      setOrder(saved)
    } catch {
      setError('No se guardó tu pedido. Revisa la conexión, la fecha y los sabores antes de reintentar.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <dialog
      ref={dialog}
      aria-labelledby="wizard-title"
      className="wizard"
      onCancel={(e) => {
        e.preventDefault()
        if (!saving) close()
      }}
    >
      <form onSubmit={submit} className="wizard-form">
        <div className="wizard-head">
          <div className="flex items-center justify-between">
            <span className="kicker">
              {order ? 'Solicitud recibida' : 'Tu torta · Paso ' + (step + 1) + ' de 4'}
            </span>
            <button className="icon" type="button" disabled={saving} onClick={close} aria-label="Cerrar">
              <X size={20} />
            </button>
          </div>
          {!order && (
            <div className="progress">
              <div style={{ width: (step + 1) * 25 + '%' }} />
            </div>
          )}
        </div>
        <div key={order?.code ?? step} className="wizard-body" ref={body} tabIndex={-1}>
          {order ? (
            <div className="done">
              <CheckCircle2 className="mx-auto text-sage" size={40} />
              <h2 id="wizard-title">¡Gracias, {order.customer}!</h2>
              <strong>{order.code}</strong>
              <p>Ruth recibió tu solicitud. La fecha se reserva al confirmar el diseño y pagar el 50%.</p>
              {!validNumber && (
                <p className="caption">
                  El taller te contactará al número indicado. También puedes compartir tu resumen por
                  WhatsApp.
                </p>
              )}
              <Summary order={order} />
            </div>
          ) : (
            <>
              <h2 id="wizard-title">{titles[step]}</h2>
              {cake && (
                <div className="model">
                  <img src={cake.image} alt="" />
                  {cake.sample ? 'Inspiración' : 'Modelo del taller'} · {cake.name}
                </div>
              )}
              {corporate && <div className="model p-2">Pedido para empresa</div>}
              {step === 0 && (
                <>
                  <p className="caption">
                    Elige tu fecha con {config.leadHours} h de anticipación. Primera entrega a las 9 a. m.
                  </p>
                  <Calendar min={min} selected={validDate ? date : ''} blocked={blocked} onChoose={setDate} />
                  <div className="capacity" role="status">
                    Cupos limitados por día para cuidar cada detalle
                    {ready && date && blocked.includes(date) && (
                      <strong>Ese día se llenó. Elige otra fecha.</strong>
                    )}
                  </div>
                  <Options
                    title="¿Qué celebramos?"
                    options={occasions}
                    value={occasion}
                    choose={setOccasion}
                  />
                </>
              )}
              {step === 1 && (
                <>
                  <p className="caption">
                    {occasion} · {formatDate(date)}
                  </p>
                  <div className="size-list">
                    {sizes.map((s, i) => {
                      return (
                        <button
                          key={s.name}
                          type="button"
                          aria-pressed={size === i}
                          onClick={() => setSize(i)}
                        >
                          <PortionIcon index={i} />
                          <span>
                            {s.name}
                            <small>{portionLabel(i)}</small>
                          </span>
                          <strong>{money(basePrice(config, i, cake))}</strong>
                        </button>
                      )
                    })}
                  </div>
                  <p className="caption">
                    Precio base según tamaño{cake ? ' y modelo de referencia' : ''}. Ruth confirmará el precio
                    de la decoración contigo.
                  </p>
                </>
              )}
              {step === 2 && (
                <>
                  <p className="caption">
                    {portionLabel(size)} · {formatDate(date)}
                  </p>
                  <label>
                    Sabor de keke
                    <select
                      required
                      value={flavors.includes(flavor) ? flavor : ''}
                      onChange={(e) => setFlavor(e.target.value)}
                    >
                      <option value="" disabled>
                        Elige tu sabor
                      </option>
                      {flavors.map((n) => (
                        <option key={n}>{n}</option>
                      ))}
                    </select>
                  </label>
                  <label>
                    Relleno
                    <select
                      required
                      value={fillings.includes(filling) ? filling : ''}
                      onChange={(e) => setFilling(e.target.value)}
                    >
                      <option value="" disabled>
                        Elige tu relleno
                      </option>
                      {fillings.map((n) => (
                        <option key={n}>{n}</option>
                      ))}
                    </select>
                  </label>
                  <Disclosure title="Extras" hint={selected.length ? selected.join(' · ') : 'Opcional'}>
                    {extras.map((extra) => (
                      <button
                        key={extra.name}
                        type="button"
                        className="extra"
                        aria-pressed={selected.includes(extra.name)}
                        onClick={() => setSelected(toggle(selected, extra.name))}
                      >
                        {selected.includes(extra.name) ? <Check size={18} /> : <CirclePlus size={18} />}
                        {extra.name}
                        <span className="ml-auto">+ {money(extra.price)}</span>
                      </button>
                    ))}
                  </Disclosure>
                  <Disclosure
                    title="Especificaciones y alergias"
                    hint={specifications.trim() ? 'Indicaciones añadidas' : 'Opcional'}
                  >
                    <label>
                      ¿Qué debemos tener en cuenta?
                      <textarea
                        rows={3}
                        maxLength={400}
                        value={specifications}
                        placeholder="Ingredientes que debemos revisar, alergias o preferencias…"
                        onChange={(e) => setSpecifications(e.target.value)}
                      />
                    </label>
                    <p className="caption">
                      Ruth revisará contigo si podemos atender tu solicitud antes de reservar.
                    </p>
                  </Disclosure>
                </>
              )}
              {step === 3 && (
                <>
                  <p className="caption">
                    {formatDate(date)} · {portionLabel(size)} · {flavor} con {filling}
                  </p>
                  <label>
                    Cuéntanos tu idea
                    <textarea
                      rows={3}
                      maxLength={800}
                      placeholder="Colores, temática, nombre o frase en la torta…"
                      value={idea}
                      onChange={(e) => setIdea(e.target.value)}
                    />
                  </label>
                  <div className="flex flex-wrap items-center gap-3">
                    <label className="attach">
                      <ImagePlus size={17} />
                      {photo ? 'Cambiar foto' : 'Subir imagen de referencia'}
                      <input
                        type="file"
                        className="sr-only"
                        accept="image/*"
                        onChange={(e) => void attach(e.target.files?.[0])}
                      />
                    </label>
                    {photo && (
                      <button
                        type="button"
                        aria-label="Quitar foto"
                        onClick={() => setPhoto('')}
                        className="flex items-center gap-2"
                      >
                        <img src={photo} alt="Vista previa" className="h-16 w-16 rounded-lg object-cover" />
                        <X size={17} />
                      </button>
                    )}
                  </div>
                  {photoHint && <small>{photoHint}</small>}
                  <label className="check">
                    <input type="checkbox" checked={advice} onChange={(e) => setAdvice(e.target.checked)} />
                    Quiero asesoría de diseño
                  </label>
                  <div className="pair">
                    <label>
                      Nombre
                      <input
                        autoComplete="given-name"
                        required
                        maxLength={80}
                        value={customer}
                        onChange={(e) => setCustomer(e.target.value)}
                        placeholder="Tu nombre"
                      />
                    </label>
                    <label>
                      WhatsApp
                      <input
                        autoComplete="tel"
                        type="tel"
                        required
                        maxLength={18}
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="987 654 321"
                      />
                    </label>
                  </div>
                  <fieldset>
                    <legend>¿Cómo la recibes?</legend>
                    <div className="choices">
                      {['Recojo en taller', 'Delivery'].map((type, i) => (
                        <button
                          key={type}
                          type="button"
                          aria-pressed={delivery === type}
                          onClick={() => setDelivery(type)}
                        >
                          {i ? <Truck size={16} /> : <Store size={16} />}
                          {type}
                        </button>
                      ))}
                    </div>
                  </fieldset>
                  {delivery === 'Delivery' && (
                    <label>
                      Dirección o zona (opcional)
                      <input
                        maxLength={200}
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        placeholder="El envío se cotiza por separado"
                      />
                    </label>
                  )}
                  <small>Usaremos tus datos para coordinar este pedido contigo.</small>
                </>
              )}
            </>
          )}
        </div>
        <div className="wizard-foot">
          {order ? (
            <a
              className="button green w-full"
              target="_blank"
              rel="noreferrer"
              href={waLink(config.whatsapp, orderMessage(order))}
            >
              <MessageCircle size={19} />
              {validNumber ? 'Confirmar por WhatsApp' : 'Compartir por WhatsApp'}
            </a>
          ) : (
            <>
              {error && (
                <p className="notice" role="alert">
                  {error}
                </p>
              )}
              {!ready && (
                <p className="notice" role="status">
                  {shop.error
                    ? 'No pudimos consultar el taller. Intenta recargar.'
                    : 'Consultando cupos… Revisa tu conexión si tarda.'}
                </p>
              )}
              <div className="flex items-center justify-between gap-2">
                {step > 0 && (
                  <button
                    className="icon"
                    aria-label="Volver"
                    type="button"
                    disabled={saving}
                    onClick={() => go(step - 1)}
                  >
                    <ArrowLeft size={20} />
                  </button>
                )}
                <div className="mr-auto">
                  <small>{size < 0 ? 'Desde' : 'Estimado'}</small>
                  <strong aria-live="polite">
                    <span key={estimate}>{money(estimate)}</span>
                  </strong>
                </div>
                <button className="button" type="submit" disabled={saving || !ready}>
                  {saving ? 'Guardando…' : step === 3 ? 'Confirmar pedido' : 'Continuar'}
                  <ArrowRight size={16} />
                </button>
              </div>
              {step === 3 && (
                <p className="reassurance">
                  No pagas nada en la web · Confirmas diseño y precio final con Ruth por WhatsApp
                </p>
              )}
            </>
          )}
        </div>
      </form>
    </dialog>
  )
}
