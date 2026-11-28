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

## Overview

**Creative North Star: "The Family Recipe Box"**

Insurance paperwork is handled the way a family recipe box handles a hard dish: every answer is a short, numbered how-to card you can follow. The shell is an enamel-green tin. The work happens on crisp white index cards with a red rule under the title and a pale blue ruled line below it. Sections and letters are split by recipe-tin divider tabs in mustard, salmon, mint and pale blue. On the claim view the visitor's own paperwork comes back marked up: highlighter strokes in the typed text, tied to handwritten notes in pen-blue in the margin.

The density is calm and generous. The base text is 18px, the tap targets are at least 48px, and each card holds one idea with a number in front of it. The voice of the page is a knowledgeable friend going over your letter with a pen. The world rejects the teal, rounded-card health-app dashboard: no gradient heroes, no glassy panels, no soft pastel blobs, no pill-shaped everything.

Three typefaces each have one job. Atkinson Hyperlegible carries every heading, control and sentence. Courier Prime is the typewriter: codes, claim numbers, typed amounts and pasted documents. Kalam is the pen, and appears only as margin notes and short asides.

**Key Characteristics:**
- Enamel-green band for the header, page heads and footer, over a pale green-grey ground.
- White index cards with a red title rule and a blue ruled line, numbered in red typewriter figures.
- Recipe-tin divider tabs that sit on the top-left corner of a card, which loses that corner's radius.
- Highlighter marks in four kinds, each tied to a numbered pen-blue margin note.
- One dealt-in motion: result cards arrive once, staggered, with a short settle.
- Large type, strong contrast, a thick pen-blue focus ring on everything.

## Colors

A tin-and-stationery palette: one enamel green for the shell, one red for the rule and the main action, paper white for the work, and bright stationery colors kept for tabs and highlighter.

### Primary
- **Recipe-Tin Enamel** (enamel): the shell. Sticky header, page-head bands, the home hero, green buttons, icons on cards, active-nav text. White text sits on it.
- **Deep Enamel** (enamel-deep): the footer band, hover state of green surfaces and nav links, the prefill notice on the appeal page.
- **Washed Enamel** (enamel-soft): quiet-button hover fill, the empty squares of the 100-square chart, pale text on the green band.

### Secondary
- **Index-Card Red Rule** (rule): the 2px rule under every card title, card numbers, typed codes and labels such as EXAMPLE, the primary button, the text caret, invalid-field borders, the filled squares and bars in charts. It is the one warm voice that says "start here" or "look here".
- **Deep Red Rule** (rule-deep): primary-button hover and its pressed edge, error headings, large inline money figures in running text.

### Tertiary
- **Pen Blue** (pen): the hand. Margin notes, note numbers, the active-highlight ring, glossary-term dotted underlines, inline text links in tool pages, and the 3px focus ring on every element.
- **Tin Tabs**: Mustard (mustard), Salmon (salmon), Mint (mint) and Ruled-Line Blue (blueline) are divider-tab fills only. Blueline is also the pale ruled line under the red rule.
- **Highlighters**: Yellow (highlight) marks the reason, Pink (highlight-pink) marks money owed, Blue (highlight-blue) marks deadlines, Peach (highlight-peach) marks something to check. Yellow is also the text-selection color.

