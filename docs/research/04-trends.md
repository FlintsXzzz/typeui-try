# 04 — Style movements in 2025–2026: what reads current vs dated

Research date: 2026-12-17. Scope: the five movements this repo renders side by side
(shadcn minimal, glassmorphism, brutalism, neumorphism, editorial), plus the cross-cutting
2026 trend picture and a dated-vs-timeless checklist.

Confidence is labelled inline: **[verified]**, **[opinion]**, **[not checked]**.
Every factual claim carries a URL. Vendor and agency trend posts are treated as opinion
even when they contain useful specifics.

---

## 1. Glassmorphism → "Liquid Glass"

### Current state

- **Where it came from.** The term "glassmorphism" was coined by designer Michal Malewicz in
  a November 2020 article; it described the frosted, translucent surfaces that Apple's
  macOS Big Sur (2020) and Microsoft's Fluent "Acrylic" material had made familiar
  ([better-design.com](https://better-design.com/blog/glassmorphism),
  [NN/g](https://www.nngroup.com/articles/glassmorphism/)). Windows 11 (2021) reinforced it
  ([Wikipedia: Liquid Glass](https://en.wikipedia.org/wiki/Liquid_Glass)).
- **The 2025 inflection.** Apple announced Liquid Glass on 9 June 2025 at WWDC, shipping it
  across iOS 26, iPadOS 26, macOS Tahoe, tvOS 26, visionOS 26 and watchOS 26. Apple describes
  the material as combining "the optical properties of glass with a sense of fluidity," and
  its HIG now stresses hierarchy between content and controls
  ([Wikipedia: Liquid Glass](https://en.wikipedia.org/wiki/Liquid_Glass),
  [Apple Newsroom](https://www.apple.com/newsroom/2025/06/apple-introduces-a-delightful-and-elegant-new-software-design/),
  [Apple developer docs](https://developer.apple.com/documentation/technologyoverviews/adopting-liquid-glass)).
  Apple's own framing credits visionOS as the most obvious inspiration
  ([TechRadar via Wikipedia](https://en.wikipedia.org/wiki/Liquid_Glass)).
- **It was controversial, then walked back.** Reviewers and designers reported legibility
  problems, especially over busy backgrounds and in sunlight; Apple added frost and opacity
  in betas, then a transparency toggle in iOS 26.1
  ([Wired via Wikipedia](https://en.wikipedia.org/wiki/Liquid_Glass),
  [The Verge on added frost](https://www.theverge.com/news/700066/apple-liquid-glass-frosted-ios-26-developer-beta),
  [MacRumors on the 26.1 toggle](https://www.macrumors.com/2025/10/20/ios-26-1-liquid-glass-toggle/)).
  At WWDC 2026 Apple announced a further revision for iOS 27 / macOS 27 that reduced default
  transparency, changed the glass effect and app icons, and added a clear-to-frosted slider
  ([9to5Mac](https://9to5mac.com/2026/06/08/apple-updates-liquid-glass-ui-in-ios-27-with-new-slider-to-customize-how-it-looks/)).
- **What changed since 2020.** The 2020 look was a decorative card: `bg-white/10`,
  `backdrop-blur`, a 1px white border, floating over a gradient blob. The 2026 version is
  treated as a *functional layer* for navigation, overlays, modals and controls, with more
  blur, less see-through, edge highlights/refraction rather than flat translucency, and
  deliberate deployment instead of glass on every surface
  ([NN/g best practices](https://www.nngroup.com/articles/glassmorphism/),
  [StudioMeyer: "Glassmorphism 2.0"](https://studiomeyer.io/en/blog/webdesign-trends-2026)).
  NN/g's core advice is unchanged and still the differentiator: **more blur is better** over
  intricate backgrounds, validate text against the worst-case backdrop, and let users
  reduce transparency ([NN/g](https://www.nngroup.com/articles/glassmorphism/)).

### Dated tells

- Frosted glass on a text card "for no reason" — the canonical AI-slop recipe is
  `backdrop-blur-xl bg-white/10 border border-white/20` around a paragraph
  ([Slop Taxonomy #8](https://raw.githubusercontent.com/Ad-Astra-Computing/ahd/main/docs/SLOP_TAXONOMY.md)).
- Low translucency over a busy background, so the backdrop stays identifiable and fights the text
  ([NN/g](https://www.nngroup.com/articles/glassmorphism/)).
- Purple-to-blue gradient blob behind the glass panel
  ([Slop Taxonomy #2](https://raw.githubusercontent.com/Ad-Astra-Computing/ahd/main/docs/SLOP_TAXONOMY.md)).
- Glass applied uniformly to cards, buttons, inputs, nav and modals, so it stops signalling elevation.
- Muted gray text on translucent white, the usual WCAG AA failure (also noted in this repo's
  [design-systems.md](../design-systems.md)).

### What still works

- Glass reserved for things that genuinely float: nav bars, sheets, modals, toasts, media controls.
- High blur plus a scrim so text sits on a predictable luminance; check every possible backdrop.
- Edge light (inset highlight / gradient stroke) to suggest thickness, not just opacity
  ([NN/g](https://www.nngroup.com/articles/glassmorphism/)).
- A transparency/contrast escape hatch, and a performance budget for `backdrop-filter`
  ([NN/g](https://www.nngroup.com/articles/glassmorphism/),
  [StudioMeyer](https://studiomeyer.io/en/blog/webdesign-trends-2026)).

This repo's `.gm` panel is exactly the tension: "expressive, contrast-fragile"
([design-systems.md](../design-systems.md)).

---

## 2. Neumorphism (soft UI)

### Current state

- **Origin and 2020 peak.** The look spread from a Dribbble concept by Alexander Plyuto and
  peaked through 2020 ([setproduct](https://setproduct.com/blog/neumorphism-design-guide),
  [Visily](https://visily.ai/blog/what-is-neumorphism)).
- **Why it was called inaccessible.** Neumorphism encodes shape only through a pair of soft
  shadows a few percent lighter/darker than the surface. Measured examples: light gray text
  `#a3b1c6` on a `#e0e5ec` surface is **1.72:1** (normal text needs 4.5:1), and a dark shadow
  `#b3bdcc` against the surface is **1.56:1** (controls need 3:1)
  ([Neumo UI contrast analysis](https://neumoui.com/the-contrast-problem.html), math checkable against
  [W3C SC 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) and
  [SC 1.4.11](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)).
  NN/g adds that the low contrast gives elements too little visual weight and makes it hard to
  tell what is clickable ([NN/g: Skeuomorphism](https://www.nngroup.com/articles/skeuomorphism/)).
  Wikipedia notes criticism for accessibility, implementation difficulty, low contrast and
  brand incompatibility ([Wikipedia: Neumorphism](https://en.wikipedia.org/wiki/Neumorphism)).
  Malewicz himself argued low contrast is a design choice, not inherent to the style
  ([UX Collective via Neumo UI](https://neumoui.com/the-contrast-problem.html)).
- **2025–26 status: an accent, not a revival.** Figma's 2026 trend library still lists
  neumorphism (framed for tactile fintech/productivity interfaces)
  ([Figma](https://figma.com/resource-library/web-design-trends)), but practitioners describe it as
  a recurring accent rather than a dominant style
  ([Visily](https://visily.ai/blog/what-is-neumorphism),
  [Webflow](https://webflow.com/blog/neumorphism)). One 2026 guide says full-screen versions
  "have largely faded" while component-level use is more disciplined
  ([Design Deluxe](https://designdeluxe.in/neomorphism-design-trend)) **[opinion]**.
  Claymorphism emerged partly because neumorphism failed contrast: it inflates elements *above*
  the page with a colored shadow and bright inner highlight, which stays readable
  ([Superdesign](https://superdesign.dev/styles/claymorphism)).

### Dated tells

- A whole page of same-color extruded cards with no border, no label and no state differentiation.
- Text in the same low-contrast gray as the surface; shadows as the only affordance.
- Toggles and form fields where pressed/unpressed is a 1–2% luminance shift.

### What still works

- Physical-feeling single controls where shape *is* the metaphor: volume sliders, knobs, media
  keys, calculator keys, smart-home switches.
- Pair the soft surface with a high-contrast icon or text label: WCAG 1.4.11 does not require a
  boundary when a label or icon already identifies the control
  ([W3C](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)).
- Add a real focus ring (SC 2.4.7) and a non-shadow state cue (SC 1.4.1)
  ([Neumo UI](https://neumoui.com/the-contrast-problem.html)).
- Use it inside an otherwise flat interface as one tactile moment, not as the system.

This repo's `.nm` panel is the right test case: soft UI reads as a period piece when it is the
whole page.

---

## 3. Brutalism / neo-brutalism

### Current state

- **Definitions.** Brutalism is raw, utilitarian web design (bare HTML, system type, rigid tables
  — Drudge Report is the usual example). Neo-brutalism adds 90s graphic nostalgia, bright
  primaries, thick borders, hard offset shadows and oversized type
  ([NN/g: Neobrutalism](https://www.nngroup.com/articles/neobrutalism/),
  [NN/g: Brutalism/anti-design](https://www.nngroup.com/articles/brutalism-antidesign/)).
- **Status.** It has moved from niche to mainstream in marketing and portfolio work in 2025–26
  ([Simpler Development](https://simplerdevelopment.com/blog/web-design-trends-2026-eight-shifts-that-matter))
  **[opinion]**; Figma lists it among 2026 trends
  ([Figma](https://figma.com/resource-library/web-design-trends)). It suits portfolios, studios,
  music, fashion and bold launches, and not banks or medicine
  ([rimma.dev](https://rimma.dev/library/design-styles/brutalism)). In product UI it shows up
  mainly in playful SaaS and component libraries, while independent publishers use it in
  editorial and media apps to read as seriously as print
  ([Empire UI](https://empire-ui.com/blog/neobrutalism-examples),
  [Design Signal](https://designsignal.ai/articles/neo-brutalist-mobile-app-design)).
- **The split.** As *editorial voice* it is healthy: it is a deliberate anti-default in an
  AI-slop landscape. As *product UI* it stays marginal because dense forms and long reading
  surfaces suffer under 900-weight uppercase everywhere (see this repo's
  [design-systems.md](../design-systems.md)).

### Dated tells

- Offset shadow on every single element until it is wallpaper.
- Three or more competing bright accents; yellow or cyan used as body text without contrast checks
  ([NN/g](https://www.nngroup.com/articles/neobrutalism/)).
- Sticker/emoji clutter and "raw" as costume with no hierarchy.
- Retro window chrome used ironically but with no content reason.

### What still works

- Two or three high-contrast colors maximum ([NN/g](https://www.nngroup.com/articles/neobrutalism/)).
- Thick borders and hard shadows for hierarchy, not decoration; generous padding (24–32px).
- A neutral, readable body face under a loud display face.
- Clear interaction feedback (underline, color shift) instead of gradients or glow
  ([NN/g](https://www.nngroup.com/articles/neobrutalism/)).

This repo's `.br` panel is deliberately "anti-design with a job."

---

## 4. Editorial / magazine style

### Current state

- **What it is.** Print logic on screen: masthead, a display serif with attitude, a calm body face,
  thin rules, drop caps, pull quotes, paper tones, asymmetry and wide margins
  ([rimma.dev](https://rimma.dev/library/design-styles/editorial),
  [Squarespace: Spread](https://pros.squarespace.com/blog/spread-design-trend),
  [LaunchSrc](https://launchsrc.com/blog/editorial-serif-beige-website-design-trend)).
- **Why it is resurging in 2025–26.** The stated driver is differentiation from AI-generated sameness:
  "maximum sameness" pushed designers back to serifs
  ([CreativeBloq](https://creativebloq.com/design/fonts-typography/why-ai-brands-are-obsessed-with-serif-fonts))
  **[opinion]**; agencies explicitly position editorial as the counter-move to "AI slop"
  ([Muse Agency, May 2026](https://museagency.nl/en/journal/editorial-design-in-an-age-of-ai-slop)).
  A fintech angle: Wealthsimple is described as "an editorial boutique masquerading as a fintech"
  with Tiempos serif display on paper-cream
  ([Refero Styles](https://styles.refero.design/design-styles/fintech-websites)), and Stripe's Söhne
  is described as the most-copied fintech typeface
  ([toimi.pro](https://toimi.pro/blog/best-fintech-website-designs/)) **[opinion]**.
  AI brands use warm neutrals and editorial type for a "human, thoughtful" signal
  ([taeho.io](https://taeho.io/en/reading/why-ai-branding-looks-like-nature-and-serif-type_24234))
  **[opinion]**.
- **The backlash is already forming.** Commentators warn that serif-plus-cream has become a new
  formula that will blur together exactly like the gradients did
  ([Kvalifik](https://kvalifik.dk/blog/branding-in-the-age-of-ai-the-new-aesthetic-of-trust)),
  and 2025's "ugliness" is described as softening into "magazine-style asymmetry with refined
  typography" as the premium look of 2026
  ([Lume Web Agency](https://lumewebagency.com/blog/best-web-design-trends-2025)) **[opinion]**.

### Dated tells

- Serif headline + cream background + one italic word, applied as a template with no typographic
  decisions behind it ([Kvalifik](https://kvalifik.dk/blog/branding-in-the-age-of-ai-the-new-aesthetic-of-trust)).
- Serif body text at small sizes on screen ([LaunchSrc](https://launchsrc.com/blog/editorial-serif-beige-website-design-trend)).
- Drop cap on every paragraph, rules everywhere, three-column text that is hard to scan.
- Precious, "magazine-ish" motion (bounce, parallax) instead of calm fades
  ([LaunchSrc](https://launchsrc.com/blog/editorial-serif-beige-website-design-trend)).

### What still works

- Real hierarchy: one display serif, one calm sans, dramatic size/weight contrast.
- Asymmetry with a purpose (one full-bleed image, intentional emptiness).
- Content density that earns the format: charts and numbers typeset like a newspaper data box
  ([LaunchSrc](https://launchsrc.com/blog/editorial-serif-beige-website-design-trend)).
- Quiet motion; warmth in the paper tone without defaulting to beige.

This repo's `.ed` panel ("print feature-spread, display type") is the one most at risk of
reading as a 2026 formula rather than a genre.

---

## 5. Minimalism / Swiss

### Current state

- **The principles have not aged.** Swiss Style (International Typographic Style): modular grid,
  grotesque sans, flush-left ragged-right, hierarchy through size, weight and white space instead
  of color and ornament ([Wikipedia](https://en.wikipedia.org/wiki/Swiss_Style_(design)),
  [sited.ch](https://sited.ch/swiss-web-design),
  [rimma.dev](https://rimma.dev/library/design-styles/swiss-style)).
- **"Boring but correct" in 2026.** shadcn/Tailwind defaults are the correct baseline: accessible,
  compact, conventional. The failure mode is not ugliness but genericity
  (this repo's [design-systems.md](../design-systems.md)). NN/g's 112-site minimalism study found
  the defining traits are flat surfaces, restricted palettes, few elements, negative space and
  dramatic type, and warns that "minimalism for minimalism's sake alone doesn't help users"
  ([NN/g](https://www.nngroup.com/articles/characteristics-minimalism/)).
- **The anti-slop movement.** The critique is that LLMs emit the distributional centre:
  Inter everywhere, purple gradient, centered hero, three feature cards
  ([Slop Taxonomy](https://raw.githubusercontent.com/Ad-Astra-Computing/ahd/main/docs/SLOP_TAXONOMY.md),
  [anti-slop-design skill](https://github.com/Ferousco-dev/anti-slop-design),
  [STACKS anti-slop UI](https://stacks.jakubdudek.com/anti-slop-ui)). The proposed remedy is
  specificity, asymmetry, voice and restraint rather than a new style.
- **Warm minimalism.** 2026's minimalism is warmer: softer palettes, texture, rounded forms and
  human detail instead of sterile white-blue-gray
  ([Designer Trends](https://designertrendsinc.com/news/top-product-and-graphic-design-trends-to-watch-in-2026),
  [Nimbl Digital](https://nimbldigital.com/insights/top-design-trends-for-2026)) **[opinion]**.

### Dated tells

- Inter (or Roboto/Poppins) as both display and body; no typographic voice
  ([Slop Taxonomy #1](https://raw.githubusercontent.com/Ad-Astra-Computing/ahd/main/docs/SLOP_TAXONOMY.md)).
- `rounded-2xl` on everything and one uniform soft shadow on every card (#4, #10, #16).
- Centered hero: pill badge, 48–72px headline, 18px subhead, two CTAs (#3).
- Three feature cards in a row with Lucide icons in rounded gradient squares (#5, #6).
- Emoji bullets (#7); gradient text on "AI" (#11); fade-up on every element (#18).
- A four-column footer and a three-tier pricing table with a gradient "Most Popular" border
  (#20, #21).
- Dark mode that is `#0a0a0a` plus one neon accent, with no midtones (#9).

### What still works

- A visible grid and a rhythm you can feel; hairlines instead of boxes.
- One grotesque with range: weights, italics, tabular figures, tight display tracking and
  opened all-caps tracking ([Slop Taxonomy #33, #36](https://raw.githubusercontent.com/Ad-Astra-Computing/ahd/main/docs/SLOP_TAXONOMY.md)).
- Monochrome plus one accent spent only on status or primary action
  ([NN/g](https://www.nngroup.com/articles/characteristics-minimalism/)).
- Deliberate radius hierarchy (sharp where structure, soft where interactive), asymmetric composition,
  and real content instead of placeholder testimonials.

This repo's `.sd` panel is the baseline every other panel is measured against.

---

## 6. 2026 trend material (cross-cutting)

All of this is vendor/agency trend commentary unless marked otherwise; treat as **[opinion]**
with the exception of dated product facts (Apple's announcements).

| Trend | What 2026 sources say | Source |
|---|---|---|
| **AI-native UI** | Chatbots become agentic; voice interfaces; progressive personalization and AI-tailored forms. 51% of Figma users working on AI products are building agents (up from 21%). | [Figma](https://figma.com/resource-library/web-design-trends), [StudioMeyer](https://studiomeyer.io/en/blog/webdesign-trends-2026) |
| **Bento grids** | Traced to Apple's Sept 2022 iPhone 14 keynote slide layout; became the signature SaaS marketing layout by 2023 (Linear, Vercel, Raycast); now default and therefore slop-prone when cells are empty gradient cards. | [Octarine](https://octarine.studio/lab/posts/bento-grid), [Slop Taxonomy #14](https://raw.githubusercontent.com/Ad-Astra-Computing/ahd/main/docs/SLOP_TAXONOMY.md) |
| **Tactile / soft UI** | Warm minimalism, claymorphism, puffy 3D and soft surfaces; a human counterweight to flat AI output. | [Designer Trends](https://designertrendsinc.com/news/top-product-and-graphic-design-trends-to-watch-in-2026), [Design Orbits](https://designorbits.com/graphic-design-trends-2026), [Superdesign](https://superdesign.dev/styles/claymorphism) |
| **Maxi-typography** | Type as layout: oversized headlines define the grid, overlap media, and carry the page; variable fonts and kinetic type. | [Figma](https://figma.com/resource-library/web-design-trends), [Piksellat](https://piksellat.com/blog/graphic-design-style-in-2026) |
| **Dark-first** | Dark mode called standard/default for SaaS, dev tools and portfolios (Linear, Raycast, Arc), while OLED battery and eye-strain claims are context-dependent. | [Figma](https://figma.com/resource-library/web-design-trends), [InspireFusion](https://inspirefusion.com/web-design-inspiration-trends-2026), [StudioMeyer](https://studiomeyer.io/en/blog/webdesign-trends-2026) |
| **Liquid glass as material language** | Apple's 2025–26 revisions made translucent depth the platform default; the web follows with strategic, not universal, glass. | [Wikipedia](https://en.wikipedia.org/wiki/Liquid_Glass), [StudioMeyer](https://studiomeyer.io/en/blog/webdesign-trends-2026) |
| **Human-crafted / anti-AI-slop** | Grain, imperfection, analog texture, editorial type and "made by a person" signals as premium. | [Vogue: Anti-AI Slop Playbook](https://vogue.com/article/the-anti-ai-slop-playbook) **[opinion]**, [Muse Agency](https://museagency.nl/en/journal/editorial-design-in-an-age-of-ai-slop), [Tartan](https://tartan.gordon.edu/2025-design-trends-point-to-a-culture-thats-already-tired-of-ai/) |
| **Micro-interactions as a system** | Tokens for timing/easing/amplitude instead of one-off animations; must respect `prefers-reduced-motion`. | [StudioMeyer](https://studiomeyer.io/en/blog/webdesign-trends-2026) |

---

## 7. Dated vs timeless checklist

### Reads dated (specific tells)

- [ ] Heavy or uniform soft drop shadows on every card ([Slop #10](https://raw.githubusercontent.com/Ad-Astra-Computing/ahd/main/docs/SLOP_TAXONOMY.md), [Web 2.0 reference](https://chrislemke.github.io/website_designs/designs/Web_2.0.html)).
- [ ] 2019-era gradients everywhere, or the indigo→purple→pink hero ([Slop #2](https://raw.githubusercontent.com/Ad-Astra-Computing/ahd/main/docs/SLOP_TAXONOMY.md), [outdated trends](https://medium.com/@caiteecodes/better-off-dead-10-outdated-web-design-trends-were-happy-to-forget-cfab0d94cea5)).
- [ ] Emoji-icon rows or emoji bullets in feature lists ([Slop #7](https://raw.githubusercontent.com/Ad-Astra-Computing/ahd/main/docs/SLOP_TAXONOMY.md)).
- [ ] Centered hero with pill badge and two CTAs, one filled one ghost ([Slop #3](https://raw.githubusercontent.com/Ad-Astra-Computing/ahd/main/docs/SLOP_TAXONOMY.md)).
- [ ] Glass panels indiscriminately, including over body text ([Slop #8](https://raw.githubusercontent.com/Ad-Astra-Computing/ahd/main/docs/SLOP_TAXONOMY.md), [NN/g](https://www.nngroup.com/articles/glassmorphism/)).
- [ ] Three feature cards, identical heights, Lucide icons in gradient squares ([Slop #5, #6](https://raw.githubusercontent.com/Ad-Astra-Computing/ahd/main/docs/SLOP_TAXONOMY.md)).
- [ ] One radius and one shadow for every element ([Slop #4, #16](https://raw.githubusercontent.com/Ad-Astra-Computing/ahd/main/docs/SLOP_TAXONOMY.md)).
- [ ] Neumorphic controls with no label, border or focus ring ([Neumo UI](https://neumoui.com/the-contrast-problem.html)).
- [ ] Serif + cream + italic word applied as a template ([Kvalifik](https://kvalifik.dk/blog/branding-in-the-age-of-ai-the-new-aesthetic-of-trust)).
- [ ] Fade-up-on-scroll on everything, ignoring `prefers-reduced-motion` ([Slop #18, #23](https://raw.githubusercontent.com/Ad-Astra-Computing/ahd/main/docs/SLOP_TAXONOMY.md)).
- [ ] "Trusted by" logo bar and fake testimonials ([Slop #12, #13](https://raw.githubusercontent.com/Ad-Astra-Computing/ahd/main/docs/SLOP_TAXONOMY.md)).
- [ ] Corporate Memphis illustration style ([Slop #26](https://raw.githubusercontent.com/Ad-Astra-Computing/ahd/main/docs/SLOP_TAXONOMY.md)).

### Reads timeless

- [ ] Hierarchy from scale, weight and space before effects (Swiss principle) ([Wikipedia](https://en.wikipedia.org/wiki/Swiss_Style_(design))).
- [ ] Every text/background pair passes WCAG AA against its actual worst-case backdrop ([NN/g](https://www.nngroup.com/articles/glassmorphism/), [W3C](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)).
- [ ] One accent, used for meaning ([NN/g](https://www.nngroup.com/articles/characteristics-minimalism/)).
- [ ] A real typographic system: two voices, multiple weights, deliberate tracking and measure ([Slop #33–#37](https://raw.githubusercontent.com/Ad-Astra-Computing/ahd/main/docs/SLOP_TAXONOMY.md)).
- [ ] Material/effect used functionally (glass for overlays, softness for physical controls), not as wallpaper ([NN/g](https://www.nngroup.com/articles/glassmorphism/)).
- [ ] Intentional asymmetry and one clear focal point ([Muse Agency](https://museagency.nl/en/journal/editorial-design-in-an-age-of-ai-slop)).
- [ ] Motion that means something and can be turned off ([StudioMeyer](https://studiomeyer.io/en/blog/webdesign-trends-2026)).
- [ ] Specific copy and real content; no placeholder testimonials ([Slop #12, #24](https://raw.githubusercontent.com/Ad-Astra-Computing/ahd/main/docs/SLOP_TAXONOMY.md)).

The general pattern: **a style is timeless when its effect is doing a job and dated when the
effect is the point.** Glass, shadows, serifs and grids all age well in service of hierarchy and
badly as costume.

---

## Confidence

### Verified (primary or authoritative source opened during research)
- Apple Liquid Glass announcement date (9 June 2025), platforms, visionOS influence, mixed reviews, legibility fixes, the iOS 26.1 toggle and the WWDC 2026 revision ([Wikipedia: Liquid Glass](https://en.wikipedia.org/wiki/Liquid_Glass) and its cited Apple/Verge/MacRumors/9to5Mac sources).
- Glassmorphism definition, characteristics and best practices ([NN/g](https://www.nngroup.com/articles/glassmorphism/)).
- Neobrutalism definition and best practices ([NN/g](https://www.nngroup.com/articles/neobrutalism/)).
- Minimalism's defining characteristics and caveats ([NN/g](https://www.nngroup.com/articles/characteristics-minimalism/)).
- Neumorphism contrast numbers (1.72:1 text, 1.56:1 shadow) and the WCAG criteria they violate ([Neumo UI](https://neumoui.com/the-contrast-problem.html), [W3C 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html), [W3C 1.4.11](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)).
- Glassmorphism's naming by Malewicz in 2020 ([better-design.com](https://better-design.com/blog/glassmorphism)).
- Swiss Style principles ([Wikipedia](https://en.wikipedia.org/wiki/Swiss_Style_(design)), [sited.ch](https://sited.ch/swiss-web-design)).
- The 39 AI-slop tells are a documented taxonomy, not measurements of frequency ([Slop Taxonomy](https://raw.githubusercontent.com/Ad-Astra-Computing/ahd/main/docs/SLOP_TAXONOMY.md)).

### Opinion (labelled; useful but not evidence)
- "Neo-brutalism went mainstream in 2025–26", "editorial is surging because of AI sameness", "2026 is the year of warm minimalism", "dark-first", "glassmorphism 2.0", "neumorphism is having a 2026 revival". These come from agency and vendor blogs ([Simpler Development](https://simplerdevelopment.com/blog/web-design-trends-2026-eight-shifts-that-matter), [Muse](https://museagency.nl/en/journal/editorial-design-in-an-age-of-ai-slop), [StudioMeyer](https://studiomeyer.io/en/blog/webdesign-trends-2026), [Figma](https://figma.com/resource-library/web-design-trends), [Nimbl](https://nimbldigital.com/insights/top-design-trends-for-2026)).
- The "editorial as premium signal" reading of Wealthsimple/Stripe/Anthropic ([Refero](https://styles.refero.design/design-styles/fintech-websites), [toimi.pro](https://toimi.pro/blog/best-fintech-website-designs/), [taeho.io](https://taeho.io/en/reading/why-ai-branding-looks-like-nature-and-serif-type_24234)).
- The timeless/dated checklist synthesis is mine, derived from the sources above; it is an assessment, not a measured result.

### Not checked
- Apple HIG pages themselves: fetched pages returned JS-rendered boilerplate, so Apple specifics are cited through the Wikipedia article and secondary coverage ([Apple docs URL](https://developer.apple.com/documentation/technologyoverviews/adopting-liquid-glass)).
- Adoption percentages or market data for any style; no quantitative survey was verified.
- The rendered panels in this repo: the workspace was not indexed for semantic search during this task, so the style notes come from [docs/design-systems.md](../design-systems.md) and [docs/README.md](../README.md), not from visual inspection.
- CreativeBloq's serif article was only seen via search snippet (the page redirect was blocked); its claim is treated as opinion.
- Non-English/regional trend reports (e.g. Chinese design platforms) were not reviewed.
