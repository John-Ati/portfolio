# John Gerson Ati Heras — Portfolio

Professional portfolio built with **Angular 22** (standalone components, signals, zoneless,
static prerendering with incremental hydration), TypeScript in strict mode and SCSS.

- Terminal-inspired design system with dark and light themes; every component and visual was
  written for this project.
- Content comes from the verified CV and is edited in a private admin panel, separate from the components.

## Requirements

- Node.js 20.12 or newer (the config script uses `process.loadEnvFile`)
- npm

## Install and run

```bash
npm ci
cp .env.example .env   # then fill in your data
npm start              # http://localhost:4200
```

`npm start` and `npm run build` regenerate the site configuration first (`npm run config`).

## Build

```bash
npm run build          # static site in dist/portfolio/browser
npm test               # unit tests (Vitest)
npm run preview        # serves the built site locally
```

## Run locally with Docker

```bash
docker compose up -d --build   # http://localhost:8080 (nginx serving the prerendered site)
docker compose down            # stop it
```

The image builds the site with Node and serves only `dist/portfolio/browser` through nginx,
with the same clean URLs and headers as production (`docker/nginx.conf`).

## End-to-end tests (Playwright)

```bash
npx playwright install chromium   # once
npm run e2e                       # against http://localhost:8080; set BASE_URL to change it
```

Tests live in `e2e/*.e2e.ts` (desktop and mobile). They are local only: CI keeps running `npm test`.

## Configuration (`.env`)

Every value is **public**: it ends up in the website. Never put passwords or API keys here.

| Variable        | Purpose                                                          |
| --------------- | ---------------------------------------------------------------- |
| `SITE_URL`      | Final https URL. Enables canonical link, Open Graph URL, sitemap |
| `CONTACT_EMAIL` | Contact email (mailto link and copy button)                      |
| `GITHUB_URL`    | GitHub profile (https)                                           |
| `LINKEDIN_URL`  | LinkedIn profile (https)                                         |
| `CURRENT_ROLE`  | Current position title (must match the employment certificate)   |

The `contact` block of `content/portfolio.json` wins over `CONTACT_EMAIL`, `PROFILE_GITHUB_URL`,
`LINKEDIN_URL` and `CURRENT_ROLE`: a variable is used only when that field is `null`.

Empty or invalid values hide the related link instead of showing a broken one. The build prints
a warning for each one.

## Files you add (`public/assets`)

The build detects these files automatically. Missing files are simply not shown.

| File                                          | Where it appears                       |
| --------------------------------------------- | -------------------------------------- |
| `images/profile.webp` (or `.jpg`, `.png`)     | "Sobre mí" photo and Open Graph image  |
| `cv/john-ati-heras-cv.pdf`                    | "Descargar CV" button in the hero      |
| `certificates/<course-id>.pdf` (or image)     | "Ver certificado" button on the course |
| `projects/<project-id>.webp` (or `.jpg/.png`) | Screenshot in the project detail       |

Course ids: `n8n-automation`, `csharp-dotnet`, `angular-pro-2025`, `nodejs`, `angular-zoneless`,
`git-fundamentals`, `react`, `typescript-intro`.

Project ids: `omnichannel-contact-center`, `insurance-quote-service`, `call-quality-ai`,
`lead-qualification-agent`, `angular-microfrontends-platform`, `crm-contact-center-middleware`,
`client-onboarding-portal`, `security-admin-microfrontend`, `cms-interactive-maps`,
`requests-dashboard`, `security-requests-platform`.

Only publish client screenshots with the client's authorization. Use WebP, around 1600 px wide
for screenshots and 400 x 400 px for the profile photo.

## Updating content

Content is edited and published in the admin panel, and lives in its database. A publication is seen at once,
without GitHub or a new build:

1. `functions/[[path]].js` (Cloudflare Pages Functions) asks the panel's API for the last publication on each
   visit, by the service binding of `wrangler.toml`. The API only gives what was published.
2. When it is not what the page was built with, it goes inside the page and `src/app/live-page.ts` makes the
   page again with it, out of sight, before changing one for the other.
3. When the panel does not answer in 2.5 s, the visitor gets the page as it was built.

Photos, icons and PDFs are served from `/api/files/<name>`.

The built pages are what search engines without JavaScript and link previews read. Every deploy brings the last
publication into them (`npm run content`); to refresh them without a code change, run the workflow by hand.
A wrong shape stops the build and says where.

| File                               | Content                                                                            |
| ---------------------------------- | ---------------------------------------------------------------------------------- |
| `content/portfolio.json`           | The texts the site is built with, and what local work uses. Edit them in the panel |
| `content/files.json`               | The files that go with them                                                        |
| `src/app/data/*.data.ts`           | Filters of the projects and courses sections                                       |
| `src/app/core/icons/tech-icons.ts` | Brand icons available to the skills and sphere                                     |

Skills use `evidence: 'professional' | 'academic'`. There are no percentages or proficiency
levels on purpose. Each project has a `links` list (https only), shown as buttons in this order:

