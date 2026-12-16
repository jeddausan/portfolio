# Jed Dausan — Portfolio

Personal portfolio of **Jed Dausan**, Warehouse Operations & IT Systems Specialist, Software Developer and Digital Innovator.

**Live site:** https://jeddausan.github.io/portfolio/

Built with React, TypeScript, Vite, Tailwind CSS and Framer Motion. It deploys automatically to GitHub Pages on every push to `main`.

---

## Features

- Responsive layout from small phones to large desktops, with a mobile hamburger menu
- Light and dark themes that follow the system setting and remember the visitor's choice
- Sections: Hero, About (with a professional-journey timeline), Expertise, Projects, Experience, Technology Stack, Approach and Contact
- Project filtering by category, plus a separate page for each project (`/projects/<slug>`)
- Contact form with validation, a honeypot field, a minimum-fill-time check and a link limit for spam protection
- Smooth scrolling and section animations, which respect the "reduce motion" setting
- SEO: unique title and description per page, canonical URLs, Open Graph and Twitter tags, JSON-LD `Person` data, `sitemap.xml` and `robots.txt`
- Custom favicon and app icons, an Open Graph image, a custom 404 page, loading states and an error boundary
- Accessibility: semantic landmarks, a skip link, visible focus states, labelled controls, and `aria-pressed`/`aria-expanded` on toggles
- Performance: sections below the fold are code-split, the Inter font is self-hosted, and images are lazy-loaded

## Editing your content

All content lives in **`src/content/`**. You don't need to touch any component.

| File | What it controls |
| --- | --- |
| `profile.ts` | Name, titles, hero text, availability badge, bio, focus areas, photo, **email, resume, social links** |
| `projects.ts` | Projects: add, edit, reorder, or hide with `hidden: true` |
| `experience.ts` | Work history and the About-section journey milestones |
| `skills.ts` | Expertise cards, technology stack and the "My approach" steps |
| `site.ts` | Site URL, form endpoint, default SEO text, navigation |

Content rules built into the site:

- Anything set to `null` (email, resume, LinkedIn, photo) is hidden. Nothing is invented.
- When no resume is configured, the "Download Resume" buttons change to **Request Resume**, which opens the contact form with a pre-filled message.
- Experience entries and milestones marked `placeholder: true` show a "Details to be added" or "Date TBA" tag. Remove the flag once the entry has real information.
- Employer projects (EMS, EMS Web, PDA) use generated abstract visuals. **Don't add screenshots of confidential company systems or data.**

### Adding images

- Project screenshots: put them in `public/images/projects/` and list them in the project's `images` array, for example `images: ['images/projects/bumpbites-1.webp']`. WebP at about 1600px wide is a good size.
- Portrait: save it as `public/images/portrait.webp` and set `photo: 'images/portrait.webp'` in `profile.ts`.
- Resume: save it as `public/resume/Jed-Dausan-Resume.pdf` and set `resume: 'resume/Jed-Dausan-Resume.pdf'` in `profile.ts`.

## Local development

Requires **Node.js 22.18 or newer**.

```bash
npm install
cp .env.example .env.local   # optional
npm run dev                  # http://localhost:5173
```

| Command | Purpose |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Type-check, build to `dist/`, then generate project pages, 404 page, sitemap and robots |
| `npm run build:pages` | Same as `build`, using the `/portfolio/` base path that GitHub Pages needs |
| `npm run preview` | Serve the production build |
| `npm test` | Unit and component tests (Vitest + Testing Library) |
| `npm run lint` | ESLint |

## Environment configuration

These are **public build-time values**: they end up in the browser bundle, so never put secrets here.

| Variable | Where to set it | Purpose |
| --- | --- | --- |
| `VITE_SITE_URL` | GitHub → Settings → Secrets and variables → Actions → **Variables** → `SITE_URL` | Public site address for canonical, OG and sitemap URLs. Defaults to `https://jeddausan.github.io/portfolio`. |
| `VITE_FORM_ENDPOINT` | Same place, as a variable named `FORM_ENDPOINT` | Form service URL for the contact form |
| `BASE_PATH` | Set by the workflow | `/portfolio/` on GitHub Pages, `/` on a custom domain |

### Connecting the contact form

GitHub Pages only serves static files, so the form posts to a form service.

1. Create a free form at [formspree.io](https://formspree.io) and copy its endpoint (`https://formspree.io/f/xxxxxxx`).
2. In GitHub, add a repository **variable** named `FORM_ENDPOINT` with that URL.
3. Re-run the deploy workflow, or push any change.

Until this is done, the form validates input but shows a clear "not connected yet" message. It never shows a fake success. If an email is set in `profile.ts`, that message also offers a pre-filled email link.

## Deployment (GitHub Pages)

`.github/workflows/deploy-pages.yml` runs lint, tests and the build, then publishes `dist/` to GitHub Pages **on every push to `main`**.

**One-time setup:** GitHub → repository **Settings → Pages → Build and deployment → Source: GitHub Actions**.

GitHub Pages has no server rewrites. To make up for that, the build writes a real `index.html` for each project page, so direct links and refreshes work, and a `404.html` for everything else.

### Custom domain (optional)

1. Add the domain under Settings → Pages.
2. Set the `SITE_URL` variable to `https://your-domain`.
3. In the workflow, change `BASE_PATH` to `/`.

### Vercel (optional alternative)

`vercel.json` is included, with a SPA rewrite, real security headers and long-term caching for assets. To use it, import the repository at vercel.com/new. Vercel detects Vite and serves the site from `/`.

## Security notes

- There is no admin panel and no database. Content is versioned in Git, so there's nothing to log into or attack.
- No secrets are in the repository or the bundle. `.env*` files are ignored apart from `.env.example`.
- The production HTML includes a Content-Security-Policy and Referrer-Policy as `<meta>` tags. **GitHub Pages can't set HTTP response headers**, so headers like HSTS, `X-Frame-Options` and `X-Content-Type-Options` only apply if the site is served from Vercel, which uses `vercel.json`.
- External links use `rel="noopener noreferrer"`.

## SEO notes

- Search engines only read `robots.txt` at a domain's root, so on `jeddausan.github.io/portfolio` they won't see the bundled one. Submit `https://jeddausan.github.io/portfolio/sitemap.xml` directly in [Google Search Console](https://search.google.com/search-console). On a custom domain, the bundled `robots.txt` works automatically.

## Project structure

```
src/
  content/      ← edit these to update the site
  sections/     page sections (Hero, About, Projects, …)
  pages/        Home, ProjectDetail, NotFound
  components/   shared UI (Navbar, Footer, ProjectArt, …)
  lib/          theme, SEO, contact-form logic, helpers
  test/         Vitest tests
public/         icons, OG image, manifest, static files
scripts/postbuild.mjs   per-project pages, 404, sitemap, robots
```

## License

© Jed Dausan. All rights reserved. The source code is public for reference. Please don't reuse the personal content.
