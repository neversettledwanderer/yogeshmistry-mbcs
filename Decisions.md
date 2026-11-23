# Decisions

Model: not available
Date: 20 October 2026
Task: Privacy Notice publication
Decision: Reuse React/Tailwind and select the privacy page by pathname; emit a physical privacy/index.html for GitHub Pages. No routing dependency.
Reason: Existing app has one page and root-deployed assets; a dedicated directory prevents direct privacy links relying on an HTTP 404 fallback.
Alternatives: A router would add unnecessary dependency; 404-only routing would return the wrong status.
Trade-off: Full navigation between homepage and notice; appropriate for two static pages.

Decision: Use owner-confirmed privacy@yogeshmistry.com and disclose iCloud-to-Gmail forwarding, Google/Notion enquiry processing and Meta AI access. Use retention criteria rather than invent a fixed period. Link provider privacy/transfer information without claiming account-specific legal verification.
Reason: Owner supplied mailbox readiness and Meta involvement; workflow records verify Google/Notion. Unverified contractual safeguards must not be asserted as audited.

## 6 November 2026 · Services catalogue alignment

Model: not available
Task: Implement the approved service-led navigation and catalogue while retaining the original site.
Decision: Build on 67a1a77 in an isolated copy. Keep the original homepage layout and use the existing dark panel for the three tiers. Publish the seven service cards as physical static HTML at /services/ using the existing React and Vite stack.
Reason: Direct GitHub Pages entry and readable scope without client scripts, while leaving the separate SEO patch available for its own review.
Alternatives and trade-off: A client-only route would depend on the Pages fallback and JavaScript. Merging the older SEO patch would couple this approval to unrelated homepage and 404 changes. Sitemap and route generation will need reconciliation if that patch is integrated later.

Decision: Use the confirmed public form link and share the WhatsApp and privacy choices on both pages.
Reason: The public form lists all seven services. Earlier prefill values were not confirmed against current options.
Trade-off: The visitor chooses the service and website source in the form. Keep legacy URL definitions available and coordinate any future attribution changes with the intake owner.

## 2026-11-22 · Vite development-environment security update

Model: not available
Task: Remediate the critical Vite alert without unrelated dependency changes.
Decision: Set Vite to ^7.3.8 and lock 7.3.8 in an isolated checkout based on cfd6dc337bf6d96a04fdbb7036a786f5a7b37e13.
Reason: 7.3.8 is the first patched 7.x release for GHSA-p4f5-76q4-ffq7. Keeping the existing major version minimises compatibility risk and prevents fresh resolution of earlier vulnerable 7.x releases.
Alternatives: A Vite 8 migration or broad npm audit fix would expand scope. A lockfile-only update would leave an unnecessarily vulnerable declared minimum.
Trade-offs: Other dependency advisories remain. Runtime CLI overrides and tunnels are not audited; keep development servers private. GitHub Pages serves static output, not Vite's development server.
Risk: Low; build and development tooling could regress. Recovery: restore package.json and package-lock.json from the base revision and run npm ci, build and lint. Restoring the old version reintroduces the vulnerability; use only for diagnosis with private development servers.

## 2026-11-22 · yogeshmistry.ai brand and discoverability

Model: not available as a verified exact identifier.
Task: Associate the owner's chosen brand with existing AI/automation services and the .com website.
Decision: Use yogeshmistry.ai as a visible brand and WebSite name, while retaining www.yogeshmistry.com as canonical, CNAME and every site URL. Owner does not own the .ai domain. Keep Yogesh Mistry as Person/provider and approved seven-service data unchanged. Extend the existing rendering entry to generate all public pages, with static service catalogue and home/privacy hydration.
Reason: Current remote has newer services and Vite fixes than the uncommitted October copy. A fresh isolated checkout prevents overwriting that work. Shared catalogue data prevents price/scope drift.
Alternatives: Purchasing/migrating domains was not requested; using the stale checkout would regress current work; a new rendering framework/dependency is unnecessary.
Trade-offs: Brand-shaped domain may be typed by visitors; always show .com as website. Initial scroll reveals no longer hide static content. Medium rendering/build risk; validation, known limits and recovery to baseline 635a690 are in SEO-REVIEW.md. No publishing authorised for this proposal.

## 2026-11-22 · Approved professional name

Model: not available as a verified exact identifier.
Task: Apply the owner's accepted naming recommendation while preserving layout.
Decision: Use Yogesh Mistry MBCS as the primary displayed identity and AI & Automation Services as descriptor. Keep all website URLs on yogeshmistry.com. The earlier yogeshmistry.ai proposal is superseded; the .ai domain is not owned. Optional use of an existing social handle does not change the website identity.
Reason: The owner explicitly accepted this recommendation and requested the relevant changes. MBCS stays attached to the person's name. Existing design and seven-service catalogue remain.
Alternatives: The .ai brand and combined .ai MBCS name were considered and declined in favour of professional-name continuity.
Trade-offs/validation: Service wording still communicates relevance without a domain-shaped brand. All original layout class expressions retained; production build, lint and five SEO tests passed. Full mockup regenerated from the actual build. Publication still requires the previously requested review/approval.

## 2026-11-23 · Publication approval

Model: not available as a verified exact identifier.
Task: Publish the reviewed professional-name and SEO update.
Decision: Commit the current source and matching root artifacts to main, using the verified existing GitHub Pages publishing setup. No hosting migration or DNS change.
Reason: Owner explicitly authorised commit, push and deployment after mockup review. Production checks passed against current remote base 635a690.
Trade-off: GitHub build success alone is insufficient; verify real custom-domain pages, assets, redirects, robots and 404 after release. Recovery uses a targeted revert of the release commit and live regression checks.
