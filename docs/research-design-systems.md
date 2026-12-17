# Deep research: design systems, web fonts, and design skills (2026)

Date: 2026-12-17 · Full evidence in the four part reports:
[01-design-systems](research/01-design-systems.md) ·
[02-web-fonts](research/02-web-fonts.md) ·
[03-design-skills](research/03-design-skills.md) ·
[04-trends](research/04-trends.md)

Every factual claim below carries a primary source either inline or in the linked part report.
Opinions are labelled **[opinion]**.

## 1. Design systems comparison

| System | Token architecture | Fonts | License | WCAG 2.2 AA record | Best for |
|---|---|---|---|---|---|
| **shadcn/ui** | CSS vars + Tailwind `@theme inline`, semantic pairs, one `--radius` | none of its own | MIT | Radix-based, no published conformance statement | "You own the code" baselines |
| **Radix Themes** | 12-step perceptual scales, 9-step type (12→60px) and spacing (4→64px), `--scaling` | none of its own | MIT | WAI-ARIA primitives, APCA-documented text steps | Fastest credible accessible product UI |
| **Geist / Vercel** | 10 scales × 10 steps, job-mapped; role-named type classes | Geist Sans / Geist Mono | Font OFL 1.1 | high-contrast design, no conformance statement | Marketing + dev-tool UI |
| **Material 3** | 3 tiers: key colors → tonal palettes → roles; algorithmic seed color | Roboto default | Apache-2.0 (web) / docs proprietary | per-role `on-` pairs documented as accessible | Adaptive color on mobile |
| **IBM Carbon** | primitive → theme → component tokens; 4 themes; 18-step type equation from 12px | IBM Plex | Apache-2.0 | published 4.5:1 / 3:1 palette table, 3:1 focus | Dense enterprise/data UI |
| **Microsoft Fluent 2** | exactly 2 layers: global → alias tokens | Segoe UI | MIT / assets licensed separately | high-contrast + 4.5:1 body mandate | Enterprise UI, global/alias teaching |
| **GitHub Primer** | Style Dictionary pipeline, 9 color themes | varies | MIT | a11y foundations + automated contrast check in CI | Multi-theme token pipelines |
| **Shopify Polaris** | Polaris Web Components (React repo archived 2026-09-11) | varies | custom Shopify license | not verified | Commerce admin study only |
| **USWDS** | Sass token system (families, spacing units, measure) | varies | CC0 1.0 (icons/fonts excepted) | Section 508 context, component-level guidance | Public-institution pages |
| **GOV.UK** | Sass helpers/classes, responsive 5px-unit scale, type scale points | GDS Transport | MIT (frontend) / OGL site | published accessibility strategy + statement | Trust-critical, content-first services |

Maintenance snapshot (GitHub API, 2026-12-17): shadcn 130.8k★ active · Carbon v11.123.0 very active ·
Radix Themes slower (last push 2026-04-11) · Polaris React **archived**.

**Three token philosophies** [opinion]: single-source CSS vars (shadcn), multi-layer semantic
(Carbon/Fluent/Primer), algorithmic seed color (Material 3). Showing one page under all three is
more instructive than ten component libraries.

## 2. Top 5 font pairings

