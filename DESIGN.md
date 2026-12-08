---
name: MediSlot
description: Clinic appointment booking where every held slot reads as a token on a waiting-room board.
colors:
  ink: "#0F2436"
  ink-raised: "#1A3550"
  ink-line: "#2A4866"
  ink-text: "#C6D3E0"
  ground: "#EDF2F6"
  surface: "#FFFFFF"
  line: "#D6DFE8"
  line-strong: "#B9C7D4"
  text: "#13212F"
  muted: "#556577"
  clinical-blue: "#1559A8"
  clinical-blue-hover: "#0F4A8F"
  blue-tint: "#E6EEF8"
  token-amber: "#F4B23E"
  alert-red: "#B42318"
  red-tint: "#FDEDEB"
  confirm-green: "#0F7A3D"
  green-tint: "#E8F5EC"
  status-booked: "#1D5FD1"
  status-checked-in: "#0E7C74"
  status-in-consultation: "#C2560C"
  status-completed: "#16803C"
  status-cancelled: "#6B7480"
typography:
  token-display:
    fontFamily: "-apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Helvetica Neue, Arial, sans-serif"
    fontSize: "64px"
    fontWeight: 750
    lineHeight: 1
    letterSpacing: "-0.02em"
    fontFeature: "tnum"
  display:
    fontFamily: "-apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Helvetica Neue, Arial, sans-serif"
    fontSize: "40px"
    fontWeight: 750
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "-apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Helvetica Neue, Arial, sans-serif"
    fontSize: "28px"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  token-numeral:
    fontFamily: "-apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Helvetica Neue, Arial, sans-serif"
    fontSize: "24px"
    fontWeight: 750
    lineHeight: 1.1
    fontFeature: "tnum"
  title:
    fontFamily: "-apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Helvetica Neue, Arial, sans-serif"
    fontSize: "18px"
    fontWeight: 650
    lineHeight: 1.3
    letterSpacing: "-0.01em"
  body:
    fontFamily: "-apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Helvetica Neue, Arial, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "-apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Helvetica Neue, Arial, sans-serif"
    fontSize: "13px"
    fontWeight: 600
    lineHeight: 1.3
  mono:
    fontFamily: "ui-monospace, SF Mono, Menlo, Consolas, monospace"
    fontSize: "0.86em"
    letterSpacing: "0.01em"
rounded:
  tag: "4px"
  sm: "7px"
  md: "10px"
  pill: "999px"
spacing:
  xs: "4px"
  sm: "8px"
  tile-gap: "10px"
  md: "16px"
  lg: "24px"
  page-x: "28px"
  page-top: "32px"
  xl: "48px"
components:
  button-primary:
    backgroundColor: "{colors.clinical-blue}"
    textColor: "{colors.surface}"
    rounded: "{rounded.sm}"
    padding: "0 16px"
    height: "40px"
  button-primary-hover:
    backgroundColor: "{colors.clinical-blue-hover}"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    rounded: "{rounded.sm}"
    padding: "0 16px"
    height: "40px"
  button-danger:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.alert-red}"
    rounded: "{rounded.sm}"
    padding: "0 12px"
    height: "34px"
  button-ghost-dark:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ink-text}"
    rounded: "{rounded.sm}"
    padding: "0 12px"
    height: "34px"
  input-field:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    typography: "{typography.body}"
    rounded: "{rounded.sm}"
    padding: "0 12px"
    height: "42px"
  surface-card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.md}"
    padding: "24px"
  slot-tile:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    rounded: "{rounded.sm}"
    padding: "12px 0 10px"
  slot-tile-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.token-amber}"
  token-chip:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.token-amber}"
    typography: "{typography.token-numeral}"
    rounded: "{rounded.sm}"
    padding: "12px 8px"
  token-summary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.token-amber}"
    typography: "{typography.token-display}"
    rounded: "{rounded.md}"
    padding: "24px"
  nav-link:
    textColor: "{colors.ink-text}"
    rounded: "{rounded.sm}"
    padding: "8px 12px"
  nav-link-active:
    backgroundColor: "{colors.ink-raised}"
    textColor: "{colors.surface}"
  status-pill:
    textColor: "{colors.surface}"
    rounded: "{rounded.pill}"
    padding: "4px 10px"
  tag-video:
    backgroundColor: "{colors.blue-tint}"
    textColor: "{colors.clinical-blue}"
    rounded: "{rounded.tag}"
    padding: "1px 6px"
