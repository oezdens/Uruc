# Uruc Sachverständigenbüro

Webseite für das KFZ-Sachverständigenbüro Uruc in Mannheim.

## Technologie-Stack

- **React 19** mit TypeScript
- **Vite** als Build-Tool
- **Tailwind CSS** für Styling
- **React Router** für Navigation
- **Lucide React** für Icons

## Lokal starten

**Voraussetzungen:** Node.js (v18+)

```bash
# Abhängigkeiten installieren
npm install

# Entwicklungsserver starten
npm run dev
```

Die Seite ist dann unter `http://localhost:5173` erreichbar.

## Build für Produktion

```bash
npm run build
```

Der fertige Build liegt im `dist/`-Ordner.

## Deployment

Das Projekt wird automatisch via GitHub Actions auf GitHub Pages deployed. Bei jedem Push auf `main` wird ein neuer Build erstellt und veröffentlicht.

## Projektstruktur

```
├── components/       # React-Komponenten
├── pages/            # Seitenkomponenten
├── Bilder/           # Bildmaterial
├── App.tsx           # Hauptkomponente
├── index.tsx         # Einstiegspunkt
└── vite.config.ts    # Vite-Konfiguration
```

## Lizenz

Alle Rechte vorbehalten © Uruc Sachverständigenbüro
