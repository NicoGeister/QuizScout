import { useEffect, useState } from 'react'
import { CATEGORIES, FEATURE_GROUPS, PLATFORM_LABELS, SCORE_LABELS } from '../data/meta'
import type { Store } from '../lib/store'
import type { CompetitorApp, Scores } from '../types'
import { Avatar, Check, ScoreDots, formatYearly } from './ui'

interface Props {
  app: CompetitorApp
  store: Store
  onClose: () => void
}

export function DetailPanel({ app, store, onClose }: Props) {
  const [notes, setNotes] = useState(app.notes ?? '')
  const [learnings, setLearnings] = useState(app.learnings ?? '')

  useEffect(() => {
    setNotes(app.notes ?? '')
    setLearnings(app.learnings ?? '')
  }, [app.id]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  const setScore = (k: keyof Scores, v: number) => store.updateApp(app.id, { scores: { ...app.scores, [k]: v } })
  const p = app.pricing

  return (
    <div className="drawer-backdrop" onClick={onClose}>
      <aside className="drawer" onClick={(e) => e.stopPropagation()} aria-label={`Details zu ${app.name}`}>
        <button className="drawer-close" onClick={onClose} aria-label="Schließen">
          ×
        </button>

        <header className="drawer-head">
          <Avatar app={app} size={56} />
          <div>
            <h2>{app.name}</h2>
            <p className="muted">
              {app.publisher}
              {app.founded ? ` · seit ${app.founded}` : ''} · {CATEGORIES[app.category].label}
            </p>
          </div>
        </header>
        <p className="lead">{app.tagline}</p>

        <div className="chips">
          {app.platforms.map((pl) => (
            <span key={pl} className="chip">
              {PLATFORM_LABELS[pl]}
            </span>
          ))}
          {app.audience.map((a) => (
            <span key={a} className="chip chip-soft">
              {a}
            </span>
          ))}
          {app.website && (
            <a className="chip chip-link" href={app.website} target="_blank" rel="noreferrer">
              Webseite ↗
            </a>
          )}
        </div>

        <section className="panel">
          <h4>Pricing</h4>
          <div className="price-head">
            <div>
              <span className="kpi-label">Modell</span>
              <strong>{p.model}</strong>
            </div>
            <div>
              <span className="kpi-label">Günstigste Option / Jahr</span>
              <strong>
                {formatYearly(app)}
                {p.oneTime ? ' (einmalig)' : ''}
              </strong>
            </div>
          </div>
          <p className="muted small">Gratis: {p.freeTier}</p>
          {p.plans.length > 0 && (
            <table className="mini-table">
              <tbody>
                {p.plans.map((pl) => (
                  <tr key={pl.name}>
                    <td>{pl.name}</td>
                    <td className="num">{pl.price}</td>
                    <td className="muted small">{pl.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          <p className={`small ${p.verified ? 'muted' : 'warn-text'}`}>
            {p.verified ? '✓ Geprüft' : '⚠ Bitte auf offizieller Seite prüfen'} · Stand {p.lastChecked}
            {p.source && (
              <>
                {' · '}
                <a href={p.source} target="_blank" rel="noreferrer">
                  Quelle
                </a>
              </>
            )}
          </p>
        </section>

        <section className="panel">
          <h4>Spielmodi</h4>
          <div className="chips">
            {app.gameModes.map((m) => (
              <span key={m} className="chip chip-soft">
                {m}
              </span>
            ))}
          </div>
        </section>

        <section className="panel">
          <h4>Funktionen</h4>
          <div className="feature-grid">
            {FEATURE_GROUPS.map((g) => (
              <div key={g.group}>
                <h5>{g.group}</h5>
                {g.features.map((f) => (
                  <label key={f.key} className="feature-row">
                    <input
                      type="checkbox"
                      checked={app.features[f.key]}
                      onChange={(e) =>
                        store.updateApp(app.id, { features: { ...app.features, [f.key]: e.target.checked } })
                      }
                    />
                    <Check on={app.features[f.key]} />
                    {f.label}
                  </label>
                ))}
              </div>
            ))}
          </div>
        </section>

        <section className="panel two-col">
          <div>
            <h4>Stärken</h4>
            <ul className="plus">
              {app.strengths.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Schwächen</h4>
            <ul className="minus">
              {app.weaknesses.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="panel">
          <h4>
            Bewertung <span className="muted small">(klicken zum Ändern)</span>
          </h4>
          {(Object.keys(SCORE_LABELS) as (keyof Scores)[]).map((k) => (
            <div key={k} className="score-row">
              <span>{SCORE_LABELS[k]}</span>
              <ScoreDots value={app.scores[k]} onChange={(v) => setScore(k, v)} />
            </div>
          ))}
        </section>

        <section className="panel">
          <h4>Learnings für meine App</h4>
          <textarea
            value={learnings}
            onChange={(e) => setLearnings(e.target.value)}
            onBlur={() => store.updateApp(app.id, { learnings })}
            placeholder="Was übernehme ich, was mache ich besser?"
          />
          <h4>Notizen</h4>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            onBlur={() => store.updateApp(app.id, { notes })}
            placeholder="Eindrücke aus dem Selbsttest, Onboarding, Paywall …"
          />
          <div className="row-actions">
            <button
              className="btn btn-ghost"
              disabled={!learnings.trim()}
              onClick={() => store.addIdea({ text: learnings.trim(), column: 'pflicht', sourceAppId: app.id })}
            >
              Learning als Idee speichern
            </button>
            {app.custom && (
              <button
                className="btn btn-danger"
                onClick={() => {
                  store.removeApp(app.id)
                  onClose()
                }}
              >
                App löschen
              </button>
            )}
          </div>
        </section>
      </aside>
    </div>
  )
}