---

# Design System: MediSlot

## Overview

**Creative North Star: "The Token Board"**

A booking is a clinic token you hold, and the slot time is the number printed on it. The system is built like a waiting-room token board: an ink-navy shell carries the brand, the navigation and every token, while the work happens on white sheets laid over a cool blue-grey ground. Numbers are the heroes. Slot times are set large, bold and tabular in amber on ink, so the one fact a patient cares about reads from across the room.

Density is that of a working clinic system, not a marketing page. Forms are stacked white fieldsets, lists are compact rows, and colour is spent on state: blue for the action and the selection, amber for the token, red and green only for clash and confirmation. It rejects the category default of rounded white doctor cards with stock photos and a soft-blue gradient hero; there are no doctor photos, and none are invented. Identity comes from initials on ink discs and from the token chips.

**Key Characteristics:**
- Ink-navy shell (top bar, login board, token summary, token chips) over a blue-grey ground with white hairline-bordered surfaces.
- Slot times as amber tabular numerals on ink: the slot picker's selected tile, the sticky summary token, and each appointment row's leading chip.
- Tabular numerals wherever data appears: times, dates, fees, counts.
- One authored stroke icon set (24px grid, 1.75 stroke, round caps), always inheriting `currentColor`.
- Native radios and selects restyled through `:has()`, never replaced with div widgets.
- One easing (`cubic-bezier(.16,1,.3,1)`) for all authored motion: quiet feedback everywhere, one focal moment when a token is issued.

## Colors

A cool, clinical palette of ink and paper with one warm signal colour reserved for the token.

### Primary
- **Clinical Blue** (clinical-blue): the action and selection colour on light surfaces. Primary buttons, the Book button inside the ink token summary, the selected doctor row (border, 1px ring, blue-tint fill and a blue ring around the avatar), focus rings, links, step-title icons, the VIDEO tag, `accent-color` and caret. Hover deepens to clinical-blue-hover.
- **Blue Tint** (blue-tint): selected-row fill and the VIDEO tag ground.

### Secondary
- **Token Amber** (token-amber): the token colour, spent on numerals on ink: the selected slot tile, the summary token, each appointment row's chip and the login board slots. Amber text on ink measures 8.5:1. It is never a button fill, a ring, a stamp or a link colour.

### Tertiary
- **Alert Red** (alert-red) on **Red Tint** (red-tint): errors, 409 clashes, the "Taken" slot state and the Cancel button. Never decorative.
- **Confirm Green** (confirm-green) on **Green Tint** (green-tint): booking and registration success, and the "20% off" chip on the Video segment.
- **Status colours** (status-booked, status-checked-in, status-in-consultation, status-completed, status-cancelled): the appointment status pill, white text on each (all at or above 4.5:1). Blue, teal, orange, green, grey follow the visit lifecycle.

### Neutral
- **Waiting-Room Ink** (ink): the shell. Top bar, login board, token summary, token chips, selected slot tiles, avatar discs.
- **Raised Ink** (ink-raised): hover and active fills on ink, login board slot tiles, the user avatar disc.
- **Ink Rule** (ink-line): dividers and outlines inside ink areas.
- **Ink Text** (ink-text): secondary text on ink (nav links, summary labels and fact names, token dates).
- **Board Ground** (ground): the page background.
- **Sheet White** (surface): every work surface, field and secondary button.
- **Hairline** (line) and **Strong Hairline** (line-strong): surface borders and dividers; line-strong for fields, slot tiles, secondary buttons and hover borders.
- **Chart Text** (text) and **Muted Slate** (muted): body text and secondary text. Muted measures 5.3:1 on the ground and 6.0:1 on white.

### Named Rules
**The Amber Is the Number Rule.** Token amber is for numerals on an ink ground and nothing else: no amber buttons, rings, stamps or links, and never amber on white or on the blue-grey ground. On ink, everything that is not the number speaks in white or ink-text (the "Token issued" stamp is ink on white; its link is white and underlined). Three older amber accents on ink remain in the build (avatar initials, the active-route underline, the mark tile); they are not a pattern to extend.

**The Blue Means Act Rule.** Clinical blue marks what the patient can do or has chosen on light surfaces: the primary action, the selected option, focus. It is not used for decoration, headings or large fills.

