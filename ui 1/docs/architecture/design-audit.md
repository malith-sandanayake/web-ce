# Design Self-Audit & Redesign Plan
**Department of Computer Engineering, University of Peradeniya**  
*Evaluated against Apple Newsroom/Product Pages, MIT EECS, CMU SCS, Stanford CS, and ETH Zurich*

---

## 1. Executive Summary & Screenshot Inventory

A comprehensive self-audit of the department website prototype was conducted using automated full-page Playwright captures across two standard viewports (Mobile: 360×800px; Desktop: 1280×900px) in both Light and Dark modes.

### Captured Screenshot Artifacts
All 20 high-fidelity full-page screenshots are preserved in `docs/screenshots/`:
- **Homepage (`/`)**:
  - `docs/screenshots/home-360px-light.png`
  - `docs/screenshots/home-360px-dark.png`
  - `docs/screenshots/home-1280px-light.png`
  - `docs/screenshots/home-1280px-dark.png`
- **Projects Hub (`/projects`)**:
  - `docs/screenshots/projects-hub-360px-light.png`
  - `docs/screenshots/projects-hub-360px-dark.png`
  - `docs/screenshots/projects-hub-1280px-light.png`
  - `docs/screenshots/projects-hub-1280px-dark.png`
- **Project Detail View (`/projects/:slug`)**:
  - `docs/screenshots/project-detail-360px-light.png`
  - `docs/screenshots/project-detail-360px-dark.png`
  - `docs/screenshots/project-detail-1280px-light.png`
  - `docs/screenshots/project-detail-1280px-dark.png`
- **Alumni Hub (`/alumni`)**:
  - `docs/screenshots/alumni-hub-360px-light.png`
  - `docs/screenshots/alumni-hub-360px-dark.png`
  - `docs/screenshots/alumni-hub-1280px-light.png`
  - `docs/screenshots/alumni-hub-1280px-dark.png`
- **Design System Preview (`/design-preview`)**:
  - `docs/screenshots/design-preview-360px-light.png`
  - `docs/screenshots/design-preview-360px-dark.png`
  - `docs/screenshots/design-preview-1280px-light.png`
  - `docs/screenshots/design-preview-1280px-dark.png`

---

## 2. STEP 1: Critical Self-Audit against 9 AI-Design Tells

Reviewing the captured screenshots reveals that while the foundation meets strict WCAG AA contrast and semantic accessibility standards, the visual presentation suffers acutely from **"AI Template Syndrome"**: repetitive card boxes, over-badging, decorative tech clichés, and uniform symmetry.

### Analysis of the 9 Common AI Tells

| # | AI Design Tell | Current Manifestation in Prototype | Severity |
|---|---|---|---|
| 1 | **Symmetrical grids of identical cards** | Every section resorts to identical card grids: 4 identical boxes for audience gateways, 2 identical boxes for achievements, 3-column identical cards in Projects Hub, 2-column cards in Alumni Hub. Every card has identical padding (`p-6`), identical borders, and identical layout rhythm. | **High** |
| 2 | **Pill, eyebrow, & badge overload** | Data pipeline status badges (`[VERIFIED LIVE SOURCE]` with green dots, `[DRAFT / PLACEHOLDER]` with amber dots) are stamped onto nearly every component in the live UI. Section headers all use uppercase mono eyebrows. Multiple tags appear on every card. Visual noise drowns out the actual content. | **Critical** |
| 3 | **Decorative patterns that do no work** | Full-screen background SVG grid overlay (`EngineeringGridBackground`), repetitive sine wave dividers (`SignalWaveformDivider`), and an interactive canvas logic circuit trace (`InteractiveCircuitTrace`). They serve no information hierarchy and feel like generic tech wallpaper. | **High** |
| 4 | **Big-number stat bars & icon-in-circle gateways** | CMU-style stat bar is implemented as 4 floating metric boxes in a row (`350+ Undergrads`, `14 Faculty`, `4 Labs`, `100% Employed`) resembling a SaaS pricing page. Audience gateways use identical square icon badges with generic arrows. | **High** |
| 5 | **Centered text & identical vertical rhythm** | Standardized rhythm down the entire page: `py-20` -> Eyebrow -> Title -> Description -> Card Grid -> Wave Divider -> Repeat. Monotonous cadence with no dynamic compression or expansive white space. | **Medium** |
| 6 | **Border-plus-radius on every container** | Every single item is trapped inside a container with `border border-border-hairline rounded-md` or `rounded-lg`. There are virtually no open, unboxed editorial layouts, whitespace-delimited typography, or raw photography. | **High** |
| 7 | **Generic or filler copy** | The hero card literally displays `[Awaiting HOD Designated Candidate & Photo]`, `LAB: ESCAL / CE-204`, and `STATUS: RESEARCH ACTIVE`. Alumni page features a prominent legalistic yellow warning block about Rule 4 placeholders. Gateway descriptions use generic SaaS marketing phrasing. | **High** |
| 8 | **Carousels used where layout would do** | Project Highlights uses a horizontal carousel slider with navigation dots and arrow buttons. It hides two-thirds of the student projects behind clicks, degrades mobile discoverability, and feels like an e-commerce product slider. | **High** |
| 9 | **Over-tokenized uniformity** | A research project card looks visually indistinguishable from an achievement victory card, which looks identical to an audience gateway card, which looks identical to an alumni story card. Lack of content-tailored visual identity. | **High** |

