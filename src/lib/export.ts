import { ALL_FEATURES, CATEGORIES } from '../data/meta'
import type { CompetitorApp } from '../types'
import type { Idea } from './store'

function download(filename: string, content: string, type: string) {
  const blob = new Blob([content], { type })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}

const esc = (v: unknown) => `"${String(v ?? '').replace(/"/g, '""')}"`

/** CSV mit Semikolon – öffnet sich in deutschem Excel direkt in Spalten */
export function exportCsv(apps: CompetitorApp[]) {
  const head = [
    'Name', 'Anbieter', 'Kategorie', 'Status', 'Plattformen', 'Zielgruppe', 'Geschäftsmodell',
    'Gratis-Umfang', 'Bezahlpläne', 'Günstigste Option/Jahr', 'Währung', 'Werbung', 'Preis geprüft',
    ...ALL_FEATURES.map((f) => f.label),
    'Stärken', 'Schwächen', 'UX', 'Inhalte', 'Gamification', 'Monetarisierung', 'Innovation', 'Learnings', 'Notizen',
  ]
  const rows = apps.map((a) => [
    a.name, a.publisher, CATEGORIES[a.category].label, a.status, a.platforms.join(', '), a.audience.join(', '),
    a.pricing.model, a.pricing.freeTier, a.pricing.plans.map((p) => `${p.name}: ${p.price}`).join(' | '),
    a.pricing.cheapestYearly ?? '', a.pricing.currency, a.pricing.ads ? 'ja' : 'nein', a.pricing.verified ? 'ja' : 'prüfen',
    ...ALL_FEATURES.map((f) => (a.features[f.key] ? 'ja' : 'nein')),
    a.strengths.join(' | '), a.weaknesses.join(' | '),
    a.scores.ux, a.scores.content, a.scores.gamification, a.scores.monetization, a.scores.innovation,
    a.learnings ?? '', a.notes ?? '',
  ])
  const csv = '﻿' + [head, ...rows].map((r) => r.map(esc).join(';')).join('\n')
  download(`quizscout-${new Date().toISOString().slice(0, 10)}.csv`, csv, 'text/csv;charset=utf-8')
}

export function exportJson(apps: CompetitorApp[], ideas: Idea[]) {
  download(
    `quizscout-backup-${new Date().toISOString().slice(0, 10)}.json`,
    JSON.stringify({ exportedAt: new Date().toISOString(), apps, ideas }, null, 2),
    'application/json',
  )
}
