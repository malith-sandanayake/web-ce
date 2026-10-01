# Design System Specification & Token Architecture

**Department of Computer Engineering (CE.PDN), University of Peradeniya**  
**Design Philosophy:** *Apple product clarity and restraint meets academic gravitas and computer engineering atmosphere.*

---

## 1. Design References & Source Attribution

To ensure the design avoids the generic "AI-generated SaaS" look (purple gradients, glowing blobs, bloated cards, centered everything, meaningless stock slogans), this design system directly adapts concrete patterns from the following studied reference pages:

### 1.1 Apple Reference Pages Studied
1. **Apple Product Overview Pages (iPhone 16 Pro, Mac Studio)**
   - *Studied at:* `https://www.apple.com/iphone-16-pro/` and `https://www.apple.com/macbook-pro/`
   - *Patterns Borrowed:*
     - **Typography Scale & Tracking:** Oversized display headlines with tight optical tracking (`-0.025em` to `-0.03em`) paired with generous line height for body (`1.6`).
     - **Pacing & Breathing Room:** Generous vertical whitespace (`64px`–`80px` on mobile phones, scaling smoothly via clamp up to `160px`–`192px` on desktop) allowing one central idea to dominate the viewport.
     - **Translucent Navigation:** A slim, sticky `56px` header (`rgba(250, 250, 252, 0.85)` with `backdrop-filter: blur(20px)`) with a solid background fallback (`var(--color-bg-base)`) for browsers lacking backdrop-filter support.
     - **Optical Hairlines:** 1px hairline borders (`rgba(0, 0, 0, 0.08)` / `rgba(255, 255, 255, 0.10)`) replacing heavy drop-shadow card containers.
2. **Apple Newsroom**
   - *Studied at:* `https://www.apple.com/newsroom/`
   - *Patterns Borrowed:*
     - High-contrast, card-based editorial hierarchy.
     - Timestamp and category eyebrow in small, crisp type directly above headlines.
     - Fixed 16:9 photography aspect ratios with zero arbitrary distortions.

### 1.2 Academic CS/CE Benchmark Pages Studied (from `BENCHMARK.md`)
1. **Stanford Computer Science** (`https://www.cs.stanford.edu/`)
   - *Pattern Borrowed:* **Hero Persona.** Replaced the generic sliding carousel with a single portrait of an authentic researcher paired with a quote in a refined serif. *(Note: Must use a clearly marked placeholder until a consented student/researcher is provided).*
2. **Carnegie Mellon University - School of Computer Science** (`https://cs.cmu.edu/`)
   - *Pattern Borrowed:* **"By the Numbers" Credibility Bar.** High-impact metrics placed directly beneath the hero section. *(Note: Only verified numbers from CE.PDN site/docs may be displayed; all others must be marked with a placeholder badge).*
3. **MIT EECS** (`https://www.eecs.mit.edu/`)
   - *Pattern Borrowed:* **Curricular & Research Rigor.** Visual prerequisite graphs, granular course module cards (ILOs, credits, textbook references), and clear tripartite tracks (AI, Systems, Networks).
4. **ETH Zurich D-INFK** (`https://inf.ethz.ch/`)
   - *Pattern Borrowed:* **Utilitarian Speed & Strict Dating.** Zero-delay hero rendering, standardized `DD.MM.YYYY` date formatting across all events and news, and robust keyboard skip-links.
5. **National University of Singapore (NUS) Computing** (`https://www.comp.nus.edu.sg/`)
   - *Pattern Borrowed:* **Curated Project Showcases & Alumni Startup Incubator.** Highlighting student-built real-world systems (robotics, IoT for agriculture, assistive tech) and showcasing alumni-founded enterprises.
6. **University of Washington - Paul G. Allen School** (`https://www.cs.washington.edu/`)
   - *Pattern Borrowed:* **Audience Gateways.** Four distinct entry points on the homepage: *Prospective Students*, *Current Undergrads*, *Alumni & Donors*, *Industry & Research Partners*.
7. **IIT Madras CSE** (`https://www.cse.iitm.ac.in/`) & **University of Moratuwa CSE** (`https://cse.mrt.ac.lk/`)
   - *Pattern Borrowed:* **Permanent Hall of Fame.** Granular contest victory records detailing competition name, winning project title, roster of student members with batch codes, and faculty mentors.

---

## 2. Color Palette & Mathematical Contrast Verification

> [!NOTE]
> All contrast ratios below are calculated via an automated WCAG 2.1 algorithm (`calculate_contrast.py`). Every single text and accent pairing exceeds the strict **4.5:1** AA threshold across all surface tiers (base canvas, cards, subtle sections, and inset inputs).

### Primary Palette: Peradeniya Engineering Maroon

