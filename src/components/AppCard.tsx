import type { CompetitorApp } from '../types'
import { ALL_FEATURES } from '../data/meta'
import { Avatar, CategoryTag, formatYearly } from './ui'

interface Props {
  app: CompetitorApp
  selected: boolean
  onOpen: () => void
  onToggleCompare: () => void
}

export function AppCard({ app, selected, onOpen, onToggleCompare }: Props) {
  const featureCount = ALL_FEATURES.filter((f) => app.features[f.key]).length
  const avg =
    Object.values(app.scores).reduce((s, v) => s + v, 0) / Object.values(app.scores).length

  return (
    <article className={`card ${app.status === 'eingestellt' ? 'is-dead' : ''}`} onClick={onOpen}>
      <header className="card-head">
        <Avatar app={app} />
        <div className="card-title">
          <h3>{app.name}</h3>
          <p>{app.publisher}</p>
        </div>
        <label className="compare-toggle" onClick={(e) => e.stopPropagation()} title="Zum Vergleich hinzufügen">
          <input type="checkbox" checked={selected} onChange={onToggleCompare} />
          <span>Vergleich</span>
        </label>
      </header>

      <p className="card-tagline">{app.tagline}</p>

      <div className="card-tags">
        <CategoryTag app={app} />
        {app.status === 'eingestellt' && <span className="tag tag-muted">eingestellt</span>}
        {app.custom && <span className="tag tag-muted">eigene</span>}
        {app.pricing.ads && <span className="tag tag-muted">Werbung</span>}
      </div>

      <footer className="card-foot">
        <div>
          <span className="kpi-label">ab / Jahr</span>
          <strong>{formatYearly(app)}</strong>
          {!app.pricing.verified && app.pricing.plans.length > 0 && <span className="warn" title="Preis auf offizieller Seite prüfen">!</span>}
        </div>
        <div>
          <span className="kpi-label">Funktionen</span>
          <strong>
            {featureCount}/{ALL_FEATURES.length}
          </strong>
        </div>
        <div>
          <span className="kpi-label">Ø Score</span>
          <strong>{avg.toFixed(1)}</strong>
        </div>
      </footer>
    </article>
  )
}
