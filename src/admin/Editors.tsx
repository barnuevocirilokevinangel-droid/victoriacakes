import { useState, type FormEvent } from 'react'
import { Plus, Pencil, X } from 'lucide-react'
import { doc, setDoc, updateDoc, writeBatch } from 'firebase/firestore'
import { EmailAuthProvider, reauthenticateWithCredential, updatePassword } from 'firebase/auth'
import { adminEmail, auth } from '../config/auth'
import { cakes, db, paymentDoc, shopDoc } from '../config/firebase'
import { thumbnail } from '../config/photos'
import type { Shop } from '../config/useShop'
import {
  categories,
  money,
  occasions,
  phoneDigits,
  sizes,
  toggle,
  validPhone,
  type Cake,
  type Config,
} from '../data/shop'

export function CatalogEditor({ shop }: { shop: Shop }) {
  const [editing, setEditing] = useState<Cake>()
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)
  const [reading, setReading] = useState(false)
  const [config, setConfig] = useState(shop.config)
  const change = (updates: Partial<Cake>) => setEditing((s) => s && { ...s, ...updates })
  const edit = (cake?: Cake) => {
    setMessage('')
    setEditing(cake)
    window.scrollTo({ top: 0, behavior: 'instant' })
  }
  function add() {
    edit({
      id: doc(cakes).id,
      name: '',
      image: '',
      category: categories[1],
      occasion: occasions[0],
      size: 0,
      price: shop.config.prices[0],
      position: Math.max(0, ...shop.items.map((c) => c.position)) + 1,
      hidden: false,
      sample: false,
    })
  }
  async function selectPhoto(file?: File) {
    if (!file) return
    setReading(true)
    setMessage('')
    try {
      change({ image: await thumbnail(file) })
    } catch {
      setMessage('Prueba otra imagen de menos de 20 MB.')
    } finally {
      setReading(false)
    }
  }
  async function save(e: FormEvent) {
    e.preventDefault()
    setMessage('')
    setBusy(true)
    try {
      if (editing) {
        if (!editing.image || !editing.name.trim())
          return setMessage('Incluye una foto y el nombre de la torta.')
        await setDoc(doc(cakes, editing.id), { ...editing, name: editing.name.trim() })
        setEditing(undefined)
      } else {
        if (
          [config.flavors, config.fillings].some((group) => group.every((n) => config.disabled.includes(n)))
        ) {
          return setMessage('Mantén activo al menos un keke y un relleno.')
        }
        await updateDoc(shopDoc, { prices: config.prices, disabled: config.disabled })
      }
      setMessage('Catálogo guardado.')
    } catch {
      setMessage('No se guardaron los cambios. Inténtalo otra vez.')
    } finally {
      setBusy(false)
    }
  }
  return (
    <div className="editors">
      <section className="panel stack">
        <div className="flex items-center justify-between gap-2">
          <h2>{editing ? 'Editar modelo' : 'Galería'}</h2>
          {editing ? (
            <button
              aria-label="Cancelar edición"
              className="icon"
              disabled={busy || reading}
              onClick={() => edit()}
            >
              <X />
            </button>
          ) : (
            <button className="button" onClick={add}>
              <Plus size={16} />
              Agregar
            </button>
          )}
        </div>
        {editing ? (
          <form className="stack" onSubmit={save}>
            <label>
              Nombre del modelo
              <input
                required
                value={editing.name}
                maxLength={100}
                onChange={(e) => change({ name: e.target.value })}
              />
            </label>
            {editing.image && (
              <img src={editing.image} className="h-32 w-32 rounded-xl object-cover" alt="Modelo" />
            )}
            <label className="attach">
              {reading ? 'Preparando…' : 'Cargar foto'}
              <input
                className="sr-only"
                type="file"
                accept="image/*"
                disabled={reading}
                onChange={(e) => void selectPhoto(e.target.files?.[0])}
              />
            </label>
            <label>
              Categoría
              <select value={editing.category} onChange={(e) => change({ category: e.target.value })}>
                {categories.slice(1).map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </label>
            <label>
              Ocasión sugerida
              <select value={editing.occasion} onChange={(e) => change({ occasion: e.target.value })}>
                {occasions.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            </label>
            <div className="pair">
              <label>
                Porciones
                <select
                  value={editing.size}
                  onChange={(e) =>
                    change({ size: +e.target.value, price: shop.config.prices[+e.target.value] })
                  }
                >
                  {sizes.map((s, i) => (
                    <option key={s.name} value={i}>
                      {s.weight} · {s.portions}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Desde (S/)
                <input
                  type="number"
                  step=".01"
                  required
                  min={shop.config.prices[editing.size]}
                  max={30000}
                  value={editing.price || ''}
                  onChange={(e) => change({ price: +e.target.value })}
                />
              </label>
            </div>
            <p className="caption">
              Mínimo de {money(shop.config.prices[editing.size])} para este tamaño. La diferencia se suma como
              decoración al cambiar de tamaño.
            </p>
            <label className="check">
              <input
                type="checkbox"
                checked={editing.sample}
                onChange={() => change({ sample: !editing.sample })}
              />
              Imagen de inspiración
            </label>
            <label className="check">
              <input
                type="checkbox"
                checked={editing.hidden}
                onChange={() => change({ hidden: !editing.hidden })}
              />
              Ocultar en la galería
            </label>
            <button className="button" disabled={busy || reading}>
              Guardar modelo
            </button>
          </form>
        ) : (
          shop.items.map((c) => (
            <button className="edit-row" key={c.id} onClick={() => edit(c)}>
              <img src={c.image} alt="" />
              <span>
                {c.name}
                <small>
                  {money(Math.max(c.price, shop.config.prices[c.size]))} · {c.hidden ? 'Oculta' : c.category}
                </small>
              </span>
              <Pencil size={16} />
            </button>
          ))
        )}
        {editing && message && <p role="status">{message}</p>}
      </section>
      {!editing && (
        <form className="panel stack" onSubmit={save}>
          <h2>Precios base</h2>
          <div className="pair">
            {sizes.map((s, i) => (
              <label key={s.name}>
                {s.name} (S/)
                <input
                  required
                  type="number"
                  min={1}
                  max={30000}
                  step=".01"
                  value={config.prices[i] || ''}
                  onChange={(e) =>
                    setConfig({
                      ...config,
                      prices: config.prices.map((v, j) => (i === j ? +e.target.value : v)),
                    })
                  }
                />
              </label>
            ))}
          </div>
          {(['flavors', 'fillings'] as const).map((group) => (
            <fieldset key={group}>
              <legend>{group === 'flavors' ? 'Sabores del keke' : 'Rellenos'} disponibles</legend>
              {config[group].map((n) => (
                <label key={n} className="check">
                  <input
                    type="checkbox"
                    checked={!config.disabled.includes(n)}
                    onChange={() => setConfig({ ...config, disabled: toggle(config.disabled, n) })}
                  />
                  {n}
                </label>
              ))}
            </fieldset>
          ))}
          <button disabled={busy} className="button">
            Guardar precios y sabores
          </button>
          {message && <p role="status">{message}</p>}
        </form>
      )}
    </div>
  )
}

export function Settings({ config }: { config: Config }) {
  const [message, setMessage] = useState('')
  const [result, setResult] = useState('')
  const [busy, setBusy] = useState(false)
  async function save(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const fields = new FormData(e.currentTarget)
    const phone = (key: string) => phoneDigits(String(fields.get(key)))
    const whatsapp = phone('whatsapp') ? '51' + phone('whatsapp') : '',
      yape = phone('yape'),
      plin = phone('plin')
    if (['whatsapp', 'yape', 'plin'].some((key) => String(fields.get(key)).trim() && !validPhone(phone(key))))
      return setMessage('Revisa los números. Usa 9 dígitos, empezando con 9.')
    setBusy(true)
    try {
      const batch = writeBatch(db)
      batch.update(shopDoc, { whatsapp, leadHours: Number(fields.get('leadHours')) })
      batch.set(paymentDoc, { yape, plin })
      await batch.commit()
      setMessage('Ajustes guardados.')
    } catch {
      setMessage('No pudimos guardar los ajustes.')
    } finally {
      setBusy(false)
    }
  }
  async function changePin(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const pin = String(data.get('new'))
    if (pin !== data.get('repeat')) return setResult('Los nuevos PIN no coinciden.')
    setBusy(true)
    try {
      const user = auth.currentUser!
      await reauthenticateWithCredential(
        user,
        EmailAuthProvider.credential(adminEmail, String(data.get('old'))),
      )
      await updatePassword(user, pin)
      form.reset()
      setResult('Tu PIN se actualizó.')
    } catch {
      setResult('Revisa el PIN actual e inténtalo nuevamente.')
    } finally {
      setBusy(false)
    }
  }
  return (
    <div className="editors">
      <form className="panel stack" onSubmit={save}>
        <h2>Datos del taller</h2>
        <p className="caption">
          Usa celulares peruanos de 9 dígitos. Solo el WhatsApp se publica en la tienda. Deja vacío el método
          de pago que no uses.
        </p>
        <label>
          WhatsApp de Ruth
          <input type="tel" name="whatsapp" defaultValue={config.whatsapp} placeholder="9XX XXX XXX" />
        </label>
        <div className="pair">
          <label>
            Yape
            <input type="tel" name="yape" defaultValue={config.yape} />
          </label>
          <label>
            Plin
            <input type="tel" name="plin" defaultValue={config.plin} />
          </label>
        </div>
        <label>
          Anticipación mínima (horas)
          <input type="number" min={1} max={8760} required name="leadHours" defaultValue={config.leadHours} />
        </label>
        <button className="button" disabled={busy}>
          Guardar ajustes
        </button>
        {message && <p role="status">{message}</p>}
      </form>
      <form className="panel stack" onSubmit={changePin}>
        <h2>Cambiar PIN</h2>
        {['PIN actual', 'Nuevo PIN (8 a 12 dígitos)', 'Repetir nuevo PIN'].map((n, i) => (
          <label key={n}>
            {n}
            <input
              type="password"
              name={['old', 'new', 'repeat'][i]}
              inputMode="numeric"
              pattern="[0-9]{8,12}"
              required
              maxLength={12}
              autoComplete={i ? 'new-password' : 'current-password'}
            />
          </label>
        ))}
        <button className="button" disabled={busy}>
          Actualizar PIN
        </button>
        {result && <p role="status">{result}</p>}
      </form>
    </div>
  )
}
