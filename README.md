# John Gerson Ati Heras — Portfolio

Professional portfolio built with **Angular 22** (standalone components, signals, zoneless,
static prerendering with incremental hydration), TypeScript in strict mode and SCSS.

- Terminal-inspired design system with dark and light themes; every component and visual was
  written for this project.
- Content comes only from the verified CV. Client source code is private, so projects show an
  architecture flow instead of screenshots unless you add authorized images.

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

## Configuration (`.env`)

Every value is **public**: it ends up in the website. Never put passwords or API keys here.

| Variable          | Purpose                                                        |
| ----------------- | -------------------------------------------------------------- |
| `SITE_URL`        | Final https URL. Enables canonical link, Open Graph URL, sitemap |
| `CONTACT_EMAIL`   | Contact email (mailto link and copy button)                    |
| `GITHUB_URL`      | GitHub profile (https)                                         |
| `LINKEDIN_URL`    | LinkedIn profile (https)                                       |
| `VIAMATICA_ROLE`  | Current position title (must match the employment certificate) |
| `VIAMATICA_START` | Start date of the current position, e.g. `Junio 2023`          |

Empty or invalid values hide the related link instead of showing a broken one. The build prints
a warning for each one.

## Files you add (`public/assets`)

The build detects these files automatically. Missing files are simply not shown.

| File                                          | Where it appears                      |
| --------------------------------------------- | ------------------------------------- |
| `images/profile.webp` (or `.jpg`, `.png`)     | "Sobre mí" photo and Open Graph image |
| `cv/john-ati-heras-cv.pdf`                    | "Descargar CV" button in the hero     |
| `certificates/<course-id>.pdf` (or image)     | "Ver certificado" button on the course |
| `projects/<project-id>.webp` (or `.jpg/.png`) | Screenshot in the project detail      |

Course ids: `n8n-automation`, `csharp-dotnet`, `angular-pro-2025`, `nodejs`, `angular-zoneless`,
`git-fundamentals`, `react`, `typescript-intro`.

Project ids: `contact-center-api`, `asurito-smart-sales`, `surone-quality-ai`,
`asurito-lead-agent`, `neocore-microfrontends`, `zoho-genesys-integration`, `onboarding-forms`,
`sellout`, `vui`, `rsa`, `promarisco`.

Only publish client screenshots with the client's authorization. Use WebP, around 1600 px wide
for screenshots and 400 x 400 px for the profile photo.

## Updating content

Content is separated from the components. Edit these files and rebuild:

| File                                | Content                                         |
| ----------------------------------- | ----------------------------------------------- |
| `src/app/data/profile.data.ts`      | Name, headline, "Sobre mí" text, pillars        |
| `src/app/data/skills.data.ts`       | Technologies by category and their evidence     |
| `src/app/data/projects.data.ts`     | Projects, filters, links                        |
| `src/app/data/career.data.ts`       | Experience, education and courses               |
| `src/app/core/icons/tech-icons.ts`  | Brand icons available to the skills and sphere  |

Skills use `evidence: 'professional' | 'academic'`. There are no percentages or proficiency
levels on purpose. To add a public project, fill `repoUrl` and/or `demoUrl` (https only).

## Project structure

```
src/app/
  core/       config (generated from .env), icons, navigation, services (SEO, scroll, motion)
  data/       portfolio content
  models/     TypeScript interfaces for the content
  shared/     reusable UI (section header, icons, 3D sphere), directives, utilities
  features/   one folder per section (navbar, hero, about, skills, projects, ...)
scripts/      generate-config.mjs (reads .env, detects assets, writes robots/sitemap)
```

## Deploying to Vercel

1. Push the repository to GitHub/GitLab and import it in Vercel.
2. `vercel.json` already sets the build command and the output directory
   (`dist/portfolio/browser`) plus security and cache headers.
3. In _Project Settings → Environment Variables_ add the same variables as in `.env`
   (`SITE_URL` must be the final Vercel or custom domain URL).
4. Deploy. Every push to the main branch redeploys the site.

Any static host works as well: upload the contents of `dist/portfolio/browser`.

## Accessibility and performance notes

- Skip link, keyboard-navigable tabs (arrow keys, Home, End), focus styles, ARIA labels.
- `prefers-reduced-motion` stops the typing effect, the sphere auto-rotation and transitions.
- The 3D sphere is a dependency-free canvas that pauses when off-screen or in a hidden tab.
- Every section is prerendered (good for SEO); below-the-fold JavaScript hydrates on viewport.
- Light / dark / system theme toggle, saved in `localStorage` and applied before first paint.
  Colors live in CSS custom properties in `src/styles.scss` (`:root` dark, `[data-theme="light"]`).
- Fonts are self-hosted (`@fontsource`: Plus Jakarta Sans, JetBrains Mono, OFL); brand icons come
  from Simple Icons (CC0).