---

## 3. Page-by-Page Audit & Candid Ratings

### Homepage (`/`) — **Current Rating: 4.5 / 10**
- **Hero Section**:
  - *Issues*: The right column holds a boxed "Spotlight Persona" card that looks like an empty user profile card with a generic "CE" monogram circle and explicit placeholder disclaimer tags. The split layout feels like a marketing landing page instead of a world-class academic institution.
  - *Comparison*: Apple hero sections feature full-bleed imagery or commanding typography with generous negative space. MIT EECS leads with immediate, real lab photography and research headlines without profile card boxes.
- **"By the Numbers" Bar**:
  - *Issues*: 4 equal-width boxes with large numbers and micro-labels. Looks like a bootstrap SaaS template.
  - *Comparison*: CMU SCS weaves its statistics into narrative sentences or places them as punctuation marks beside actual research stories.
- **Audience Gateways**:
  - *Issues*: 4 identical boxed cards with icons in boxes and "View Resources" links. Feels like a corporate portal menu rather than an academic entryway.
  - *Comparison*: UW Allen integrates portals into clean editorial lists or minimalist navigation trays.
- **Project Highlights Carousel**:
  - *Issues*: The carousel hides projects, adds interaction friction, and encases everything in uniform cards.
  - *Comparison*: Stanford and NUS Computing feature 1-2 major flagship initiatives with deep technical imagery and an understated "Explore all research initiatives →" link.
- **Recent Achievements**:
  - *Issues*: 2 identical boxes with trophy icons and status badges.
  - *Comparison*: IIT Madras and Cambridge CST treat honors as a refined editorial ledger or typographic timeline.

### Projects Hub & Project Detail (`/projects`) — **Current Rating: 5.5 / 10**
- **Projects Hub**:
  - *Issues*: A monolithic 3-column grid of boxed cards. The filter bar is a row of pill buttons that wrap awkwardly. Each card has 4-5 stacked metadata tags plus a prominent green `[VERIFIED LIVE SOURCE]` badge that looks like a software QA test artifact.
  - *Comparison*: NUS Computing and ETH Zurich organize projects by thematic research clusters (Embedded Systems & Robotics, Distributed Networks, AI/ML) with rich schematics and visual balance.
- **Project Detail**:
  - *Issues*: Better than the hub due to markdown narrative, but still constrained inside boxed containers with an unnatural `SignalWaveformDivider` at the bottom and raw placeholder tags.
  - *Comparison*: Apple product feature breakdowns showcase high-resolution hardware photography, architectural schematics, and clean two-column spec tables.

