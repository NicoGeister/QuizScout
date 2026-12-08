import { Avatar, Check, ScoreDots, formatYearly } from '../components/ui'
import { CATEGORIES, FEATURE_GROUPS, PLATFORM_LABELS, SCORE_LABELS } from '../data/meta'
import type { CompetitorApp, Scores } from '../types'

interface Props {
  apps: CompetitorApp[]
  compare: string[]
  onToggle: (id: string) => void
  onOpen: (id: string) => void
}

export function Compare({ apps, compare, onToggle, onOpen }: Props) {
  const chosen = compare.map((id) => apps.find((a) => a.id === id)).filter(Boolean) as CompetitorApp[]
  const rest = apps.filter((a) => !compare.includes(a.id))

  return (
    <>
      <div className="view-head">
        <div>
          <p className="eyebrow">Vergleich</p>
          <h2>Bis zu 4 Apps nebeneinander</h2>
          <p className="muted">Apps hinzufügen über die Liste unten oder das Häkchen „Vergleich“ in der Übersicht.</p>
        </div>
        <select
          value=""
          disabled={chosen.length >= 4}
          onChange={(e) => e.target.value && onToggle(e.target.value)}
        >
          <option value="">{chosen.length >= 4 ? 'Maximal 4 Apps' : '+ App hinzufügen'}</option>
          {rest.map((a) => (
            <option key={a.id} value={a.id}>
              {a.name}
            </option>
          ))}
        </select>
      </div>

      {chosen.length === 0 ? (
        <p className="empty">Noch keine App ausgewählt. Tipp: GeoGuessr, Seterra und Kahoot im Vergleich.</p>
      ) : (
        <div className="table-wrap">
          <table className="compare">
            <thead>
              <tr>
                <th />
                {chosen.map((a) => (
                  <th key={a.id}>
                    <div className="compare-head">
                      <Avatar app={a} size={40} />
                      <button className="link" onClick={() => onOpen(a.id)}>
                        {a.name}
                      </button>
                      <button className="x" onClick={() => onToggle(a.id)} aria-label="Entfernen">
                        ×
                      </button>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <Row label="Kategorie" apps={chosen} render={(a) => CATEGORIES[a.category].label} />
              <Row label="Plattformen" apps={chosen} render={(a) => a.platforms.map((p) => PLATFORM_LABELS[p]).join(', ')} />
              <Row label="Zielgruppe" apps={chosen} render={(a) => a.audience.join(', ')} />
              <Row label="Geschäftsmodell" apps={chosen} render={(a) => a.pricing.model} />
              <Row label="Gratis-Umfang" apps={chosen} render={(a) => a.pricing.freeTier} />
              <Row label="Einstieg / Jahr" apps={chosen} render={(a) => <strong>{formatYearly(a)}</strong>} />
              <Row label="Werbung" apps={chosen} render={(a) => (a.pricing.ads ? 'ja' : 'nein')} />
              {FEATURE_GROUPS.map((g) => (
                <FeatureGroup key={g.group} group={g} apps={chosen} />
              ))}
              <tr className="section">
                <td colSpan={chosen.length + 1}>Bewertung</td>
              </tr>
              {(Object.keys(SCORE_LABELS) as (keyof Scores)[]).map((k) => (
                <Row key={k} label={SCORE_LABELS[k]} apps={chosen} render={(a) => <ScoreDots value={a.scores[k]} />} />
              ))}
              <Row label="Stärken" apps={chosen} render={(a) => <ul className="plus">{a.strengths.map((s) => <li key={s}>{s}</li>)}</ul>} />
              <Row label="Schwächen" apps={chosen} render={(a) => <ul className="minus">{a.weaknesses.map((s) => <li key={s}>{s}</li>)}</ul>} />
            </tbody>
          </table>
        </div>
      )}
    </>
  )
}

function Row({ label, apps, render }: { label: string; apps: CompetitorApp[]; render: (a: CompetitorApp) => React.ReactNode }) {
  return (
    <tr>
      <th scope="row">{label}</th>
      {apps.map((a) => (
        <td key={a.id}>{render(a)}</td>
      ))}
    </tr>
  )
}

function FeatureGroup({ group, apps }: { group: (typeof FEATURE_GROUPS)[number]; apps: CompetitorApp[] }) {
  return (
    <>
      <tr className="section">
        <td colSpan={apps.length + 1}>{group.group}</td>
      </tr>
      {group.features.map((f) => (
        <Row key={f.key} label={f.label} apps={apps} render={(a) => <Check on={a.features[f.key]} />} />
      ))}
    </>
  )
}
