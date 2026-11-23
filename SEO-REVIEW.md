# Published release — 23 November 2026

Release commit: f272571681d9e61c67f55c2ebb1ac549dc0cfe61. Owner explicitly authorised commit, push and deployment. Pushed to main. Authenticated GitHub Pages API reported this exact commit built successfully at 2026-11-23T07:57:59Z. Pages publishes the repository root with HTTPS enforced.

Live acceptance checks passed on https://www.yogeshmistry.com/: homepage/services/privacy HTTP 200; expected titles, final canonicals, static content, parsed JSON-LD and approved identity; seven catalogue cards; new JS/CSS bytes match the local release; sitemap returns all three canonical URLs; Cloudflare-managed robots includes the sitemap declaration. Root and nested missing URLs return 404 with the distinct noindex error body and root-relative CSS. HTTP/apex and slashless service/privacy links reach the correct HTTPS www destinations. Six PDFs and two image destinations returned 200.

Browser: live homepage and navigation to catalogue observed, native scope disclosure opened, seven services displayed, no console errors/warnings observed. A 390px DOM check reported no horizontal overflow; its screenshot rendering was inconclusive, so it is not treated as a comprehensive mobile visual audit. Desktop screenshot saved locally. No form submission or WhatsApp message; existing destination links preserved. No account/CDN policy changes.

Search Console ownership/submission/indexing and search rankings remain unverified. Effective robots includes Cloudflare policy; this verifies the response and sitemap only, not actual access by every crawler. Existing dependency advisories and prior analytics/privacy review limitation remain. Recovery: revert release f272571 through normal Git flow, rebuild/redeploy if needed, then check pages, assets, enquiries, statuses and redirects. Subsequent verification-doc commit does not change generated site artifacts.

Earlier proposal/session records follow for traceability; their statements that publication is pending are superseded by this release record.

# Approved identity — 22 November 2026

The owner chose **Yogesh Mistry MBCS** with **AI & Automation Services** as descriptor. This supersedes the .ai brand proposal recorded below. Source, website schema, page heads, social metadata and generated HTML now use that choice. All website addresses remain on www.yogeshmistry.com.

The complete ../mockup is regenerated from the actual build. Homepage and catalogue retain every baseline className expression, including orange accent styling. Hero headline, artwork, sections, seven services, scope and prices remain. The services introduction no longer repeats the name twice.

Validation after this change: production build/TypeScript, lint and five SEO tests passed. Tests verify the chosen identity and exclude .ai from generated HTML. Naming edit is low risk; overall rendering/release risk and recovery are recorded below. No commit or publication. Historical brand proposal follows for traceability; its naming is superseded.

# yogeshmistry.ai brand and search discoverability — 22 November 2026

## Status and baseline

Local proposal in website-current, based on freshly cloned 635a6909ca77685ac0868dd9aaf483914c526bd4. No commit, push, deployment, account changes, form submission or WhatsApp message. The earlier website folder and its uncommitted October proposal are preserved unchanged. This checkout retains the newer seven-service catalogue and patched Vite 7.3.8.

The owner has confirmed yogeshmistry.ai as the desired brand label and does not own that domain. yogeshmistry.com remains the website. No .ai URL, redirect, email address, social profile or domain ownership claim was invented. Using a domain-shaped label can prompt visitors to type it, so publish the actual .com website clearly on profiles.

## Purpose and approach

Help people and crawlers associate the brand, Yogesh Mistry and the existing AI/automation services. Titles and social metadata now describe that relationship; homepage introduction names it explicitly. The catalogue H1 says AI & Automation Services and retains seven approved services, prices, exclusions and enquiry routes. The current hero headline and visual system remain.

The rendering work reconciles the earlier proposal with the current catalogue instead of overwriting newer work. Vite builds browser assets, then compiles the existing render-services entry. A unified build-pages script generates homepage, services, privacy and 404 HTML. Home/privacy retain browser hydration; services and 404 need no executable JavaScript. Initial reveal content is visible, avoiding hidden static HTML. Privacy now uses its final trailing-slash canonical. Real 404 output has no homepage canonical and is marked noindex.

## Significant files

