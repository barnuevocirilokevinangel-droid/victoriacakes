import { useEffect, useState } from 'react'
import { onSnapshot } from 'firebase/firestore'
import { cakes, dates, shopDoc } from './firebase'
import { catalog, initialConfig, type Cake, type Config } from '../data/shop'

export function useShop() {
  const [config, setConfig] = useState<Config>(initialConfig)
  const [items, setItems] = useState<Cake[]>(catalog)
  const [blocked, setBlocked] = useState<string[]>([])
  const [configReady, setConfigReady] = useState(false)
  const [datesReady, setDatesReady] = useState(false)
  const [error, setError] = useState(false)
  useEffect(() => {
    const fail = () => setError(true)
    const stops = [
      onSnapshot(
        shopDoc,
        { includeMetadataChanges: true },
        (s) => {
          if (s.exists()) setConfig({ ...initialConfig, ...s.data() })
          setConfigReady(s.exists() && !s.metadata.fromCache)
        },
        fail,
      ),
      onSnapshot(
        dates,
        { includeMetadataChanges: true },
        (s) => {
          setBlocked(s.docs.map((d) => d.id))
          setDatesReady(!s.metadata.fromCache)
        },
        fail,
      ),
      onSnapshot(
        cakes,
        (s) => {
          if (!s.empty)
            setItems(
              s.docs.map((d) => ({ ...d.data(), id: d.id }) as Cake).sort((a, b) => a.position - b.position),
            )
        },
        fail,
      ),
    ]
    return () => stops.forEach((stop) => stop())
  }, [])
  return { config, items, blocked, ready: configReady && datesReady && !error, error }
}
export type Shop = ReturnType<typeof useShop>

export function useNow() {
  const [now, setNow] = useState(Date.now)
  useEffect(() => {
    const tick = () => setNow(Date.now())
    const id = setInterval(tick, 30000)
    window.addEventListener('focus', tick)
    return () => {
      clearInterval(id)
      window.removeEventListener('focus', tick)
    }
  }, [])
  return now
}
