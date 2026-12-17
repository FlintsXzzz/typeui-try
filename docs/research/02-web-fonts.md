# Web fonts for 2026: free/libre UI, display and mono

Research date: 2026-12-17 · Scope: fonts usable in this harness (Google Fonts / Fontshare CDN or self-hosted) · Method: web search first, then foundry, GitHub and Google Fonts primary sources; file sizes and x-heights measured locally (see [Method](#method)).

Opinions are marked **[opinion]**. Everything else is a fact with a source link.

---

## Font table

| Font | License | Variable | Perf notes | Best use |
|---|---|---|---|---|
| **Geist** | [SIL OFL 1.1](https://github.com/vercel/geist-font/blob/main/LICENSE.txt) | Yes — `wght` 100–900 ([GF metadata](https://github.com/google/fonts/blob/main/ofl/geist/METADATA.pb), [repo](https://github.com/vercel/geist-font)) | **29.4 KB** latin woff2, measured. One file covers all weights. | Neutral product UI sans; the current shadcn panel font. |
| **Geist Mono** | [SIL OFL 1.1](https://github.com/vercel/geist-font/blob/main/LICENSE.txt) | Yes — `wght` 100–900 ([GF metadata](https://github.com/google/fonts/blob/main/ofl/geistmono/METADATA.pb)) | Same family repo; not separately measured here. | UI mono for labels, stats, code chips. |
| **Inter** | [SIL OFL 1.1](https://github.com/rsms/inter/blob/master/LICENSE.txt) | Yes — `opsz` 14–32, `wght` 100–900 ([GF metadata](https://github.com/google/fonts/blob/main/ofl/inter/METADATA.pb); v4 added the optical-size axis per [release notes](https://github.com/rsms/inter/releases)) | **72.9 KB** latin woff2, measured — the heaviest sans here, because it carries two axes. | Dense UI text, long paragraphs, dashboards. |
| **Plus Jakarta Sans** | [SIL OFL 1.1](https://github.com/google/fonts/blob/main/ofl/plusjakartasans/OFL.txt) | Yes — `wght` 200–800 ([GF metadata](https://github.com/google/fonts/blob/main/ofl/plusjakartasans/METADATA.pb)) | **27.3 KB** latin woff2, measured. One of the cheapest UI variables. | Friendly geometric UI, marketing headers, glass panels. |
| **JetBrains Mono** | [SIL OFL 1.1](https://github.com/JetBrains/JetBrainsMono/blob/master/OFL.txt) | Yes — `wght` 100–800 ([GF metadata](https://github.com/google/fonts/blob/main/ofl/jetbrainsmono/METADATA.pb), [foundry](https://www.jetbrains.com/lp/mono/)) | **40.4 KB** latin woff2 for the whole weight range, measured. | Coding, terminals, technical UI mono. |
| **Fira Code** | [SIL OFL 1.1](https://github.com/tonsky/FiraCode/blob/master/LICENSE) | Yes — `wght` 300–700 ([GF metadata](https://github.com/google/fonts/blob/main/ofl/firacode/METADATA.pb); last release 6.2, 2021, per [README](https://github.com/tonsky/FiraCode)) | **36.3 KB** latin woff2, measured. Ligatures are the point; disable them for prose. | Code with ligatures, editorial captions, eyebrow labels. |
| **Darker Grotesque** | OFL on the [Google Fonts copy](https://github.com/google/fonts/blob/main/ofl/darkergrotesque/OFL.txt); Fontshare copy is served under ITF's own license (see [licensing](#licensing-ofl-vs-fontshare)) | Yes — `wght` 300–900 since the 2023 upgrade ([GF description](https://github.com/google/fonts/blob/main/ofl/darkergrotesque/DESCRIPTION.en_us.html), [metadata](https://github.com/google/fonts/blob/main/ofl/darkergrotesque/METADATA.pb)) | **23.9 KB** latin woff2, measured. Very small x-height (see below), so it needs large sizes. | Poster and display type, brutalist headlines. |
| **Instrument Sans** | [SIL OFL 1.1](https://github.com/google/fonts/blob/main/ofl/instrumentsans/OFL.txt) | Yes — `wdth` 75–100, `wght` 400–700 ([GF metadata](https://github.com/google/fonts/blob/main/ofl/instrumentsans/METADATA.pb)) | **57.3 KB** latin woff2, measured. Two axes cost bytes; only 400–700 weight range. | UI where you want a width axis (condensed labels without a second family). |
| **Space Grotesk** | [SIL OFL 1.1](https://github.com/floriankarsten/space-grotesk/blob/master/OFL.txt) | Yes — `wght` 300–700 ([GF metadata](https://github.com/google/fonts/blob/main/ofl/spacegrotesk/METADATA.pb)); no italic | **22.3 KB** latin woff2, measured — the cheapest sans here. | Headlines, short display text, brutalist/technical pages. |
| **IBM Plex Sans** | [SIL OFL 1.1](https://github.com/IBM/plex/blob/master/LICENSE.txt) | Yes — `wdth` 75–100, `wght` 100–700 ([GF metadata](https://github.com/google/fonts/blob/main/ofl/ibmplexsans/METADATA.pb), [foundry](https://www.ibm.com/plex/)) | **65.5 KB** latin woff2, measured. | Enterprise/data-heavy UI with a full superfamily. |
| **IBM Plex Mono** | [SIL OFL 1.1](https://github.com/IBM/plex/blob/master/LICENSE.txt) | **No** — static weights 100–700 plus italics ([GF metadata](https://github.com/google/fonts/blob/main/ofl/ibmplexmono/METADATA.pb), [package docs](https://github.com/IBM/plex/tree/master/packages/plex-mono)) | **14.6 KB** per latin weight, measured. Each weight is a separate request; 400+700 ≈ 29 KB. | Data tables, IDs, code in a Plex-based system. |
| **Commit Mono** | [SIL OFL 1.1 for fonts](https://github.com/eigilnikolajsen/commit-mono/blob/main/LICENSE-FONT); MIT for the site code ([repo](https://github.com/eigilnikolajsen/commit-mono)) | Partial — a variable woff2 ships only in the “Download custom for design” option ([commitmono.com](https://commitmono.com)); the default [release zip](https://github.com/eigilnikolajsen/commit-mono/releases) contains static 400/700 OTF+TTF | Self-host only (not on Google Fonts/Fontshare). Latest zip is 724 KB for 8 files; subset before shipping. | Neutral coding mono; the “anonymous” alternative to JetBrains Mono. |
| **Instrument Serif** | [SIL OFL 1.1](https://github.com/google/fonts/blob/main/ofl/instrumentserif/OFL.txt) | No — 400 + italic ([GF metadata](https://github.com/google/fonts/blob/main/ofl/instrumentserif/METADATA.pb)) | **21.0 KB** latin woff2, measured. | Editorial display, pull quotes, one-line hero serif. |
| **Fraunces** | [SIL OFL 1.1](https://github.com/google/fonts/blob/main/ofl/fraunces/OFL.txt) | Yes — `opsz` 9–144, `wght` 100–900, `SOFT`, `WONK` ([GF metadata](https://github.com/google/fonts/blob/main/ofl/fraunces/METADATA.pb); [mini-site](https://fraunces.undercase.xyz)) | **67.4 KB** latin woff2, measured. Four axes, heavy; worth it only if you use the optical-size range. | Expressive editorial display with real optical sizes. |

---

## Measured legibility metrics

These are the fonts' own `OS/2.sxHeight` / `sCapHeight` divided by `head.unitsPerEm`, read from the Google Fonts TTF builds on 2026-12-17. Higher x/upm = larger apparent lowercase at the same `font-size`; x/cap is a rough check of how tall the lowercase sits relative to capitals.

| Font | upm | x-height | cap height | x/upm | x/cap |
|---|---:|---:|---:|---:|---:|
| Inter | 2048 | 1118 | 1490 | **0.546** | 0.750 |
| JetBrains Mono | 1000 | 550 | 730 | **0.550** | 0.753 |
| Commit Mono | 1000 | 540 | 700 | **0.540** | **0.771** |
| Plus Jakarta Sans | 1000 | 536 | 745 | 0.536 | 0.719 |
| Geist | 1000 | 530 | 710 | 0.530 | 0.746 |
| Fira Code | 2000 | 1050 | 1374 | 0.525 | 0.764 |
| IBM Plex Sans / Mono | 1000 | 516 | 698 | 0.516 | 0.739 |
| Instrument Sans / Serif | 1000 | 510 | 720 | 0.510 | 0.708 |
| Space Grotesk | 1000 | 486 | 700 | 0.486 | 0.694 |
| Fraunces | 2000 | 964 | 1400 | 0.482 | 0.689 |
| **Darker Grotesque** | 1000 | 404 | 563 | **0.404** | 0.718 |

How to read this: Inter, JetBrains Mono, Commit Mono, Plus Jakarta Sans and Geist all cluster around 0.53–0.55, so swapping among them does not change apparent text size much. Space Grotesk is ~9% smaller lowercase than Inter at the same px, and Darker Grotesque is ~26% smaller lowercase and ~21% smaller caps than Geist. That is why Darker Grotesque works at 44–72 px in the editorial panel but is a poor body font at 14 px. These are raw metrics, not reading-speed evidence.

Some of this is already acknowledged by the designers: Inter's README describes a [tall x-height for screen readability](https://github.com/rsms/inter), JetBrains Mono's README calls out an [increased x-height](https://github.com/JetBrains/JetBrainsMono), Plus Jakarta Sans' description says its x-height is [slightly taller](https://github.com/google/fonts/blob/main/ofl/plusjakartasans/DESCRIPTION.en_us.html), and Space Grotesk is described as optimized for [readability at non-display sizes](https://github.com/google/fonts/blob/main/ofl/spacegrotesk/DESCRIPTION.en_us.html).

---

## Five pairings

Each pairing is one UI sans + one mono + an optional display face. Specimen links go to the primary source where one exists.

### 1. Minimal / product UI — Geist + Geist Mono

- UI: [Geist](https://fonts.google.com/specimen/Geist) · [vercel.com/font](https://vercel.com/font)
- Mono: [Geist Mono](https://fonts.google.com/specimen/Geist+Mono)
- Display: none needed; use Geist 600 at large sizes.

Why: both are one variable family under one [OFL license](https://github.com/vercel/geist-font/blob/main/LICENSE.txt), so you get one visual voice across UI and code. Geist's 0.530 x/upm matches the mono's proportions far better than pairing a small-x-height display face with a mono. **[opinion]** This is the cleanest upgrade for the harness's shadcn panel: replace Fira Code with Geist Mono and the panel stops mixing three unrelated voices. Suits **minimal** design systems.

### 2. Glassmorphism — Plus Jakarta Sans + JetBrains Mono

- UI: [Plus Jakarta Sans](https://fonts.google.com/specimen/Plus+Jakarta+Sans) · [Tokotype repo](https://github.com/tokotype/PlusJakartaSans)
- Mono: [JetBrains Mono](https://www.jetbrains.com/lp/mono/) · [GitHub](https://github.com/JetBrains/JetBrainsMono)
- Display: none; Plus Jakarta's 800 weight carries the hero.

Why: Plus Jakarta Sans has open counters and a geometric skeleton that stay legible over blurry, low-contrast backdrops, and it is only 27.3 KB latin measured. JetBrains Mono's tall x-height (0.550) holds up in tiny glass labels. **[opinion]** Avoid hairline weights over glass; the contrast budget is already spent on translucency. Suits **glass** design systems.

### 3. Brutalist — Space Grotesk + Commit Mono + Darker Grotesque

- UI: [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk) · [mini-site](https://floriankarsten.github.io/space-grotesk)
- Mono: [Commit Mono](https://commitmono.com) · [GitHub](https://github.com/eigilnikolajsen/commit-mono)
- Display: [Darker Grotesque](https://fonts.google.com/specimen/Darker+Grotesque) · [GF description](https://github.com/google/fonts/blob/main/ofl/darkergrotesque/DESCRIPTION.en_us.html)

Why: Space Grotesk's idiosyncratic terminals and missing italic are features in a brutalist layout; Commit Mono is deliberately anonymous, so the mono does not compete; Darker Grotesque at 0.404 x/upm is a poster face that only works at huge sizes. **[opinion]** Keep Darker Grotesque for headlines and never for body copy. Suits **brutalist** design systems.

### 4. Soft UI / neumorphism — Instrument Sans + IBM Plex Mono

- UI: [Instrument Sans](https://fonts.google.com/specimen/Instrument+Sans) · [GitHub](https://github.com/Instrument/instrument-sans)
- Mono: [IBM Plex Mono](https://fonts.google.com/specimen/IBM+Plex+Mono) · [IBM Plex](https://www.ibm.com/plex/)
- Display: none; Instrument Sans 600 works for the extruded headings.

Why: Instrument Sans has a 0.510 x/upm and a slightly playful neo-grotesque flavor that softens the plastic look of neumorphic shadows; the `wdth` axis lets you condense labels inside tight pills without a second family. IBM Plex Mono's humanist details are warmer than JetBrains Mono's. Cost: Plex Mono is static, so each weight is another 14.6 KB measured. **[opinion]** Use only 400 and 600. Suits **soft UI** design systems.

### 5. Editorial — Inter + Fira Code + Instrument Serif

- UI/body: [Inter](https://fonts.google.com/specimen/Inter) · [rsms.me/inter](https://rsms.me/inter/)
- Mono: [Fira Code](https://fonts.google.com/specimen/Fira+Code) · [GitHub](https://github.com/tonsky/FiraCode)
- Display: [Instrument Serif](https://fonts.google.com/specimen/Instrument+Serif) · [GF metadata](https://github.com/google/fonts/blob/main/ofl/instrumentserif/METADATA.pb)

Why: Inter is the most robust long-form UI sans here; Instrument Serif (21.0 KB measured) gives high-contrast editorial display without the 67.4 KB cost of Fraunces; Fira Code's humanist mono works for folios and captions if you disable ligatures in prose. **[opinion]** If you want a warmer, wonkier editorial voice and will use the `opsz` axis, substitute Fraunces for Instrument Serif. Suits **editorial** design systems.

---

## Analysis

### UI sans

The real decision is not “which is prettiest” but how many axes you need. Geist (29.4 KB latin), Plus Jakarta Sans (27.3 KB) and Space Grotesk (22.3 KB) are single-axis variables and therefore cheap. Inter (72.9 KB) and IBM Plex Sans (65.5 KB) carry `opsz`/`wdth` as well, which is 2–2.5× the bytes for capabilities most marketing pages never use. Instrument Sans (57.3 KB) sits in between with a genuinely useful `wdth` 75–100 axis.

**[opinion]** Default recommendation for a product UI in 2026: Geist or Inter. Geist if you want a slightly tighter, more contemporary voice and lower payload; Inter if you need the optical-size axis and the widest ecosystem. Plus Jakarta Sans is the better “friendly” choice; Space Grotesk is a headline font that happens to work as UI for short strings.

### Mono

Five genuinely different tools: JetBrains Mono (variable, 40.4 KB, tall x-height, ligatures), Fira Code (variable, 36.3 KB, the ligature pioneer, last release 6.2 from 2021), Commit Mono (self-hosted, neutral, smart kerning per its [site](https://commitmono.com)), Geist Mono (variable, same family as Geist), and IBM Plex Mono (static, 14.6 KB per weight, humanist).

**[opinion]** For UI labels rather than code, Geist Mono or Commit Mono are the least noisy. For actual code, JetBrains Mono and Commit Mono are the strongest; Fira Code is still fine but is the oldest codebase here.

### Display

Darker Grotesque, Instrument Serif and Fraunces cover three different jobs: brutalist poster, high-contrast editorial serif, and warm optical-size serif. The measured x-height table is the deciding evidence: Darker Grotesque is a 40+ px face, Instrument Serif is a 32+ px face, Fraunces is the only one designed to shift shape from 9 px to 144 px via `opsz`.

### Licensing: OFL vs Fontshare

All Google Fonts releases listed here are SIL OFL 1.1, which permits embedding, modification and subsetting (the license text is explicit that documents made with the fonts are not affected: [OFL](https://scripts.sil.org/OFL)). Fontshare is a different story: its families are generally under the ITF Free Font License, which is free for commercial use but not open source and restricts modification/redistribution ([Fontshare license page](https://www.fontshare.com/licenses/itf-ffl); summary from [Inspireca](https://inspireca.design/blog/best-websites-to-download-free-fonts-for-commercial-use)). That matters here because `index.html:12` loads Darker Grotesque from Fontshare, while the same family is OFL on Google Fonts. If open licensing is the goal, load it from Google Fonts.

Measured harness note: on 2026-12-17 the exact Fontshare CSS URL used in `index.html:12` returned HTTP 200 with a 1-byte body, while the same API returned normal `@font-face` CSS for Satoshi. The Google Fonts URL for Darker Grotesque returned a 23.9 KB latin woff2. So the Fontshare link is currently not delivering the font; switching that `<link>` to Google Fonts is a concrete fix.

### Performance

The current Google Fonts request in `index.html:11` produces 6 latin `@font-face` blocks totalling 187.7 KiB measured, but only 4 unique files (124.4 KiB) because Fira Code 400/600 and JetBrains Mono 400/700 each resolve to one shared variable file. Browsers deduplicate by URL, so the effective cost is ~124 KiB. A Geist + Geist Mono + Plus Jakarta Sans setup would be roughly 29.4 + 27.3 + (Geist Mono, unmeasured) KiB for the same three voices.

Practical rules: (1) prefer one variable file per family over 4–6 static weights; (2) limit requested weights even for variable fonts, since Google Fonts still emits one file per requested weight slice; (3) IBM Plex Mono is the exception where static files are cheap per weight (14.6 KB) but add up; (4) self-hosted Commit Mono must be subsetted.

### Pairing logic

Pair a mono with a UI sans whose x/upm is within ~0.02 of it: Inter 0.546 / JetBrains Mono 0.550 and Plus Jakarta 0.536 / JetBrains Mono 0.550 are near-perfect; Instrument Sans 0.510 / Plex Mono 0.516 also match. Space Grotesk 0.486 paired with Commit Mono 0.540 is a deliberate mismatch that reads as “display + technical” rather than “one family”. Use x-height matching when you want cohesion, mismatch when you want contrast.

---

## Method

- Latin-subset woff2 sizes: fetched the Google Fonts CSS API with a Chrome UA, parsed the `@font-face` block whose `unicode-range` starts at `U+0000-00FF`, downloaded that file and measured it. Example query: `https://fonts.googleapis.com/css2?family=Geist:wght@100..900&display=swap`. Measured 2026-12-17. Sizes are for the latin subset only, which is what a Latin UI actually downloads.
- x-height/cap-height: downloaded the TTF builds from `https://raw.githubusercontent.com/google/fonts/main/ofl/<family>/<file>.ttf` and read `head.unitsPerEm`, `OS/2.sxHeight`, `OS/2.sCapHeight` directly (no fontTools dependency).
- Harness request: the exact `<link>` URL from `index.html:11`, deduplicated by woff2 URL.

---

## Confidence

**Verified (primary source)**
- Licenses: Geist & Geist Mono OFL 1.1 ([LICENSE](https://github.com/vercel/geist-font/blob/main/LICENSE.txt)); Inter OFL 1.1 ([LICENSE](https://github.com/rsms/inter/blob/master/LICENSE.txt)); JetBrains Mono OFL 1.1 ([OFL.txt](https://github.com/JetBrains/JetBrainsMono/blob/master/OFL.txt)); Fira Code OFL 1.1 ([LICENSE](https://github.com/tonsky/FiraCode/blob/master/LICENSE)); IBM Plex OFL 1.1 ([LICENSE](https://github.com/IBM/plex/blob/master/LICENSE.txt)); Commit Mono fonts OFL 1.1 ([LICENSE-FONT](https://github.com/eigilnikolajsen/commit-mono/blob/main/LICENSE-FONT)); Space Grotesk OFL 1.1 ([METADATA](https://github.com/google/fonts/blob/main/ofl/spacegrotesk/METADATA.pb)); Plus Jakarta Sans, Darker Grotesque, Instrument Sans/Serif, Fraunces OFL 1.1 (Google Fonts METADATA license fields, linked above).
- Variable axes per family (Google Fonts METADATA files and foundry repos, linked in the table).
- Latin woff2 sizes and x-height ratios (measured above; method documented).
- IBM Plex Mono is static only; IBM Plex Sans is variable (METADATA).
- Commit Mono's default release has no variable font; a variable woff2 exists only in the design download (zip listing + commitmono.com).
- The Fontshare CSS URL for Darker Grotesque currently returns an empty response (measured).

**Opinion (not evidence)**
- All five pairings, design-system mappings, and the advice about tracking, weights and substitutes.
- “Geist is the cleanest upgrade for the shadcn panel” and similar judgements.

**Not checked**
- Reading-speed or comprehension studies; no controlled legibility test was run.
- The full ITF Free Font License text (the Fontshare license page did not render usable text; the summary is from secondary sources).
- Commit Mono's variable woff2 size and its full axis range.
- Hinting/rendering quality on Windows ClearType, and actual visual performance at 12–14 px.
- Full language/glyph coverage beyond what each METADATA file declares.