```ts
links: [
  { kind: 'repository', url: 'https://github.com/John-Ati/call-quality-ai' },
  { kind: 'repository', url: 'https://github.com/John-Ati/other-repo', label: 'Código del backend' },
  { kind: 'demo', url: 'https://demo.example.com' },
],
```

`kind` (`repository`, `demo`, `docs`) sets the icon and the default label; `label` overrides it.
To add a new kind, extend `ProjectLinkKind` in
`src/app/models/portfolio.models.ts` and `LINK_STYLES` in `project-detail.ts`.

## Project structure

```
src/app/
  core/       config (generated from .env), icons, navigation, services (SEO, scroll, motion)
  data/       the content of the build and the filters
  models/     TypeScript interfaces for the content
  shared/     reusable UI (section header, icons, 3D sphere), directives, utilities
  features/   one folder per section (navbar, hero, about, skills, projects, ...)
functions/    gives each page the last publication (Cloudflare Pages)
scripts/      generate-config.mjs (reads .env, detects assets, writes robots/sitemap/_routes), pull-content.mjs
```

## Routes

The portfolio is a single page with one clean URL per section: `/`, `/sobre-mi`, `/tecnologias`,
`/proyectos`, `/experiencia`, `/formacion`, `/cursos` and `/contacto`.

- Every route lazy loads the same page component (`loadComponent`) and opens it at its section.
- Scrolling or using the menu updates the address bar with `Location.replaceState`, without
  re-creating the page. No URL fragments (`#`) are used.
- Each route is prerendered as its own HTML file with its own title and canonical URL, and is listed
  in `sitemap.xml`.
- To add a section, add it to `NAV_ITEMS` in `src/app/core/navigation.ts` and to `SECTION_PATHS` in
  `scripts/generate-config.mjs`.

## Deploying to Cloudflare Pages

Deployment runs in GitHub Actions (`.github/workflows/deploy.yml`): every push to `main` tests,
builds and uploads `dist/portfolio/browser` to the Cloudflare Pages project `john-ati` (https://john-ati.pages.dev)
(created on the first run). Pull requests only test and build.

1. In Cloudflare, create an API token with the _Cloudflare Pages: Edit_ permission and copy
   your Account ID.
2. In GitHub, _Settings → Secrets and variables → Actions_:
   - Secrets: `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`.
   - Variables (optional, public values): `SITE_URL`, `CONTACT_EMAIL`, `PROFILE_GITHUB_URL`,
     `LINKEDIN_URL`, `CURRENT_ROLE`.
3. Run the workflow (push to `main` or _Actions → Deploy to Cloudflare Pages → Run workflow_).

### Deploy logs in the admin panel

The last step of the workflow sends one entry to the panel's **Logs** (contract: `LOGS.md` of the
panel): `Publicado`, `Falló <step>` or `Cancelado`, with the link to the run, its duration and the
commit. It is skipped on pull requests. The visits are written by the panel itself.

| Secret            | Purpose                                                                       |
| ----------------- | ----------------------------------------------------------------------------- |
| `PANEL_LOG_URL`   | Ingest address of the panel, e.g. `https://<panel>/ingest/logs`               |
| `PANEL_LOG_TOKEN` | Token of the `portafolio` service for `production`, made in Logs → Conexiones |

Both are repository **secrets**, never variables: the token must not reach the site or the logs.
While either is empty the step does nothing. A panel that is down, slow (5 s) or refuses the entry
only prints one line; the deploy is never affected. Test the script with `npm run test:scripts`.

`.node-version` selects Node 24 and `public/_headers` adds the security and cache headers.

## Deploying to Vercel

1. Push the repository to GitHub/GitLab and import it in Vercel.
2. `vercel.json` already sets the build command and the output directory
   (`dist/portfolio/browser`) plus security and cache headers.
3. In _Project Settings → Environment Variables_ add the same variables as in `.env`
   (`SITE_URL` must be the final Vercel or custom domain URL).
4. Deploy. Every push to the main branch redeploys the site.

Any static host works as well: upload the contents of `dist/portfolio/browser`. There the site shows what it was
built with: publications need a new deploy.

## Accessibility and performance notes

- Skip link, keyboard-navigable tabs (arrow keys, Home, End), focus styles, ARIA labels.
- `prefers-reduced-motion` stops the typing effect, the sphere auto-rotation and transitions.
- The 3D sphere is a dependency-free canvas that pauses when off-screen or in a hidden tab.
- Every section is prerendered (good for SEO); below-the-fold JavaScript hydrates on viewport.
- Dark theme by default, with a light / system toggle saved in `localStorage` and applied before first paint.
  Colors live in CSS custom properties in `src/styles.scss` (`:root` dark, `[data-theme="light"]`).
- Fonts are self-hosted (`@fontsource`: Plus Jakarta Sans, JetBrains Mono, OFL); brand icons come
  from Simple Icons (CC0).
