# Accessibility Audit Report

## Audit Overview
- **Product / Feature**: TypeUI design-comparison harness (single page, five themed panels + theme filter toolbar)
- **Standard**: WCAG 2.2 Level AA
- **Date**: 2026-12-17
- **Auditor**: AccessibilityAuditor (subagent)
- **Scope audited**: `index.html`, `css/harness.css`, `css/themes/{shadcn,glassmorphism,brutalism,neumorphism,editorial}.css`, `js/theme-toggle.js`, `snippets/*.html` (reference fragments; not served standalone)
- **Tools used**: Chromium (Playwright) at 1280/640/320 px viewports; axe-core 4.10.2 (`wcag2a, wcag2aa, wcag21a, wcag21aa, wcag22aa`); scripted contrast math over computed styles (including analytic worst-case compositing of translucent glass layers); scripted keyboard walk (Tab / Arrow / Home / End); text-spacing override injection; `prefers-reduced-motion: reduce` emulation; JavaScript-disabled browser context.

## Summary
| Severity | Count |
|---|---|
| Blocker | 0 |
| Major | 2 |
| Minor | 4 |

**WCAG conformance**: DOES NOT CONFORM (two AA failures: 1.4.3, 2.1.1/4.1.2).
**Assistive-technology compatibility**: PARTIAL — DOM/ARIA/keyboard verified in Chromium; no real screen reader available in this environment.

## Findings

| ID | Severity | Criterion | Location | Evidence (computed) | Recommended fix | Owner file |
|---|---|---|---|---|---|---|
| A11Y-01 | Major | 1.4.3 Contrast (Minimum) | 7 text nodes in the dark harness chrome: `.theme-filter__label` "Design system"; `.panel-label .n` "Panel 01–05" (×5); footer note "Tokens shown are verbatim…" | `#6f6f7a` on `#121216` = **3.76:1** (11 px); `#6f6f7a` on `#0b0b0d` = **3.96:1** (12–13 px). Both need 4.5:1. Confirmed independently by axe-core (7 nodes, impact *serious*). | Use `#8b8b95` (5.57:1 on `#121216`, 5.77:1 on `#0b0b0d`) or `#9a9aa4` (6.8:1 / 7.05:1). | `index.html` (inline `<style>` + footer `<p>`), `css/harness.css` (`.panel-label .n`); same token duplicated in `js/theme-toggle.js` `FALLBACK_CSS` and `snippets/theme-toggle.html` |
| A11Y-02 | Major | 2.1.1 Keyboard / 4.1.2 Name, Role, Value | 6 CTA anchors without `href` in `.sd` (shadcn), `.br` (brutalism), `.nm` (neumorphism) panels: "Get started", "Read the docs" ×3 panels | Anchors without `href` are not focusable and expose no link/button role. Verified in the Tab walk: focus goes toolbar → `.gm` links → `.ed` links → body; the 6 controls are skipped entirely and cannot be activated by keyboard or announced as controls. They also carry `cursor:pointer` and button styling. | Add a real `href` (as the `.gm`/`.ed` panels do) or use `<button type="button">`; if intentionally inert demo chrome, render as plain text and remove `cursor:pointer`. | `index.html`, `snippets/neumorphism.html` |
| A11Y-03 | Minor | 1.4.11 Non-text Contrast | `.br .btn:focus-visible` outline | Outline `#1856FF` against the concrete field `#BFBBB4` = **2.88:1** (needs 3:1). Against the button's `#111827` shadow it is 3.22:1. Only reachable once A11Y-02 is fixed. | Darken the ring, e.g. `#0F3FD6` (4.03:1 on concrete), or add a dark outer ring / double outline. | `css/themes/brutalism.css` |
| A11Y-04 | Minor | 2.3.3 Animation from Interactions (AAA; advisory at AA) | `.br .btn` transitions; `.theme-filter__btn` transitions | Under `prefers-reduced-motion: reduce`: `.br .btn` still `transition: transform 0.06s, box-shadow 0.06s`; toolbar buttons still `transition: background-color .15s, border-color .15s, color .15s`. `.gm`, `.nm`, `.ed` correctly resolve to `none`. | Add a `@media (prefers-reduced-motion: reduce)` block (or extend the existing one in `harness.css`/inline style) turning these transitions off. | `css/themes/brutalism.css`, `index.html` inline `<style>` |
| A11Y-05 | Minor | APG toolbar pattern (advisory) | `[role="toolbar"]` in the theme filter | All six toggle buttons are Tab stops (measured 43×28 … 122×28); APG recommends a single Tab stop with roving `tabindex` and arrow-key navigation. Arrow keys already work, so this is a tab-count annoyance, not a barrier. | Implement roving `tabindex` (active button `0`, others `-1`) in `enableArrowKeys`/`addButton`. | `js/theme-toggle.js` |
| A11Y-06 | Minor | Landmark structure (advisory, 2.4.1 best practice) | Whole document | Only one landmark exists (`header`); no `<main>`. Also, each `.panel-label` `<section>` contains only the label/heading while the panel itself is a sibling, so the repeated `<h3>` ("Ship background work…") ×5 is not grouped under its `<h2>`. | Wrap page content in `<main>`; give each panel `aria-labelledby` pointing at its `h2` or wrap label+panel in one `<section>`. | `index.html` |