| Token | Light Mode Value | Dark Mode Value | Usage |
| :--- | :--- | :--- | :--- |
| `--color-bg-base` | `#fafafc` | `#000000` | Root canvas |
| `--color-bg-surface` | `#ffffff` | `#141416` | Cards, bento modules |
| `--color-bg-surface-subtle` | `#f4f4f7` | `#1c1c1f` | Section contrast strips |
| `--color-bg-surface-inset` | `#ebebef` | `#26262a` | Inset pills, search input |
| `--color-text-primary` | `#1d1d1f` | `#f5f5f7` | Main headings & body |
| `--color-text-secondary` | `#525257` | `#a1a1a6` | Subtitles, summaries |
| `--color-text-tertiary` | `#636366` | `#98989d` | Captions, metadata, mono |
| `--color-accent-primary` | `#8b1e2d` | `#f06277` | Primary CTAs, active links |
| `--color-accent-hover` | `#721623` | `#f87185` | Hover on accent elements |
| `--color-signal-verified` | `#1b7340` | `#30d158` | Verified data badge |
| `--color-signal-placeholder` | `#9a3412` | `#ffd60a` | Placeholder data badge |

### Computed Contrast Ratios (Automated Output)

```
LIGHT MODE CONTRAST MATRIX (Min threshold: 4.50:1):
-------------------------------------------------------------------------
text-primary (#1d1d1f)       on bg-base (#fafafc):           16.14:1 [PASS]
text-primary (#1d1d1f)       on bg-surface (#ffffff):        16.83:1 [PASS]
text-primary (#1d1d1f)       on bg-surface-subtle (#f4f4f7): 15.33:1 [PASS]
text-primary (#1d1d1f)       on bg-surface-inset (#ebebef):  14.15:1 [PASS]

text-secondary (#525257)     on bg-base (#fafafc):            7.45:1 [PASS]
text-secondary (#525257)     on bg-surface (#ffffff):         7.77:1 [PASS]
text-secondary (#525257)     on bg-surface-subtle (#f4f4f7):  7.08:1 [PASS]
text-secondary (#525257)     on bg-surface-inset (#ebebef):   6.53:1 [PASS]

text-tertiary (#636366)      on bg-base (#fafafc):            5.74:1 [PASS]
text-tertiary (#636366)      on bg-surface (#ffffff):         5.99:1 [PASS]
text-tertiary (#636366)      on bg-surface-subtle (#f4f4f7):  5.45:1 [PASS]
text-tertiary (#636366)      on bg-surface-inset (#ebebef):   5.04:1 [PASS]

accent-primary (#8b1e2d)     on bg-base (#fafafc):            8.68:1 [PASS]
accent-primary (#8b1e2d)     on bg-surface (#ffffff):         9.05:1 [PASS]
accent-primary (#8b1e2d)     on bg-surface-subtle (#f4f4f7):  8.24:1 [PASS]
accent-primary (#8b1e2d)     on bg-surface-inset (#ebebef):   7.61:1 [PASS]

signal-verified (#1b7340)    on bg-base (#fafafc):            5.64:1 [PASS]
signal-verified (#1b7340)    on bg-surface (#ffffff):         5.88:1 [PASS]
signal-verified (#1b7340)    on bg-surface-subtle (#f4f4f7):  5.35:1 [PASS]
signal-verified (#1b7340)    on bg-surface-inset (#ebebef):   4.94:1 [PASS]

signal-placeholder (#9a3412) on bg-base (#fafafc):            7.01:1 [PASS]
signal-placeholder (#9a3412) on bg-surface (#ffffff):         7.31:1 [PASS]
signal-placeholder (#9a3412) on bg-surface-subtle (#f4f4f7):  6.66:1 [PASS]
signal-placeholder (#9a3412) on bg-surface-inset (#ebebef):   6.15:1 [PASS]

DARK MODE CONTRAST MATRIX (Min threshold: 4.50:1):
-------------------------------------------------------------------------
text-primary (#f5f5f7)       on bg-base (#000000):           19.29:1 [PASS]
text-primary (#f5f5f7)       on bg-surface (#141416):        16.90:1 [PASS]
text-primary (#f5f5f7)       on bg-surface-subtle (#1c1c1f): 15.61:1 [PASS]
text-primary (#f5f5f7)       on bg-surface-inset (#26262a):  13.84:1 [PASS]

text-secondary (#a1a1a6)     on bg-base (#000000):            8.16:1 [PASS]
text-secondary (#a1a1a6)     on bg-surface (#141416):         7.15:1 [PASS]
text-secondary (#a1a1a6)     on bg-surface-subtle (#1c1c1f):  6.61:1 [PASS]
text-secondary (#a1a1a6)     on bg-surface-inset (#26262a):   5.86:1 [PASS]

text-tertiary (#98989d)      on bg-base (#000000):            7.31:1 [PASS]
text-tertiary (#98989d)      on bg-surface (#141416):         6.41:1 [PASS]
text-tertiary (#98989d)      on bg-surface-subtle (#1c1c1f):  5.92:1 [PASS]
text-tertiary (#98989d)      on bg-surface-inset (#26262a):   5.25:1 [PASS]

accent-primary (#f06277)     on bg-base (#000000):            6.72:1 [PASS]
accent-primary (#f06277)     on bg-surface (#141416):         5.89:1 [PASS]
accent-primary (#f06277)     on bg-surface-subtle (#1c1c1f):  5.44:1 [PASS]
accent-primary (#f06277)     on bg-surface-inset (#26262a):   4.82:1 [PASS]

signal-verified (#30d158)    on bg-base (#000000):           10.39:1 [PASS]
signal-verified (#30d158)    on bg-surface (#141416):         9.10:1 [PASS]
signal-verified (#30d158)    on bg-surface-subtle (#1c1c1f):  8.41:1 [PASS]
signal-verified (#30d158)    on bg-surface-inset (#26262a):   7.46:1 [PASS]

signal-placeholder (#ffd60a) on bg-base (#000000):           14.88:1 [PASS]
signal-placeholder (#ffd60a) on bg-surface (#141416):        13.03:1 [PASS]
signal-placeholder (#ffd60a) on bg-surface-subtle (#1c1c1f): 12.04:1 [PASS]
signal-placeholder (#ffd60a) on bg-surface-inset (#26262a):  10.68:1 [PASS]
```

