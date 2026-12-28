# Centryx frontend

Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4 rebuild of the Centryx marketing site. The legacy HTML/PHP site in the repository root stays intact until the rebuild replaces it.

## Commands

```bash
npm install
npm run dev            # local dev server (http://localhost:3000)
npm run build          # production build
npm run start          # serve the production build
npm run lint           # oxlint, including the vendored anti-slop rules
npm run typecheck      # tsc --noEmit
npm run check:contact  # HTTP self-check for POST /api/contact (server must be running)
```

## Routes

- `/` - homepage (hero, clients, intro, services, 3D system stage, selected work, process, principles, FAQ, contact)
- `/about` - company overview, working principles, team
- `/services` - six services overview; `/services/[slug]` - service detail pages
- `/work` - case-study listing with sector filters; `/work/[slug]` - 12 case studies
- `/contact` - enquiry form, contact details, FAQ
- `not-found` - 404 page
- `POST /api/contact` - contact form handler (zod validation, honeypot, rate limit, MongoDB, optional Resend email)
- Legacy `*.html` and `projects/*.html` URLs redirect to the new routes via `next.config.ts`.

## Contact form and environment

Copy `.env.example` to `.env.local` and fill in the values:

- `MONGODB_URI` - MongoDB connection string (required for the form to accept enquiries; without it `POST /api/contact` returns 503).
- `MONGODB_DB` - database name (defaults to `centryx`). Submissions go to `contact_submissions`.
- `RESEND_API_KEY` (optional) - enables the two branded emails sent when an enquiry is stored: a lead notification to `CONTACT_TO_EMAIL` and a thank-you copy to the visitor.
- `CONTACT_TO_EMAIL` (optional) - lead notification recipient(s), comma-separated; defaults to `hello@centryx.in`.
- `CONTACT_FROM_EMAIL` (optional) - sender for both emails; must be on a domain verified in Resend (defaults to `Centryx <hello@centryx.in>`).
- `NEXT_PUBLIC_SITE_URL` (optional) - public site URL used for links and the logo in those emails; defaults to the request origin.

Secrets stay in `.env.local` and are git-ignored. `npm run check:contact` is read-only by default (validation, honeypot and rate-limit checks only). Set `CHECK_DB_WRITE=1` to also submit one valid test enquiry (`self-check@centryx.invalid`); with `MONGODB_URI` configured that inserts a row you should delete afterwards, and without it the API returns 503.

## Layout

- `src/app/` - App Router layout, pages, `not-found.tsx`, `globals.css` (theme tokens), `api/contact/route.ts`.
- `src/components/home/` - homepage sections.
- `src/components/` - shared UI (`PageHero`, `Reveal`, `CtaBand`, `WorkGrid`, `ContactForm`, `ContactChannels`, `Header`, `Footer`, `CustomCursor`, `RouteScroll`).
- `src/components/kokonutui/` - Kokonut UI components adapted to Next.js (MIT, see file headers).
- `src/data/site.ts` - services, case studies, process, principles, team and contact content (cleaned from the legacy site).
- `src/hooks/useTheme.ts` - dark/light theme state, persisted to `localStorage` under `centryx-theme`, syncing `data-theme` and `meta[name="theme-color"]`; an inline script in `app/layout.tsx` prevents a flash on load.
- `src/hooks/useMediaQuery.ts` - media query and reduced-motion hooks.
- `tools/oxlint/anti-slop/` - vendored lint plugin; provenance in `UPSTREAM.md`.

The header theme button switches between dark (default) and light mode. The custom cursor and GSAP/3D animations respect `prefers-reduced-motion`.
