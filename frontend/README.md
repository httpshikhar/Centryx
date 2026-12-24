# Centryx frontend

React + TypeScript + Vite rebuild of the Centryx marketing site. The legacy HTML/PHP site in the repository root stays intact until the rebuild replaces it.

## Commands

```bash
npm install
npm run dev       # local dev server
npm run build     # typecheck + production build
npm run lint      # oxlint, including the vendored anti-slop rules
npm run preview   # serve dist/
```

## Layout

- `src/pages/` — route-level pages; the homepage is live, other routes show a "coming soon" placeholder until rebuilt.
- `src/components/home/` — homepage sections.
- `src/components/kokonutui/` — Kokonut UI components adapted to React Router (MIT, see file headers).
- `src/data/site.ts` — content and contact data (cleaned from the legacy site).
- `tools/oxlint/anti-slop/` — vendored lint plugin; provenance in `UPSTREAM.md`.

The contact form is intentionally disabled until the backend exists.
