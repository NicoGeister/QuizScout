# QuizScout 🧭

Wettbewerbsradar für Quiz- und Geografie-Apps: Übersicht, Feature-Matrix, Pricing-Vergleich,
Side-by-side-Vergleich und ein Board für die Features der eigenen App.

Recherche-Stand der mitgelieferten Daten: **08.12.2026** (24 Apps).

## Starten

Voraussetzung: [Node.js](https://nodejs.org) Version 20 oder neuer.

```bash
npm install      # einmalig: Abhängigkeiten installieren
npm run dev      # Entwicklungsserver starten → http://localhost:5173
npm run build    # Produktionsversion nach dist/ bauen
```

## Projektstruktur

```
src/
├── data/
│   ├── apps.ts      ← HIER stehen alle Apps (Daten bearbeiten/ergänzen)
│   └── meta.ts      ← Kategorien, Funktionen, Score-Namen
├── types.ts         ← Datenmodell
├── lib/
│   ├── store.ts     ← Speichern im Browser (localStorage)
│   └── export.ts    ← CSV- und JSON-Export
├── components/      ← Karten, Detail-Panel, Formular
├── views/           ← Übersicht, Matrix, Pricing, Vergleich, Meine App
└── styles.css       ← komplettes Design (Farben oben in :root)
```

## Daten pflegen

- **Schnell:** Im Browser über „+ App erfassen“ oder direkt im Detail-Panel (Funktionen anklicken,
  Scores setzen, Notizen schreiben). Das wird im Browser gespeichert.
- **Dauerhaft:** In `src/data/apps.ts` einen neuen Eintrag nach dem Muster der anderen anlegen
  und committen. Dann sehen ihn alle, die die App öffnen.
- **Sichern:** „Export JSON“ lädt alles inkl. deiner Notizen und Ideen herunter.
- **Excel:** „Export CSV“ öffnet sich in Excel direkt in Spalten.

Preise mit `verified: false` (in der App mit **!** markiert) sind unsicher → auf der offiziellen
Seite prüfen und dann auf `true` setzen.

## Veröffentlichen (GitHub Pages)

1. Repository auf GitHub anlegen und Code pushen (Branch `main`).
2. Auf GitHub: **Settings → Pages → Source: GitHub Actions**.
3. Jeder Push baut die Seite automatisch neu (`.github/workflows/deploy.yml`).
