# Design systems compared

The harness renders one identical slice of UI (hero, two buttons, four stats) under different
TypeUI design skills. Same copy, same information architecture, same DOM order — only the skill's
foundations change. That isolates what each design system actually contributes.

## At a glance

| | shadcn | glassmorphism | brutalism |
|---|---|---|---|
| Fonts | Geist / Fira Code | Plus Jakarta Sans / JetBrains Mono | Darker Grotesque / JetBrains Mono |
| Tokens | #000000 · #111827 · #16A34A · #FFFFFF | #1856FF · #3A344E · #07CA6B · #141414 | #DD614C · #DAA144 · #16A34A · #111827 |
| Density | compact (4/8/12/16/24/32) | comfortable | compact scale, desktop-first expressive type |
| Control height | 32px | 40px | 44px |
| Radius | 6px | 20–24px | 0 |
| Depth | borders + hover fills | blur, translucent layers, luminous borders | offset solid shadows, 3px hard borders |

## shadcn — the safe default

Monochrome and utility-first: hierarchy comes from spacing, weight and one hairline border, not color.
This is the system you can drop into a dashboard or settings page without a design review, and its
compact density fits data-dense screens. The risk is the opposite of failure: it can read *generic*.
The single green (`#16A34A`) is the only accent, so it works precisely because it is rare — spend it
on status, never decoration. Contrast is trivially safe (near-black on white); the discipline is
keeping the 4px spacing rhythm when nobody forces you to.

## glassmorphism — expressive, contrast-fragile

Depth is faked with real optics: translucent white panels, `backdrop-filter` blur + saturation, inset
highlight borders, all over a blurred radial color field. It is the most "marketing" of the three and
the most fragile: every text color must be validated against the *worst-case* backdrop behind the
glass, not the average one. Muted text (gray on translucent white) is the usual WCAG AA offender.
Also budget the blur: `backdrop-filter` on many elements is GPU-expensive on low-end devices. Bento
cards are the natural container for stats here because each card can be its own glass pane.

## brutalism — anti-design with a job

Neo-brutalism is not "no design"; it is loud chrome as hierarchy: hard 3px borders, offset solid
shadows, uppercase display type, no radius, high-chroma blocks of color. It is excellent for
statement pages, editorial splashes and playful brands, and it is surprisingly accessible *if* the
contrast pairs are checked (white on #111827 is fine; #DAA144 as text is not). It struggles with
dense forms and long reading surfaces: uppercase at 900 weight everywhere destroys scannability,
and the offset shadows eat vertical rhythm. Use it where the page is the message.

## Choosing

- Product UI, dense screens, teams without a designer → **shadcn**
- Marketing hero, dashboards over imagery, brand-forward surfaces → **glassmorphism**
- Landing pages, portfolios, event posters, anything that should feel hand-made → **brutalism**

## Density trade-off

The three panels are also a density experiment: 32px controls (shadcn), 40px (glass), 44px
(brutalism). Bigger controls read as friendlier and are easier to hit on touch, at the cost of
screens per scroll. The type scale matters as much: brutalism's desktop-first display scale is
built for the top of the page, while shadcn's 12/14/16/20 ladder is built for the 50th table row.

## Accessibility baseline

All skills claim WCAG 2.2 AA, keyboard-first interaction and visible focus states. What that means
in practice, per panel: contrast of every text/token pair against its actual background, focus
rings that survive on top of the theme's own colors (brutalism's blue outline on beige is a good
example), and hit targets >= 24px (all three pass; 32px is the floor here).
