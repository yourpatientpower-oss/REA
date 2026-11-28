---
name: Plainly
description: Health insurance, explained like a friend would. A recipe box of numbered how-to cards for EOBs, bills and denials.
colors:
  enamel: "#1e5b4c"
  enamel-deep: "#143f34"
  enamel-soft: "#d6e6dd"
  ground: "#e8eeea"
  ground-deep: "#dbe4de"
  card: "#ffffff"
  ink: "#1c2723"
  ink-soft: "#46554f"
  line: "#c9d5ce"
  rule: "#c8423a"
  rule-deep: "#a8342d"
  blueline: "#cfe0f3"
  mustard: "#f2c75c"
  salmon: "#f2b1a4"
  mint: "#bfe3d0"
  pen: "#1f4fb5"
  highlight: "#ffe45c"
  highlight-pink: "#ffc7d4"
  highlight-blue: "#cfe3ff"
  highlight-peach: "#ffd8a8"
  ok: "#2a7149"
  ok-bg: "#e3f3e9"
  warn: "#8a5300"
  warn-bg: "#fff1cc"
typography:
  display:
    fontFamily: "Atkinson Hyperlegible, Segoe UI, system-ui, -apple-system, sans-serif"
    fontSize: "3.4rem"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Atkinson Hyperlegible, Segoe UI, system-ui, -apple-system, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Atkinson Hyperlegible, Segoe UI, system-ui, -apple-system, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 700
    lineHeight: 1.15
  body:
    fontFamily: "Atkinson Hyperlegible, Segoe UI, system-ui, -apple-system, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Atkinson Hyperlegible, Segoe UI, system-ui, -apple-system, sans-serif"
    fontSize: "0.85rem"
    fontWeight: 700
    lineHeight: 1.2
  typed:
    fontFamily: "Courier Prime, Courier New, ui-monospace, monospace"
    fontSize: "0.86rem"
    fontWeight: 400
    lineHeight: 1.85
  hand:
    fontFamily: "Kalam, Segoe Print, Bradley Hand, cursive"
    fontSize: "1.08rem"
    fontWeight: 400
    lineHeight: 1.375
  stat:
    fontFamily: "Atkinson Hyperlegible, Segoe UI, system-ui, -apple-system, sans-serif"
    fontSize: "3.75rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.025em"
    fontFeature: "tnum"
rounded:
  mark: "2px"
  card: "6px"
  control: "8px"
  tab: "8px 8px 0 0"
  pill: "999px"
spacing:
  gutter: "1rem"
  gutter-wide: "1.5rem"
  card-x: "1.25rem"
  card-x-wide: "1.5rem"
  card-y: "1.25rem"
  stack: "1.25rem"
  section: "5rem"
  container: "72rem"
