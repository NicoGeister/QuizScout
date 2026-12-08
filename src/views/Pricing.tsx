import { Avatar, formatYearly } from '../components/ui'
import { CATEGORIES } from '../data/meta'
import type { CompetitorApp } from '../types'

interface Props {
  apps: CompetitorApp[]
  onOpen: (id: string) => void
}

export function Pricing({ apps, onOpen }: Props) {
  const active = apps.filter((a) => a.status === 'aktiv')
  const priced = active
    .filter((a) => a.pricing.cheapestYearly != null)
    .sort((a, b) => (a.pricing.cheapestYearly ?? 0) - (b.pricing.cheapestYearly ?? 0))
  const max = Math.max(...priced.map((a) => a.pricing.cheapestYearly ?? 0), 1)
  const values = priced.map((a) => a.pricing.cheapestYearly ?? 0).sort((a, b) => a - b)
  const median = values.length ? values[Math.floor(values.length / 2)] : 0

  const models = new Map<string, number>()
  active.forEach((a) => {
    const key = a.pricing.plans.length === 0 ? 'Komplett gratis' : a.pricing.oneTime ? 'Einmalkauf' : 'Abo / Freemium'
    models.set(key, (models.get(key) ?? 0) + 1)
  })

  return (
    <>
      <div className="view-head">
        <div>
          <p className="eyebrow">Pricing</p>
          <h2>Was kostet der Einstieg?</h2>
          <p className="muted">
            Günstigste bezahlte Option, auf ein Jahr hochgerechnet. Währungen sind nicht umgerechnet. Mit ! markierte Preise solltest du auf der offiziellen Seite prüfen.
          </p>
        </div>
      </div>

      <div className="stats stats-row">
        <div className="stat">
          <strong>≈ {median.toLocaleString('de-DE', { maximumFractionDigits: 0 })}</strong>
          <span>Median pro Jahr (USD/EUR)</span>
        </div>
        {[...models.entries()].map(([k, v]) => (
          <div className="stat" key={k}>
            <strong>{v}</strong>
            <span>{k}</span>
          </div>
        ))}
      </div>

      <section className="panel">
        <h4>Einstiegspreis pro Jahr</h4>
        <div className="bars">
          {priced.map((a) => {
            const v = a.pricing.cheapestYearly ?? 0
            return (
              <button key={a.id} className="bar-row" onClick={() => onOpen(a.id)}>
                <span className="bar-label">
                  <Avatar app={a} size={24} />
                  {a.name}
                </span>
                <span className="bar-track">
                  <span
                    className="bar-fill"
                    style={{ width: `${Math.max((v / max) * 100, 2)}%`, background: CATEGORIES[a.category].color }}
                  />
                </span>
                <span className="bar-value">
                  {formatYearly(a)}
                  {a.pricing.oneTime && <em> einmalig</em>}
                  {!a.pricing.verified && <span className="warn">!</span>}
                </span>
              </button>
            )
          })}
        </div>
      </section>

      <section className="panel">
        <h4>Alle Preismodelle</h4>
        <div className="table-wrap">
          <table className="list-table">
            <thead>
              <tr>
                <th>App</th>
                <th>Modell</th>
                <th>Gratis-Umfang</th>
                <th>Pläne</th>
                <th>Werbung</th>
              </tr>
            </thead>
            <tbody>
              {active.map((a) => (
                <tr key={a.id} onClick={() => onOpen(a.id)}>
                  <td className="app-cell">
                    <Avatar app={a} size={28} />
                    {a.name}
                  </td>
                  <td>{a.pricing.model}</td>
                  <td className="muted">{a.pricing.freeTier}</td>
                  <td>
                    {a.pricing.plans.length === 0
                      ? '–'
                      : a.pricing.plans.map((p) => (
                          <div key={p.name} className="plan-line">
                            <strong>{p.name}</strong> {p.price}
                          </div>
                        ))}
                  </td>
                  <td>{a.pricing.ads ? 'ja' : 'nein'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  )
}
