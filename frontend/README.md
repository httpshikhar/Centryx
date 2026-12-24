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
- `src/hooks/useTheme.ts` — dark/light theme state, persisted to `localStorage` and syncs `data-theme` + `meta[name="theme-color"]`.
- `src/components/CustomCursor.tsx` — ring + dot cursor for fine pointers (disabled for reduced motion and touch).
- `src/data/site.ts` — content and contact data (cleaned from the legacy site).
- `tools/oxlint/anti-slop/` — vendored lint plugin; provenance in `UPSTREAM.md`.

The header theme button switches between dark (default) and light mode.

The contact form is intentionally disabled until the backend exists.
