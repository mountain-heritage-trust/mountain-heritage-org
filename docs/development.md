# Local development

## Prerequisites

- Node.js **22.23.4 or later** (Astro 7 requires it). `.node-version` pins the version CI and Cloudflare's builds use.
- npm 10+ (ships with recent Node).
- Git.

No other system tools are required for local development. The site deploys to Cloudflare Workers with the `cf` CLI (installed with the project's dependencies); see [deployment.md](deployment.md).

## First time setup

```sh
git clone <repo-url>
cd mountain-heritage-org
npm install
```

To run `cf` commands against the Cloudflare account (not needed for `dev` or
`build`), sign in once with `npx cf auth login`.

## Day-to-day commands

| Command          | What it does                                                |
| ---------------- | ----------------------------------------------------------- |
| `npm run dev`    | Start the dev server (`cf dev`, which runs Astro's) with hot reload at `localhost:4321`. |
| `npm run build`  | Build the site and Worker (`cf build`) into `.cloudflare/output/`. |
| `npm run preview`| Serve the last build locally to sanity-check it.            |
| `npm run check`  | Type-check the project (Astro components and TS).           |

## Repository layout

See [architecture.md](architecture.md) for the full picture. In short:

- `src/pages/` — routes. A file at `src/pages/about/about-us.astro` becomes `/about/about-us`.
- `src/content/` — markdown content collections (blog posts, team, etc.). Defined per Astro's content collections API.
- `src/layouts/` — shared page layouts (header, footer, meta).
- `src/components/` — reusable Astro components.
- `public/` — static files served as-is. `public/admin/` will host the Sveltia CMS bundle. `public/_redirects` controls Cloudflare Pages redirects.
- `functions/` — Cloudflare Pages Functions (e.g., contact form handler).
- `_audit/` — gitignored mirror of the existing site, for content migration reference.
- `.cloudflare/` — build output and local dev state. Do not commit.

## Adding a new page

For one-off pages, add an `.astro` file under `src/pages/`. The path becomes the URL.

For content-collection-backed pages (blog posts, team profiles, etc.), add a markdown file under `src/content/<collection>/` — see `docs/content.md` *(to be added)* for the schema and conventions.

## URL preservation

If a route would change relative to the existing site, add the redirect to `public/_redirects` in the same change. See [migration.md](migration.md).

## Code style

- Astro components and frontmatter use TypeScript with strict mode (`tsconfig.json` extends `astro/tsconfigs/strict`).
- Run `npm run check` before pushing if you've changed component types or content collection schemas.

## Troubleshooting

- **Build is empty / no pages found** — ensure files in `src/pages/` end in `.astro`, `.md`, or `.mdx`.
- **Content collection errors** — Astro re-generates types on `dev`/`build`; if types feel stale, delete `.astro/` and rerun.
- **Dev server stuck on stale content** — kill it and restart; HMR doesn't always pick up new files in `src/content/`.
