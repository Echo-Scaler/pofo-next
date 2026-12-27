# System Architecture & ADR — `kwaiyan.it.com` (2026 Bilingual Portfolio & Web CV)

## 1. Functional Scope & Non-Functional Requirements (NFRs)

- **Actors**:
  1. **Japanese Technical HR & Engineering Managers** evaluating Kyaw Wai Yan (`チョ ウエイ ヤン`) for PHP / EC-CUBE (Symfony) / Laravel / Drupal / AWS engineering roles.
  2. **International / English-Speaking Engineering Leads** reviewing full-stack, SaaS, CMS, and Bridge Engineering capabilities.
  3. **Portfolio Owner (`Kyaw Wai Yan`)** updating career milestones, printing A4 Japanese `職務経歴書` or English ATS Resume PDFs, and showcasing live Vercel deployments.
- **Target NFRs**:
  - **Edge Latency**: `p95 TTFB < 50ms` in Tokyo (`hnd1`) and global Vercel Edge PoPs via Static Site Generation (SSG).
  - **Core Web Vitals**: `LCP < 1.2s`, `CLS = 0.00`, `INP < 100ms`.
  - **Availability SLO**: `99.9%–99.99%` static CDN availability (`<= 43.2 min/month` error budget at `99.9%`).
  - **Capacity Baseline (`estimate_capacity.py` @ 2,500 DAU, 8 actions/user)**: `0.23 avg QPS`, `0.69 peak QPS`, `0.15 GB/day` egress — comfortably handled at `$0/month` on Vercel Hobby/Pro Edge CDN without origin database bottlenecks.
  - **Accessibility & Localization**: WCAG 2.2 AA (`>= 4.5:1` body contrast, `>= 3.0:1` interactive boundaries/focus rings, keyboard navigability, `prefers-reduced-motion`, zero horizontal scroll at `320px`, deterministic `ja` / `en` switching).
- **Explicit Non-Goals**:
  - No runtime database or CMS admin panel (eliminates cold starts, DB credential attack surface, and monthly hosting cost).
  - No heavy WebGL/3D canvas shaders that hurt mobile battery or obscure recruiter readability.

---

## 2. Architectural Trade-Off Matrix

| Option | Architecture | Pros | Cons / Risks | Door Type & Decision |
| :--- | :--- | :--- | :--- | :--- |
| **Option 1** | Patch legacy `pofo-next` (`react-resume-template` Pages Router + Sass) | Existing git history | Locked into dark-photo-overlay template, arbitrary progress bars, legacy dependency friction on Node 23 | Two-way door — **Rejected** |
| **Option 2** | **Next.js 15 App Router SSG + Typed `JA/EN` Data Contract + Tailwind Semantic Tokens** | Pure static speed, compile-time `JA/EN` parity, clean `@media print` `/cv` engine, zero runtime failure modes | Content updates happen via typed TS commits | **Two-way door — Selected** |
| **Option 3** | Headless CMS (Drupal / Strapi) + Dynamic SSR | Browser WYSIWYG editing | Unjustified ops cost, API tail latency, uptime coupling for single-author site | One-way schema coupling — **Rejected** |

---

## 3. Topology & Failure-Mode Design

```mermaid
flowchart LR
    User["Recruiter / Hiring Lead (JA / EN)"] -->|"HTTPS"| CDN["Vercel Edge CDN (kwaiyan.it.com)"]
    CDN --> Home["/ Static Portfolio Shell"]
    CDN --> CV["/cv Printable A4 Web CV & 職務経歴書"]
    CDN --> PDF["/assets/Shokumukeirekisho_KyawWaiYan_202612.pdf"]
    Store["Typed Data (portfolio.ja.ts / portfolio.en.ts)"] -->|"Build-Time SSG + Vitest Parity Gate"| Home
    Store -->|"Build-Time SSG + Vitest Parity Gate"| CV
    Home -->|"Bounded Fetch (12s Timeout)"| Formspree["Formspree API (mdenjqgn)"]
    Formspree -.->|"Fallback on Network/5xx Error"| Mailto["1-Click Copy Email & mailto: Fallback"]
```

### Resilience & Integrity Controls
1. **Compile-Time & Unit-Tested Bilingual Integrity**: `portfolio.ja.ts` and `portfolio.en.ts` both implement the `PortfolioContent` TypeScript interface and are verified by `vitest` (`tests/portfolio-data.test.ts`) so missing keys, broken URLs, or placeholder strings break CI before deploy.
2. **Bounded External Contact Mutation**: Formspree submissions use an `AbortController` (`12,000ms` timeout), preserve user input across recoverable errors, expose `role="alert"` status feedback, and offer an instant 1-click email copy + `mailto:waiyan.toshima12@gmail.com` fallback if Formspree is unreachable.
3. **Backward-Compatible PDF Routing**: Both `/assets/Shokumukeirekisho_KyawWaiYan_202612.pdf` and `/assets/resume.pdf` serve the updated December 2026 3-page `職務経歴書`, ensuring previously shared resume URLs never serve stale June 2026 data.

---

## 4. Zero-Downtime Vercel Cutover Runbook (`kwaiyan.it.com`)

1. Run pre-release verification locally:
   ```bash
   npm test && npm run typecheck && npm run lint && npm run build
   ```
2. Push section branch `feat/portfolio-2026-bilingual-redesign` to `Echo-Scaler/pofo-next` (or link `new-portfolio` in Vercel) to generate an isolated **Vercel Preview Deployment URL**.
3. Verify `/?lang=ja`, `/?lang=en`, `/cv`, and `/assets/Shokumukeirekisho_KyawWaiYan_202612.pdf` on the Preview URL.
4. Merge the Pull Request into `main` for atomic Vercel alias swap on `https://www.kwaiyan.it.com/` (instant rollback available in 1 click via Vercel Deployments promotion if ever needed).
