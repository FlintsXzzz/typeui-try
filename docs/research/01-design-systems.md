# Design Systems Worth Studying in 2026

Research note for the TypeUI comparison harness (`index.html`, `compare.html`, `css/themes/*.css`, `snippets/*.html`). Snapshot date: **2026-12-17**. Every factual claim below carries a link to a primary source (official docs, GitHub repo/license file, or the standards body). Judgments are labelled as such and summarized in the Confidence section.

Method: official documentation and GitHub repositories were fetched directly; star counts and latest releases come from the GitHub REST API on 2026-12-17. No vendor marketing pages or third-party blogs are used as evidence. Numbers move quickly - treat maintenance figures as a snapshot, not a fact for 2027.

## Master comparison

Reference numbers in the table resolve to the source list directly below it.

| System | Philosophy (one line) | Token architecture | Type scale | Spacing | WCAG 2.2 AA record | License | Best for (opinion) | Refs |
|---|---|---|---|---|---|---|---|---|
| **shadcn/ui** | "This is not a component library. It is how you build your component library" - open code you own and compose. | CSS custom properties bridged into Tailwind via `@theme inline`; semantic background/foreground pairs (`primary`/`primary-foreground`, `muted`, `accent`, `destructive`, `border`, `input`, `ring`), chart and sidebar ramps, one `--radius` with a derived radius scale. Base palette chosen from Tailwind's Neutral/Stone/Zinc/Mauve/Olive/Mist/Taupe. | No type scale of its own - inherits Tailwind defaults; a separate Typeset doc covers typography. | Inherits Tailwind's spacing scale (not separately documented by shadcn). | Components are described as accessible and are built on Radix primitives; no published conformance statement or VPAT found. | MIT. | The baseline for "you own the code" systems and AI-assisted component distribution. | [1][2][3] |
| **Radix Themes** | Opinionated visual layer over accessible Radix Primitives, optimized for fast development and maintenance. | 12-step perceptual color scales per accent (plus alpha variants and semantic extensions `-contrast`, `-surface`, `-indicator`, `-track`); typography, spacing, radius, shadow tokens as CSS variables; a global `--scaling` factor. | 9 steps: 12/14/16/18/20/24/28/35/60px, each with paired line-height and letter-spacing. | 9 steps: 4/8/12/16/24/32/40/48/64px. | Primitives follow WAI-ARIA Authoring Practices, with focus management and keyboard navigation, tested against assistive tech; text color steps are documented against APCA (Lc 60 and Lc 90 on a step-2 background). | MIT. | Fastest route to a credible, accessible product UI; the cleanest example of a perceptual color scale. | [4][5][6][7][8] |
| **Geist / Vercel** | Vercel's design system for consistent, high-contrast, accessible web experiences across marketing and product. | 10 color scales × 10 steps, each step mapped to a job (`100` background, `400` border, `900` secondary text, `1000` primary text); `gray` + `gray-alpha`; two background tokens; P3 where supported. Typography exposed as role classes; "Materials" for radii/fills/strokes/shadows; a grid component with `sm`/`md`/`lg` breakpoints. | Role-named classes: heading 72→14, copy 24→13, label 20→12, button 16/14/12; Geist Sans + Geist Mono. | Grid-based rather than a published numeric spacing ramp; the spacing scale is not verified. | Color system is described as high-contrast and accessible; docs warn custom borders must keep 3:1. No conformance statement found. | Font: SIL OFL 1.1. The `@vercel/geistcn` package license was not checked. | Marketing pages and developer-tool product UI; the closest thing to "Swiss + terminal" in one system. | [9][10][11][12][13] |
| **Material 3 (Material You)** | Google's adaptive, expressive design language; personalization through dynamic color generated from a seed. | Three tiers: key colors → tonal palettes (tone 0-100) → color roles (`primary`, `on-primary`, `primary-container`, `surface-container-*`, `outline`…) that components consume. Material Web exposes them as `--md-sys-color-*`, `--md-ref-typeface-*` and `--md-sys-typescale-*` custom properties. | 5 roles (display, headline, title, body, label) × 3 sizes (small/medium/large) = 15 styles; each has font, size, line-height and weight tokens. M3 Expressive adds emphasized variants (not verified from m3.material.io). | Commonly described as a 4/8dp grid - **not verified** from a primary source in this session. | Every color role ships an `on-` counterpart documented as accessible contrast; HCT-based generation is meant to preserve contrast (the algorithm's behavior itself was not checked). | Material Web: Apache-2.0. The design language is Google's (proprietary docs). | Mobile/Android product UI and adaptive color; the canonical algorithmic-color case study. | [14][15][16][17] |
| **IBM Carbon** | IBM's open-source system for products and experiences, split into *productive* and *expressive* modes. | IBM Design Language palette → theme tokens (core groups: background, layer, field, border, text, link, icon, support, focus, skeleton) → component tokens; four default themes (White, Gray 10, Gray 90, Gray 100) with a layering model; theme values shipped via `@carbon/themes`. | One equation from y₀ = 12px, 18 steps from 12px to 92px; two sets - productive (`-01`, task-dense) and expressive (`-02`, editorial/long-form, responsive headings). IBM Plex. | 13 steps from 2px to 160px on multiples of 2/4/8, tied to the 2x grid. | Documented contrast table for the 12-grade palette at 4.5:1 and 3:1; focus states required to pass 3:1. | Apache-2.0. | Dense enterprise/data UI; the best-documented multi-layer token system. | [18][19][20][21] |
| **Microsoft Fluent 2** | Microsoft's cross-platform design language that aims to feel native on every platform. | Exactly two layers: *global* tokens (raw values: color, type, radius, stroke, motion) and *alias* tokens (semantic meaning). Theming covers light, dark, high-contrast and brand. | Web ramp: Caption 2 10/14 → Body 1 14/20 → Subtitle 20/26 → Title 32/40 → Large Title 40/52 → Display 68/92. Separate ramps for Windows, macOS, iOS, Android. Segoe UI default, native stacks elsewhere. | Spacing is tokenized but the exact ramp is not verified. | Tokens are built for high-contrast and are stated to ensure contrast; type guidance mandates 4.5:1 for body and 3:1 for large text. | MIT for files in the repo; fonts and icons under a separate assets license (hence GitHub's "NOASSERTION"). | Enterprise product UI and studying global/alias semantics plus high-contrast theming. | [22][23][24] |
| **GitHub Primer** | GitHub's design system covering product UI, brand and marketing. | Base tokens (size, typography, motion) + functional tokens (size, spacing, typography, themes), compiled with Style Dictionary into CSS variables; nine color themes including high-contrast, colorblind, tritanopia and dimmed. | Tokenized base + functional typography; the exact ramp is not verified. | Functional `--space-*` semantic scale; exact values not verified. | Dedicated accessibility foundations and design guidance; an automated a11y contrast check runs in CI on the primitives repo. | MIT. | Developer-tool UI; the best example of a multi-theme token pipeline. | [25][26][27] |
| **Shopify Polaris** | Shopify's UI framework for a consistent merchant experience across admin, checkout, POS and customer accounts. | `polaris-tokens` in the archived monorepo; the current product is Polaris **Web Components** documented on shopify.dev. | Not verified. | Not verified. | Not verified in this session. | Custom Shopify license: reuse is limited to apps that integrate with Shopify, or standalone apps that are "dissimilar and visually distinct" from Shopify products. | Studying a very large commerce admin system and the React→web-components migration; the license limits reuse. | [28][29] |
| **USWDS** | The U.S. federal government's design system for accessible, mobile-friendly government sites. | A large token system - color families, spacing units, font family/size, measure - consumed through Sass functions, mixins or utility classes rather than raw CSS variables. | Font-size tokens per family (sans, serif, mono, ui, body, heading, code…) plus measure tokens (44ex through 88ex). | 8px-multiple numeric tokens (`0.5`=4px, `1`=8px, …) plus named tokens (`card`=160px, `mobile`=320px, `desktop`=1024px) and negative counterparts. | Accessibility guidance is attached to components and patterns; the system exists inside the federal Section 508 context. | Public domain / CC0 1.0 with Apache-2.0 icon and OFL font exceptions. | Trust-critical public-institution pages; radical constraint and token naming. | [30][31][32][33] |
| **GOV.UK Design System** | Make government services look like GOV.UK: research-led, content-first, ruthlessly consistent. | Sass helpers and classes rather than a W3C token layer: a spacing scale, type scale points, a colour palette, and component classes (`govuk-body`, `govuk-heading-xl`) as the public API. | Type scale points with line heights in multiples of 5px, responsive at the 640px tablet breakpoint: 80/48/36/27/24/19/16 (large screens), shrinking on small screens. | Responsive 0-9 scale (5px units, growing at 640px) plus a static scale, consumed via `govuk-responsive-padding`/`govuk-spacing` helpers. | Continuous, published accessibility strategy and statement - with the explicit caveat that using the system does not make a service accessible. | `govuk-frontend` is MIT; site content is under the Open Government Licence (not fetched). | Content-heavy, trust-critical pages; responsive type/spacing and "boring by design". | [34][35][36][37][38][39] |

