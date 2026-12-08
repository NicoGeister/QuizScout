import type { CategoryKey, FeatureKey, Platform, Scores } from '../types'

export const CATEGORIES: Record<CategoryKey, { label: string; short: string; color: string }> = {
  live: { label: 'Live- & Klassenraum-Quiz', short: 'Live', color: '#FF6B4A' },
  trivia: { label: 'Trivia & Quizspiele', short: 'Trivia', color: '#7B5CFF' },
  learning: { label: 'Lernen & Karteikarten', short: 'Lernen', color: '#2EC4B6' },
  'geo-quiz': { label: 'Geografie-Quiz', short: 'Geo-Quiz', color: '#3A86FF' },
  'geo-daily': { label: 'Tägliche Geo-Rätsel', short: 'Daily', color: '#FFB627' },
  'geo-explore': { label: 'Geografie erkunden & raten', short: 'Explore', color: '#06A77D' },
}

export const FEATURE_GROUPS: { group: string; features: { key: FeatureKey; label: string }[] }[] = [
  {
    group: 'Spielen',
    features: [
      { key: 'singlePlayer', label: 'Einzelspieler' },
      { key: 'liveMultiplayer', label: 'Live-Multiplayer' },
      { key: 'asyncDuel', label: 'Asynchrone Duelle' },
      { key: 'ranked', label: 'Ranglisten / Ranked' },
      { key: 'dailyChallenge', label: 'Tägliche Challenge' },
    ],
  },
  {
    group: 'Inhalte',
    features: [
      { key: 'createOwn', label: 'Eigene Quizze erstellen' },
      { key: 'aiGeneration', label: 'KI-Quiz-Erstellung' },
      { key: 'ugcLibrary', label: 'Community-Bibliothek' },
    ],
  },
  {
    group: 'Lernen & Bildung',
    features: [
      { key: 'classroom', label: 'Klassen / Gruppen' },
      { key: 'reports', label: 'Auswertungen / Reports' },
      { key: 'spacedRepetition', label: 'Wiederholungslogik' },
    ],
  },
  {
    group: 'Motivation',
    features: [
      { key: 'gamification', label: 'XP, Level, Abzeichen' },
      { key: 'streaks', label: 'Serien (Streaks)' },
    ],
  },
  {
    group: 'Geografie',
    features: [
      { key: 'maps', label: 'Interaktive Karten' },
      { key: 'streetView', label: 'Echte Orte / Street View' },
    ],
  },
  {
    group: 'Technik',
    features: [
      { key: 'offline', label: 'Offline spielbar' },
      { key: 'webApp', label: 'Web-App' },
      { key: 'mobileApp', label: 'Mobile App' },
    ],
  },
]

export const ALL_FEATURES = FEATURE_GROUPS.flatMap((g) => g.features)

export const PLATFORM_LABELS: Record<Platform, string> = {
  web: 'Web',
  ios: 'iOS',
  android: 'Android',
  steam: 'Steam',
  desktop: 'Desktop',
}

export const SCORE_LABELS: Record<keyof Scores, string> = {
  ux: 'UX & Design',
  content: 'Inhalte',
  gamification: 'Gamification',
  monetization: 'Monetarisierung',
  innovation: 'Innovation',
}