---

## 3. Typography Architecture & Self-Hosting

### 3.1 Typeface Selection
1. **Primary Interface & Body:**  
   `-apple-system, BlinkMacSystemFont, "Inter", "Segoe UI", system-ui, "Noto Sans Sinhala", "Noto Sans Tamil", sans-serif`  
   *Self-hosted via `@fontsource-variable/inter`*.
2. **Single Chosen Editorial Serif:**  
   `"Source Serif 4", Georgia, serif`  
   *Self-hosted via `@fontsource-variable/source-serif-4`*. Selected over Newsreader for superior rendering at small sizes and high optical fidelity across digital displays.
3. **Computer Engineering Accent:**  
   `"JetBrains Mono", SFMono-Regular, Menlo, Monaco, monospace`  
   *Self-hosted via `@fontsource/jetbrains-mono`*.
4. **Sinhala & Tamil Line-Height Rule:**  
   `--line-height-sinhala-tamil: 1.85`. Applied automatically via `:lang(si), [lang="si"], :lang(ta), [lang="ta"]` to ensure clear legibility for complex South Asian ligatures.

### 3.2 Weight Discipline
Only three weights are permitted throughout the application:
- `400` (Regular)
- `500` (Medium)
- `600` (Semibold)

---

## 4. Spacing, Section Rhythm & Hairlines

- **Mobile Section Spacing:** `64px` to `80px` on phone viewports (`360px` to `480px`).
- **Desktop Section Spacing:** Scales smoothly up to `160px` to `192px` on desktop viewports (`1280px`+) using `clamp(4rem, 6vw + 1.5rem, 10rem)` and `clamp(5rem, 8vw + 2rem, 12rem)`.
- **Containers:** Max width for reading prose is strictly capped at `68ch` (~720px).
- **Hairlines:** Thin `1px` optical borders (`rgba(0,0,0,0.08)` / `rgba(255,255,255,0.10)`) define structural boundaries without heavy drop shadows.

---

## 5. Engineering Imagery & Layout Restraint

- **Imagery First:** Real laboratory hardware, student robotics testbenches, and verified schematics replace generic decorative wallpaper.
- **Image Slot System (`ImageSlot.tsx`):**
  - Enforces fixed aspect ratios (`16/9`, `4/3`, `1/1`, `3/2`) preventing Cumulative Layout Shift (CLS).
  - Semantic `<figure>` and `<figcaption>` structure.
  - Mandatory illustrative notation: Any conceptual or mock diagram must be clearly labeled with an `Illustrative diagram` badge and caption.
  - Neutral placeholder slot with camera icon for missing assets, preventing layout jumping when official photos are added.
- **Elimination of Decorative Noise:** Full-screen background SVG grids and repetitive sine wave dividers are completely removed in favor of clean whitespace, typographic scale, and quiet hairline rules (`border-border-hairline`).
- **Signature Engineering Band:** The interactive logic circuit trace is restricted to ONE dedicated, contained systems band, remaining 100% static when `prefers-reduced-motion: reduce` is active.

---

## 6. Component Catalog, Debug Mode & Data Integrity

- **Developer Debug Overlay (`DebugOverlay.tsx` & `useDebugMode`):**
  - **Public UI Cleanliness:** All `DataStatusBadge` instances (`[VERIFIED LIVE SOURCE]`, `[DRAFT / PLACEHOLDER]`) are **strictly hidden by default** from regular site visitors.
  - **Inspection Mode:** Activated via query parameter `?debug=1` or the footer switch `Data Debug (?debug=1)`.
  - **Quiet Prototype Notice:** The footer explicitly includes `"Prototype. Some content is illustrative."`
  - **Build Safeguard:** Enforced via `npm run check:placeholders`, which audits data files and prevents production builds with unvetted placeholders.
- **Header & Wordmark Slot:** Uses clean typography ("Department of Computer Engineering, University of Peradeniya") with a reserved, bordered slot for the official crest once confirmed by the HOD.
- **Backdrop-Filter Navigation:** Includes a solid background fallback (`var(--color-bg-base)`) for browsers where CSS `backdrop-filter` is unsupported or disabled.
- **Tap Target Discipline:** All interactive buttons and links enforce `min-height: 44px` (`min-h-[44px]` or `py-3`) for mobile accessibility.