components:
  button-primary:
    backgroundColor: "{colors.rule}"
    textColor: "{colors.card}"
    typography: "{typography.title}"
    rounded: "{rounded.control}"
    padding: "0.65rem 1.25rem"
    height: "3rem"
  button-primary-hover:
    backgroundColor: "{colors.rule-deep}"
  button-green:
    backgroundColor: "{colors.enamel}"
    textColor: "{colors.card}"
    rounded: "{rounded.control}"
    padding: "0.65rem 1.25rem"
    height: "3rem"
  button-green-hover:
    backgroundColor: "{colors.enamel-deep}"
  button-quiet:
    backgroundColor: "{colors.card}"
    textColor: "{colors.enamel}"
    rounded: "{rounded.control}"
    padding: "0.65rem 1.25rem"
    height: "3rem"
  button-quiet-hover:
    backgroundColor: "{colors.enamel-soft}"
  index-card:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "1rem 1.25rem 1.25rem"
  index-card-header:
    typography: "{typography.title}"
    padding: "1rem 1.25rem 0.625rem"
  field:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "0.6rem 0.75rem"
  tab:
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.tab}"
    padding: "0.35rem 0.9rem 0.45rem"
  tab-mustard:
    backgroundColor: "{colors.mustard}"
  tab-salmon:
    backgroundColor: "{colors.salmon}"
  tab-mint:
    backgroundColor: "{colors.mint}"
  tab-blueline:
    backgroundColor: "{colors.blueline}"
  tab-current:
    backgroundColor: "{colors.card}"
  tab-disabled:
    backgroundColor: "{colors.ground-deep}"
    textColor: "{colors.ink-soft}"
  nav-link:
    textColor: "{colors.enamel-soft}"
    rounded: "{rounded.card}"
    padding: "0.5rem 0.75rem"
  nav-link-hover:
    backgroundColor: "{colors.enamel-deep}"
    textColor: "{colors.card}"
  nav-link-active:
    backgroundColor: "{colors.card}"
    textColor: "{colors.enamel}"
  hl-reason:
    backgroundColor: "{colors.highlight}"
    rounded: "{rounded.mark}"
  hl-owe:
    backgroundColor: "{colors.highlight-pink}"
    rounded: "{rounded.mark}"
  hl-deadline:
    backgroundColor: "{colors.highlight-blue}"
    rounded: "{rounded.mark}"
  hl-issue:
    backgroundColor: "{colors.highlight-peach}"
    rounded: "{rounded.mark}"
  note-num:
    textColor: "{colors.pen}"
    rounded: "{rounded.pill}"
    size: "1.3rem"
  status-chip-ok:
    backgroundColor: "{colors.ok-bg}"
    textColor: "{colors.ok}"
    rounded: "{rounded.pill}"
    padding: "0.25rem 0.75rem"
  status-chip-warn:
    backgroundColor: "{colors.warn-bg}"
    textColor: "{colors.warn}"
    rounded: "{rounded.pill}"
    padding: "0.25rem 0.75rem"
---

# Design System: Plainly

<!-- impeccable:design-map -->
Name: Plainly
Colors: primary: enamel #1e5b4c; secondary: rule #c8423a; tertiary: blueline #cfe0f3; neutral: ground #e8eeea; primary: enamel-deep #143f34; primary: enamel-soft #d6e6dd; secondary: rule-deep #a8342d (+17 more in the sidecar)
Fonts: Atkinson Hyperlegible (display, headline, title, body, label, stat); Courier Prime (typed); Kalam (hand)
Spacing: gutter 1rem, gutter-wide 1.5rem, card-x 1.25rem, card-x-wide 1.5rem, card-y 1.25rem, stack 1.25rem, section 5rem, container 72rem
Radius: mark 2px, card 6px, control 8px, tab 8px 8px 0 0, pill 999px
North Star: "The Family Recipe Box"
Rules:
- The Red Rule Rule. Red is the rule on the card, the number on the step and the button that starts the job.
- The Stationery-Only Rule. Mustard, salmon, mint and blueline appear only as tab fills (and blueline as the ruled line).
- The Pen Is Blue Rule. Anything handwritten, anything linked to a note, and every focus ring is pen-blue (#1f4fb5).
- The Three Hands Rule. Atkinson for every word that explains or acts.
- The Numbered Card Rule. A how-to card is titled with a red typewriter numeral and a period ("1.") followed by the bold title.
- The Cards On A Tin Rule. Only index cards (and tooltips, which are cards) cast shadows.
Elevation:
- Card at rest: 0 1px 2px rgb(20 40 33 / 0.08), 0 10px 24px -12px rgb(20 63 52 / 0.35)
- Card lifted: 0 2px 4px rgb(20 40 33 / 0.08), 0 18px 32px -14px rgb(20 63 52 / 0.45)
- Primary press edge: 0 1px 0 #a8342d, 0 6px 14px -8px rgb(168 52 45 / 0.7)
- Blue ruled line: 0 7px 0 -5px #cfe0f3
Don't:
- Don't drift toward the teal, rounded-card health-app dashboard: no gradient heroes, glass panels, pastel blobs or large soft radii (keep to 6px and 8px).
- Don't use Kalam for headings, buttons, labels or anything the visitor must rely on; it is only for margin notes and asides.
- Don't fill backgrounds or set text in the tab colors (mustard, salmon, mint, blueline) or the highlighter colors.
- Don't add shadows to bands, tabs, fields or chips, and don't use hard offset shadows anywhere.
- Don't tilt cards outside the hero stack and the deal-in settle.
- Don't show a statistic without its linked source, or present an example claim without the EXAMPLE label.
Full: .impeccable/design-full.md (read a section when you need its detail)
