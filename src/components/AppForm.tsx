import { useState } from 'react'
import { ALL_FEATURES, CATEGORIES, PLATFORM_LABELS } from '../data/meta'
import type { CategoryKey, CompetitorApp, FeatureKey, Platform } from '../types'

interface Props {
  onSave: (app: CompetitorApp) => void
  onClose: () => void
}

const lines = (s: string) => s.split('\n').map((x) => x.trim()).filter(Boolean)

export function AppForm({ onSave, onClose }: Props) {
  const [name, setName] = useState('')
  const [publisher, setPublisher] = useState('')
  const [category, setCategory] = useState<CategoryKey>('trivia')
  const [website, setWebsite] = useState('')
  const [tagline, setTagline] = useState('')
  const [platforms, setPlatforms] = useState<Platform[]>(['web'])
  const [model, setModel] = useState('Freemium-Abo')
  const [freeTier, setFreeTier] = useState('')
  const [plans, setPlans] = useState('')
  const [yearly, setYearly] = useState('')
  const [ads, setAds] = useState(false)
  const [features, setFeatures] = useState<Set<FeatureKey>>(new Set())
  const [strengths, setStrengths] = useState('')
  const [weaknesses, setWeaknesses] = useState('')

  const toggle = <T,>(set: T[], v: T) => (set.includes(v) ? set.filter((x) => x !== v) : [...set, v])

  function submit(e: React.FormEvent) {
    e.preventDefault()
    if (!name.trim()) return
    onSave({
      id: `custom-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now().toString(36)}`,
      name: name.trim(),
      publisher: publisher.trim() || 'unbekannt',
      category,
      status: 'aktiv',
      website: website.trim() || undefined,
      platforms,
      audience: [],
      tagline: tagline.trim(),
      gameModes: [],
      pricing: {
        model,
        freeTier,
        plans: lines(plans).map((l) => {
          const [n, ...rest] = l.split(':')
          return { name: n.trim(), price: rest.join(':').trim() || '–' }
        }),
        cheapestYearly: yearly ? Number(yearly.replace(',', '.')) : null,
        currency: 'EUR',
        ads,
        lastChecked: new Date().toISOString().slice(0, 10),
        verified: true,
      },
      features: Object.fromEntries(ALL_FEATURES.map((f) => [f.key, features.has(f.key)])) as Record<FeatureKey, boolean>,
      strengths: lines(strengths),
      weaknesses: lines(weaknesses),
      scores: { ux: 3, content: 3, gamification: 3, monetization: 3, innovation: 3 },
    })
    onClose()
  }

  return (
    <div className="drawer-backdrop" onClick={onClose}>
      <form className="drawer" onClick={(e) => e.stopPropagation()} onSubmit={submit}>
        <button type="button" className="drawer-close" onClick={onClose} aria-label="Schließen">
          ×
        </button>
        <h2>Neue App erfassen</h2>
        <p className="muted">Wird in deinem Browser gespeichert. Sichern über „Export JSON“.</p>

        <div className="form-grid">
          <label>
            Name *
            <input value={name} onChange={(e) => setName(e.target.value)} required autoFocus />
          </label>
          <label>
            Anbieter
            <input value={publisher} onChange={(e) => setPublisher(e.target.value)} />
          </label>
          <label>
            Kategorie
            <select value={category} onChange={(e) => setCategory(e.target.value as CategoryKey)}>
              {Object.entries(CATEGORIES).map(([k, c]) => (
                <option key={k} value={k}>
                  {c.label}
                </option>
              ))}
            </select>
          </label>
          <label>
            Webseite
            <input value={website} onChange={(e) => setWebsite(e.target.value)} placeholder="https://" />
          </label>
          <label className="span-2">
            Kurzbeschreibung
            <input value={tagline} onChange={(e) => setTagline(e.target.value)} />
          </label>
        </div>

        <h4>Plattformen</h4>
        <div className="chips">
          {(Object.keys(PLATFORM_LABELS) as Platform[]).map((p) => (
            <button
              type="button"
              key={p}
              className={`chip chip-btn ${platforms.includes(p) ? 'active' : ''}`}
              onClick={() => setPlatforms(toggle(platforms, p))}
            >
              {PLATFORM_LABELS[p]}
            </button>
          ))}
        </div>

        <h4>Pricing</h4>
        <div className="form-grid">
          <label>
            Geschäftsmodell
            <input value={model} onChange={(e) => setModel(e.target.value)} />
          </label>
          <label>
            Günstigste Option pro Jahr (€)
            <input value={yearly} onChange={(e) => setYearly(e.target.value)} inputMode="decimal" placeholder="z. B. 35,99" />
          </label>
          <label className="span-2">
            Gratis-Umfang
            <input value={freeTier} onChange={(e) => setFreeTier(e.target.value)} />
          </label>
          <label className="span-2">
            Pläne (eine Zeile pro Plan, „Name: Preis“)
            <textarea value={plans} onChange={(e) => setPlans(e.target.value)} placeholder={'Plus: 4,99 € / Monat\nPro: 49 € / Jahr'} />
          </label>
          <label className="inline">
            <input type="checkbox" checked={ads} onChange={(e) => setAds(e.target.checked)} /> Zeigt Werbung
          </label>
        </div>

        <h4>Funktionen</h4>
        <div className="chips">
          {ALL_FEATURES.map((f) => (
            <button
              type="button"
              key={f.key}
              className={`chip chip-btn ${features.has(f.key) ? 'active' : ''}`}
              onClick={() => {
                const n = new Set(features)
                if (n.has(f.key)) n.delete(f.key)
                else n.add(f.key)
                setFeatures(n)
              }}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="form-grid">
          <label>
            Stärken (eine pro Zeile)
            <textarea value={strengths} onChange={(e) => setStrengths(e.target.value)} />
          </label>
          <label>
            Schwächen (eine pro Zeile)
            <textarea value={weaknesses} onChange={(e) => setWeaknesses(e.target.value)} />
          </label>
        </div>

        <div className="row-actions">
          <button type="button" className="btn btn-ghost" onClick={onClose}>
            Abbrechen
          </button>
          <button type="submit" className="btn btn-primary">
            App speichern
          </button>
        </div>
      </form>
    </div>
  )
}
