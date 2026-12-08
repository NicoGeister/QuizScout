import { useCallback, useEffect, useMemo, useState } from 'react'
import { APPS } from '../data/apps'
import type { CompetitorApp } from '../types'

// Alles, was du im Browser änderst, landet im localStorage deines Browsers.
// Über „Export JSON“ kannst du es sichern und dauerhaft in src/data/apps.ts übernehmen.

const KEY_CUSTOM = 'quizscout.customApps.v1'
const KEY_OVERRIDES = 'quizscout.overrides.v1'
const KEY_IDEAS = 'quizscout.ideas.v1'

export interface Idea {
  id: string
  text: string
  column: 'pflicht' | 'abheben' | 'spaeter'
  sourceAppId?: string
  createdAt: string
}

type Overrides = Record<string, Partial<CompetitorApp>>

function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

function save(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    /* Speicher nicht verfügbar – Änderungen gelten nur bis zum Neuladen */
  }
}

export function useStore() {
  const [custom, setCustom] = useState<CompetitorApp[]>(() => load(KEY_CUSTOM, []))
  const [overrides, setOverrides] = useState<Overrides>(() => load(KEY_OVERRIDES, {}))
  const [ideas, setIdeas] = useState<Idea[]>(() => load(KEY_IDEAS, []))

  useEffect(() => save(KEY_CUSTOM, custom), [custom])
  useEffect(() => save(KEY_OVERRIDES, overrides), [overrides])
  useEffect(() => save(KEY_IDEAS, ideas), [ideas])

  const apps = useMemo(
    () => [...APPS, ...custom].map((a) => ({ ...a, ...(overrides[a.id] ?? {}) }) as CompetitorApp),
    [custom, overrides],
  )

  const updateApp = useCallback(
    (id: string, patch: Partial<CompetitorApp>) => {
      if (custom.some((a) => a.id === id)) {
        setCustom((list) => list.map((a) => (a.id === id ? { ...a, ...patch } : a)))
      } else {
        setOverrides((o) => ({ ...o, [id]: { ...(o[id] ?? {}), ...patch } }))
      }
    },
    [custom],
  )

  const addApp = useCallback((app: CompetitorApp) => setCustom((l) => [...l, { ...app, custom: true }]), [])
  const removeApp = useCallback((id: string) => setCustom((l) => l.filter((a) => a.id !== id)), [])

  const addIdea = useCallback((idea: Omit<Idea, 'id' | 'createdAt'>) => {
    setIdeas((l) => [...l, { ...idea, id: crypto.randomUUID(), createdAt: new Date().toISOString() }])
  }, [])
  const moveIdea = useCallback((id: string, column: Idea['column']) => {
    setIdeas((l) => l.map((i) => (i.id === id ? { ...i, column } : i)))
  }, [])
  const removeIdea = useCallback((id: string) => setIdeas((l) => l.filter((i) => i.id !== id)), [])

  const resetAll = useCallback(() => {
    setCustom([])
    setOverrides({})
    setIdeas([])
  }, [])

  return { apps, ideas, updateApp, addApp, removeApp, addIdea, moveIdea, removeIdea, resetAll }
}

export type Store = ReturnType<typeof useStore>
