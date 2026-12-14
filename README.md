# Adi Sabag — portfolio (React / Next.js)

The React rebuild of the Angular portfolio (`~/DEV/portfolio`), same design and tokens.
Next.js 16 App Router, React 19, TypeScript strict, Sass modules, static export.

```bash
npm install
npm run dev     # http://localhost:3100
npm run build   # static site in out/
```

## Where things live

- `src/data/` — all content: `profile.ts`, `experience.ts`, `projects.ts`, `toolbox.ts`.
  Updating the CV means editing these files and replacing `public/Adi-Sabag-CV.pdf`.
- `src/components/<name>/` — one folder per component (`<name>.tsx` + `<name>.module.scss`).
- `src/styles/_tokens.scss` — every colour, space, radius and shadow, light and dark.
- `src/app/` — routes: `/`, `/work`, `/projects`, `/projects/[slug]`, `/contact`, 404.

Pages are Server Components. The client islands are the nav, theme toggle, reveal and
route focus.

## Analytics

Privacy-friendly visit and click tracking with [Umami](https://umami.is): no cookies,
no personal data, Do Not Track respected, so no consent banner. It is off until a site
ID is set:

1. Create a free Umami Cloud account and add the site `adisabag.dev`.
2. Set `NEXT_PUBLIC_UMAMI_WEBSITE_ID` in the Vercel project's environment variables
   (and in `.env.local` to test a build locally). See `.env.example`.

Only `adisabag.dev` reports, so local runs never count. Besides page views, referrers,
country and device, these clicks are recorded as events (`src/lib/analytics.ts`):

- `cv-download` — the Download CV button
- `contact-click` — LinkedIn, email, WhatsApp and phone links (with channel and location)
- `outbound-click` — LinkedIn and GitHub in the footer
- `project-link` — source and demo links on project pages
