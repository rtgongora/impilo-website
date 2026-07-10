# Impilo public website → public gateway (vNext handoff) — refactor report

**Branch:** `public-gateway-vnext-handoff`
**Recovered from:** `katsandet@197.221.242.150:/home/katsandet/apps/impilo-website` (git tip `0e6f146 Add google formmm`)
**Stack (unchanged):** Vite 5 · React 18 · React Router 7 · TailwindCSS 3 · framer-motion · lucide-react

## Mission

Recover the old Impilo public website and refactor it into the new public gateway for
`impilo.mohcc.gov.zw` — a calm, plain-language, mobile-first front door that explains, orients,
documents and supports, while **handing every operational/service-delivery journey off to vNext**.
The public should only need to know one address: `impilo.mohcc.gov.zw`.

## Recovery notes

- Pulled the git bundle + a **code-only tarball** (55 tracked files, ~2.6M) and an **assets tarball**
  (images/docs, ~35M) separately — the working tree is 52M (≈30M of it large hero PNGs), so splitting
  let the refactor start immediately on the small code set. The 4.9G `/var/www` webroot archive was
  **not** processed (per instruction).
- Git history preserved: the full-history `.bundle` remains on the server; `RECOVERED-GITLOG.txt`
  captures the recovered commit log. A fresh local git was initialised for the working branch.

## Files changed

| File | Change |
|---|---|
| `src/config/links.js` | **New.** Central vNext handoff config: `vnextLogin` / `vnextWork` / `vnextCare` from `import.meta.env` (VITE_VNEXT_*_URL) with `impilo.mohcc.gov.zw/auth/login` defaults. |
| `src/pages/GatewayHero.jsx` | **New.** Calm, mobile-first hero: "Impilo — Health. Life. Connected." + the three obvious choices — **Get health services** (→ vnextCare), **Log in for work** (→ vnextWork, external anchor), **Learn about Impilo** (→ `/about`, Router link). No heavy imagery (logo + gradient). |
| `src/pages/GetInvolved.jsx` | **New.** Broad participation page welcoming health workers, implementers, partners, developers, institutions, donors, training teams, contributors, standards collaborators and feedback providers. The **Community of Practice is presented as one way in**, alongside partnership, implementation support, technical contribution, training, standards collaboration, feedback and donor/funder support. |
| `src/App.jsx` | Routes updated: `/services` + `/solutions` + `/features` → Services; `/resources` + `/docs` → Resources; `/training` + `/learning` → Training & Support; `/get-involved` (new) + `/community` (compat) → participation; `/about`, `/technical`, `/contact` kept. Backward-compat aliases preserved. |
| `src/components/Navbar.jsx` | Simplified public nav — Home · About Impilo · Services · Resources · Training & Support · Get Involved — plus a prominent **"Log in for work"** button (external anchor to vNext), on both desktop and mobile. Removed the crowded technical link set. |
| `src/components/Footer.jsx` | "About Impilo EHR" → **"About Impilo"** with ecosystem wording; fixed the broken `/resources` link (now a real route); added a "For staff & providers → Log in for work" vNext handoff; year → 2026; MoHCC framing kept. |
| `src/pages/HomePage.jsx` | Leads with `<GatewayHero />` (replacing the full-screen image carousel); SEO title/description/keywords reframed from "Healthcare Management System / EHR" to **"national digital health ecosystem"**; intro heading/copy reframed to the ecosystem (more than an EHR). |
| `src/pages/Solutions.jsx` | Reframed **Solutions → Services**: new public overview of the ten ecosystem areas (EHR, telemedicine, citizen access, provider/facility, learning, diagnostics, public health, commodities, health-system intelligence, referrals/coordination) with a clear note that *any action to start/deliver/record a service hands off to vNext*; "Impilo EHR" heading → "Electronic health records"; CTA changed from "Contact Us" to a **Log in for work** handoff. |
| `src/pages/ELearning.jsx` | Reframed **E-Learning → Training & Support**: public orientation/guides/support; explicit statement that **courses, progress, quizzes and certificates happen inside vNext (Fundo)** with a "Log in to start learning" handoff. |
| `src/pages/Documentation.jsx` | Reframed to **Resources** with ecosystem wording; **fixed a real bug** — the "Technical Standards" card imported the Blueprint twice; now correctly imports and links `MinimumTechnicalStandardsforInteroperabilitywiththeImpiloEcosystem.docx`. All four documents surfaced as clean download cards (Blueprint, Stack & Onboarding, National Data Dictionary/OCL, Minimum Technical Standards). |
| `src/pages/About.jsx` | Reframed EHR → **digital health ecosystem** evolution; added a "This website vs Impilo vNext" section making the public/operational split explicit; SEO reframed. |
| `index.html` | Document `<title>` "Electronic Health Records" → "Zimbabwe's National Digital Health Ecosystem" + meta description. |
| `src/pages/AnimatedHero.jsx` | **Removed** — superseded by the calmer `GatewayHero`; also drops the dependency on the heaviest hero images and a pre-existing lint warning. |
| `RECOVERED-GITLOG.txt` | **New.** Recovered commit history record. |