### Alumni Hub (`/alumni`) — **Current Rating: 4.0 / 10**
- **Hero & Notice**:
  - *Issues*: A bright yellow caution callout detailing "Notice under Project Data Integrity Rule 4" dominates the fold. It reads like an internal developer ticket rather than an inspiring alumni showcase.
  - *Comparison*: Top university alumni networks convey prestige, impact, and connection without showing internal compliance banners.
- **Startup Showcase**:
  - *Issues*: Two generic cards with rocket icons and placeholder company names.
  - *Comparison*: NUS Furnace highlights real entrepreneurial ecosystems, startup cohorts, and venture outcomes with clean editorial branding.
- **Cohort Directory**:
  - *Issues*: A dense clump of 29 pill buttons (`E24` to `E96`) inside a single box. Uninspired and utilitarian.
  - *Comparison*: Top engineering departments present alumni batches as an elegant archive table or historical decade ledger.

### Design Preview (`/design-preview`) — **Current Rating: 6.5 / 10**
- *Issues*: Serves its technical purpose well as a token reference, but visually inherits the same boxy, card-heavy aesthetic. Contrast and accessibility are strong, but the presentation needs to reflect the elevated editorial restraint of the redesigned site.

---

## 4. STEP 2: Design Principles for the Overhaul

To elevate the site from a generic prototype to an Apple-meets-Peradeniya academic benchmark, we commit to the following design principles:

1. **Content & Engineering Imagery First**:
   - Hardware, robotics, circuit traces, laboratory testbenches, real student builds (Pera Swarm, ESCAL RISC-V, IDEALIZE 2026 winners) must be the visual anchor.
   - Remove generic placeholder avatars; replace them with technical diagrams, system architectures, and laboratory documentation.
2. **Asymmetrical, Editorial Layouts**:
   - Break free from symmetrical 3-column and 4-column card grids.
   - Employ editorial pacing: large featured hero stories paired with compact text ledgers, 60/40 splits, full-width narrative breaks, and expansive whitespace.
3. **Radical Restraint & Container Elimination**:
   - Eliminate unnecessary `border-plus-radius` containers. Let typography, alignment, and whitespace delineate content.
   - Remove decorative background grid wallpaper (`EngineeringGridBackground`) and sine wave dividers (`SignalWaveformDivider`). Use subtle hairline rules or pure whitespace.
4. **Developer Debug Overlay for Data Integrity**:
   - **Crucial Rule**: The end user must *never* see data pipeline status badges (`[VERIFIED LIVE SOURCE]`, `[DRAFT / PLACEHOLDER]`, `Rule 4 Notice`).
   - Move all verification indicators to a discrete Developer Debug Overlay accessible via URL parameter (`?debug=1`) or a minimal dev switch in the footer.
   - The public UI displays authentic, confident academic content.
5. **Understated, Contextual Statistics**:
   - Retire the 4-box SaaS metric bar.
   - Embed statistics directly into editorial narrative paragraphs or present them in an unboxed typographic row with subtle hairline accents.
6. **Curated Flagship Showcases over Carousels**:
   - Remove horizontal carousels completely.
   - Feature 1 flagship project with deep technical breakdown, accompanied by 2 secondary highlights in a structured editorial list, followed by an elegant text link to the full repository.
7. **Distinct Section Typographic Personalities**:
   - Research sections feature technical diagrams, monospace stack specs, and serif research summaries.
   - Honors & achievements are formatted as a prestigious, high-density editorial timeline with exact dates.
   - Audience gateways are presented as a clean, intentional navigation index rather than oversized cards.

---

## 5. STEP 3: Comprehensive Redesign Plan

### Page-by-Page Restructuring Plan