**The Status Is Never Colour Alone Rule.** Every status colour carries its word (the pill reads "booked", "cancelled"); taken slots are also struck through, dashed and labelled "Taken".

## Typography

**Display Font:** the system sans stack (-apple-system, Segoe UI, Roboto, Helvetica Neue, Arial)
**Body Font:** the same system sans stack
**Label/Mono Font:** ui-monospace stack, only for appointment numbers and inline code

**Character:** One neutral sans family doing all the work, with weight (600 to 750) and tabular figures carrying the hierarchy. The numerals are the typographic voice of the system.

### Hierarchy
- **Token Display** (750, 64px, line-height 1, tabular): the selected slot in the sticky token summary. One per screen.
- **Display** (750, 40px, 1.05, -0.03em): the login board headline only; drops to 32px under 640px.
- **Headline** (700, 28px, 1.2, -0.02em): the page title, one per page, followed by a one-line lede in muted (max 62ch).
- **Token Numeral** (750, 24px, tabular): the time on each appointment row's chip. Slot picker tiles use 20px/700; login board tiles 22px/700.
- **Title** (650, 18px, 1.3): section and empty-state headings, the auth card heading. Step legends and appointment doctor names sit between title and body at 15 to 16px/650.
- **Body** (400, 15px, 1.5): running text and field values.
- **Label** (600, 13px): field labels, meta lines, the count. Secondary facts drop to 12px (fact names, token dates, pills).

### Named Rules
**The Tabular Figures Rule.** Every time, date, fee and count is set with `font-variant-numeric: tabular-nums` so columns of tokens align and digits never jitter as values change.

**The Weight Not Size Rule.** Below the headline, hierarchy is carried by weight (600, 650, 700, 750) and colour (text vs muted), with sizes held between 12px and 18px.

## Layout

A centred column, max 1180px, padded 32px top, 28px sides, 64px bottom; the top bar's inner row matches that width and padding so the shell and the content share edges. Each page opens with a page head: headline plus lede on the left, the page's one action on the right, 24px below.

The Book page is a two-column grid: the form (`minmax(0, 1fr)`) and a 340px sticky token summary (sticky at 88px, clearing the 64px bar), 24px apart. The form is a stack of white fieldsets 16px apart. Slots are a 4-column grid with 10px gaps (8 slots, 4x2). The login screen pairs the ink board (1.1fr) with the auth card (1fr), 28px apart, max 1040px.

My Appointments is a filter toolbar (white surface, 12px 16px) above a single-column list of rows 10px apart. Each row is a 4-track grid: 112px token chip, flexible doctor block, fixed-width facts (150px visit, 76px fee), and an actions cell of at least 200px, so pills and Cancel buttons align down the list.

Spacing runs on 4, 8, 10, 16, 24 and 48px, with 10px reserved for tile and row gaps.

**Responsive:** at 900px and below the two-column grids collapse to one and the token summary becomes a sticky bottom bar (sticky at bottom 0, 16px 20px padding): it hides the facts list and keeps the 44px numeral, the fee and the Book button, so the token and its action stay in reach while the form scrolls. Appointment rows reflow to a 96px chip plus a stacked content column. At 640px the page padding drops to 20px 16px, slot grids go to 2 columns, the segmented control goes full width, the user block hides, the top bar stops being sticky, Logout moves up into the brand row (top right), and the nav becomes a single horizontally scrolling row of tighter links (12.5px, 7px 8px).

## Elevation & Depth

Depth is mostly tonal: ink against blue-grey against white, separated by hairlines. Shadows are soft, ink-tinted and low.

### Shadow Vocabulary
- **Sheet** (`0 1px 2px rgba(15,36,54,.06), 0 2px 8px rgba(15,36,54,.04)`): resting white surfaces and appointment rows.
- **Row Lift** (`0 2px 4px rgba(15,36,54,.06), 0 6px 16px rgba(15,36,54,.07)`): appointment row hover, with the border stepping to line-strong.
- **Token Lift** (`0 8px 24px rgba(15,36,54,.18)`): the sticky token summary only (side panel on desktop, bottom bar at 900px and below), the one element that floats.
- **Segment Knob** (`0 1px 2px rgba(15,36,54,.12), 0 1px 4px rgba(15,36,54,.06)`): the selected half of the segmented control.
- **Focus Ring** (`0 0 0 3px rgba(21,89,168,.18)` on fields; `2px solid` clinical-blue outline, 2px offset, elsewhere).

