# Impilo Website Change Request – Implementation Matrix

This matrix captures how the current codebase aligns with the approved change request (sections 4.1–4.7 plus cross-cutting requirements). It highlights what is already delivered, what remains, and serves as a live checklist for rollout.

| CR Section | Description | Current Implementation (files/examples) | Status | Remaining Gap |
| --- | --- | --- | --- | --- |
| 4.1 Ecosystem App Catalogue & Status | Single hub listing all Impilo ecosystem apps with per-app pages and “What’s New” feed. | `src/pages/Ecosystem.jsx`, `src/pages/AppDetails.jsx`, `src/components/AppCard.jsx`, `src/data/apps.js` deliver searchable catalogue, status legend, and deep-dive profiles with updates feed + deployment metrics. | Done | Future enhancement: swap static dataset for CMS-backed content + editor workflow (tracked separately). |
| 4.2 CoP Join Pathway | Enforced flow: Sign-up → Rules → Fundo onboarding → approvals → role-based access. | `src/pages/CommunityOfPractiseSignUp.jsx`, admin submissions list, `src/components/cop/AccessLinks.jsx`. | Partial | Missing rules acceptance checkpoint, Fundo LMS enrollment + webhook verification, approval queue/audit log, SSO/OIDC, and conditional unlock of repo/sandbox links. |
| 4.3 “Where to Contribute” Hub & Member Directory | Contribution area landing, templates, member directory with opt-in profiles & contribution signals. | Only CTAs referencing future hub (`AccessLinks.jsx`, `/community#contribute`). | Not started | Need CMS type for contribution areas, frontend hub, opt-in directory models, moderation tools, telemetry ingestion, “forget me” flows. |
| 4.4 News/Updates | CMS-backed news items with draft→review→publish, tags, homepage highlights, per-app feeds. | `src/pages/NewsUpdates.jsx`, admin News editor, Prisma schema supports tags/attachments/status. | Partial | Frontend still consumes static array; need CMS/API integration, per-app filtered feeds, homepage highlight slots, and workflow UI hooks. |
| 4.5 Publications Library | Metadata-rich publication entries with filters/search, visibility, related blocks. | Public page (`src/pages/Publications.jsx`), backend Prisma model & routes (`server/routes/publications.js`), admin UI. | Partial | Public page doesn’t call API/search; missing filters, visibility rules, and cross-links (e.g., related publications on app pages). |
| 4.6 Features & Technology Page | Non-marketing explanation of features and technology stack with diagrams and cross-links. | `src/pages/FeaturesTechnology.jsx` (complete responsive page). | Done | Optional enhancements: diagrams, dynamic links to apps/news/publications once CMS data available. |
| 4.7 Homepage CTA & IA Routing | Single “Join the Impilo Community” CTA routing to CoP page; no operational forms on homepage. | `src/pages/HomePage.jsx` CTA linking to `/community#join`; nav routes already point to CoP page. | Done | Ensure future homepage edits maintain single-CTA rule; consider optional banners on app pages linking to CoP #contribute. |
| Identity & Access | SSO/OIDC, role/group mapping across Website ↔ LMS ↔ repos; approval tickets with audit log. | Admin JWT auth only. | Not started | Integrate OIDC provider, sync groups/roles, build approval queue UI, log decisions. |
| LMS Signals | Auto-enroll users into Impilo Fundo onboarding course, capture completion state via webhook. | Not implemented. | Not started | Need LMS integration service, completion webhooks, UI indicators, and gating logic tied to approvals. |
| Contribution Signals | Aggregation of repo/test activity (PRs, issues, tests, translations, workshops) for directory display. | No telemetry pipeline. | Not started | Nightly/background job to ingest metrics, store summaries, expose to directory UI. |
| Analytics Events | Track `cop_cta_clicked`, `cop_join_started`, `cop_rules_accepted`, `cop_onboarding_completed`, etc. | Google Analytics only (implicit). | Not started | Instrument frontend/backend events, document schema, connect to analytics stack. |

## Supporting Notes

- **Delivered items that can be removed from CR scope:** public Ecosystem, News, Publications, Features & Technology pages; homepage CTA routing; admin/backend foundations for submissions and publications.
- **High-priority backlog:** CMS integration for content types, CoP orchestration (rules, LMS, approvals), Contribution Hub & Directory, identity/analytics plumbing.
- **Risks & mitigations:** privacy/consent for directory data, access misconfiguration, IA churn. Mitigate via opt-in controls, least-privilege defaults, enforced onboarding + approvals, staged rollout with UAT, clear comms, and audit logging.
- **Timeline alignment:** follow the CR’s phased plan (Week 1–2 IA/schema, Weeks 2–4 CoP flow, Weeks 3–5 hubs/pages, Weeks 4–5 signals/links, Week 5–6 QA/privacy, Week 6 launch & comms).

Keep this document updated as work progresses so stakeholders can see which requirements remain open before declaring the change request fully delivered.

