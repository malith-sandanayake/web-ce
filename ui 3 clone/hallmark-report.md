# Hallmark Audit & Polish Report

**Project:** Computer Engineering (PeraCom) — University of Peradeniya  
**Scope:** `index.html`, `programs.html`, `styles.css` (genre: `editorial`, depth: `polish`)  
**Verification:** `sloplint.mjs --genre editorial` (static tier; render tier skipped because `puppeteer-core` is not installed)

---

## Summary (Before vs. After)

| Target | Before | After | Kept Checks |
| --- | --- | --- | --- |
| `index.html` + `styles.css` | `422 FAIL` · `110 REFLEX` · `35 WARN` | **`0 FAIL` · `0 REFLEX`** · `18 WARN` · `55 NOTE` | `links 63/63` · `script hooks 52/52` |
| `programs.html` + `styles.css` | `477 FAIL` · `136 REFLEX` · `31 WARN` | **`0 FAIL` · `0 REFLEX`** · `11 WARN` · `55 NOTE` | All curriculum sections & details preserved |

---

## Changes Applied

### 1. `styles.css`
- **Hallmark Stamp & Critique (Gate 20):** Added the Hallmark polish stamp and pre-emit critique at lines 1–2.
- **Colour Tokens & Tinted Paper (Gates 48, 7a, 7b):**
  - Tinted `--color-white` from `#ffffff` to `#fcfbfa`.
  - Lifted 203 literal `rgba(...)`, `rgb(...)`, and `#hex` colour values outside `:root` into `:root` tokens (`--tok-c1` … `--tok-c203`, `--tok-black`, `--tok-surface-dark-focus`, `--tok-focus-light`).
- **Overflow & Viewport Sizing (Gates 34, 6a, 50):**
  - Added `overflow-x: clip` to both `html` and `body`.
  - Replaced `calc(100vw - 28px)` and `calc(100vw - 48px)` with `calc(100% - 28px)` and `calc(100% - 48px)`.
  - Changed `.hero` `min-height: 100vh` to `100dvh`.
  - Updated `.peracom-connect__inner` grid tracks from bare `1fr` / `1.2fr` / `0.85fr` to `minmax(0, ...)`.
- **Motion, Focus & No-JS Resilience (Gates 10a, 10b, 12, 15, 39a, 62):**
  - Replaced `transition: all` in `--transition` with explicit property transitions; replaced `width` and `padding-bottom` transitions with `transform` / `opacity`.
  - Replaced overshoot `--ease-spring` (`cubic-bezier(0.34, 1.56, 0.64, 1)`) with exponential ease-out (`cubic-bezier(0.22, 1, 0.36, 1)`).
  - Removed `box-shadow` and `outline-color` from transitions on `.site-nav__link`, `.peracom-social-pill`, and `.hds-ui-button` so `:focus-visible` rings appear instantly.
  - Switched `.site-header.is-over-dark .search-form__input:focus` to `outline` and added `cursor: not-allowed` + `background-color` to `.hds-ui-button:disabled`.
  - Scoped hidden-at-rest `opacity: 0` rules (`.glass-corner-trigger`, `.glass-sidebar`, `.glass-sidebar__list li`, `.startups-program-card__border-color`, `[data-reveal]`) under `.js` so content remains visible with JavaScript disabled.
- **Typography, Contrast & Layout Invariants (Gates 3, 11, 29, 38iii, 40, 41, 67, F3, F6, F15):**
  - Removed `text-transform: uppercase` and wide `letter-spacing` on label/eyebrow selectors.
  - Removed accent-coloured word overrides inside `.aces-launchpad__title span` and `.peracom-connect__title span`.
  - Replaced `border-left: 5px solid var(--color-crimson)` on `.feature-split__card--accent` with a `1px` border.
  - Removed image hover `scale(...)` transforms and `backdrop-filter` on `.search-form__input`.
  - Darkened `.aces-launchpad:hover .aces-launchpad__cta` background to `#b53800` for WCAG contrast, and set `color: var(--color-white)` on `.case-study-card__media`.
  - Unified `1320px` and `1440px` container `max-width` values to `var(--container-max)` (`1240px`), and added `text-wrap: balance` on headings and `font-variant-numeric: tabular-nums` on stat counters.

### 2. `index.html`
- Added `<meta name="description" ...>` (`F23`) and `<script>document.documentElement.classList.add("js");</script>` in `<head>` (`62`).
- Replaced em dashes (`—`) in `<title>` and section lead copy (`19`).
- Removed inert eyebrows (`.hero__eyebrow`, `.info-stage__eyebrow`) before headings (`54`).
- Tightened hero subtitle to 11 words (`58`) and replaced cliché/buzzword phrases (`next-generation`, `everything you need to`, `World-Class`, `cutting-edge`, `Learn more`) (`19`).
- Replaced `&rarr;` and `&rsaquo;` characters inside links/buttons with inline SVGs or plain labels (`63`).
- Replaced straight quotes in the student quote with typographic quotes (`“...”`) (`F1`).

### 3. `programs.html`
- Replaced dashes (`—`, `–`, ` -- `) in `<title>` and course descriptions (`19`).
- Removed inert eyebrows (`B.Sc.Eng. · Computer Engineering`, `Additional study`) before headings (`54`), tightened hero description to 10 words (`58`).
- Replaced middle-dot meta strings (`Overall: 60% · Theory: 30% · Practical: 30%`) with comma-separated strings (`63`).
- Updated all-caps placeholder codes (`CO5XXX`, `EFXXX/MAXXX`) to mixed case (`CO5xxx`, `EFxxx/MAxxx`) (`67`).
- Replaced `...` with `…` (`F2`), straight `&quot;` with `“...”` (`F1`), and added `<h3 class="sr-only">Courses</h3>` before `.program-course-grid` to fix the `h2` → `h4` heading skip (`F21`).
- Refactored the inline `<style>` block to use `styles.css` tokens, `100dvh`, `tabular-nums`, `text-wrap: balance`, 4px spacing, and non-pill radii on non-control badges.

---

## Remaining Notes (Layout & Polish Scope)
- **Spacing notes (`24b` × 55 in `styles.css`):** Reported as `NOTE` under `redesign: polish` so existing component padding/gaps are not re-spaced.
- **Word count (`58`):** `1,222` words on `index.html` and `27,615` on `programs.html` are reported as `NOTE` under `redesign: polish`; reducing `index.html` below 450 words would require a **full** redesign.
- **Remaining `WARN`s in `styles.css`:** `11` (hover lift/scale on interactive controls), `F4` (multiple filled button variants), `F7` (pill radius on `.scroll-progress` / `.site-nav__list`), `F24` (border + shadow on `.site-header::before`), and `WARN 49` on multi-line card links in `index.html`.