### Named Rules
**The One Floating Token Rule.** At rest, only the token summary is lifted off the page. Everything else is a sheet with a hairline; Row Lift appears only on hover.

## Shapes

Gently squared corners at two steps: 7px for controls, tiles, chips and alerts; 10px for surfaces, rows, the login board and the summary. Pills (999px) are for status and the "Not available" and "20% off" chips; 4px is for the VIDEO tag and inline code. Avatars are circles. Borders are 1px hairlines; a dashed border means "nothing here" (taken slot, empty state).

## Components

### Buttons
- **Shape:** gently squared (7px), 40px high, 0 16px, 600 14px, icon gap 8px.
- **Primary:** clinical blue with white text; hover deepens to clinical-blue-hover. Used for the page action and form submits on white.
- **On ink:** the token summary's Book button is the same clinical-blue primary at full width; there is no amber button.
- **Secondary:** white with text colour and a line-strong border; hover #F4F7FA.
- **Danger (Cancel):** compact 34px, white with alert-red text and a #F3C3BE border; hover red-tint.
- **Ghost on ink (Logout):** compact 34px, transparent with ink-text and an ink-line border; hover ink-raised with white.
- **States:** transitions 150ms ease-out on background, border and colour; press feedback is a 100ms ease-out nudge (`translateY(1px) scale(.985)`) on `:active`; disabled at 55% opacity with `not-allowed`.

### Chips
- **Status pill:** white 12px/600 text on the status colour, 4px 10px, fully round, capitalised status word.
- **VIDEO tag:** clinical blue on blue tint with a #C5D7EE border, 11px/700, 0.05em tracking, 4px radius, leading video icon. On an appointment row it is the whole Visit value for video visits (no "Video" word beside it); in-person rows read "In-person" as plain text.
- **Not available / 20% off:** small round chips on the doctor row and Video segment.

### Cards / Containers
- **Corner Style:** 10px.
- **Background:** white on the ground; ink for the board and summary.
- **Shadow Strategy:** Sheet at rest (see Elevation).
- **Border:** 1px line.
- **Internal Padding:** 24px; the auth card and login board 36 to 40px.

### Inputs / Fields
- **Style:** label above (13px/600), 42px field, white, 1px line-strong border, 7px radius, 15px text.
- **Hover:** border #93A5B7.
- **Focus:** clinical blue border plus a 3px blue ring at 18%.
- **Error:** `:user-invalid` turns the border alert red; messages appear as tinted alerts with an icon.
- **Inline variant:** label beside the select in the filter toolbar.

### Navigation
- Ink top bar, 64px, sticky (static under 640px). Amber mark tile with an ink cross, then the wordmark in white 18px/700.
- Links in ink-text 14px/500, 8px 12px, 7px radius; hover ink-raised with white; the current route (`aria-current="page"`) adds a 2px amber underline at 7px offset.
- A user block (initial on an ink-raised disc, name and role) separated by an ink-line rule, then the ghost Logout button. On phones the user block hides and Logout sits in the brand row, top right.

### Slot Picker (signature)
Four-by-two radio tiles: 20px/700 tabular time over an 11px uppercase state word (Open, Selected, Taken). Resting tiles are white with a line-strong border (hover: ink border). The selected tile fills with ink from the bottom (a `scaleY` 0 to 1 layer, 260ms) while the numeral turns amber, becoming a token. A taken slot (server 409) is grey, dashed, struck through and labelled "Taken" in red.

### Token Summary (signature)
A sticky ink panel, named for assistive tech by `aria-label="Your token"` rather than a visible label, that opens straight on the chosen slot as the 64px amber Token Display, then a dl of Doctor, Date and Visit on ink-line dividers, "Payable fee: ₹X" at 18px/700 between two rules, and the blue primary Book button. The numeral re-enters on each slot change (220ms, a 6px rise from 30% opacity with 2px blur). On success the panel plays the focal "token issued" sequence (see Motion) and shows a raised-ink note: a white stamp with ink text ("Token issued", 12px/700 uppercase, 4px radius), the appointment number in mono, and a white underlined link to My Appointments. At 900px and below it is the sticky bottom bar described in Layout.