All families are SIL OFL 1.1 (license links in [02-web-fonts](research/02-web-fonts.md#font-table));
measured latin woff2 sizes in parentheses.

| # | Pairing | Fits | Why |
|---|---|---|---|
| 1 | **Geist + Geist Mono** (29.4 KB + mono) | minimal | one variable family under one [OFL license](https://github.com/vercel/geist-font/blob/main/LICENSE.txt); one visual voice across UI and code |
| 2 | **Plus Jakarta Sans + JetBrains Mono** (27.3 + 40.4 KB) | glass | open counters survive blurry backdrops; tall mono x-height holds in tiny labels |
| 3 | **Space Grotesk + Commit Mono + Darker Grotesque** (22.3 KB + self-hosted + 23.9 KB) | brutalist | idiosyncratic terminals are the point; Darker Grotesque (x/upm 0.404) is a poster face only |
| 4 | **Instrument Sans + IBM Plex Mono** (57.3 + 14.6 KB/weight) | soft UI | playful neo-grotesque softens neumorphic shadows; `wdth` axis condenses labels |
| 5 | **Inter + Fira Code + Instrument Serif** (72.9 + 36.3 + 21.0 KB) | editorial | robust long-form sans; cheap high-contrast serif without Fraunces' 67.4 KB |

Measured x-height/upm: Inter 0.546 · JetBrains Mono 0.550 · Geist 0.530 · Space Grotesk 0.486 ·
Darker Grotesque 0.404 (needs ~25% larger px). Pair a mono within ~0.02 x/upm of the sans for
cohesion; mismatch deliberately for contrast. **[opinion]** on the pairings themselves.

Harness finding, already fixed: the Fontshare URL for Darker Grotesque returns HTTP 200 with an
empty 1-byte CSS body (verified again by curl on 2026-12-17), while Google Fonts serves a 23.9 KB
woff2 — `index.html` now loads Darker Grotesque from Google Fonts. Current Google Fonts request:
187.7 KiB raw but ~124.4 KiB unique after browser dedupe.

## 3. Ranked: next 5 design systems to add to the harness

| # | System | Rationale | Effort |
|---|---|---|---|
| 1 | **Radix Themes** | cleanest perceptual color scale + documented type/spacing steps; pure CSS vars, easy static reproduction; also the best a11y case | S–M |
| 2 | **IBM Carbon** | the canonical multi-layer token system; 4 themes + productive/expressive type split is the most instructive contrast with shadcn | M–L |
| 3 | **GOV.UK** | ruthless content-first discipline, responsive type scale; the opposite philosophy to every aesthetic panel here | S–M |
| 4 | **Geist / Vercel** | Swiss + terminal in one; already partially represented by the Geist font; role-named type classes make a clean demo | M |
| 5 | **Material 3** | algorithmic seed-color is the third token philosophy; worth it for the concept even though spacing docs are thin | L |

(USWDS is the 6th, mostly redundant with GOV.UK for this harness.)

## 4. Design-skill rubric applied to the TypeUI skills

Rubric (7 testable criteria, 5 anchors each): C1 token grounding · C2 a11y testability ·
C3 state/component coverage · C4 checkable do/don'ts · C5 verification loop ·
C6 ambiguity discipline · C7 output structure/scope.

| Criterion | shadcn | glassmorphism | brutalism |
|---|---|---|---|
| C1 tokens | 3 | 2 | 2 |
| C2 a11y | 2 | 2 | 1 |
| C3 states | 2 | 2 | 2 |
| C4 do/don't | 2 | 2 | 2 |
| C5 verify | 2 | 2 | 2 |
| C6 ambiguity | 3 | 2 | 2 |
| C7 structure | 3 | 3 | 3 |
| **Total /35** | **17** | **15** | **14** |

Key findings: the three files are one shared boilerplate template wrapping thin brand tokens;
brutalism's AA claim is contradicted by its own palette (`#DAA144` = 2.29:1 on white,
`#DD614C` = 3.57:1, computed); every skill claims "every accessibility statement must be
testable" yet none has a testable statement. Strongest comparable collections: anthropics/skills
`frontend-design` (anti-slop aesthetic direction), ui-ux-pro-max (verification checklist +
design data), taste-skill (real browser loop), platform-design-skills (atomic sourced rules).
Recommended fixes: executable-check gate, signature-token fidelity criterion, provenance
criterion, mechanical contrast pass/fail, one golden example per style.

## 5. Trends: what reads 2026 vs dated

- **Glass**: 2020's decorative frosted card is dated; Apple's Liquid Glass (2025, then de-transparency revisions in 2026) made glass a *functional* layer. Keep: high blur, worst-case-backdrop contrast checks, transparency escape hatch. ([04-trends](research/04-trends.md))
- **Neumorphism**: measured 1.72:1 text / 1.56:1 shadow contrast in the classic 2020 style; 2026 status is a component-level accent (claymorphism is the readable successor), not a page style.
- **Brutalism**: mainstream in marketing, marginal in dense product UI; max 2–3 high-contrast colors, shadows for hierarchy not wallpaper.
- **Editorial**: resurging as an anti-AI-sameness signal; already at risk of a serif+cream formula.
- **Minimalism/Swiss**: principles timeless; the dated tell is genericity (Inter everywhere, centered hero, three gradient cards).
- **2026 trend picture**: AI-native UI, bento (now slop-prone), tactile/soft UI, maxi-typography, dark-first, human-crafted texture.

## 6. Confidence

- **Verified** (primary source in part reports): licenses, variable axes, measured file sizes and
  x-heights, GitHub maintenance numbers, computed contrast ratios, Apple Liquid Glass timeline.
- **Opinion**: all pairings, the next-5 ranking, effort estimates, "dated" calls beyond WCAG math.
- **Not checked**: no design system has a reviewed VPAT/certification; Material 3 spacing values;
  reading-speed studies; Polaris internals; adoption data. See each part's Confidence section.
