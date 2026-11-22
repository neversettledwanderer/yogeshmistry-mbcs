# Changelog

All notable changes to this website are documented in this file.

## 2026-11-22

### Security

- Updated the local build/development environment from locked Vite 7.3.0 to 7.3.8, addressing GHSA-p4f5-76q4-ffq7 (network-exposed development-server remote code execution).
- Raised the declared development dependency from ^7.2.4 to ^7.3.8 and refreshed its npm lockfile entry. No other locked package versions changed.

### Validation and release status

- Clean npm installation, production build (including TypeScript and static services/privacy generation), and lint passed on Node 22.18.0 / npm 10.9.3.
- Loopback-only development and preview servers returned HTTP 200 HTML for /, /services/ and /privacy/. These were request checks, not visual browser checks.
- npm audit reported no Vite finding and zero critical findings; 16 other package findings remain (11 high, 4 moderate, 1 low).
- Aikido sign-in succeeded, but issue retrieval is disabled by workspace MCP permissions; Aikido closure remains unverified.
- Owner authorised commit, push and GitHub Pages deployment on 22 November 2026. Deployment outcome is checked after this commit; no production configuration change.

## 2026-08-28

### Added

- Added evidence-led portfolio PDFs for Lustre, OMS Core, and the Notion × ClickUp integration.

### Changed

- Replaced the email fallback on those three project cards with direct PDF links that open in a new tab.
- Published the new documents through the website's existing project-to-document mapping and public assets convention.

### Preserved

- Kept email fallbacks for projects that do not yet have a mapped portfolio document.

## 2026-08-27

### Changed

- Replaced the six primary service and contact email CTAs with contextual, prefilled Google Form links.
- Centralised the enquiry-form destinations so future intake or CRM migrations can be made in one place.
- Added accessible new-tab behaviour to the enquiry links.
- Reframed the footer CTA around practical AI adoption, training, useful use cases, and safe team use.

### Preserved

- Kept the general contact email address and four project-specific portfolio email links unchanged.