## Doctrine adherence

- Every operational action is an **external anchor** to vNext (`links.*`), never a React Router
  `Link` — login, care, learning, service delivery all hand off. Public/orientation navigation uses
  Router links.
- No operational service delivery implemented in the website. Care, EHR, telemedicine, citizen
  requests, provider/facility work, learning progress, orders, referrals and transactions all point
  to vNext.

## Visual identity — luminous glass pass

After the structural refactor, a design pass gave the gateway a distinctive, **luminous** identity —
deliberately the opposite of vNext's dark operational console, and a fresher palette than the old
site's heavy `green-900`:

- **Palette** (tailwind tokens + `src/index.css`): mint-white ground `#F4FAF7`, deep-pine ink
  `#0A2A20`, luminous emerald `#10B981/#059669`, aqua-teal `#2DD4BF` backlight, one restrained amber
  spark `#F5B301`. Glass = white ~62% + blur.
- **Glossy backlit hero** (`GatewayHero.jsx`): a slow drifting emerald/teal/amber **aurora** behind a
  gradient-clipped "Impilo" wordmark; three **glass choice-tiles** with an inner top-highlight gloss,
  soft emerald shadows, and a colored glow that blooms on hover; fine grain to avoid gradient banding.
- **Global roll-out**: glass `Navbar` with a gradient "Log in for work" handoff; a luminous
  `PageLayout` header shared by every sub-page (replacing the dark green banner); deep-pine on-brand
  `Footer` with an emerald top accent; and the Get Involved hero re-lit to match.
- Utilities (`.glass`, `.aurora/.blob-*`, `.grain`, `.gw-tile`, `.text-brand-gradient`) live in
  `src/index.css`; all motion respects `prefers-reduced-motion`.

Additional files changed in this pass: `tailwind.config.js`, `src/index.css`,
`src/components/PageLayout.jsx`, plus restyled `GatewayHero.jsx`, `Navbar.jsx`, `Footer.jsx`,
`GetInvolved.jsx`.

## Validation

- `npm install` — success.
- `npm run lint` — **passing (0 errors, 0 warnings)**.
- `npm run build` — **passing** (`✓ built in ~4.3s`). All 35 imported assets resolve, including the
  four ecosystem documents. Output bundle ≈ 423 kB JS (137 kB gzip) + 37 kB CSS; the 3 MB `1.png`
  hero image is the largest asset (see follow-up #1).

## Assumptions

- vNext lives at `https://impilo.mohcc.gov.zw/auth/login` with `returnTo` query support; overridable
  at build time via `VITE_VNEXT_LOGIN_URL` / `VITE_VNEXT_WORK_URL` / `VITE_VNEXT_CARE_URL`.
- The Community page (`/community`) is retained as-is for backward compatibility; "Get Involved" is
  the visible public label and entry point.
- Component filenames were kept (Solutions, ELearning, Documentation) to minimise churn; only their
  content/route labels were reframed.

## Deployment status (2026-07-10)

The gateway is **live** at https://impilo.mohcc.gov.zw. It is served as an nginx container
(`impilo/public-website`) in the vNext preview cluster; Traefik IngressRoute (priority 50000) claims
`/`, the public content paths and `/assets`, while all operational paths (`/auth`, `/work`, `/care`,
`/learning`, …) continue to route to vNext. SPA fallback is `try_files $uri $uri/ /index.html`.

## Branding & performance pass (2026-07-10)

- **Identity sweep:** all "digital health ecosystem" identity phrasing replaced with
  **"National Health Operating System"** across the landing page, `index.html` meta, About,
  Services, Resources and Get Involved. Brand statement ("Impilo means health. Impilo means life.
  Health. Life. Connected.") placed on the hero and in the footer About block.
- **Logo:** the official Impilo wordmark (SVG) is the hero centrepiece; `<h1>` kept for screen readers.
- **Image weight:** hero photo `1.png` 3 MB → 44 KB (`1.webp`, 1200 px), navbar MOHCC logo
  480 KB → 12 KB (200 px palette PNG). Largest remaining assets are the four downloadable
  `.docx` ecosystem documents (intentional content).

## Remaining follow-ups

1. **Confirm vNext URLs/paths** with the platform team and set the `VITE_VNEXT_*` env vars for the
   production build (defaults point at `https://impilo.mohcc.gov.zw/auth/login`).
2. **Deep review of remaining pages** (`Community`, `Contact`, `Features`, `Technical`) for any lingering
   "EHR-only" phrasing — headings were reframed at the gateway level; a full copy pass is recommended.
3. **Upstream reconciliation:** GitHub `zimttech/impilo-website` `main` (2a68fad) is ~4 commits /
   ~13k lines ahead of what production actually served (0e6f146) — an undeployed parallel
   "ecosystem transform" (NewsUpdates, Publications, api.js). This branch was grafted onto the real
   production baseline. Whether to merge, cherry-pick or retire the undeployed work is an explicit
   team decision (see PR body).
