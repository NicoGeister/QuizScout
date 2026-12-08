import { useState } from 'react'
import { ALL_FEATURES } from '../data/meta'
import type { Idea, Store } from '../lib/store'
import type { CompetitorApp } from '../types'

interface Props {
  apps: CompetitorApp[]
  store: Store
}

const COLUMNS: { key: Idea['column']; title: string; hint: string }[] = [
  { key: 'pflicht', title: 'Pflicht', hint: 'Das erwarten Nutzer – muss in Version 1' },
  { key: 'abheben', title: 'Abheben', hint: 'Lücken im Markt – dein Alleinstellungsmerkmal' },
  { key: 'spaeter', title: 'Später', hint: 'Gute Ideen für Version 2+' },
]

export function Ideas({ apps, store }: Props) {
  const [text, setText] = useState('')
  const [column, setColumn] = useState<Idea['column']>('abheben')
  const active = apps.filter((a) => a.status === 'aktiv')

  const coverage = ALL_FEATURES.map((f) => ({
    ...f,
    pct: Math.round((active.filter((a) => a.features[f.key]).length / active.length) * 100),
  }))
  const existing = new Set(store.ideas.map((i) => i.text))
  const suggestions = [
    ...coverage.filter((c) => c.pct >= 60).map((c) => ({ text: `${c.label} (haben ${c.pct} % der Apps)`, column: 'pflicht' as const })),
    ...coverage.filter((c) => c.pct < 25).map((c) => ({ text: `${c.label} (nur ${c.pct} % der Apps)`, column: 'abheben' as const })),
  ].filter((s) => !existing.has(s.text))

  const appName = (id?: string) => apps.find((a) => a.id === id)?.name

  return (
    <>
      <div className="view-head">
        <div>
          <p className="eyebrow">Meine App</p>
          <h2>Vom Wettbewerb zur eigenen Feature-Liste</h2>
          <p className="muted">Sammle hier, was deine Quiz-App können soll. Alles wird im Browser gespeichert.</p>
        </div>
      </div>

      <form
        className="idea-form"
        onSubmit={(e) => {
          e.preventDefault()
          if (!text.trim()) return
          store.addIdea({ text: text.trim(), column })
          setText('')
        }}
      >
        <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Neue Idee, z. B. „Flaggen-Duell in Echtzeit mit Ranked-Liga“" />
        <select value={column} onChange={(e) => setColumn(e.target.value as Idea['column'])}>
          {COLUMNS.map((c) => (
            <option key={c.key} value={c.key}>
              {c.title}
            </option>
          ))}
        </select>
        <button className="btn btn-primary">Hinzufügen</button>
      </form>

      {suggestions.length > 0 && (
        <div className="suggestions">
          <span className="muted small">Vorschläge aus der Feature-Matrix:</span>
          {suggestions.map((s) => (
            <button key={s.text} className={`chip chip-btn sugg-${s.column}`} onClick={() => store.addIdea(s)}>
              + {s.text}
            </button>
          ))}
        </div>
      )}

      <div className="kanban">
        {COLUMNS.map((c) => {
          const items = store.ideas.filter((i) => i.column === c.key)
          return (
            <section key={c.key} className={`kcol kcol-${c.key}`}>
              <header>
                <h3>
                  {c.title} <span>{items.length}</span>
                </h3>
                <p>{c.hint}</p>
              </header>
              {items.length === 0 && <p className="kempty">Noch leer</p>}
              {items.map((i) => (
                <div key={i.id} className="kcard">
                  <p>{i.text}</p>
                  {i.sourceAppId && <span className="muted small">aus {appName(i.sourceAppId)}</span>}
                  <div className="kactions">
                    {COLUMNS.filter((o) => o.key !== c.key).map((o) => (
                      <button key={o.key} onClick={() => store.moveIdea(i.id, o.key)}>
                        → {o.title}
                      </button>
                    ))}
                    <button className="del" onClick={() => store.removeIdea(i.id)} aria-label="Löschen">
                      ×
                    </button>
                  </div>
                </div>
              ))}
            </section>
          )
        })}
      </div>
    </>
  )
}
