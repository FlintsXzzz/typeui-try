# Design skills for coding agents: rubric, scorecard, survey

Date: 2026-12-17 · Author: research subagent · Status: complete
Scope: the three TypeUI skills vendored in this repo (`shadcn`, `glassmorphism`, `brutalism`) plus comparable public skill collections.
Method: local files read in full; upstream copies fetched from GitHub; contrast ratios computed with the WCAG 2.x relative-luminance formula; web search used for discovery, then primary pages fetched where possible.

Labelling convention used throughout:

- **[Observed]** - read directly in a file, or computed here (contrast math).
- **[Reported]** - taken from a third-party page or search summary; URL given; not independently verified.
- **[Assessment]** - my judgement, not a fact.

---

## 0. What the three local files actually are

**[Observed]**

- All three live under `.opencode/skills/<name>/SKILL.md` (plus byte-identical copies in `.agents/skills/<name>/`). Sizes: shadcn 83 lines, glassmorphism 86, brutalism 97.
- All three share the same 14 headings: Mission, Brand, Style Foundations, Accessibility, Writing Tone, Rules: Do, Rules: Don't, Expected Behavior, Guideline Authoring Workflow, Required Output Structure, Component Rule Expectations, Quality Gates, Example Constraint Language.
- Almost everything outside `Brand` and `Style Foundations` is identical boilerplate across the three. The Do/Don't lists are identical except glassmorphism adds two don'ts.
- No `DESIGN.md` companion is vendored locally, although the upstream registry ships one per skill ([Reported: registry layout](https://github.com/bergside/awesome-design-skills)).
- The local `shadcn` file matches the upstream registry copy at `https://raw.githubusercontent.com/bergside/awesome-design-skills/main/skills/shadcn/SKILL.md` as fetched on 2026-12-17. **[Observed]**
- The files are 86-97 lines, well inside the Agent Skills spec's recommended `<500 lines / <5000 tokens` body budget ([Reported: agentskills.io specification](https://agentskills.io/specification)).

**[Assessment]** These are brand-token stubs wrapped in a good generic authoring template. The template tells the agent *how to write* design guidance; the style-specific content (tokens, the things that make glass look like glass) is thin.

---

## 1. Rubric: what makes a design skill good for a coding agent

A good design skill is an executable design brief: it must let an agent make a decision, implement it, and check it, without guessing. Each criterion below is written so a reviewer can score it from the file itself, and (where possible) so a script can.

| # | Criterion | Why it matters | How to test it |
|---|---|---|---|
| C1 | **Token grounding and completeness** - every visual decision the skill asks for maps to a named token with a concrete value, including the style's *signature* properties (blur/opacity for glass, border width/offset shadow for brutalism, radius/border for shadcn). | An agent can only apply what is measurable. A palette without `border`, `muted`, `focus-ring`, `radius`, `shadow` forces the model back to training-data defaults, which is exactly the "distributional convergence" failure design skills exist to prevent ([Reported: skills-as-design-system framing](https://intl.cloud.baidu.com/en/article/9417433)). | Parse Style Foundations. List the roles a component needs (background, surface, text, muted text, border, focus ring, danger, success, radius, shadow, motion). Count roles with a value. Count roles referenced elsewhere but undefined. Check type scale and spacing are numeric lists, not prose. Check each signature effect of the style has at least one token. |
| C2 | **Accessibility testability** - each accessibility statement is an assertion with a threshold, a method, and (ideally) a tool; claimed contrast pairs are actually valid. | "WCAG 2.2 AA" is a goal, not an instruction. Agents cannot evaluate a goal, and routinely tick the box while shipping 2:1 text. WCAG itself is criterion-based (1.4.3 = 4.5:1 normal text; 1.4.11 = 3:1 non-text), so a skill can and should restate it as checks. | For each a11y line ask: *what measurement decides pass/fail?* Compute contrast for every text/background token pair (and every semantic color used as text) at 4.5:1 and 3:1. Check that focus indicator color, width, offset and target size are specified. Check whether a tool (`axe`, Lighthouse, Playwright, a contrast script) is named. |
| C3 | **State and component coverage** - interaction states are enumerated *with the token delta for each state*, and at least one or two component families are fully specified (anatomy, dimensions, variants, states, responsive behaviour). | State gaps are where agent-built UI breaks: no `focus-visible`, disabled indistinguishable from default, no error state. Naming a state is not specifying it. | Grep the state list. For each state ask what changes visually (token/measurement) - "as relevant" with no delta scores low. Count component families with anatomy + states + variants + sizing. |
| C4 | **Actionable do/don't rules with examples** - each rule is binary-checkable in review, `must`/`should` are used consistently, and rules come as paired do/don't with a concrete example (code, token pair, or screenshot description). | Generic prohibitions ("avoid low contrast text") are unenforceable. A paired example gives the model something to pattern-match and gives a reviewer something to reject. | Try to rewrite each rule as a yes/no review item. Count how many you cannot. Check each do-rule has a don't counterpart. Check examples contain actual values (`#hex`, `px`, `rem`, class names), not adjectives. |
| C5 | **Verification loop** - the skill tells the agent how to check its own output: build/run, screenshot, run a checker, and a QA checklist whose items have pass conditions. | Agents do measurably better when they can close the loop; an unverifiable skill is a suggestion. The strongest public skills invest here (browser checks, validators, pre-delivery checklists). | Look for commands, scripts, or explicit evidence requirements (screenshot, axe output, computed contrast). Check each QA item has a pass condition, not just a topic ("QA checklist" alone scores low). |
| C6 | **Ambiguity discipline** - no load-bearing adjective is left unanchored; vague mood words are either quantified or clearly labelled as rationale; the file does not contradict itself. | "clean, bold, enterprise, liquidglass" can't all drive the same decision; the model will pick whichever is most common in its training data. Internal contradictions are worse: they teach the agent to ignore the rule. | List every adjective in Brand/Foundations. For each, ask what decision changes and whether a threshold exists. Check cross-section consistency (e.g. a Quality Gate saying "every accessibility statement must be testable" while the Accessibility section is one untestable line fails this criterion). |
| C7 | **Output structure and scope fit** - the skill defines the artifact to produce, its sections, and a length/context budget; it is sized for progressive disclosure and is clear about when it should *not* apply. | An instruction file that produces an essay is not usable; the spec's progressive-disclosure budget (~100-token metadata, <5k-token body, on-demand references) exists so dozens of skills can coexist ([Reported: agentskills.io](https://agentskills.io/specification)). A skill that fires on everything is a tax on every task. | Check the Required Output Structure is a concrete section list with an order. Check body size vs spec. Check whether detailed material is externalized to `references/`. Check the `description` says both what it does and when to use it, and whether "when not to use" is addressed. |

### Scoring anchors

| Score | Meaning |
|---|---|
| 5 | Fully meets the criterion with executable detail; a reviewer can verify each item. |
| 4 | Meets it with minor gaps. |
| 3 | Partially: the structure is there, but the agent must infer key values. |
| 2 | Mostly aspirational: the topic is named, not specified. |
| 1 | Absent, or contradicted by the file's own content. |

Seven criteria × 5 max = 35 points.

---

## 2. Scorecard

| Criterion | shadcn | glassmorphism | brutalism |
|---|---|---|---|
| C1 Token grounding | 3 | 2 | 2 |
| C2 A11y testability | 2 | 2 | 1 |
| C3 State/component coverage | 2 | 2 | 2 |
| C4 Do/don't + examples | 2 | 2 | 2 |
| C5 Verification loop | 2 | 2 | 2 |
| C6 Ambiguity discipline | 3 | 2 | 2 |
| C7 Output structure/scope | 3 | 3 | 3 |
| **Total /35** | **17** | **15** | **14** |

### shadcn - 17/35

- **C1 = 3.** "Typography scale: 12/14/16/20/24/32 ... Spacing scale: 4/8/12/16/24/32" is a real numeric system. But the palette is "primary, secondary" plus one success/warning/danger/surface/text and has no `border`, `muted`, `accent`, `focus-ring`, `radius` or `shadow` token, which is most of what a shadcn-style UI actually uses.
- **C2 = 2.** "WCAG 2.2 AA, keyboard-first interactions, visible focus states" - three claims, no threshold, no tool, no focus-ring spec. Its palette is at least safe: `#111827` on `#FFFFFF` = 17.74:1, `#000000` on `#FFFFFF` = 21:1 (computed).
- **C3 = 2.** "Define required states: default, hover, focus-visible, active, disabled, loading, error (as relevant)" names states but gives no per-state token delta and no component family.
- **C4 = 2.** "prefer semantic tokens over raw values" is testable; "preserve visual hierarchy" is not. No examples, and the file itself says "Pair every do-rule with at least one concrete don't-example" without doing it.
- **C5 = 2.** "End with a QA checklist that can be executed in code review" is the right intent, but no command, script or pass condition is provided.
- **C6 = 3.** "minimal, clean" is vague, but the numeric type/spacing scales give it something to fall back on. `secondary=#111111` vs `primary=#000000` is near-indistinguishable, which weakens the palette's meaning.
- **C7 = 3.** The seven-section Required Output Structure is genuinely useful. No length budget, no references, no "when not to use"; `description` is one line.

### glassmorphism - 15/35

- **C1 = 2.** "Visual style: clean, high-contrast, bold, enterprise, liquidglass effect, glassmorphism" - but there is no `blur`, `opacity`, `backdrop`, `border-highlight` or gradient-field token, i.e. none of the properties that make glass glass. "Spacing scale: comfortable density mode" and "Typography scale: mobile-first compact scale" are prose, not scales.
- **C2 = 2.** Same one-liner as shadcn. Worse for this style: glass text sits on a *backdrop*, so contrast must be validated against the worst-case backdrop, and nothing in the file says so. `#E89558` on white = 2.37:1 and `#07CA6B` on white = 2.17:1 (computed) - both fail if used as text on the surface.
- **C3 = 2.** Same boilerplate state list; nothing glass-specific (e.g. what a hover does to blur/opacity/border).
- **C4 = 2.** "avoid mixing multiple visual metaphors" and "avoid decorative motion without purpose" are better than average don'ts, but still no examples or thresholds.
- **C5 = 2.** Same checklist intent, no executable check; no screenshot step even though visual verification matters most here.
- **C6 = 2.** The Brand section reads "provide fast, reliable communication for individuals, teams, and communities while maintaining a clean interface and high performance across desktop environments" - that is a product mission pasted into a style skill, not a glassmorphism statement. Combined with six unranked style adjectives, this is the weakest ambiguity score.
- **C7 = 3.** Same good output skeleton, same missing budget/triggers.

### brutalism - 14/35

- **C1 = 2.** "Typography scale: desktop-first expressive scale" and "Visual style: bold" are adjectives. The signature brutalist properties - 3px hard borders, offset solid shadows, zero radius, uppercase display - are absent from the tokens (spacing and colors only).
- **C2 = 1.** It claims "WCAG 2.2 AA" while its own secondary `#DAA144` measures **2.29:1** on white and primary `#DD614C` measures **3.57:1** (computed) - both below 4.5:1 for normal text. The claim is directly contradicted by the palette. (The repo's own `docs/design-systems.md` already notes "#DAA144 as text is not" accessible - the skill should encode that.)
- **C3 = 2.** Same boilerplate state list.
- **C4 = 2.** Same three generic do rules and three don'ts as shadcn; none are brutalist-specific.
- **C5 = 2.** Same.
- **C6 = 2.** "bold" as the entire visual style plus a prose type scale; the Brand paragraph is at least on-topic ("anti-design ... raw concrete architecture").
- **C7 = 3.** Same structure, and it is the only one of the three formatted with blank lines between bullets (cosmetic).

### Cross-cutting observations

- **[Assessment]** The score spread (14-17) is almost entirely driven by the Foundations block, not by the guidance: the guidance is shared boilerplate. The template is stronger than the content it wraps.
- **[Observed]** Every skill states "Every accessibility statement must be testable in implementation" under Quality Gates, and none of the three has a testable accessibility statement. That is a self-contradiction, not just a gap.
- **[Observed]** No skill gives a single code example, despite "Example Constraint Language" being a section.

---

## 3. Comparable design skills and collections

| Collection | What it is | Does better | Does worse |
|---|---|---|---|
| [anthropics/skills - `frontend-design`](https://raw.githubusercontent.com/anthropics/skills/refs/heads/main/skills/frontend-design/SKILL.md) | Anthropic's official design-direction skill (one SKILL.md, Apache-2.0). | Strongest anti-default content: an explicit catalog of current AI design tells (cream + serif + terracotta, acid-green on near-black, SaaS-card kit, ALL-CAPS eyebrows), a plan → review-against-brief → build → critique loop, typography rules (line length < 80ch, no single-word accent tricks), and copywriting guidance. It also tells the agent to screenshot and review when the environment supports it. | No tokens, no palettes, no component rules, no contrast thresholds. Accessibility is one sentence ("visible keyboard focus, reduced motion respected, visually accessible"). It is a brief, not a spec - the agent still invents every value. |
| [bergside/awesome-design-skills](https://github.com/bergside/awesome-design-skills) (the local files' source, 67 skills) | Registry of DESIGN.md + SKILL.md pairs for 67 visual styles, pulled with `npx typeui.sh pull <slug>`. | Real distribution story (CLI, provider targeting, dry-run), a per-skill DESIGN.md companion for human rationale, and breadth of styles. Some foundations are numeric (shadcn, brutalism spacing). | Exactly the weaknesses scored above: shared boilerplate, prose scales, no component families in the SKILL.md despite the README claiming them, untestable a11y, no examples. The DESIGN.md is mostly a machine-mirror of the tokens (observed for glassmorphism and brutalism upstream) rather than rationale. |
| [ehmo/platform-design-skills](https://github.com/ehmo/platform-design-skills) | 450+ rules distilled from Apple HIG, Material 3 and WCAG 2.2, split per platform (iOS, macOS, watchOS, visionOS, Android, web...). | Rule granularity and progressive disclosure done right: `SKILL.md` + `rules/` files with examples, `AGENTS.md` quick context, `metadata.json` with sources. Every rule is attributable to a normative source. Platform-specific rather than generic. | Not a visual-style system: no brand tokens, no palette, no opinionated look. The full rules set is large, so activation/selection quality matters more than content. |
| [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | Searchable design-intelligence database (194 product types, 80 styles, palettes, font pairings, UX guidelines) with a Python search CLI and design-system generator. | Best verification checklist seen: "text contrast 4.5:1 minimum", "focus states visible", "prefers-reduced-motion respected", "responsive: 375/768/1024/1440", "no emojis as icons", reflow/clipping checks. Also exports DTCG/CSS tokens, tags RTL levels, is version-aware per stack, and ships anti-patterns per industry. | Heavy tooling dependency (Python script, CLI install, files not a single portable SKILL.md). Catalog sprawl: 80 styles of uneven depth, plus a premium upsell. The generator outputs a recommendation, not a validated design. |
| [leonxlnx/taste-skill](https://github.com/leonxlnx/taste-skill) | "Taste" skill: art direction, bundled reference photographs, and a real browser check (Node 22 + Chrome/Edge/Chromium). | Closes the loop with an actual browser check and responsive verification, and ships reference images instead of only adjectives. The brief-inference step (audience, product, vibe, references) before designing is a good pattern. | Requires a runtime (Node, browser, optional ffmpeg); "taste" is subjective and hard to test; instructions+scripts rather than a design system, so output is not token-consistent across runs. |
| [arumwu/design-md-skill](https://github.com/arumwu/design-md-skill) + [voltagent/awesome-design-md](https://github.com/voltagent/awesome-design-md) | A SKILL.md index over 74 real-world brand DESIGN.md files (Claude, Linear, Stripe, Apple...), cloned on demand. | Concrete brand grounding: typography, color, spacing from real products instead of invented adjectives; the skill stays tiny while references load on demand - textbook progressive disclosure. | The design systems live in another repo (clone required); no accessibility or verification rules of its own; brand mimicry risks generic copying rather than brief-specific choices. |
| [XINGANLIU/design-system-generator-skill](https://github.com/XINGANLIU/design-system-generator-skill) | Generates a full design system from one brand color (OKLCH algorithm, type scale, spacing, references per topic). | Deterministic color math (OKLCH) instead of hand-picked hexes; produces actual token artifacts and adapter files for many agents. | Generated systems are plausible by construction but unverified: nothing checks contrast or component states after generation. |
| [iamurali/system-design-skill](https://github.com/iamurali/system-design-skill) | System-design interview skill with quality gates, cross-file checks and a Python validator. | Demonstrates the missing piece in design skills: a *validator* that can fail the output, plus a rubric the agent self-applies. | Different domain (architecture docs), not visual design; included only as a pattern reference. |

Pattern across the survey **[Assessment]**: the strongest skills are strong in different places - Anthropic in *aesthetic direction and self-critique*, ui-ux-pro-max in *verification checklist and data*, taste-skill in *browser loop*, platform-design-skills in *atomic sourced rules*, design-md-skill in *progressive disclosure of real references*. The TypeUI family is the only one that tries to be a complete style system per brand, but its per-brand content is the thinnest part.

---

## 4. Recommendations

### 4.1 Rubric improvements

1. **Add an "executable check" gate.** C5 currently allows an intent to pass as a check. Require at least one command or script, or an explicit evidence artifact (screenshot, axe JSON, contrast table) with a pass condition. Rationale: the survey shows the top skills differ mainly by whether the agent can verify itself.
2. **Split C1 into "role coverage" and "signature-token fidelity".** A skill can have a palette and still miss the style: glass without blur/opacity tokens, brutalism without border/shadow tokens. Score signature fidelity separately so a generic palette cannot earn 3.
3. **Add a "provenance and maintenance" criterion.** Does the skill cite sources (HIG, Material, WCAG), carry a version/changelog, and have a DESIGN.md rationale companion? The platform-design-skills and design-md collections score high here; the TypeUI files carry only `metadata.author`.
4. **Make C2 pass/fail, not 1-5.** Compute the contrast matrix mechanically. Any semantic color used as text with < 4.5:1 on its surface is an automatic failure unless the skill explicitly restricts its use (e.g. "on dark surfaces only"). This removes reviewer judgement from the most objective check.
5. **Add a "golden example" requirement to C4.** One complete input → output pair (a component spec or a page section) is worth more than ten rules. Score 5 only if an example exists.
6. **Weight criteria.** For a *design* skill, C1/C2/C3/C5 should dominate; C7 is necessary but cheap. A weighted total (e.g. C1 20%, C2 20%, C3 15%, C4 15%, C5 15%, C6 10%, C7 5%) would rank the three local files more honestly than the flat sum.

### 4.2 Improvements to the local skills

Priority definitions: **P0** = blocks correct use today; **P1** = large quality gain; **P2** = polish.

**P0 - fix contradictions and false claims**

1. **Brutalism palette vs AA claim.** Either change `secondary`/`primary` or state allowed pairings explicitly: `#DAA144` (2.29:1) and `#DD614C` (3.57:1) may never be text on white; they are fill-only, with `text=#111827` (17.74:1) on top. Add the computed matrix (below) to every skill.
2. **Glassmorphism Brand text.** Replace the pasted product mission ("provide fast, reliable communication for individuals, teams, and communities...") with a glass-specific statement (translucency, backdrop, luminous edge) - as written it contradicts the style.
3. **Make the Quality Gates true.** "Every accessibility statement must be testable" is false today. Either add testable statements or soften the gate; never ship a rule the file itself breaks.

**P1 - give each skill a real system**

4. **Complete the token set per style.** Common: `bg`, `surface`, `surface-raised`, `text`, `text-muted`, `border`, `focus-ring`, `accent`, `danger`, `success`, `radius-{sm,md,lg}`, `shadow-{sm,md}`, `space-{...}`, `type-{...}`, `motion-fast/base`. Style-specific: glass = `blur-sm/md/lg`, `glass-bg` (alpha), `glass-border` (alpha), `highlight-inset`, `scrim`; brutalism = `border-width` (3px), `shadow-offset` (e.g. 4px 4px 0), `radius: 0`, `type-display` uppercase/900; shadcn = `radius` (6px), `border`, `muted`, `accent`, `ring`.
5. **Numeric scales everywhere.** Replace "mobile-first compact scale", "desktop-first expressive scale" and "comfortable density mode" with actual lists (e.g. 12/14/16/20/24/32/40 and 4/8/12/16/24/32/48). If the prose is the intent, keep it as a note, not as the scale.
6. **Rewrite Accessibility as numbered acceptance criteria.** For example: AC-1 every text/background pair ≥ 4.5:1, large text ≥ 3:1, UI borders and focus rings ≥ 3:1 (WCAG 1.4.3, 1.4.11); AC-2 focus ring = 2px solid `focus-ring`, offset 2px, visible on every surface token; AC-3 hit targets ≥ 24×24 CSS px (WCAG 2.5.8), 44×44 for brutalism's touch-first vibe; AC-4 `prefers-reduced-motion` disables blur/parallax transitions; AC-5 glass text validated against the worst-case backdrop plus scrim ≥ 0.6 alpha; AC-6 no information by color alone (1.4.1). Each with a method: axe, Lighthouse, Playwright screenshot, or a 20-line contrast script.
7. **Add component families.** At least Button (primary/secondary/ghost/danger × default/hover/focus-visible/active/disabled/loading), Input (default/focus/error/disabled, with error text and icon), Card, Badge, Nav item. Per component: anatomy, tokens per state, dimensions (height, padding, radius, border), and one code snippet.
8. **Rewrite Do/Don't as paired, checkable rules with examples.** e.g. Do: "glass panels use `backdrop-filter: blur(var(--blur-md)) saturate(1.4)`; border: 1px solid rgba(255,255,255,.35)". Don't: "opaque `#FFFFFF` card on a photo - use `--glass-bg` with scrim". Every do gets a don't, every pair gets a value.
9. **Add a Verification section with commands.** e.g. `npx @axe-core/cli http://localhost:4173 --exit`, a contrast script over the token table, and a Playwright screenshot at 375/768/1440 plus a dark/light (or surface) check. Then a short exit checklist with pass conditions.
10. **Add scope guidance.** "Use for X; do not use for Y" in the body, and sharpen `description` so the skill triggers on design tasks and not on every UI question. For glassmorphism specifically: do not use for dense data tables or long-form reading.

**P2 - polish and maintenance**

11. **Move detail to `references/`.** Keep SKILL.md as the decision layer (<500 lines) and put the full component tables in `references/components.md`, the contrast matrix in `references/contrast.md`. This is exactly the progressive-disclosure pattern the spec and the design-md-skill use.
12. **Ship the DESIGN.md rationale locally** (it exists upstream) so a human can see why tokens exist; keep SKILL.md for the agent.
13. **Version each skill** (`metadata.version`) and add a changelog; stale design guidance is worse than none.
14. **Add 2-3 eval scenarios per skill** with expected observations (e.g. "build a pricing card with glass: must use `--glass-bg`, border highlight, contrast ≥ 4.5 on worst-case backdrop") so regressions are detectable when the template is regenerated.
15. **De-duplicate the `.agents/` and `.opencode/` copies** via a symlink or a sync script; today they can drift silently.

### 4.3 Contrast matrix to embed (computed, WCAG 2.x)

| Color | On `#FFFFFF` | Verdict (AA) |
|---|---|---|
| `#111827` | 17.74:1 | text OK |
| `#111111` | 18.88:1 | text OK |
| `#141414` | 18.42:1 | text OK |
| `#1856FF` | 5.51:1 | text OK |
| `#EA2143` | 4.38:1 | large text / UI only |
| `#DD614C` | 3.57:1 | large text / UI only |
| `#16A34A` | 3.30:1 | large text / UI only |
| `#D97706` | 3.19:1 | large text / UI only |
| `#E89558` | 2.37:1 | UI fails - fill only |
| `#DAA144` | 2.29:1 | UI fails - fill only |
| `#07CA6B` | 2.17:1 | UI fails - fill only |

Pairs against dark surfaces must be computed separately; the table only covers the white surface token that all three skills declare. Ratios are [Observed] (computed with the WCAG relative-luminance formula in this session); the verdicts are the standard's thresholds, not my opinion.

---

## 5. Confidence

**High confidence (read directly or computed):**

- The content, structure and line counts of the three local SKILL.md files, and their duplication under `.agents/`.
- The contrast ratios in the table above (WCAG 2.x formula, verified with a script).
- The local `shadcn` file matching the upstream TypeUI registry copy, and the upstream glassmorphism/brutalism DESIGN.md contents (fetched from raw.githubusercontent.com).
- Anthropic's `frontend-design` SKILL.md text (fetched raw).

**Medium confidence (primary-ish but partial):**

- What the other collections contain. I fetched full READMEs for awesome-design-skills, platform-design-skills, ui-ux-pro-max and the Anthropic skill, but for taste-skill and design-md-skill I relied on search summaries and repo descriptions; I did not read their SKILL.md files end to end.
- The claim that TypeUI SKILL.md files lack component families: true for the three vendored copies and the upstream shadcn copy; other slugs in the 67-skill registry may differ.

**Low confidence / explicitly unverified:**

- Star counts and popularity claims from third-party pages (multiple summaries disagree, e.g. for taste-skill); I deliberately did not put numbers in the report.
- Whether `#DAA144` etc. are used as text in actual downstream projects - the scorecard judges the skill's declarations, not usage.
- My 1-5 scores for C4-C7 are reviewer judgement; only C1/C2 have mechanically checkable evidence. The totals (17/15/14) should be read as "all three are in the same low-middle band", not as a precise ranking.

**What would change the conclusions:** access to eval results (do agents produce better UI with these skills than without?), which the public collections do not publish; or a component-families reference in the registry that is simply not vendored here.
