# Adi Sabag — portfolio (React / Next.js)

The React rebuild of the Angular portfolio (`~/DEV/portfolio`), same design and tokens.
Next.js 16 App Router, React 19, TypeScript strict, Sass modules, static export.
It follows the React + Next.js standard (`~/DEV/claude/conventions/react-next.md`); the
project's choices and exceptions are in `CLAUDE.md`.

```bash
npm install
npm run dev       # http://localhost:3100
npm run build     # static site in out/
npm start         # serve out/
npm run check     # lint, format check, typecheck, unit tests, build
npm test          # Vitest unit and component tests
npm run e2e       # Playwright smoke tests against out/ (build first)
```

Node 24 (`.nvmrc`). CI (`.github/workflows/ci.yml`) runs `check`, `npm audit` and the
Playwright tests on every pull request and push to `main`.

## Where things live

- `src/core/content/` — all content: `profile.ts`, `experience.ts`, `projects.ts`,
  `toolbox.ts`. Updating the CV means editing these files and replacing
  `public/Adi-Sabag-CV.pdf`.
- `src/app/` — routes: `/`, `/work`, `/projects`, `/projects/[slug]`, `/contact`, 404. A route
  loads, checks and holds the metadata; its page lives in a feature.
- `src/features/<feature>/` — one page each: `home`, `work`, `projects`, `project-detail`,
  `contact`. `<feature>-page.tsx` arranges the parts in `components/`, and each part owns its
  styles.
- `src/features/site-shell/` — the frame around every page: nav, footer, theme toggle, theme
  boot script (sets the theme before the first paint) and analytics. `site-shell-layout.tsx`
  is its main file.
- `src/components/ui/` — UI that knows nothing about the content: `headline`, `icon`, `reveal`.
- `src/components/` — `project-card` and `stack-chips`, shared by the home and projects pages.
- `src/core/` — pure TypeScript: content, theme rules, `track()`, site URL.
- `src/browser/theme.ts` — the theme store (localStorage + OS setting), browser only.
- `src/styles/_tokens.scss` — every colour, space, radius and shadow, light and dark;
  `src/styles/globals.scss` — global styles, imported by the root layout.
- `e2e/` — Playwright tests. `vercel.json` — security and cache headers.

Pages are Server Components. The client islands are the nav, theme toggle, reveal, route
focus, hydrated mark and pointer effects.

## Analytics

Privacy-friendly visit and click tracking with [Umami](https://umami.is): no cookies,
no personal data, Do Not Track respected, so no consent banner. The Umami Cloud
site is `adisabag.vercel.app`, and its Website ID is in
`src/features/site-shell/components/analytics/analytics.tsx` (it is public, since it ships in every
page). See `.env.example` for overrides.

Only the address in `src/core/site.ts` reports, so local runs and preview deployments
never count. Besides page views, referrers, country and device, these clicks are
recorded as events (`track()` in `src/core/analytics.ts`):

- `cv-download` — the Download CV button
- `contact-click` — LinkedIn, email, WhatsApp and phone links (with channel and location)
- `outbound-click` — LinkedIn and GitHub in the footer
- `project-link` — source and demo links on project pages