### Appointment Row (signature)
A white row led by an ink token chip (amber 24px time over a 12px ink-text date), then the doctor name and meta (speciality, monospaced appointment number), the Visit and Fee facts, and the status pill with Cancel shown only when booked. A cancelled row goes flat and pale: the chip greys and the pill recolours over 300ms, the time turns white and a 2px strike draws across it from the left (360ms, 80ms delay), and the doctor name goes muted.

### Doctor Option
A radio row: 40px ink avatar disc with initials, name and muted speciality, fee right-aligned. Selected: blue border, 1px blue ring, blue-tint fill, and the avatar takes a blue ring (3px blue-tint gap, then 2px clinical blue, 200ms). Unavailable: greyed, not-allowed, with a "Not available" chip in place of the fee.

### Motion
One easing, `--tb-ease: cubic-bezier(.16,1,.3,1)` (a fast start that settles), drives every authored movement; plain colour and border changes stay on 150ms ease-out. Motion is feedback and continuity, with exactly one focal moment.

- **Page enter** (280ms): each page and the login screen settle in with a 6px rise from transparent.
- **Press** (100ms ease-out): buttons nudge down 1px and scale to 0.985 while pressed.
- **Slot fill** (260ms): the ink layer of a chosen slot tile grows up from the bottom (`scaleY`), like a board lighting.
- **Visit thumb** (300ms): one white knob slides between In-person and Video (`translateX`), instead of two halves swapping fills.
- **Login board** (500ms each, 40ms apart): the eight board slots switch on once, left to right, from dim ink to amber.
- **Row stagger** (340ms each, 35ms steps, capped at 175ms from the sixth row on): appointment rows arrive as a list with an 8px rise.
- **Cancel strike** (360ms, 80ms delay): the strike draws across the cancelled token; chip and pill colours cross-fade over 300ms.
- **Token issued** (the focal sequence): the summary numeral glows amber and swells to 1.04 and back (900ms); the issued note reveals left to right by `clip-path` (550ms, 120ms delay); the stamp lands from 1.25x and -4deg (400ms, 350ms delay).
- **Loading:** skeleton rows shimmer (1.2s ease-in-out, infinite).

**The One Focal Moment Rule.** Only the issued token gets a staged, multi-part sequence. Everything else is a single short transform or fade under 350ms per element.

**The Reduced Motion Rule.** Under `prefers-reduced-motion: reduce`, entrances, the board switch-on, the row stagger, the shimmer, the token re-entry and the press nudge are removed; the slot fill, visit thumb and cancel strike jump to their end state; the token-issued sequence collapses to a 200ms opacity fade. State is never carried by motion alone.

## Do's and Don'ts

### Do:
- **Do** set every slot time and appointment token as an amber tabular numeral on an ink chip or panel.
- **Do** keep amber for numerals on ink, and spend clinical blue on actions, selections and focus, including the Book button and selection rings on ink-adjacent elements.
- **Do** animate with `cubic-bezier(.16,1,.3,1)` and transforms or opacity, keep each element under 350ms outside the token-issued sequence, and give every animation a reduced-motion fallback.
- **Do** use `font-variant-numeric: tabular-nums` on every time, date, fee and count.
- **Do** build choices from native radios and selects, styled with `:has(input:checked)` and `:has(input:focus-visible)`, with the input visually hidden but focusable.
- **Do** draw icons from the authored stroke set (24px grid, 1.75 stroke, round caps, `currentColor`).
- **Do** pair every status colour with its word, and mark taken slots with strike, dashed border and the word "Taken".
- **Do** represent doctors by initials on ink discs.
- **Do** keep the token and its Book action on screen at every width: side panel on desktop, sticky bottom bar at 900px and below.

### Don't:
- **Don't** build doctor choices as photo cards or open a page with a soft-blue gradient hero.
- **Don't** invent doctor photos, testimonials, ratings or a clinic address.
- **Don't** put amber text or fills on white or on the ground, and don't use amber for buttons, rings, stamps, links or any new non-numeral accent.
- **Don't** stage a second focal sequence; issuing the token is the only one.
- **Don't** lift any resting surface other than the token summary above the Sheet shadow; Row Lift is a hover response only.
- **Don't** set numerals with proportional figures where they sit in a column or update live.
