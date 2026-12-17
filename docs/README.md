# typeui-try

A side-by-side comparison harness for **TypeUI design skills**: the exact same slice of UI (hero,
two buttons, four stats) rendered under different design systems. Same copy, same DOM order, same
information architecture — only the design skill's foundations change. If the panels look
meaningfully different, the skill is doing work.

## Structure

```
index.html                 the harness: header + one block per design system
css/harness.css            neutral dark chrome shared by every panel
css/themes/<name>.css      one file per design system (scoped by a class prefix)
snippets/<name>.html       the paste-ready markup block for each panel
js/theme-toggle.js         panel filter (progressive enhancement, no deps)
docs/                      this file + design-system notes
scripts/serve.sh           zero-dependency static server
```

Each panel is three pieces in `index.html`: a `section.panel-label` (title + description), a
`div.tokens` chip row, and the themed block itself (`<div class="sd|gm|br|nm|ed">…`), separated by
`hr.hr`. All theme CSS is scoped under that prefix so panels cannot leak into each other.

## Run it

```bash
npm run dev            # http://127.0.0.1:4173 (python3 http.server, no dependencies)
./scripts/serve.sh 8080   # or any port
```

There is no build step: open `index.html` directly or serve it. No framework, no bundler, no
runtime dependencies. Web fonts are loaded from Google Fonts / Fontshare CDNs.

## Adding a panel

1. Copy a `snippets/<name>.html` block into `index.html` (renumber the panel label).
2. Add `css/themes/<name>.css` and link it in `<head>`.
3. Use a unique class prefix (`.sd`, `.gm`, `.br`, `.nm`, `.ed`, …) on the outer element.
4. Keep the content contract identical across panels (same eyebrow, headline, sub, buttons, stats).
5. Fonts must come from the set already linked in `index.html` unless you deliberately add one.

## Current panels

| Panel | Prefix | Style |
|---|---|---|
| shadcn | `.sd` | minimal, monochrome, utility-first |
| glassmorphism | `.gm` | liquid glass, bento, luminous borders |
| brutalism | `.br` | raw concrete, anti-design, jarring |
| neumorphism | `.nm` | soft UI, extruded surfaces |
| editorial | `.ed` | print feature-spread, display type |

See [design-systems.md](design-systems.md) for the comparison and when to pick each.

Deep research lives in [research-design-systems.md](research-design-systems.md) (executive
report) with full evidence in [research/](research/): design systems, web fonts, design-skill
rubric, and trends. Accessibility findings are in [a11y-audit.md](a11y-audit.md).

## Accessibility baseline

Every panel targets WCAG 2.2 AA: contrast checked against the panel's actual background, visible
`:focus-visible` rings, keyboard-first interaction, and touch targets >= 24px.
