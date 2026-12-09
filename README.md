# Nabawy's Portfolio

Personal portfolio for **Eslam Tarek Nabawy** — Software Engineer · DevOps, AIOps & Automation.

Live: https://eslamnabawy.github.io/Nabawy-s-Portfolio-/

## Structure

| Path | Contents |
|---|---|
| `portfolio_site/` | Astro site: pages, components, styles, static content fallback |
| `supabase/` | Database migrations and the `publish-portfolio` edge function |
| `scripts/` | Resume generation tooling |
| `docs/` | Automation and planning notes |
| `UI_UX_*.md` | Design audit and enhancement plans |

## Stack

- Astro 6 (static output), TypeScript, Tailwind 4 via PostCSS
- Supabase (optional CMS source) with a built-in static content fallback
- Sharp for responsive image variants
- GitHub Actions → GitHub Pages

## Development

```powershell
cd portfolio_site
npm install
npm run dev        # http://localhost:4321/Nabawy-s-Portfolio-/
npm run build      # astro check + astro build
npm test           # build + scripts/verify-build.mjs
```

## Content

Published content is read from Supabase when `PORTFOLIO_DATA_SOURCE=supabase`, `SUPABASE_URL`, and `SUPABASE_ANON_KEY` are configured. Otherwise the site builds from `portfolio_site/src/lib/static-portfolio-data.ts`, so a local build works with no credentials.

The web admin lives at `/admin` and edits the same Supabase records. The public site is rebuilt by `.github/workflows/deploy.yml` on every push to `main`.

## History note

The retired Flutter admin is not part of this repository, including its history. Its source and release tooling are kept locally outside git.
