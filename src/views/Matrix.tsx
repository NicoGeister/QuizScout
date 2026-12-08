import { useState } from 'react'
import { Avatar, Check } from '../components/ui'
import { CATEGORIES, FEATURE_GROUPS } from '../data/meta'
import type { CategoryKey, CompetitorApp } from '../types'

interface Props {
  apps: CompetitorApp[]
  onOpen: (id: string) => void
}

export function Matrix({ apps, onOpen }: Props) {
  const [cat, setCat] = useState<CategoryKey | 'all'>('all')
  const list = apps.filter((a) => a.status === 'aktiv' && (cat === 'all' || a.category === cat))

  const coverage = (key: string) =>
    list.length ? Math.round((list.filter((a) => a.features[key as keyof typeof a.features]).length / list.length) * 100) : 0

  return (
    <>
      <div className="view-head">
        <div>
          <p className="eyebrow">Feature-Matrix</p>
          <h2>Wer kann was?</h2>
          <p className="muted">
            Unten siehst du, wie viel Prozent der Apps eine Funktion haben.{' '}
            <span className="legend legend-gap">Unter 25 %</span> = mögliche Lücke für dich,{' '}
            <span className="legend legend-must">ab 60 %</span> = Standard, den Nutzer erwarten.
          </p>
        </div>
        <select value={cat} onChange={(e) => setCat(e.target.value as CategoryKey | 'all')}>
          <option value="all">Alle Kategorien</option>
          {(Object.keys(CATEGORIES) as CategoryKey[]).map((k) => (
            <option key={k} value={k}>
              {CATEGORIES[k].label}
            </option>
          ))}
        </select>
      </div>

      <div className="table-wrap">
        <table className="matrix">
          <thead>
            <tr>
              <th className="sticky" rowSpan={2}>
                App
              </th>
              {FEATURE_GROUPS.map((g) => (
                <th key={g.group} colSpan={g.features.length} className="group">
                  {g.group}
                </th>
              ))}
            </tr>
            <tr>
              {FEATURE_GROUPS.flatMap((g) =>
                g.features.map((f, i) => (
                  <th key={f.key} className={`rot ${i === 0 ? 'gstart' : ''}`}>
                    <span>{f.label}</span>
                  </th>
                )),
              )}
            </tr>
          </thead>
          <tbody>
            {list.map((a) => (
              <tr key={a.id} onClick={() => onOpen(a.id)}>
                <td className="sticky app-cell">
                  <Avatar app={a} size={28} />
                  {a.name}
                </td>
                {FEATURE_GROUPS.flatMap((g) =>
                  g.features.map((f, i) => (
                    <td key={f.key} className={i === 0 ? 'gstart' : ''}>
                      <Check on={a.features[f.key]} />
                    </td>
                  )),
                )}
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <td className="sticky">Abdeckung</td>
              {FEATURE_GROUPS.flatMap((g) =>
                g.features.map((f, i) => {
                  const c = coverage(f.key)
                  return (
                    <td key={f.key} className={`cov ${i === 0 ? 'gstart' : ''} ${c < 25 ? 'gap' : c >= 60 ? 'must' : ''}`}>
                      {c}%
                    </td>
                  )
                }),
              )}
            </tr>
          </tfoot>
        </table>
      </div>
    </>
  )
}