## Pass List (verified with computed values)
- **1.4.3 Contrast**: all remaining 115 text/background pairs pass. Glassmorphism worst case (white glass at minimum alpha 0.68/0.76 composited over the darkest field spot `#A7AAC1` derived from the actual gradients): body/headings `#141414` **14.53:1**, sub `#3A344E` **9.3:1**, eyebrow `#0F3FD6` **6.13:1**, "healthy" `#056B39` on pill **5.41:1**, secondary button text **16.6:1**; white on the primary-button gradient **5.51:1** (weakest stop `#1856FF`) to **7.58:1** (`#0F42D6`). axe-core marked 12 glass nodes *incomplete* (cannot evaluate over gradients); the analytic worst case above covers them.
- **2.4.7 / 1.4.11 Focus visible**: every focusable element shows a visible ring: toolbar `#e8e8ea` on `#121216` **15.27:1**; glass `#0F3FD6` **6.52:1**; neumorphism `#4338CA` **6.33:1**; editorial `#9C2B12` **6.81:1**; shadcn `#000` on `#fff` **21:1**.
- **2.1.1 Keyboard**: toolbar reachable; ArrowRight/ArrowDown, ArrowLeft/ArrowUp wrap correctly, Home/End jump to first/last (verified: `All → shadcn → glassmorphism → shadcn → editorial → All`); no keyboard trap (Tab wraps to document after the last link).
- **2.4.3 Focus order**: header → toolbar → glassmorphism links → editorial links; matches visual order.
- **2.5.8 Target size (minimum)**: all focusable targets ≥ 24×24 px (toolbar buttons 28 px tall; shadcn 32; brutalism 44; glassmorphism 44; neumorphism 48; editorial 48).
- **1.4.10 Reflow**: no horizontal scroll or overflowing elements at 1280, 640 and 320 px (`scrollWidth == innerWidth` at all three).
- **1.4.4 Resize text**: 640 px viewport (≈200 % of 1280) shows no loss of content.
- **1.4.12 Text spacing**: with line-height 1.5, letter-spacing 0.12em, word-spacing 0.16em and 2em paragraph margins injected, no clipping and no horizontal scroll.
- **1.3.1 / 2.4.6 Heading order**: `h1 → h2 → h3` in document order, no skipped levels.
- **3.1.1 / 2.4.2**: `lang="en"`, descriptive title.
- **4.1.2 Name, Role, Value**: toolbar has `role="toolbar"` + `aria-labelledby`; toggle buttons expose `aria-pressed` and update it on activation (verified: `glassmorphism:true`, others `false`); filter state is also mirrored in the status text.
- **4.1.3 Status messages**: `role="status" aria-live="polite" aria-atomic="true"` announces "Showing 1 of 5 panels" / "Showing all 5 panels" on change.
- **1.1.1 / 1.4.1**: no images; decorative `orb`, progress `track`, folio, index numerals and the status dot are all `aria-hidden="true"`; colour swatches are paired with text labels.
- **2.4.11 Focus not obscured**: no sticky/fixed overlays; focused elements scroll fully into view.
- **Progressive enhancement (no-JS)**: with JavaScript disabled the toolbar stays `hidden` (`display:none`, 0 buttons), all five panels remain visible, no isolation style is injected, no horizontal scroll.
- **Reduced motion**: respected in `.gm`, `.nm`, `.ed` (transition resolves to `none`).

## Not Tested / Limitations
- **Real screen readers** (NVDA, JAWS, VoiceOver) and **voice/switch control** — none available in this environment; ARIA was verified structurally only.
- **Forced-colors / Windows High Contrast mode** and OS-level text scaling.
- **Exact browser 200 % zoom** — approximated with a 640 px viewport.
- **Mobile touch spacing on physical devices** (2.5.8 was measured in Chromium only).
- `compare.html` and `snippets/{glassmorphism,editorial,neumorphism}.html` were read as reference markup; the audit targets the served page (`index.html`).

