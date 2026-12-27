import { useEffect, useState } from 'react'
import { details, type Order } from '../data/shop'
import { photoUrl } from '../config/photos'

export function Brand() {
  return (
    <a href="/" className="brand" aria-label="Victoria Cakes, inicio">
      <img src="/logo.png" alt="Victoria Cakes" />
    </a>
  )
}

export function Flourish() {
  return (
    <svg
      viewBox="0 0 54 28"
      width="50"
      height="26"
      aria-hidden="true"
      className="flourish"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M2 24C14 16 30 15 47 6M13 19C21 16 16 8 31 3Q28 14 13 19M25 15C32 13 37 17 45 14Q39 22 25 15M35 12Q37 3 50 3Q46 8 35 12M9 21Q14 13 13 10M16 19Q22 21 26 24" />
      <circle cx="13" cy="9" r="1.8" />
      <circle cx="28" cy="24" r="1.7" />
    </svg>
  )
}

export function Photo({ src }: { src: string }) {
  const [url, setUrl] = useState('')
  useEffect(() => {
    let mounted = true
    photoUrl(src)
      .then((value) => {
        if (mounted) setUrl(value)
      })
      .catch(() => setUrl(''))
    return () => {
      mounted = false
    }
  }, [src])
  return url ? (
    <img alt="Referencia del cliente" src={url} className="max-h-72 rounded-xl object-contain" />
  ) : null
}

export function Summary({ order }: { order: Order }) {
  return (
    <dl className="summary">
      {details(order).map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
      {order.photo && <Photo src={order.photo} />}
    </dl>
  )
}
