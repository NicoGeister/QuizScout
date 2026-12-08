import { CATEGORIES } from '../data/meta'
import type { CompetitorApp } from '../types'

export function Logo({ size = 36 }: { size?: number }) {
  return (
    <div className="logo">
      <img src="./logo.svg" width={size} height={size} alt="" />
      <span className="logo-word">
        Quiz<span>Scout</span>
      </span>
    </div>
  )
}

export function Avatar({ app, size = 44 }: { app: CompetitorApp; size?: number }) {
  const color = CATEGORIES[app.category].color
  const initials = app.name
    .replace(/\(.*\)/, '')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase()
  return (
    <div
      className="avatar"
      style={{ width: size, height: size, background: `${color}1f`, color, fontSize: size * 0.36 }}
      aria-hidden
    >
      {initials}
    </div>
  )
}

export function CategoryTag({ app }: { app: CompetitorApp }) {
  const c = CATEGORIES[app.category]
  return (
    <span className="tag" style={{ color: c.color, background: `${c.color}17` }}>
      <span className="dot" style={{ background: c.color }} />
      {c.short}
    </span>
  )
}

export function ScoreDots({ value, max = 5, onChange }: { value: number; max?: number; onChange?: (v: number) => void }) {
  return (
    <span className={`score-dots ${onChange ? 'editable' : ''}`}>
      {Array.from({ length: max }, (_, i) => (
        <button
          key={i}
          type="button"
          className={i < value ? 'on' : ''}
          disabled={!onChange}
          onClick={() => onChange?.(i + 1)}
          aria-label={`${i + 1} von ${max}`}
        />
      ))}
    </span>
  )
}

export function formatYearly(app: CompetitorApp) {
  const p = app.pricing
  if (p.cheapestYearly == null) return p.plans.length === 0 ? 'Gratis' : '–'
  const sym = p.currency === 'EUR' ? '€' : '$'
  const n = p.cheapestYearly.toLocaleString('de-DE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
  return p.currency === 'EUR' ? `${n} ${sym}` : `${sym}${n}`
}

export function Check({ on }: { on: boolean }) {
  return on ? (
    <span className="check on" aria-label="ja">
      ✓
    </span>
  ) : (
    <span className="check off" aria-label="nein">
      –
    </span>
  )
}
