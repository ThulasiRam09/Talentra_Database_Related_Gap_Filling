# Talentra — Database Remediation Gap-Filling Dashboard

Interactive, read-only static dashboard documenting how the **6 PostgreSQL database-related gaps** (`GAP-01`, `GAP-02`, `GAP-03`, `GAP-05`, `GAP-06`, `GAP-07`) were addressed across **Phases A–E** without modifying existing business records.

> **Zero Database Connection:** This dashboard is 100% static and bundled with verified evidence summaries from Phases A–E. It never connects to PostgreSQL and contains zero credentials or personal records.

## Local Development

```bash
npm install
npm run dev
```

Runs locally at `http://localhost:5176`.

## Production Build

```bash
npm run build
npm run preview
```

Outputs a static bundle to `dist/`.

## Netlify Deployment

This folder includes both `netlify.toml` and `public/_redirects` for single-page app routing.

- **Base directory:** `database-remediation-gap-filling-dashboard`
- **Build command:** `npm run build`
- **Publish directory:** `dist`

Or drag and drop the built `dist/` folder into Netlify Drop.

## Updating Evidence & Teammate Names

All structured data lives in a single file:

- `src/data/remediationData.ts`

To assign teammate names to the **2 non-database platform gaps** (`GAP-04` and `GAP-08`), edit the `TEAM_OTHER_GAPS` array inside `src/data/remediationData.ts`.

## What's Inside

1. **Overview** — Verified KPI cards, Live vs. Isolated snapshot (`104/104` tests, `8` suites, `ZERO_DRIFT`, portability & CI status), and evidence-based gap progress (`2/6 Completed · 4/6 Partial`).
2. **Six Database Gaps** — Interactive cards with `Isolated: PASS` / `Live: COMPLETE` or `PARTIAL` badges answering all 8 mentor questions per gap + teammate gaps (`GAP-04`, `GAP-08`).
3. **Five-Phase Walkthrough** — Clickable Phase A → E timeline answering the 5 plain-English mentor questions (problem, work performed, how it worked, where to verify, remaining pending).
4. **PostgreSQL & pgAdmin** — Plain-English explanation of how rules change without touching rows, verification table, verified examples, and why row counts alone cannot prove data integrity.
5. **Before vs After** — Six visual comparison cards linked to GAP IDs and phases.
6. **Safety & Scorecard** — Production row-count verification (`0` delta), timed backup/restore (`2.28s`/`28.02s`) & `R008→R001` rollback proof, `All 8 Automated Suites (104/104 PASS)`, `A1–A8` pending approvals table, and final scorecard.
7. **Presentation Mode** — 10-slide full-screen deck (`←`/`→`, `G` overview, `F` fullscreen, `N` speaker notes) with a 2–3 minute explanation script.
