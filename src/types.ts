// Datenmodell von QuizScout.
// Wenn du ein neues Feld brauchst: hier ergänzen, dann in src/data/apps.json befüllen.

export type CategoryKey =
  | 'live'
  | 'trivia'
  | 'learning'
  | 'geo-quiz'
  | 'geo-daily'
  | 'geo-explore'

export type FeatureKey =
  | 'singlePlayer'
  | 'liveMultiplayer'
  | 'asyncDuel'
  | 'ranked'
  | 'dailyChallenge'
  | 'createOwn'
  | 'aiGeneration'
  | 'ugcLibrary'
  | 'classroom'
  | 'reports'
  | 'gamification'
  | 'streaks'
  | 'spacedRepetition'
  | 'maps'
  | 'streetView'
  | 'offline'
  | 'webApp'
  | 'mobileApp'

export type Platform = 'web' | 'ios' | 'android' | 'steam' | 'desktop'

export interface Plan {
  name: string
  /** Freitext, z. B. "$7.99 / Monat" – so bleibt die Originalangabe erhalten */
  price: string
  note?: string
}

export interface Pricing {
  /** Geschäftsmodell, z. B. "Freemium-Abo", "Gratis + Werbung" */
  model: string
  freeTier: string
  plans: Plan[]
  /** Günstigste bezahlte Option, hochgerechnet auf 1 Jahr (für Diagramme). null = unbekannt/gratis */
  cheapestYearly: number | null
  currency: 'USD' | 'EUR'
  /** true, wenn cheapestYearly ein Einmalkauf ist */
  oneTime?: boolean
  ads: boolean
  lastChecked: string
  /** false = Angabe ist unsicher und sollte auf der offiziellen Seite geprüft werden */
  verified: boolean
  source?: string
}

export interface Scores {
  ux: number
  content: number
  gamification: number
  monetization: number
  innovation: number
}

export interface CompetitorApp {
  id: string
  name: string
  publisher: string
  category: CategoryKey
  status: 'aktiv' | 'eingestellt'
  founded?: number
  website?: string
  platforms: Platform[]
  audience: string[]
  tagline: string
  gameModes: string[]
  pricing: Pricing
  features: Record<FeatureKey, boolean>
  strengths: string[]
  weaknesses: string[]
  /** 1–5, erste Einschätzung – selbst anpassen */
  scores: Scores
  /** Was du für deine eigene App mitnimmst */
  learnings?: string
  notes?: string
  /** true bei Apps, die du selbst im Browser angelegt hast */
  custom?: boolean
}