### Neutral
- **Card Stock** (card): every index card, field, tooltip and the current tab.
- **Pale Tin Ground** (ground): the page background behind the cards.
- **Deeper Ground** (ground-deep): disclaimers, unused letter tabs, future appeal-step tabs, the unclear status chip.
- **Ink** (ink): body text and headings on white.
- **Soft Ink** (ink-soft): secondary text, hints, lead paragraphs inside cards, captions and sources.
- **Ruled Line** (line): hairlines, dashed dividers inside cards, the margin-note column edge, table rules, tooltip ring.
- **Status pairs**: ok / ok-bg for paid, warn / warn-bg for partly paid. Denied uses rule-deep on a pale red (#fde4e1).

### Named Rules
**The Red Rule Rule.** Red is the rule on the card, the number on the step and the button that starts the job. It never fills a surface larger than a button or a chart mark.

**The Stationery-Only Rule.** Mustard, salmon, mint and blueline appear only as tab fills (and blueline as the ruled line). Highlighter colors appear only as highlight marks and their legend. Neither family is used for backgrounds, borders or text.

**The Pen Is Blue Rule.** Anything handwritten, anything linked to a note, and every focus ring is pen-blue (#1f4fb5). Blue means "a person marked this".

## Typography

**Display Font:** Atkinson Hyperlegible (with Segoe UI, system-ui)
**Typed Font:** Courier Prime (with Courier New, ui-monospace)
**Hand Font:** Kalam (with Segoe Print, Bradley Hand, cursive)

**Character:** A legibility face built for low-vision readers does all the talking, so the page reads like clear instructions. The typewriter and the pen are guests: one stands for the paperwork, the other for the friend reading it.

The root size is 112.5% (18px), so every rem below is 18px-based.

### Hierarchy
- **Display** (700, 2.35rem on phones to 3.4rem on wide screens, 1.15, -0.01em): the home hero headline. Page heads on the green band use 2.1rem to 3rem. Balanced wrapping.
- **Headline** (700, 1.875rem to 2.25rem, 1.15): section headings on the ground, such as "How it works", and large result headlines (1.5rem to 1.7rem).
- **Title** (700, 1.125rem; 1.25rem for path cards and steps, 1.15): index-card titles beside their red number.
- **Body** (400, 1rem = 18px, 1.6): running text, with lead paragraphs at 1.125rem. Long reading measures stay near 62ch. Small text never drops below 0.8rem.
- **Label** (700, 0.85rem): divider tabs and form labels (form labels at 1rem bold).
- **Typed** (400 or 700, 0.78rem to 0.86rem, 1.85 for documents): pasted text, claim codes, typed amounts, card numbers, the glossary letter headings (3rem, 700, red).
- **Hand** (400, 0.95rem to 1.25rem, snug): margin notes and short asides such as "For example:" and empty-state nudges.
- **Stat** (700, 3.2rem to 3.75rem, 1, tight tracking, tabular figures): sourced statistics on Home and The numbers.

### Named Rules
**The Three Hands Rule.** Atkinson for every word that explains or acts. Courier Prime only for what was typed by an insurer or a form: codes, amounts, claim IDs, pasted documents. Kalam only for notes a friend would write in the margin, never for headings, buttons or any sentence the visitor must rely on.

**The Numbered Card Rule.** A how-to card is titled with a red typewriter numeral and a period ("1.") followed by the bold title. Numbers mean order; unordered cards carry no number.

## Layout

The page is a single centered column, 72rem wide, with a 1rem side gutter on phones and 1.5rem from the small breakpoint. Every page opens with a green band (header, then a page head with an h1 and a lead paragraph). The first content card is pulled up 2rem into the band (a negative top margin) so the card looks set on the tin.

Cards stack with 1.25rem gaps; sections are separated by about 5rem (4rem before the reassurance strip). Inside a card, padding is 1.25rem across (1.5rem from the small breakpoint) and about 1rem to 1.25rem down. Tool pages use a main column plus a 20rem side rail at the large breakpoint (`minmax(0,1fr) 20rem`). The marked-up document splits into the typed text and a 17rem margin-note column from the medium breakpoint; below it the notes drop under the text behind a dashed line.

Navigation collapses to a "Menu" toggle below the large breakpoint (1024px). The glossary's search and letter tabs are sticky under the header. Breakpoints are Tailwind's defaults: 640, 768, 1024, 1280px. The header is sticky, and anchors scroll with 6rem of padding so they clear it.

Motion is a single grammar. Result cards are dealt in once with `deal-in`: a 0.6s rise of 14px with a -1.2deg rotation settling to flat, on the settle curve (`cubic-bezier(0.16, 1, 0.3, 1)`), staggered by 60 to 80ms per card. Divider tabs lift 2px on hover. Controls change color in 0.15s. Under reduced motion all animation and transitions are cut.

## Elevation & Depth

Depth is physical and low: index cards lie on the tin with a soft, slightly green ambient shadow, and the shell itself is flat color. There are no hard offset shadows, glows or glass. Lift is a response to attention: a hovered path card, the front card of the hero stack and tooltips use the deeper lift shadow.

### Shadow Vocabulary
- **Card at rest** (`box-shadow: 0 1px 2px rgb(20 40 33 / 0.08), 0 10px 24px -12px rgb(20 63 52 / 0.35)`): every index card.
- **Card lifted** (`box-shadow: 0 2px 4px rgb(20 40 33 / 0.08), 0 18px 32px -14px rgb(20 63 52 / 0.45)`): hover on linked cards, the front hero card, tooltips.
- **Primary press edge** (`box-shadow: 0 1px 0 #a8342d, 0 6px 14px -8px rgb(168 52 45 / 0.7)`): the red primary button only.
- **Blue ruled line** (`box-shadow: 0 7px 0 -5px #cfe0f3`): the pale line under each card's red rule. This is drawing, not elevation.

### Named Rules
**The Cards On A Tin Rule.** Only index cards (and tooltips, which are cards) cast shadows. Bands, tabs, fields and chips are flat.

## Shapes

Corners are gently cut, like card stock: 6px on cards and fields, 8px on buttons and nav pills, 2px on highlight marks. Divider tabs round only their top corners (8px 8px 0 0) and sit flush on a card whose top-left corner is squared off so tab and card read as one piece. Pills (999px) are kept for status chips and note numbers. Borders are hairlines (1px line) or 1.5px for fields and quiet buttons; dividers inside cards are dashed. The hero's fanned stack tilts cards between -2.5deg and 3.5deg; elsewhere cards sit square.

## Components

### Buttons
Firm, square-shouldered and large.
- **Shape:** gently rounded (8px), at least 3rem tall, 0.65rem by 1.25rem padding, bold text, an icon gap of 0.5rem.
- **Primary (red):** the one action that starts the job, such as "Explain my claim" or "Write my letter". White on rule red with a darker red press edge.
- **Green:** a strong secondary action on white cards. White on enamel.
- **Quiet:** white with an enamel 1.5px border and enamel text, for "See the numbers" and resets.
- **On the green band:** a transparent button with a 2px white/70% border for the secondary hero action.
- **Hover / Focus / Active:** hover deepens the fill (rule-deep, enamel-deep, or enamel-soft for quiet) in 0.15s; pressing moves it down 1px; focus gets the pen-blue 3px ring offset 3px; disabled drops to 55% opacity.

### Index Card (signature)
The unit of every answer.
- **Corner Style:** 6px.
- **Background:** card white, ink text.
- **Shadow Strategy:** card at rest; lifted on hover only when the whole card is a link.
- **Header:** bold title in a row, optionally led by a red typewriter numeral and ended by an aside (a code or a chip). Under it the card rule: a 2px red line with a pale blue line 5px below.
- **Internal Padding:** 1.25rem across (1.5rem wide), 1rem top, 1.25rem bottom; header 1rem top, 0.625rem bottom.

### Divider Tabs
- **Style:** top-rounded tab, bold 0.85rem ink text, filled in one tin color. Used for the home paths (mint Benefits, mustard Claims, salmon Appeals), the glossary letter strip (cycling mustard, salmon, mint, blueline) and the appeal steps.
- **State:** current step is white (it becomes part of the card below); done steps are mint with a check; future and unused tabs are ground-deep with soft ink. Hover lifts a linked tab 2px or turns it white.

### Inputs / Fields
- **Style:** white, 1.5px sage border (#9fb2a8), 6px radius, 0.6rem by 0.75rem padding, inherits the 18px body face. Pasted documents and code lookups switch to Courier Prime. The caret is red.
- **Focus:** border turns pen-blue with a 3px pen-blue halo at 20%. Hover turns the border enamel.
- **Error:** `aria-invalid` turns the border rule red; errors appear in a card with a 2px red border on pale red (#fff4f2).
- **Labels and hints:** bold label above with 0.35rem gap; hint below in 0.85rem soft ink.

### Highlights and Margin Notes (signature)
- **Highlight marks:** a highlighter stroke drawn as a band from 12% to 88% of the line height, 2px corners, cloned across line breaks. Four kinds: reason (yellow), owe (pink), deadline (blue), issue (peach). A legend sits in the document card's header.
- **Note number:** a 1.3rem pen-blue circle (1.5px border) with a bold 0.7rem numeral, placed after the mark and again before the note.
- **Linking:** marks are focusable. Hovering or focusing a mark rings it in 2px pen-blue and tints its margin note pale blue (#eef3ff); hovering the note does the same back.

### Navigation
- **Style:** sticky enamel header with the logo (a tiny white index card with a red rule and a mustard tab) and bold nav links.
- **States:** default text pale green-white (#e3eee8); hover fills enamel-deep with white text; active is a white pill with enamel text.
- **Mobile:** below 1024px, a "Menu" button (at least 44px tall) opens a full-width stacked list with larger 1.125rem links.

### Status Chips
Fully rounded bold 0.875rem chips on result cards: Paid (ok on ok-bg), Partly paid (warn on warn-bg), Denied (rule-deep on pale red), Not clear yet (soft ink on ground-deep). An EXAMPLE stamp is a typed red label inside a dashed red border.

### Glossary Term
An inline button with a dotted 2px pen-blue underline. Hover or tap opens a small card tooltip (lifted shadow, card rule under the term) with the definition and a pen-blue "See an example" link. Escape or an outside tap closes it.

## Do's and Don'ts

### Do:
- **Do** put every answer on an index card with the red rule and the blue ruled line, and number cards that are steps in red Courier Prime ("1.").
- **Do** open each page with the enamel band and pull the first card 2rem up into it.
- **Do** keep red (#c8423a) for the card rule, step numbers, typed codes and the single primary action on a screen.
- **Do** use divider tabs for sections, letters and steps, and square off the card corner the tab sits on.
- **Do** tie every highlight to a numbered pen-blue margin note, and light both up together on hover or focus.
- **Do** set codes, claim numbers, amounts and pasted documents in Courier Prime, and label any sample as EXAMPLE.
- **Do** deal result cards in once with the settle curve, staggered 60 to 80ms, and cut all motion under reduced motion.
- **Do** keep base text at 18px, controls at least 3rem tall, and the 3px pen-blue focus ring visible on everything.

### Don't:
- **Don't** drift toward the teal, rounded-card health-app dashboard: no gradient heroes, glass panels, pastel blobs or large soft radii (keep to 6px and 8px).
- **Don't** use Kalam for headings, buttons, labels or anything the visitor must rely on; it is only for margin notes and asides.
- **Don't** fill backgrounds or set text in the tab colors (mustard, salmon, mint, blueline) or the highlighter colors.
- **Don't** add shadows to bands, tabs, fields or chips, and don't use hard offset shadows anywhere.
- **Don't** tilt cards outside the hero stack and the deal-in settle.
- **Don't** show a statistic without its linked source, or present an example claim without the EXAMPLE label.
