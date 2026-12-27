@AGENTS.md

# CLAUDE.md — Portfolio (React)

Adi's public portfolio at https://adisabag.vercel.app: the React / Next.js rebuild of the
Angular portfolio (`~/DEV/portfolio`), with the same design and tokens. Next.js App Router,
React 19, strict TypeScript and Sass modules, exported to static HTML (`out/`) and deployed
on Vercel, with Umami analytics. There is no server data, no accounts and no forms. Its look
must match the Angular twin: a change here that alters the design is a change to both.

## Standard

@~/DEV/claude/conventions/react-next.md

capabilities: production
(not: accounts, persistent_data, external_effects, webhooks, i18n, rtl, client_sync)

## Choices

- Import-boundary lint: eslint-plugin-boundaries
- Headless UI: (not chosen yet)
- Sign-in: none (no accounts)

## Layout notes (decided 2026-12-21)

- `app/` pages keep markup used by one route only, with a co-located `*.module.scss` as the
  route's styles. Sections reused or large enough to name live in `features/<area>/`.
- `features/site-shell/` is the chrome from the root layout (nav, footer, brand, theme
  toggle, theme boot script, route focus, pointer effects, analytics). It is a feature, not
  `components/`, because the theme toggle needs `browser/theme.ts`.
- Component folders: `<name>/<name>.tsx` + `<name>.module.scss` + `<name>.test.tsx`.
- Static export: response headers live in `vercel.json`; `headers()` in `next.config.ts`
  does not apply to `output: 'export'`.

## Exceptions

- SU-1: npm, not pnpm. Vercel deploys from `package-lock.json`; CI uses `npm ci` and
  `npm audit` (2026-12-21).
- UI-6: Sass modules with tokens in `src/styles/_tokens.scss`, not Tailwind. The site is the
  twin of the Angular portfolio and shares its design system (2026-12-21).
- UI-9: fonts load from `@fontsource-variable/*`, not `next/font`; switching changes the
  `@font-face` rules and fallback metrics, so text could render differently. Images are
  plain `<img>`: with `output: 'export'` and unoptimized images, `next/image` adds nothing
  (2026-12-21).
- UI-10: no i18n dictionaries. A single-language (English) site: text lives in
  `src/core/content/` and in the components (2026-12-21).
- Cache Components (`cacheComponents`) is set to `false` in `next.config.ts`: Next.js does
  not support it with `output: 'export'`, and a static site has nothing to cache per
  request. Revisit if the site leaves static export (2026-12-21).
- DA-4: the optional `NEXT_PUBLIC_UMAMI_*` build-time overrides are read in
  `src/features/site-shell/analytics/analytics.tsx`. A static export has no `server/`, and
  these values are public (2026-12-21).

## Not done yet (needs Adi)

- UI-4: no `error.tsx` / `global-error.tsx` (needs wording and design).
- CA-15: no client error tracking; only Vercel build logs.
- CA-16: no recorded performance baseline (LCP, INP, CLS) per page.

## How work arrives (same process as Pulse, set up 2026-12-21)

Issues are the task queue. **Adi decides what the tasks are** — don't file issues from your
own reading of what could be done.

```
Adi opens an issue  →  branch <type>/<issue-number>-<slug>  →  PR with "Closes #<n>"
```

- Issue forms: **Task** (outcome, acceptance checks, out of scope → `ready`) and **Idea**
  (→ `needs-spec`). Labels: `ready`, `needs-spec`, `blocked`, `needs-adi`.
- `main` is protected: a PR is required and CI (`check` and `e2e`) must pass. Review
  threads must be resolved before merge. No approval is required (GitHub forbids approving
  your own PR, and Adi is the only human here). Never push to `main` directly.
- **Never merge a PR.** Opening it and getting CI green is where the work stops; Adi merges.
- The PR follows `.github/pull_request_template.md`: what changed, why, what was actually
  run (not "tested locally"), and what deserves a reviewer's attention.
- Every PR gets a Vercel preview: check visual and header changes there before merging.

## Commands

```bash
npm run dev      # http://localhost:3100
npm run check    # lint + format:check + typecheck + unit tests + build
npm run e2e      # Playwright against out/ (run npm run build first)
```