Source list

1. https://ui.shadcn.com/docs
2. https://ui.shadcn.com/docs/theming
3. https://github.com/shadcn-ui/ui
4. https://www.radix-ui.com/themes/docs/theme/typography
5. https://www.radix-ui.com/themes/docs/theme/spacing
6. https://github.com/radix-ui/themes
7. https://www.radix-ui.com/primitives/docs/overview/accessibility
8. https://www.radix-ui.com/colors/docs/palette-composition/understanding-the-scale
9. https://vercel.com/geist/introduction
10. https://vercel.com/geist/colors
11. https://vercel.com/geist/typography
12. https://vercel.com/geist/grid
13. https://github.com/vercel/geist-font
14. https://material-web.dev/theming/typography/
15. https://material-web.dev/theming/color/
16. https://github.com/material-components/material-web
17. https://m3.material.io/styles/typography/type-scale-tokens
18. https://www.carbondesignsystem.com/building-blocks/foundations/typography/overview
19. https://www.carbondesignsystem.com/building-blocks/foundations/spacing/overview
20. https://www.carbondesignsystem.com/building-blocks/foundations/color/overview
21. https://github.com/carbon-design-system/carbon
22. https://fluent2.microsoft.design/design-tokens
23. https://fluent2.microsoft.design/typography
24. https://github.com/microsoft/fluentui
25. https://primer.style/product/primitives
26. https://primer.style/accessibility
27. https://github.com/primer/primitives
28. https://github.com/Shopify/polaris
29. https://shopify.dev/docs/api/polaris
30. https://designsystem.digital.gov
31. https://designsystem.digital.gov/design-tokens/
32. https://designsystem.digital.gov/design-tokens/spacing-units/
33. https://github.com/uswds/uswds/blob/develop/LICENSE.md
34. https://design-system.service.gov.uk
35. https://design-system.service.gov.uk/styles/type-scale/
36. https://design-system.service.gov.uk/styles/spacing/
37. https://design-system.service.gov.uk/styles/layout/
38. https://design-system.service.gov.uk/accessibility/
39. https://github.com/alphagov/govuk-frontend
40. https://www.w3.org/TR/WCAG22/

