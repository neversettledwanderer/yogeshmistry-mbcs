# yogeshmistry.com

Portfolio-led consulting website for **Yogesh Mistry MBCS**, an AI Generalist and Automation Consultant in London.

The site keeps the portfolio as its proof layer while helping prospective clients understand:

- the business problems Yogesh can help investigate;
- seven services grouped into three tiers, with prices and scope at /services/;
- which systems are live, in development, or research;
- how to start a relevant conversation.

## Stack

- React 19 and TypeScript
- Vite
- Tailwind CSS
- Framer Motion
- GitHub Pages

## Local development

Install dependencies from a clean checkout:

```bash
npm install
npm run dev
```

## Quality checks

```bash
npm run build
npm run lint
```

The HTML contains an enforcing CSP meta policy. Production must also return CSP
and HSTS as HTTP response headers; see [`SECURITY.md`](SECURITY.md) for the
required values, current GitHub Pages limitation, rollout cautions, and
verification commands.

The source archive originally included design-exploration pages and generated UI components that are not part of the production page. The TypeScript build and lint command cover the production pages and their supporting code.

## Content architecture

Core profile, project, problem, credential, and pipeline content lives in:

```text
src/data/cv.ts
```

The production page and its information architecture live in:

```text
src/pages/StudioCV.tsx
```

Service tier summaries and the full catalogue share `src/data/services.ts`.

## Project portfolio documents

Project cards use the central `projectDocumentHrefs` map in `src/pages/StudioCV.tsx`.
When a project has a mapped PDF, its card opens the document in a new tab. Projects
without a mapped document retain the email fallback.

Source PDFs are stored in:

```text
public/assets/
```

The production build copies them into the deployed root `assets/` directory.

## Deployment

Build the source project:

```bash
npm run build
```

GitHub Pages serves the repository root. Copy the generated deployment files into the parent repository:

```text
dist/index.html       → ../index.html and ../404.html
dist/assets/          → ../assets/
dist/services/        → ../services/
dist/sitemap.xml      → ../sitemap.xml
dist/hero-abstract.png
dist/mbcs-pin.jpg
dist/CNAME
```

Review the generated page locally before committing or publishing.

## Positioning principles

- Portfolio-led, not aggressively sales-led.
- Buyer problems before tools.
- Offers expressed as clear starting points, not unsupported promises.
- Live systems, prototypes, and research labelled separately.
- No invented clients, testimonials, or outcomes.
- Essential hero content remains visible without an entrance-animation delay.

## Privacy Notice

`src/pages/PrivacyNotice.tsx` contains the notice. The app serves it at `/privacy` and `/privacy/`; the build also creates `dist/privacy/index.html` for direct GitHub Pages access. Copy `dist/privacy/` to repository-root `privacy/` alongside the usual deployment files. The homepage footer links to the notice. Privacy requests use `privacy@yogeshmistry.com` (iCloud Mail, forwarded to Gmail). Review the notice whenever providers, collection or retention practices change.


## 22 November 2026 — Brand and discoverability proposal

The approved identity is **Yogesh Mistry MBCS**, with **AI & Automation Services** as descriptor. Website URLs use `www.yogeshmistry.com`. The earlier .ai branding proposal is superseded.

From `yogeshmistry-website-source/`, run `npm ci`, `npm run build`, `npm test` and `npm run lint`. `scripts/build-pages.mjs` now generates homepage, services, privacy and a distinct 404 using the existing Vite server-render bundle. It replaces the separate privacy/services generators. Copy each corresponding dist HTML file to the repository root, including `dist/services/` and `dist/privacy/`, plus robots.txt, sitemap.xml and generated assets. Never overwrite 404.html with the homepage.

Brand data lives in `src/data/cv.ts`; approved service prices, scope and qualifiers remain in `src/data/services.ts`. Schema uses those same data sources. See the repository-root `SEO-REVIEW.md` for validation, outstanding release checks and rollback. Published on 23 November 2026 after owner approval. See SEO-REVIEW.md for deployment verification and remaining Search Console work.
