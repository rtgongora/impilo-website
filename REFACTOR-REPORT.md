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

## Validation

- `npm install` — success.
- `npm run lint` — **passing (0 errors, 0 warnings)** after fixing one unescaped-entity error I
  introduced (title apostrophe) and removing the orphaned AnimatedHero warning.
- `npm run build` — _to be recorded_ once the image-asset transfer completes (all referenced
  images/documents verified present on the source server; the Documentation filenames and the
  Navbar/Solutions/Technical/Community images were confirmed to exist).

## Assumptions

- vNext lives at `https://impilo.mohcc.gov.zw/auth/login` with `returnTo` query support; overridable
  at build time via `VITE_VNEXT_LOGIN_URL` / `VITE_VNEXT_WORK_URL` / `VITE_VNEXT_CARE_URL`.
- The Community page (`/community`) is retained as-is for backward compatibility; "Get Involved" is
  the visible public label and entry point.
- Component filenames were kept (Solutions, ELearning, Documentation) to minimise churn; only their
  content/route labels were reframed.

## Follow-ups before deployment to impilo.mohcc.gov.zw

1. **Image weight:** ~30M of uncompressed hero PNGs remain in `src/assets/images` (e.g. a 6.5M and
   several 3–4.5M PNGs). Compress/resize before production for mobile performance.
2. **Confirm vNext URLs/paths** with the platform team and set the `VITE_VNEXT_*` env vars for the
   production build.
3. **Deep review of remaining pages** (`Community`, `Contact`, `Features`, `Technical`) for any lingering
   "EHR-only" phrasing — headings were reframed at the gateway level; a full copy pass is recommended.
4. **Hosting:** static build output (`dist/`) served at `impilo.mohcc.gov.zw`, with the auth/login
   handoff pointing at the vNext ingress. Not deployed here (per instruction).
