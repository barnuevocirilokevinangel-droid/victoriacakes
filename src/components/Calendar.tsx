import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useState } from 'react'
import { day, dayKey, formatDate, shift } from '../data/shop'

interface Props {
  min: string
  selected: string
  onChoose: (date: string) => void
  blocked: string[]
  counts?: Record<string, number>
}
export default function Calendar({ min, selected, onChoose, blocked, counts }: Props) {
  const first = min.slice(0, 7) + '-01'
  const [view, setView] = useState((selected || min).slice(0, 7) + '-01')
  const month = view < first && !counts ? first : view
  const offset = (day(month).getUTCDay() + 6) % 7
  const change = (by: number) => {
    const next = day(month)
    next.setUTCMonth(next.getUTCMonth() + by)
    return dayKey(next)
  }
  const days = day(shift(change(1), -1)).getUTCDate()
  return (
    <div className="calendar">
      <div className="flex items-center justify-between">
        <button
          className="icon"
          type="button"
          aria-label="Mes anterior"
          disabled={!counts && month <= first}
          onClick={() => setView(change(-1))}
        >
          <ChevronLeft size={18} />
        </button>
        <strong aria-live="polite">{formatDate(month, true)}</strong>
        <button className="icon" type="button" aria-label="Mes siguiente" onClick={() => setView(change(1))}>
          <ChevronRight size={18} />
        </button>
      </div>
      <div className="calendar-grid">
        {['Lu', 'Ma', 'Mi', 'Ju', 'Vi', 'Sá', 'Do'].map((w) => (
          <small key={w}>{w}</small>
        ))}
        {Array.from({ length: days }, (_, i) => {
          const value = shift(month, i)
          const full = blocked.includes(value)
          const count = counts?.[value] || 0
          return (
            <button
              type="button"
              key={value}
              style={i ? {} : { gridColumnStart: offset + 1 }}
              disabled={!counts && (value < min || full)}
              data-date={value}
              aria-label={
                formatDate(value) + (full ? ', sin cupo' : '') + (count ? ', ' + count + ' pedidos' : '')
              }
              className={full ? 'full' : ''}
              onClick={() => onChoose(value)}
              aria-pressed={value === selected}
            >
              {i + 1}
              {count > 0 && <b>{count}</b>}
            </button>
          )
        })}
      </div>
      <div className="legend">
        <span />
        Disponible
        <span />
        Sin cupo
        {counts && (
          <>
            <span />
            Tortas
          </>
        )}
      </div>
    </div>
  )
}
