# Department of Computer Engineering — Website Redesign

**Institution:** Department of Computer Engineering, Faculty of Engineering, University of Peradeniya  
**Current Release:** v0.1.0 (Interactive Prototype & Requirements Validation)

---

## 1. Project Overview

This repository contains the interactive prototype and technical architecture for the redesign of the University of Peradeniya's Department of Computer Engineering website. The redesign transitions the department's web presence from fragmented, purely static subdomains into a modern, unified, dynamic digital hub.

Key capabilities modeled in this repository:
- **Unified Navigation & Domain Architecture:** Consolidates legacy `projects.` and `people.` subdomains into a coherent hierarchy.
- **Curated Research & Project Highlights:** Flagship showcases with 16:9 media discipline and an intelligent recommendation engine matching shared research taxonomies.
- **Alumni Hub & Startup Showcase:** Dedicated entrepreneurship showcase and 29-cohort batch directory (E96–E24).
- **Competitions & Achievements Archive:** Chronological ledger of hackathon, robotics, and coding contest victories with strict `DD.MM.YYYY` dating.
- **Design System & WCAG 2.1 AA Compliance:** Self-hosted typography (`Inter`, `Source Serif 4`, `JetBrains Mono`), mathematical contrast verification, and Peradeniya Engineering Maroon palette.
- **Data Integrity Register:** Clear separation of verified live crawl data from consented placeholders (`?debug=1` inspection mode).

---

## 2. Tech Stack

- **Framework:** React 18 with TypeScript
- **Bundler & Dev Server:** Vite
- **Styling:** Tailwind CSS with CSS Custom Properties token architecture (`src/styles/tokens.css`)
- **Icons:** Lucide React
- **Typography:** Self-hosted `@fontsource-variable/inter`, `@fontsource-variable/source-serif-4`, `@fontsource/jetbrains-mono`
- **Testing & Tooling:** Axe-core, Playwright, Python 3 contrast math validation

---

## 3. Project Directory Map

```
department-web/
├── docs/                                 -> Comprehensive project documentation
│   ├── README.md                         -> Documentation master index
│   ├── architecture/                     -> System design, IA, design tokens, ADRs
│   ├── requirements/                     -> HOD briefs, context, data integrity
│   ├── notes/                            -> Benchmarks, audits, open questions
│   ├── archive/                          -> Historical and superseded documents
│   └── assets/                           -> Audit screenshots across viewports
├── public/                               -> Static assets served directly
│   ├── favicon.svg
│   └── images/placeholders/              -> Technical SVG illustration assets
├── scripts/                              -> Tooling, build, and validation scripts
│   ├── check-placeholders.js             -> Pre-build data placeholder validator
│   ├── capture-screenshots.js            -> Playwright screenshot runner
│   ├── calculate-contrast.py             -> WCAG contrast ratio calculator
│   └── run-accessibility-audit.js        -> Axe-core automated accessibility test
├── src/                                  -> Application source code
│   ├── app/                              -> App shell, providers, and config
│   │   ├── App.tsx                       -> Root application shell
│   │   ├── config.ts                     -> Metadata & feature flags
│   │   └── providers/                    -> Debug & theme providers
│   ├── pages/                            -> Thin route-level page components (<150 lines)
│   │   ├── HomePage.tsx
│   │   ├── ProjectsPage.tsx
│   │   ├── AlumniPage.tsx
│   │   └── DesignPreviewPage.tsx
│   ├── features/                         -> Modular domain feature packages
│   │   ├── home/                         -> Hero, stats, gateways, honors
│   │   ├── projects/                     -> Project cards, detail view, recommendation
│   │   ├── alumni/                       -> Stories, startups, cohort directory
│   │   ├── achievements/                 -> Competition records
│   │   ├── people/                       -> Faculty & staff
│   │   └── courses/                      -> Curriculum & courses
│   ├── shared/                           -> Reusable UI primitives and layout
│   │   ├── components/ui/                -> Button, Card, FilterBar, ImageSlot, etc.
│   │   ├── components/layout/            -> Navbar, Footer
│   │   └── types/                        -> Common data integrity interfaces
│   ├── styles/                           -> Global styles and CSS design tokens
│   │   ├── index.css
│   │   └── tokens.css
│   └── main.tsx                          -> Application entry point
├── tests/                                -> Test suite guidelines and documentation
├── package.json
├── tsconfig.json                         -> Configured with "@/*" path aliases
└── vite.config.ts                        -> Configured with "@" resolve alias
```

---

## 4. Setup, Run, and Build Commands

### Prerequisites
- Node.js >= 18.x
- npm >= 9.x
- Python 3.x (optional, for running contrast validation scripts)

### Installation
```bash
npm install
```

### Development Server
```bash
npm run dev
```
Starts the local development server at `http://localhost:5173`.

### Production Build
```bash
npm run build
```
Executes TypeScript typechecking (`tsc`) and bundles optimized production assets via Vite into `dist/`.

### Preview Production Build
```bash
npm run preview
```
Serves the generated `dist/` production build locally.

### Data Integrity Check
```bash
npm run check:placeholders
```
Scans all data modules to verify that data items marked `placeholder` comply with Project Data Integrity Rule 4.

---

## 5. Documentation Links

For full details, please refer to [`docs/README.md`](./docs/README.md):
- [HOD Requirements Brief](./docs/requirements/hod-requirements-brief.pdf)
- [Architecture Decisions (ADRs)](./docs/architecture/decisions.md)
- [Information Architecture & Schemas](./docs/architecture/information-architecture.md)
- [Design System & Tokens](./docs/architecture/design-system.md)
- [Benchmark Report](./docs/notes/benchmark-report.md)
