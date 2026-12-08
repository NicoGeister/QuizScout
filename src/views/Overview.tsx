import { useMemo, useState } from 'react'
import { AppCard } from '../components/AppCard'
import { ALL_FEATURES, CATEGORIES, PLATFORM_LABELS } from '../data/meta'
import type { CategoryKey, CompetitorApp, Platform } from '../types'

interface Props {
  apps: CompetitorApp[]
  compare: string[]
  onOpen: (id: string) => void
  onToggleCompare: (id: string) => void
}

type Sort = 'name' | 'price' | 'score' | 'features'

const avg = (a: CompetitorApp) => Object.values(a.scores).reduce((s, v) => s + v, 0) / 5
const featCount = (a: CompetitorApp) => ALL_FEATURES.filter((f) => a.features[f.key]).length

export function Overview({ apps, compare, onOpen, onToggleCompare }: Props) {
  const [q, setQ] = useState('')
  const [cat, setCat] = useState<CategoryKey | 'all'>('all')
  const [platform, setPlatform] = useState<Platform | 'all'>('all')
  const [price, setPrice] = useState<'all' | 'free' | 'paid'>('all')
  const [showDead, setShowDead] = useState(true)
  const [sort, setSort] = useState<Sort>('name')

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase()
    return apps
      .filter((a) => cat === 'all' || a.category === cat)
      .filter((a) => platform === 'all' || a.platforms.includes(platform))
      .filter((a) => showDead || a.status === 'aktiv')
      .filter((a) =>
        price === 'all' ? true : price === 'free' ? a.pricing.plans.length === 0 : a.pricing.plans.length > 0,
      )
      .filter(
        (a) =>
          !term ||
          [a.name, a.publisher, a.tagline, ...a.gameModes, ...a.audience].join(' ').toLowerCase().includes(term),
      )
      .sort((a, b) => {
        if (sort === 'price') return (a.pricing.cheapestYearly ?? -1) - (b.pricing.cheapestYearly ?? -1)
        if (sort === 'score') return avg(b) - avg(a)
        if (sort === 'features') return featCount(b) - featCount(a)
        return a.name.localeCompare(b.name, 'de')
      })
  }, [apps, q, cat, platform, price, showDead, sort])

  const active = apps.filter((a) => a.status === 'aktiv')
  const freeShare = Math.round((active.filter((a) => a.pricing.plans.length === 0).length / active.length) * 100)
  const adsShare = Math.round((active.filter((a) => a.pricing.ads).length / active.length) * 100)
  const counts = Object.fromEntries(
    (Object.keys(CATEGORIES) as CategoryKey[]).map((k) => [k, apps.filter((a) => a.category === k).length]),
  )

  return (
    <>
      <section className="hero">
        <div>
          <p className="eyebrow">Wettbewerbsradar · Quiz & Geografie</p>
          <h1>
            {apps.length} Apps im Blick.
            <br />
            <span>Finde die Lücke für deine.</span>
          </h1>
        </div>
        <div className="stats">
          <div className="stat">
            <strong>{active.length}</strong>
            <span>aktive Apps</span>
          </div>
          <div className="stat">
            <strong>{freeShare}%</strong>
            <span>komplett gratis</span>
          </div>
          <div className="stat">
            <strong>{adsShare}%</strong>
            <span>mit Werbung</span>
          </div>
          <div className="stat">
            <strong>{Object.keys(CATEGORIES).length}</strong>
            <span>Kategorien</span>
          </div>
        </div>
      </section>

      <div className="toolbar">
        <div className="search">
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden>
            <circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="2" />
            <path d="M20 20l-4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="App, Anbieter, Spielmodus suchen …" />
        </div>
        <select value={platform} onChange={(e) => setPlatform(e.target.value as Platform | 'all')}>
          <option value="all">Alle Plattformen</option>
          {(Object.keys(PLATFORM_LABELS) as Platform[]).map((p) => (
            <option key={p} value={p}>
              {PLATFORM_LABELS[p]}
            </option>
          ))}
        </select>
        <select value={price} onChange={(e) => setPrice(e.target.value as 'all' | 'free' | 'paid')}>
          <option value="all">Alle Preismodelle</option>
          <option value="free">Nur gratis</option>
          <option value="paid">Mit Bezahlplänen</option>
        </select>
        <select value={sort} onChange={(e) => setSort(e.target.value as Sort)}>
          <option value="name">Sortieren: Name</option>
          <option value="price">Sortieren: Preis</option>
          <option value="score">Sortieren: Ø Score</option>
          <option value="features">Sortieren: Funktionen</option>
        </select>
        <label className="inline">
          <input type="checkbox" checked={showDead} onChange={(e) => setShowDead(e.target.checked)} />
          Eingestellte zeigen
        </label>
      </div>

      <div className="cat-tabs">
        <button className={cat === 'all' ? 'active' : ''} onClick={() => setCat('all')}>
          Alle <span>{apps.length}</span>
        </button>
        {(Object.keys(CATEGORIES) as CategoryKey[]).map((k) => (
          <button
            key={k}
            className={cat === k ? 'active' : ''}
            onClick={() => setCat(k)}
            style={{ ['--c' as string]: CATEGORIES[k].color }}
          >
            <span className="dot" style={{ background: CATEGORIES[k].color }} />
            {CATEGORIES[k].label} <span>{counts[k]}</span>
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="empty">Keine App passt zu diesen Filtern.</p>
      ) : (
        <div className="grid">
          {filtered.map((a) => (
            <AppCard
              key={a.id}
              app={a}
              selected={compare.includes(a.id)}
              onOpen={() => onOpen(a.id)}
              onToggleCompare={() => onToggleCompare(a.id)}
            />
          ))}
        </div>
      )}
    </>
  )
}