## Maintenance snapshot (GitHub API, 2026-12-17)

| Project | Stars | Latest release | Last push | Status |
|---|---:|---|---|---|
| shadcn-ui/ui | 130,839 | `shadcn@4.24.1` (2026-12-04) | 2026-12-16 | Very active |
| carbon-design-system/carbon | 9,702 | `v11.123.0` (2026-12-16) | 2026-12-17 | Very active |
| microsoft/fluentui | 20,474 | `@fluentui/web-components_v3.2.2` (2026-11-25) | 2026-12-17 | Very active |
| material-components/material-web | 11,550 | `v2.5.0` (2026-07-15) | 2026-12-16 | Active |
| uswds/uswds | 7,260 | `v3.14.0` (2026-08-18) | 2026-12-15 | Active |
| primer/react | 3,958 | `@primer/mcp@1.1.4` (2026-12-16) | 2026-12-17 | Very active |
| radix-ui/themes | 8,937 | `3.3.0` (2026-01-31) | 2026-04-11 | Slower |
| vercel/geist-font | 3,840 | `v1.10.0` (2026-12-10) | 2026-12-10 | Active (font only) |
| alphagov/govuk-frontend | 1,491 | `v6.6.0` (2026-10-15) | 2026-12-15 | Active |
| primer/primitives | 428 | `@primer/primitives@11.10.1` (2026-12-07) | 2026-12-16 | Active |
| Shopify/polaris | 6,143 | `@shopify/polaris@13.9.5` (2025-03-26) | 2026-09-11 | **Archived** - superseded by Polaris Web Components (released 2025-10-01) |

## Style movements as systems

These are not token products; they are aesthetic registers the harness already includes (brutalism, neumorphism, glassmorphism, editorial) and which need a shared vocabulary before comparison.

