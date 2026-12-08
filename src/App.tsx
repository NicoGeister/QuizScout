import { useCallback, useEffect, useState } from 'react'
import { AppForm } from './components/AppForm'
import { DetailPanel } from './components/DetailPanel'
import { Logo } from './components/ui'
import { exportCsv, exportJson } from './lib/export'
import { useStore } from './lib/store'
import { Compare } from './views/Compare'
import { Ideas } from './views/Ideas'
import { Matrix } from './views/Matrix'
import { Overview } from './views/Overview'
import { Pricing } from './views/Pricing'

type View = 'overview' | 'matrix' | 'pricing' | 'compare' | 'ideas'

const NAV: { key: View; label: string; icon: string }[] = [
  { key: 'overview', label: 'Übersicht', icon: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z' },
  { key: 'matrix', label: 'Feature-Matrix', icon: 'M4 5h16M4 12h16M4 19h16M9 3v18M15 3v18' },
  { key: 'pricing', label: 'Pricing', icon: 'M5 20V10M12 20V4M19 20v-7' },
  { key: 'compare', label: 'Vergleich', icon: 'M8 4v16M16 4v16M4 8h8M12 16h8' },
  { key: 'ideas', label: 'Meine App', icon: 'M12 3l2.6 5.6 6 .6-4.5 4 1.3 6-5.4-3.1-5.4 3.1 1.3-6-4.5-4 6-.6z' },
]

// Die aktuelle Ansicht steht in der URL (#matrix usw.), damit Links und „Zurück“ funktionieren.
const viewFromHash = (): View => {
  const h = window.location.hash.replace('#', '') as View
  return NAV.some((n) => n.key === h) ? h : 'overview'
}

export default function App() {
  const store = useStore()
  const [view, setView] = useState<View>(viewFromHash)
  const [openId, setOpenId] = useState<string | null>(null)
  const [compare, setCompare] = useState<string[]>([])
  const [showForm, setShowForm] = useState(false)

  useEffect(() => {
    const onHash = () => setView(viewFromHash())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  const go = (v: View) => {
    window.location.hash = v
    setView(v)
    window.scrollTo({ top: 0 })
  }

  const toggleCompare = useCallback(
    (id: string) => setCompare((c) => (c.includes(id) ? c.filter((x) => x !== id) : c.length >= 4 ? c : [...c, id])),
    [],
  )

  const openApp = store.apps.find((a) => a.id === openId)

  return (
    <div className="shell">
      <aside className="sidebar">
        <Logo />
        <nav>
          {NAV.map((n) => (
            <button key={n.key} className={view === n.key ? 'active' : ''} onClick={() => go(n.key)}>
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden>
                <path d={n.icon} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" />
              </svg>
              {n.label}
              {n.key === 'compare' && compare.length > 0 && <span className="badge">{compare.length}</span>}
              {n.key === 'ideas' && store.ideas.length > 0 && <span className="badge">{store.ideas.length}</span>}
            </button>
          ))}
        </nav>

        <div className="sidebar-actions">
          <button className="btn btn-primary btn-block" onClick={() => setShowForm(true)}>
            + App erfassen
          </button>
          <button className="btn btn-dark btn-block" onClick={() => exportCsv(store.apps)}>
            Export CSV (Excel)
          </button>
          <button className="btn btn-dark btn-block" onClick={() => exportJson(store.apps, store.ideas)}>
            Export JSON (Backup)
          </button>
        </div>
        <p className="sidebar-foot">Recherche-Stand 08.12.2026</p>
      </aside>

      <main className="main">
        {view === 'overview' && (
          <Overview apps={store.apps} compare={compare} onOpen={setOpenId} onToggleCompare={toggleCompare} />
        )}
        {view === 'matrix' && <Matrix apps={store.apps} onOpen={setOpenId} />}
        {view === 'pricing' && <Pricing apps={store.apps} onOpen={setOpenId} />}
        {view === 'compare' && <Compare apps={store.apps} compare={compare} onToggle={toggleCompare} onOpen={setOpenId} />}
        {view === 'ideas' && <Ideas apps={store.apps} store={store} />}
      </main>

      {openApp && <DetailPanel app={openApp} store={store} onClose={() => setOpenId(null)} />}
      {showForm && <AppForm onSave={store.addApp} onClose={() => setShowForm(false)} />}
    </div>
  )
}
