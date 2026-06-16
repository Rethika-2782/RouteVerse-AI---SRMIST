# RouteVerse AI — Prototype

AI-Powered Smart Multi-Modal Journey Planner with Digital Twin City Intelligence.

This is a **frontend-only prototype** built with React + TypeScript + Vite + Tailwind CSS +
Framer Motion + Recharts + React Router. All data is mocked (see `src/utils/mockData.ts`) —
there is no backend required to run it.

## Getting Started

```bash
npm install
npm run dev
```

Then open the URL shown in the terminal (typically `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview
```

## What's included

- **Landing Page** — hero, live route demo, AI stats, feature showcase
- **Journey Planner** (Module 1 & 2) — multi-modal route search, AI scoring, route comparison radar chart
- **Digital Twin Dashboard** (Module 3) — live traffic layer, congestion predictions, incident feed, heatmaps
- **Transit Intelligence** (Module 4) — live vehicle tracking, delay alerts, auto-reroute
- **Safety Center** (Module 5) — zone safety scores, safe route recommendation, SOS system, high-risk zone detection
- **Voice Assistant** (Module 6) — simulated speech-to-text / text-to-speech interaction
- **Emergency Navigation** (Module 7) — nearest hospital/police/fire station, speed-prioritized
- **User Dashboard** (Module 8) — travel stats, weekly activity charts, mode breakdown, smart insights
- **Admin Dashboard** (Module 9) — platform analytics, incident charts, safety reports, user management table

## Design

Dark mode with glassmorphism panels and a cyan/violet neon accent palette, themed around
a "Digital Twin" city-grid motif (Space Grotesk display font, Inter body, JetBrains Mono for data).

## Next steps (beyond prototype)

- Connect to a Django REST API backend with MySQL
- Replace mock data with live traffic/transit/safety feeds
- Integrate OpenStreetMap + Leaflet for real maps
- Add JWT authentication and role-based routing
- Wire the voice assistant to real Speech-to-Text / Text-to-Speech APIs
- Connect the AI scoring engine to an LLM via LangChain / OpenAI-compatible API
