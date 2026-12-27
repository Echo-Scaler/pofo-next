# Kyaw Wai Yan (`チョ ウエイ ヤン`) — 2026 Bilingual Portfolio & Web CV (`kwaiyan.it.com`)

Modern, high-craft **Japanese (`日本語`) & English (`EN`)** engineering portfolio and printable A4 Web CV (`職務経歴書` & English ATS Resume) built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**.

## Highlights

- **2026 Editorial UI/UX**: Calm, scannable layout with **Editorial Light** & **Obsidian Dark** themes, Floating Liquid Glass sticky navigation, 4-pillar Asymmetric Bento expertise grid, and WCAG 2.2 AA accessibility (`>= 4.5:1` contrast, keyboard focus rings, `prefers-reduced-motion`, zero overflow at `320px`).
- **Instant Bilingual (`日本語` / `EN`) Switching**: Compile-time & Vitest-verified schema parity across `src/data/portfolio.ja.ts` and `src/data/portfolio.en.ts`, supporting `?lang=ja` / `?lang=en` deep links.
- **Updated Career History & Printable `/cv` Studio**:
  - Features current role at **SystemFriend Inc. (`株式会社システムフレンド`, Aug 2026 – Present)** across **EC-CUBE (Symfony)**, **Drupal**, and **AWS / Linux / Docker**, followed by **Outward Inc. (`株式会社アウトワード`, Apr 2024 – Mar 2026)**.
  - Dedicated `/cv` route formatted for A4 `@media print` export in both Japanese (`職務経歴書`) and English (`CURRICULUM VITAE`), plus downloadable `/assets/Shokumukeirekisho_KyawWaiYan_202612.pdf`.
- **Curated Vercel & Commercial Projects**: Showcases verified live deployments (`YU-Drupal`, `TAKUMI HOME`, `ResPOS`, `E-Commerce REST API Sandbox`, `LearnStack EC-CUBE Hub`) and full-stack commercial case studies.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000` (main portfolio) or `http://localhost:3000/cv` (printable bilingual CV).

## Quality Gates

```bash
npm test          # Vitest bilingual parity, URL, & asset integrity suite
npm run typecheck # Strict TypeScript check
npm run lint      # ESLint check
npm run build     # Production Next.js SSG build
```

## Content Maintenance

- **Japanese Content & 職務経歴書**: `src/data/portfolio.ja.ts`
- **English Content & ATS Resume**: `src/data/portfolio.en.ts`
- **Standalone Markdown CVs**: `docs/cv/Shokumukeirekisho_Upgraded_JA.md` & `docs/cv/Resume_KyawWaiYan_EN.md`
- **Architecture & Cutover Runbook**: `docs/ARCHITECTURE.md`