| Page | Section | Action | New Layout Pattern & Rationale |
|---|---|---|---|
| **Homepage** | Decorative Grid & Wave Dividers | **CUT** | Replaced with pure whitespace, subtle hairline rules (`border-hairline`), and authentic engineering imagery. |
| **Homepage** | Hero Section | **RESTRUCTURE** | **Editorial Split (7/5)**: Left side features authoritative typography (Newsreader/Source Serif 4 + Inter) highlighting Peradeniya's 25+ years of engineering rigor. Right side features an authentic **Hardware & Systems Architecture Showcase** (real ESCAL RISC-V core block diagram and Pera Swarm robotics testbench) rather than a placeholder persona card. |
| **Homepage** | Stat Bar | **RESTRUCTURE** | **Narrative Metric Ledger**: Transformed from 4 floating boxes into an unboxed, understated horizontal typographic baseline with subtle vertical hairline dividers, or integrated directly below the hero statement. |
| **Homepage** | Audience Gateways | **RESTRUCTURE** | **Minimalist Gateway Index**: Replaced 4 big icon cards with an elegant 4-column unboxed editorial ledger with subtle hover micro-interactions, clear role targeting, and direct links to curricula and resources. |
| **Homepage** | Project Carousel | **CUT / RESTRUCTURE** | **Curated Feature + Stacked List**: Kill the carousel. 1 large flagship feature (Pera Swarm autonomous robotics or Neuromorphic NoC) with schematic media and deep technical metadata, flanked by 2 secondary projects in a clean editorial stack, followed by a text link: `Explore all 6 verified projects →`. |
| **Homepage** | Achievements Strip | **RESTRUCTURE** | **Honors Ledger / Timeline**: Replaced 2-column cards with an unboxed, date-sorted editorial ledger (IDEALIZE 2026 Championship, OctWave 3.0, Codefest 2026) featuring clean typography, institutional badges, and exact dates (`15.03.2026`). |
| **Homepage** | Interactive Circuit | **RESTRUCTURE** | Retained as a subtle, ambient interactive accent in a dedicated "Hardware & Systems Engineering" narrative band, rather than an intrusive floating widget. |
| **Projects Hub** | Status Badges | **CUT from UI** | Verified/placeholder badges removed from cards and moved to Dev Overlay (`?debug=1`). |
| **Projects Hub** | Tag Filter Bar | **RESTRUCTURE** | Minimalist horizontal text filter with active underlines and counts, replacing chunky pill buttons. |
| **Projects Hub** | Projects Grid | **RESTRUCTURE** | **Asymmetrical Magazine Layout**: 1 featured lead project at the top followed by an asymmetrical 2-column list with fixed 16:9 engineering schematics, monospace hardware tags, and clean editorial summaries without heavy card borders. |
| **Project Detail** | Media & Spec Layout | **RESTRUCTURE** | Two-column Apple-style technical breakdown: left column contains the deep narrative and system architecture; right column contains sticky technical specs (hardware target, clock frequency, tools, supervisors, GitHub link). |
| **Alumni Hub** | Rule 4 Warning Box | **CUT from UI** | Removed from public visual UI; moved to dev overlay. |
| **Alumni Hub** | Startup Showcase | **RESTRUCTURE** | Presented as a refined editorial feature highlighting Sri Lankan computing entrepreneurship with clean typography and venture highlights. |
| **Alumni Hub** | 29-Cohort Directory | **RESTRUCTURE** | Redesigned from a clump of pills into an interactive **Decade-Grouped Archive Table** (2020s: E20–E24, 2010s: E10–E19, 2000s: E00–E09, 1990s: E96–E99) with cohort timeline context. |

---

## 6. Concrete Before / After Homepage Layout

### Current Homepage Layout (The "AI Template" Pattern)
```
[ Top Navbar with Crest Slot & Intranet Button ]
[ SVG Engineering Grid Background covering entire page ]

1. HERO:
   Left: "Computer Systems & Rigor" + Quote + 2 generic buttons
   Right: Boxed "Spotlight • Research Persona" card with [PLACEHOLDER] badge, 
          circle "CE" avatar, [Awaiting HOD Designated Candidate] text.

2. STATS BAR:
   4 identical floating rectangular boxes with borders:
   [ 350+ Undergrads ]  [ 14 Faculty ]  [ 4 Labs ]  [ 100% Employed ]
   (Each with green [VERIFIED] badges)

3. SINE WAVE DIVIDER (Decorative SVG)

4. AUDIENCE GATEWAYS:
   Section Header (Eyebrow + Title + Subtitle)
   4 identical boxed cards with square icon badges:
   [ Prospective ]  [ Undergraduates ]  [ Alumni ]  [ Industry ]

5. SINE WAVE DIVIDER (Decorative SVG)

6. FEATURED PROJECTS:
   Section Header
   Horizontal 3-card CAROUSEL with dot pagination and arrow buttons.
   (Hides projects, requires slider clicks)

7. SINE WAVE DIVIDER (Decorative SVG)

8. ACHIEVEMENTS:
   Section Header
   2 identical boxed cards with trophy icons and [VERIFIED] badges.
```