### Swiss / International Typographic Style
A systemic approach to graphic design emphasizing simplicity, clarity and objectivity, with asymmetric layouts, a mathematical grid, sans-serif type, and flush-left/ragged-right text (https://en.wikipedia.org/wiki/International_Typographic_Style). It is the design ancestor of several systems here: Vercel's Geist Sans is explicitly "based on the principles of classic Swiss typography" (https://github.com/vercel/geist-font). As a "system" it contributes a grid and a type hierarchy, not semantic color tokens - which is exactly why it pairs well with a token system underneath.

### Editorial
Long-form hierarchy: display serif or high-contrast sans for headlines, a measure-limited body column, generous vertical rhythm, and restrained color. Two primary artifacts support this: GOV.UK's layout rules cap lines at roughly 75 characters and recommend two-thirds columns (https://design-system.service.gov.uk/styles/layout/), and Carbon formalizes an *expressive* type set for "editorial and marketing design" as distinct from its *productive* product set (https://www.carbondesignsystem.com/building-blocks/foundations/typography/overview). Geist Serif now exists as a high-contrast display serif (https://github.com/vercel/geist-font).

### Brutalism / neo-brutalism
Raw structure, high contrast, unpolished or default-looking elements, visible borders and asymmetry. Brutalist Websites frames it as "a reaction by a younger generation to the lightness, optimism, and frivolity of today's web design" (https://brutalistwebsites.com). The harness's `brutalism.css` is already on this register. Note that web brutalism is a loose aesthetic label, not a codified system - there is no spec, no tokens, and no a11y record (opinion).

### Neumorphism
Soft UI: elements share the background color and are distinguished only by paired light/dark shadows, so they look extruded from or pressed into the surface. The term was coined in 2019 as a portmanteau of *neo* + *skeuomorphism*, and the look was popularized by Alexander Plyuto's Dribbble banking mockup (https://en.wikipedia.org/wiki/Neumorphism). It is the most accessibility-hostile style in the harness: low contrast by construction, criticized for exactly that, with uptake declining by 2021 (same source). Useful as a deliberate failure case next to WCAG 2.2's contrast and focus requirements (https://www.w3.org/TR/WCAG22/).

### Glassmorphism
Translucency + background blur + thin light stroke/gradient over colorful backgrounds, to fake frosted glass. The term was coined by Michal Malewicz in 2020 (https://en.wikipedia.org/wiki/Glassmorphism). NN/g's primary guidance is practical and cautionary: blur must be high enough, text contrast must be checked against every possible backdrop, and users should be able to reduce transparency (https://www.nngroup.com/articles/glassmorphism/). Microsoft ships the same idea as the "Acrylic" material in Fluent (same NN/g article; https://fluent2.microsoft.design/design-tokens). Apple's Liquid Glass (iOS 26, 2025) is the high-profile modern instance (https://en.wikipedia.org/wiki/Glassmorphism).

### Terminal / dev-tool
Monospace, dense rows, dark-first surfaces, code blocks, status lines and high information density. It is a register rather than a formal system. Concrete artifacts: Geist Mono is explicitly made for "code editors, diagrams, terminals" (https://github.com/vercel/geist-font); shadcn now ships a Terminal AI element built from its Trace and Code Block components (https://ui.shadcn.com/docs/ai-elements/base/terminal); and Primer's dark/high-contrast themes are the developer-tool reference in this list (https://primer.style/product/primitives). The harness has no dedicated terminal theme yet - a gap worth closing (opinion).

## Analysis

**Token architecture is the main axis of difference, and there are three families.** Single-source CSS variables with semantic pairs (shadcn) are the simplest thing that scales: change `--radius` and the whole radius scale follows (https://ui.shadcn.com/docs/theming). Multi-layer semantic systems (Carbon, Fluent, Primer) separate primitive → semantic → component tokens, which is what lets Carbon run four themes and Primer run nine (https://www.carbondesignsystem.com/building-blocks/foundations/color/overview, https://fluent2.microsoft.design/design-tokens, https://primer.style/product/primitives). Algorithmic systems (Material 3) go further: a seed color generates tonal palettes, and palettes map to roles, so a theme swap is a change of seed rather than a change of authored values (https://material-web.dev/theming/color/). For a comparison harness, showing the same page under all three philosophies is more instructive than showing ten component libraries.

**The type and spacing scales reveal what each system is for.** Product-first systems cluster at small sizes with tight line heights: Fluent's Caption 2 is 10/14 and Radix's smallest step is 12/16 (https://fluent2.microsoft.design/typography, https://www.radix-ui.com/themes/docs/theme/typography). Marketing-capable systems extend upward: Geist ships heading-72, Carbon's expressive set reaches 92px, Fluent's Display is 68/92. Carbon's scale is the most intellectually interesting because it is generated by a single equation from a 12px base (https://www.carbondesignsystem.com/building-blocks/foundations/typography/overview), while GOV.UK's is the most disciplined about reading: line heights in multiples of 5px and a responsive scale that shrinks on small screens (https://design-system.service.gov.uk/styles/type-scale/). Spacing follows the same split - Carbon ties its 13-step scale to a 2x grid, USWDS and Radix are 8px/4px-multiple systems, GOV.UK uses a responsive 5px-unit scale (https://www.carbondesignsystem.com/building-blocks/foundations/spacing/overview, https://designsystem.digital.gov/design-tokens/spacing-units/, https://design-system.service.gov.uk/styles/spacing/).

**Accessibility is a property of implementations and test processes, not of a design system's brand.** Every system in the list claims accessible output, but the verifiable records differ. Radix documents APCA targets for its text steps and WAI-ARIA conformance for its primitives (https://www.radix-ui.com/colors/docs/palette-composition/understanding-the-scale, https://www.radix-ui.com/primitives/docs/overview/accessibility). Carbon publishes the exact number of palette steps needed for 4.5:1 and 3:1 (https://www.carbondesignsystem.com/building-blocks/foundations/color/overview). Primer runs an automated contrast check in CI (https://github.com/primer/primitives). GOV.UK publishes a strategy and an accessibility statement while explicitly saying the system alone does not make a service accessible (https://design-system.service.gov.uk/accessibility/). Fluent bakes high-contrast theming into its token layer (https://fluent2.microsoft.design/design-tokens). None of these is a WCAG certification, and no VPAT was reviewed here - the honest comparator for a harness is "documented intent + test automation", not a badge.

**Marketing pages and product UI pull the same system in opposite directions.** Marketing needs large display sizes, expressive type sets, generous vertical rhythm, and a small number of hero components; product UI needs dense small sizes, many states, and semantic tokens that survive theming. The systems that do both well are the ones that split the type set (Carbon productive/expressive), split the surface (Geist's marketing vs. product components), or split the tone (GOV.UK's content-first classes vs. Material's expressive mode). shadcn is the outlier: it does both because it is not a fixed system - you prune or extend the code per surface (https://ui.shadcn.com/docs). For the harness, the most illuminating comparison pairs are therefore GOV.UK vs. Geist on the same marketing page, and Carbon vs. Radix on the same product screen.

**Maintenance is the hidden variable.** shadcn (130k stars, release 2026-12-04) and Carbon (`v11.123.0`, 2026-12-16) are shipping constantly; Radix Themes has not been pushed since April 2026; and Polaris React is archived with its last release in March 2025, replaced by web components (https://github.com/shadcn-ui/ui, https://github.com/carbon-design-system/carbon, https://github.com/radix-ui/themes, https://github.com/Shopify/polaris). A harness that claims to represent "2026" should prefer systems whose token artifacts are still moving, and should treat Polaris as a historical case study rather than a current one. Star counts are popularity, not quality - the two numbers are deliberately kept separate in the table above.

## Reference snapshot: Material 3's own docs

`m3.material.io` is a JavaScript-rendered site and could not be read as text in this session (an empty document was returned). Material 3 facts above therefore come from Material Web's official docs (https://material-web.dev/theming/typography/, https://material-web.dev/theming/color/), which document the same token names. For the official type-scale table, open https://m3.material.io/styles/typography/type-scale-tokens directly in a browser.

## Ranked shortlist: the 5 systems most worth adding to the harness next

Ranking is an opinion, weighted by (a) how different the system's token philosophy is from what the harness already has, (b) how well it can be reproduced as static HTML/CSS, and (c) source quality and maintenance.

1. **Radix Themes.** The harness has shadcn but not the opinionated layer that shadcn's own ecosystem is built on. Radix brings a complete, documented 9-step type scale and 9-step spacing scale, a 12-step perceptual color scale with APCA targets, and the strongest accessibility documentation of any component library here (https://www.radix-ui.com/themes/docs/theme/typography, https://www.radix-ui.com/themes/docs/theme/spacing, https://www.radix-ui.com/colors/docs/palette-composition/understanding-the-scale). It is pure CSS-variable output, so it drops straight into `css/themes/`. Caveat: slower maintenance in 2026 (last push 2026-04-11).

2. **IBM Carbon.** The best-documented multi-layer token system in the list: primitives → theme/core tokens → component tokens, four themes, a layering model, an equation-generated type scale and a 2x-grid spacing scale (https://www.carbondesignsystem.com/building-blocks/foundations/color/overview, https://www.carbondesignsystem.com/building-blocks/foundations/typography/overview). It is also the best "dense product UI" contrast to the harness's current aesthetic themes, and Apache-2.0 makes reuse unambiguous. Sass is a build step, but the compiled CSS is static.

3. **GOV.UK Design System.** The strongest content-first, research-driven counterexample to every aesthetic system in the harness. Its type scale and spacing scale are fully documented, responsive, and easy to reimplement as plain CSS; its accessibility stance is explicit about limits (https://design-system.service.gov.uk/styles/type-scale/, https://design-system.service.gov.uk/styles/spacing/, https://design-system.service.gov.uk/accessibility/). Adding it makes the harness answer "what does restraint look like?" rather than only "what does style look like?".

4. **Geist / Vercel.** Fills the developer-tool/terminal register the harness lacks, and pairs a marketing type ramp (heading-72) with a product one (label-12) in a single documented system (https://vercel.com/geist/typography, https://vercel.com/geist/colors). The 10-step usage-mapped color scale is a different mental model from Radix's 12-step perceptual scale - comparing the two on the same page is the single highest-value experiment. The font is OFL-1.1, so it is safe to bundle.

5. **Material 3.** The only algorithmic token system in the list, and the only one where the theme *generates* itself from a seed color (https://material-web.dev/theming/color/). Even a simplified seed → tonal palette → roles reproduction would teach more about token architecture than another hand-authored palette. Material Web is Apache-2.0 and exposes plain CSS custom properties, so a static reproduction is feasible.

**Just outside the five (opinion).** USWDS is equally addable and would rank 6th - it overlaps with GOV.UK on "civic content" but has a richer token vocabulary. Fluent 2 and Primer are excellent but overlap with Carbon on enterprise product UI; add them once the harness has a product-UI lane. Polaris should be a written case study, not a theme: the React library is archived and the license restricts reuse (https://github.com/Shopify/polaris).

## Confidence

**Verified (fetched this session; URLs in the tables):**
- Token architectures and documented scales for shadcn, Radix Themes, Geist, Material Web, Carbon, Fluent 2, Primer, USWDS and GOV.UK.
- Type scales: Radix (full table), Carbon (full table + formula), Fluent (full web ramp), Geist (class list), GOV.UK (full table), Material (role structure).
- Spacing scales: Radix, Carbon, USWDS, GOV.UK.
- Licenses: shadcn MIT, Radix MIT, Geist font OFL-1.1, Material Web Apache-2.0, Carbon Apache-2.0, Fluent MIT + assets license, Primer MIT, Polaris custom Shopify license, USWDS CC0 + exceptions, govuk-frontend MIT.
- Maintenance numbers: GitHub API on 2026-12-17. Polaris archive status and deprecation.
- WCAG 2.2 success criteria and level assignments (W3C Recommendation).

**Opinion (my judgment, clearly not a sourced fact):**
- All "best for" cells, the ranked shortlist and its rationale, the "just outside the five" ordering.
- The characterization of style movements as registers rather than systems, and the statement that web brutalism has no spec or tokens.
- The claim that comparing Radix vs. Geist color scales is the highest-value experiment.
- Mapping of "marketing vs. product" needs to specific systems.

**Not checked:**
- Material 3 spacing (4/8dp) and M3 Expressive details - `m3.material.io` is JS-rendered and returned no text. Its type-scale table is cited by URL only.
- Polaris type scale, spacing, accessibility record and current web-components token values.
- Primer's exact type ramp and spacing values; Geist's numeric spacing scale; Fluent's spacing ramp.
- Licenses for the `@vercel/geistcn` package and for GOV.UK Design System *content* (the OGL claim).
- VPATs, AT test reports or WCAG conformance certifications for any system - none were reviewed. "WCAG 2.2 AA record" in the table means documented intent and tooling, not certification.
- HCT color-generation behavior (only the role structure was verified).
- Actual rendering of any system in the harness - this note is source research only.
