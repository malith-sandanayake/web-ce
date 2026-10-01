# Scripts Directory

## Purpose
This directory contains development, testing, build, code generation, and validation scripts for the Department of Computer Engineering website project.

## Scripts Inventory

| Script | Runtime | Purpose |
|---|---|---|
| `check-placeholders.js` | Node.js | Audits data files for unverified placeholder data before production builds. |
| `run-accessibility-audit.js` | Node.js / Axe | Automated axe-core accessibility audit across key views. |
| `run-lighthouse-audit.js` | Node.js / Lighthouse | Lighthouse performance, accessibility, best practices, and SEO runner. |
| `capture-screenshots.js` | Node.js / Playwright | Viewport screenshot runner capturing light/dark modes across 360px and 1280px. |
| `capture-screenshots-inprocess.js` | Node.js / Playwright | Captures full page screenshots launching its own in-process Vite preview server. |
| `calculate-contrast.py` | Python 3 | Mathematical calculation of WCAG 2.1 AA/AAA color contrast ratios across surface tiers. |
| `create-placeholders.py` | Python 3 | Generates technical SVG placeholder assets for missing project visuals. |
| `rewrite-benchmark.py` | Python 3 | Formatting utility for benchmark markdown reports. |

## What Belongs Here
- Build and verification scripts
- Audit and test runners
- Asset generation utilities

## What Does NOT Belong Here
- Production application code (belongs in `src/`)
- Static assets (belongs in `public/`)
- Architectural documentation (belongs in `docs/architecture/`)