### Redesigned Homepage Layout (The "Editorial Academic Benchmark")
```
[ Slim, quiet Navbar with typographic wordmark, crest slot, & portals menu ]
[ Clean, calm canvas with generous whitespace; no decorative background grid ]

1. HERO SECTION:
   - Commandingly simple typography:
     "Department of Computer Engineering"
     Display: "Where foundational theory meets silicon, systems, and scale."
     Editorial narrative: 25+ years of computing leadership at Peradeniya.
   - Right Column / Media Anchor:
     Authentic System Block Diagram & Hardware Specimen
     (Synthesizable RISC-V ESCAL Architecture & Pera Swarm multi-agent platform)
     Real technical diagrams, verified lab notation, zero generic placeholder cards.
   - Understated action links: "Explore Curated Projects →" / "Admissions & Curricula →"

2. INTEGRATED METRIC LEDGER (Unboxed):
   A single, refined typographic baseline with hairline rules:
   350 Undergraduates   •   14 Full-Time Faculty   •   4 Specialized Labs   •   100% Graduate Placement
   (Stats breathe naturally without floating SaaS boxes or QA badges)

3. RESEARCH & BUILDS SHOWCASE (Curated Editorial, No Carousel):
   - Headline: "Featured Systems & Engineering Builds"
   - Asymmetric 2/3 + 1/3 Layout:
     - Left (Lead Feature): Pera Swarm Autonomous Robotics Platform
       Large 16:9 technical media, architectural description, JetBrains Mono stack tags.
     - Right (Stacked Features): 
       1. Neuromorphic Network-on-Chip (RISC-V / SystemC)
       2. Smart Agro-Industrial Automated Greenhouse (Edge IoT)
   - Refined baseline link: "View all 6 verified departmental projects →"

4. CONSTITUENT GATEWAYS (Minimalist Index):
   - 4-column unboxed editorial index separated by subtle vertical hairline rules:
     01 Prospective Students  |  02 Current Undergrads  |  03 Alumni Network  |  04 Industry & Partners
     Clear two-line descriptions of pathways, curricula, and collaboration opportunities.

5. HALL OF FAME & VICTORIES (Typographic Ledger):
   - Elegant chronological ledger of verified competition victories:
     15.03.2026 — IDEALIZE 2026 National Champions (Team CogniX)
     28.02.2026 — OctWave 3.0 National Robotics Second Runners-Up
     14.01.2026 — Codefest 2026 Tertiary Category Finalists
     Clean institutional provenance, verified dates, zero card clutter.

6. QUIET FOOTER with discrete Developer Debug Overlay switch:
   `[Enable Data Pipeline Debug Mode (?debug=1)]`
```

---

## 7. Next Steps & Approval Request

Per instructions, **application code will not be modified until this audit and redesign plan are formally reviewed and approved**.

Upon approval, implementation will proceed systematically:
1. **Developer Debug Overlay**: Relocate all `DataStatusBadge` instances into an unobtrusive debug overlay toggled via `?debug=1` or footer switch.
2. **Homepage Transformation**: Implement the editorial split hero, integrated metric ledger, curated flagship project layout (retiring the carousel), and chronological achievements ledger.
3. **Projects Hub & Detail Refinement**: Implement the magazine-style project grid, clean text filters, and two-column Apple-style technical spec layout.
4. **Alumni Hub Polish**: Implement the decade-grouped cohort archive and clean venture showcase without internal disclaimer banners.
5. **Re-Verification**: Verify zero axe-core accessibility violations, 90+ Lighthouse scores, and responsive fidelity at 360px and 1280px.