- src/data/cv.ts: brandName added; professional name and credentials retained.
- src/pages/StudioCV.tsx: brand label and service wording; original hero headline, portfolio, enquiry panel and artwork retained; initial reveal hiding removed.
- src/pages/ServicesPricing.tsx: brand label, descriptive H1 and introduction; catalogue prices/scopes unchanged.
- src/render-services.tsx: extends the existing server-render entry with homepage/privacy rendering and shared data exports.
- scripts/build-pages.mjs: owns four route heads/bodies and JSON-LD; replaces old build-services/build-privacy scripts.
- src/main.tsx: hydrates generated content; src/App.tsx accepts direct index.html aliases; PrivacyNotice removes the conflicting client canonical rewrite.
- index.html template, vite.config.ts and package scripts: metadata template, root-relative assets, unified build and test command.
- public/robots.txt and public/sitemap.xml: sitemap declaration, source-folder crawl exclusion, all three canonical public pages.
- scripts/seo.test.mjs: five generated-output regression checks.
- root deployment HTML, crawl files and new hashed assets: copied exactly from dist. Prior assets retained for cached pages.
- READMEs, Decisions.md and Handover.md: flow, maintenance and release state.

## Structured data decisions

WebSite uses yogeshmistry.ai as its name and the .com URL. Person remains Yogesh Mistry, an AI Generalist, linked to existing verified-by-source profile URLs. Seven Service nodes reuse the current catalogue summary and exclusions; fixed prices use price while “From” prices use minPrice with their visible qualification. Service provider is the Person. Seven CreativeWork nodes reuse portfolio descriptions and delivery-stage labels. The BCS pin is not used as a portrait. No separate incorporated business, local office, review/rating or unsupported achievement is asserted. No new phone, price or service area was invented.

## Validation

- npm ci --ignore-scripts passed on the current lockfile. No dependency or lockfile changes; 16 existing advisories remain (11 high, 4 moderate, 1 low). Existing Browserslist age warning remains.
- npm run build passed TypeScript, browser Vite build and server-render Vite build.
- npm run lint passed.
- npm test: five checks passed for visible brand/portfolio/catalogue content; page-specific heads and canonical host; schema graph/provider/qualified prices; all local links/assets/fragments; static catalogue, crawl files and existing form/WhatsApp destinations.
- First test run found React comment separators in a string assertion; corrected the assertion to compare text with those separators removed, then all passed.
- In-app browser: homepage and service catalogue inspected; seven service cards observed. Privacy /privacy/index.html renders correctly after hydration. No console warnings/errors observed on homepage/privacy. Services mobile at 390px has no horizontal overflow. Desktop/mobile service screenshots inspected; desktop saved as /private/tmp/yogeshmistry-brand-preview.jpg.
- Deployment copy comparison and git diff whitespace check completed. Current service data, enquiry URL mappings, security policy, CNAME and package lock preserved.

## Evidence limits and next steps

Direct live HTTP checks on 22 November returned 200 for homepage and sitemap; remote HEAD was 635a690. Search tool surfaced the website for an AI/automation query but used cached content. This does not establish a Google ranking or Search Console indexing status. The October missing-sitemap finding is superseded by the current live response.

No Search Console access, verified Google rankings, conversion baseline, authenticated Pages/CDN settings, external schema validator, crawler-log proof or full accessibility audit. A CDN can override robots and bot access. A local preview cannot prove deployed HTTP 404 status; verify nested missing URLs, body and assets on Pages after approved publication. No domain purchase or external profile changes performed.

The next release step is owner review and approval, then commit/push with live verification of homepage/services/privacy, robots/sitemap/404 and custom-domain redirects. Check Search Console property ownership, sitemap and URL inspection after publication. Ranking and answer-engine citation cannot be guaranteed. Track branded queries and specific service queries separately: AI automation services for small businesses, workflow automation, AI adoption support, and current named offers. Measure enquiries and booked work alongside impressions/clicks. These are proposed targets, not measured search-volume findings.

## Risk, rollback and maintenance

Medium overall risk because static rendering, hydration and metadata generation change. Potential regressions: content/hydration disagreement, route alias mismatch, malformed heads/schema, nested asset paths or enquiry navigation. Five output checks and browser inspection reduce that risk.

Restore point is the current base 635a690. Before commit, keep this isolated folder separate and preserve later edits before discarding selected changes. After an approved release, revert its eventual commit through the normal process rather than resetting shared history, rebuild/copy/deploy, then check home, catalogue, privacy, enquiry links and CNAME/redirects. The older October folder is historical staging, not the rollback source for the current seven-service catalogue.

Maintain brandName in cv.ts and service scope/prices in services.ts; rebuild after changes. New routes need generated metadata, sitemap and test updates. Keep actual .com addresses distinct from the brand label. Do not run the deleted legacy page builders. No new architecture/flow documentation hierarchy was introduced; the existing governance documents and this review hold the flow and recovery evidence.