## Notes / Watch Items
- `.sd .ok`, `.br .ok` and `.nm .ok` currently render in the inherited dark text colour because `.stat .n` (0,3,0 specificity) beats `.ok` (0,2,0) — this *passes* contrast today. If that specificity bug is fixed so the green applies, `#16A34A` on white is only **3.3:1** and would fail 1.4.3 at 20 px/600–900 weight in shadcn/brutalism (use `#137333`-class green instead, as neumorphism/editorial already do).
- The glassmorphism stylesheet's own contrast notes match the measured worst case (all glass text pairs ≥ 5.4:1).

## Re-audit (2026-12-17)

Re-verification against the served page after remediation of A11Y-01…06. Same toolchain: Chromium via Playwright, axe-core 4.10.2 (`wcag2a, wcag2aa, wcag21a, wcag21aa, wcag22aa`), scripted contrast math over computed styles, keyboard walk, reduced-motion emulation, JS-disabled context, 320 px reflow.

### Per-finding status

| ID | Status | Measured evidence |
|---|---|---|
| A11Y-01 | **FIXED** | `#8b8b95` now used everywhere the `#6f6f7a` token appeared. Computed: toolbar label on `#121216` = **5.57:1** (was 3.76); `.panel-label .n` ×5 and footer note on `#0b0b0d` = **5.77:1** (was 3.96). axe-core color-contrast violation: **gone** (was 7 nodes). Lowest remaining text pair on the page is 4.83:1 (shadcn eyebrow / 12 px stat labels). |
| A11Y-02 | **FIXED** | All six anchors now have `href="#"` and are in the Tab sequence: shadcn 108×32 / 128×32, brutalism 130×44 / 147×44, neumorphism 140×48 / 161×48. Visible focus rings measured: `#000` 2 px (shadcn), `#0F3FD6` 3 px (brutalism), `#4338CA` 3 px (neumorphism). Full Tab walk: toolbar → 2+2+2+2+2 panel links → body (wrap), no trap. |
| A11Y-03 | **FIXED (residual note)** | Outline now `#0F3FD6`: **4.06:1** against the concrete field `#BFBBB4` (was 2.88, needs 3). Residual: where the 3 px ring overlaps the button's 6 px offset shadow the ratio is 2.28:1 (and 2.18:1 against the coral `#DD614C` fill) — consider a larger offset or a light gap ring if strict 1.4.11 against every adjacent colour is required. |
| A11Y-04 | **FIXED** | Under `prefers-reduced-motion: reduce`, computed transitions are `none` for `.br .btn`, `.theme-filter__btn`, and (unchanged) `.gm/.nm/.ed .btn`. |
| A11Y-05 | **FIXED** | Roving tabindex verified: initial tab stops `All:0`, all others `-1`; ArrowRight/ArrowDown, ArrowLeft/ArrowUp, Home, End move focus **and** the tab stop (wrap-around confirmed); Tab from the toolbar leaves it to the first panel link. Filter selection moves the tab stop to the pressed button (`glassmorphism:0`). |
| A11Y-06 | **FIXED** | Landmarks: `header`, `main`, `footer`. Five `role="region"` panels whose `aria-labelledby` all resolve (`panel-{sd,gm,br,nm,ed}-label` → panel names). Heading sequence `H1 H2 H3` ×5, no skips. |

### Isolation / trailing divider regression check

Filtering to glassmorphism: `body[data-theme-filter="gm"]`, status "Showing 1 of 5 panels", visible groups `["gm"]`, **0 of 4 `hr.hr` visible** (new selector `body[data-theme-filter] hr.hr[data-theme-group]` works even though the `hr` now live inside `<main>`), 2 visible links, tab stop on the pressed button. Reset: all 5 panels and 4 `hr` visible, status "Showing all 5 panels". No regression.

### Other re-checks

- **No-JS**: toolbar `display:none`, 0 buttons, all five panels visible, 4 `hr` visible, no horizontal scroll.
- **Reflow**: `scrollWidth == innerWidth` at 1280 and 320 px, no overflowing elements (after the `<main>`/`<footer>` restructuring).
- **axe-core**: **0 violations**, 24 passes, 12 incomplete (color-contrast over the glassmorphism gradients only). The analytic worst case for those 12 covers them: all glass text pairs ≥ 5.4:1 (primary button white on `#1856FF` = 5.51:1 is the weakest).
- **New findings**: none beyond the A11Y-03 residual note above. The `.ok` specificity watch item from the first audit is unchanged (still renders dark text, still passes).

### Updated verdict

| Severity | Before | After |
|---|---|---|
| Blocker | 0 | 0 |
| Major | 2 | 0 |
| Minor | 4 | 1 (A11Y-03 residual) |

**WCAG 2.2 AA**: no failing success criteria remain in the tested scope — **CONFORMS for the audited scope** (previously DOES NOT CONFORM), with the standing caveat that real assistive-technology testing (NVDA/JAWS/VoiceOver) was not possible in this environment and remains outstanding for full conformance.
