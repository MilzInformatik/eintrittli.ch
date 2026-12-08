---
name: Eintrittli
description: Anmeldungen per QR-Code, set as a strip of admission tickets on a pale counter.
colors:
  ground: "#EEF2F7"
  card: "#FFFFFF"
  paper-tint: "#F6F8FB"
  ink: "#0E1726"
  ink-2: "#44546A"
  line: "#DCE3EC"
  line-strong: "#A9B6C7"
  perforation: "rgba(14, 23, 38, 0.32)"
  blue: "#1A63C6"
  blue-stub: "#1F6FD3"
  blue-stub-hover: "#1C67C6"
  blue-deep: "#0B3B82"
  blue-brand: "#257DEC"
  on-blue: "#FFFFFF"
typography:
  display:
    fontFamily: "Mona Sans, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(2.5rem, 6.2vw, 5rem)"
    fontWeight: 700
    lineHeight: 0.98
    letterSpacing: "-0.035em"
    fontVariation: "'wdth' 125"
  headline:
    fontFamily: "Mona Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2rem, 4vw, 3.25rem)"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "-0.03em"
    fontVariation: "'wdth' 125"
  section:
    fontFamily: "Mona Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.75rem, 3.2vw, 2.5rem)"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.025em"
    fontVariation: "'wdth' 125"
  title:
    fontFamily: "Mona Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.01em"
    fontVariation: "'wdth' 112"
  title-sm:
    fontFamily: "Mona Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 700
  lead:
    fontFamily: "Mona Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "Mona Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Mona Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 500
  small:
    fontFamily: "Mona Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
  caption:
    fontFamily: "Mona Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 400
  button:
    fontFamily: "Mona Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 650
    lineHeight: 1.2
  mono-numeral:
    fontFamily: "Martian Mono, ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "2.75rem"
    fontWeight: 500
    lineHeight: 1
  mono-label:
    fontFamily: "Martian Mono, ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "0.6875rem"
    fontWeight: 500
    letterSpacing: "0.14em"
rounded:
  stamp: "6px"
  control: "8px"
  button: "10px"
  notch: "12px"
  ticket: "16px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "24px"
  xl: "28px"
  2xl: "40px"
  gutter: "clamp(16px, 4vw, 40px)"
  section: "clamp(72px, 9vw, 120px)"
components:
  button-light:
    backgroundColor: "{colors.card}"
    textColor: "{colors.blue-deep}"
    typography: "{typography.button}"
    rounded: "{rounded.button}"
    padding: "0 24px"
    height: "52px"
  button-light-hover:
    backgroundColor: "#E3EEFD"
  button-outline-light:
    backgroundColor: "transparent"
    textColor: "{colors.on-blue}"
    typography: "{typography.button}"
    rounded: "{rounded.button}"
    padding: "0 24px"
    height: "52px"
  button-outline-light-hover:
    backgroundColor: "rgba(255, 255, 255, 0.12)"
  button-blue:
    backgroundColor: "{colors.blue}"
    textColor: "{colors.on-blue}"
    typography: "{typography.button}"
    rounded: "{rounded.button}"
    padding: "0 24px"
    height: "52px"
  button-blue-hover:
    backgroundColor: "{colors.blue-deep}"
  button-small:
    padding: "0 16px"
    height: "40px"
  ticket:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.ticket}"
  ticket-blue:
    backgroundColor: "{colors.blue}"
    textColor: "{colors.on-blue}"
    rounded: "{rounded.ticket}"
  ticket-stub-blue:
    backgroundColor: "{colors.blue-stub}"
    textColor: "{colors.on-blue}"
    padding: "40px"
  ticket-stub-blue-hover:
    backgroundColor: "{colors.blue-stub-hover}"
  ticket-stub-paper:
    backgroundColor: "{colors.paper-tint}"
    textColor: "{colors.ink}"
    padding: "44px 40px"
  stamp:
    backgroundColor: "{colors.blue-deep}"
    textColor: "{colors.on-blue}"
    typography: "{typography.mono-label}"
    rounded: "{rounded.stamp}"
    padding: "6px 10px"
  nav-link:
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "10px 12px"
  nav-link-hover:
    backgroundColor: "{colors.card}"
---

# Design System: Eintrittli

## Overview

**Creative North Star: "The Admission Ticket on the Counter"**

Every surface is a coupon of card stock lying on a pale counter-grey ground. A page is one ticket or a strip of tickets torn from the same roll: white coupons for reading, ticket-blue coupons for the moments that ask something of the visitor (the opening ticket, the closing contact ticket, the 404). Each ticket has a main part and a narrower stub, and the two are separated by a perforation with half-circle notches cut out of the outline. That cut is the only ornament the system owns.

The world is printed, not lit. Two inks (near-black ink and ticket blue) on white stock, a faint guilloche security print on the blue, Martian Mono where a real ticket would carry machine-printed codes, and one rubber stamp. Nothing floats: there are no shadows, no glass, no glow and no colour gradients. Depth is the contrast between white stock and grey ground, and the notches, which are holes punched in the ground colour.

Mona Sans carries everything else, using its width axis as the hierarchy: expanded (125) for display, semi-expanded (112) for titles, normal width for reading. Density is calm and generous, with large coupons and long gutters between sections.

**Key Characteristics:**
- Tickets and strips of coupons as the only containers; main part plus stub.
- Perforation (dashed rule plus notches) only where two coupons meet.
- Two inks on card stock; blue is printed as whole coupons, not as tints.
- Mona Sans width axis for hierarchy; Martian Mono for printed codes only.
- Flat: no box-shadows anywhere.
- One authored motion moment: the stamp settling onto the stub.

## Colors

A cool counter-grey ground, white card stock, one near-black ink and a family of ticket blues tuned so white type passes AA.

### Primary
- **Ticket Print Blue** (`blue`): the full-bleed colour of blue tickets (hero, contact, 404), the header's Demo ticket, the nav links' hover rule, link colour on white (aliased in code as `--blue-text`), step numerals, and the strike-through on "Bewusst weggelassen". White text on it is 5.8:1. Also the browser `theme-color`.
- **Stub Blue** (`blue-stub`): the stub of a blue ticket, one step lighter than the print so the two parts read as separate coupons of the same ticket. White text 4.9:1. Darkens to **Stub Pressed Blue** (`blue-stub-hover`) when the stub is a link.
- **Deep Ticket Blue** (`blue-deep`): button text on the white button, the blue button's hover, and the stamp's fill. White text 10.7:1.
- **Logo Blue** (`blue-brand`): the logo's own blue, kept as a binding brand value. In the build it appears only as the text-selection highlight. White on it is 4.0:1, so it never carries white body text.

### Neutral
- **Counter Grey** (`ground`): page background and the colour of every notch.
- **Card Stock** (`card`): white coupons, the white button, the QR panel, nav-link hover.
- **Paper Tint** (`paper-tint`): the stub of a white ticket (the "Bewusst weggelassen" stub), so a white ticket's two coupons separate without a second colour.
- **Ink** (`ink`): headings and primary text on white and grey; focus ring colour on light coupons; skip link fill.
- **Ink Second** (`ink-2`): body copy inside coupons, legal prose, footer text (7.7:1 on white).
- **Hairline** (`line`): dividers between features, frames around screenshots.
- **Strong Hairline** (`line-strong`): footer link underlines, scrollbar thumb.
- **Perforation** (`perforation`): the dashes on light coupons. On blue coupons the dashes switch to white at 72% opacity.

### Named Rules
**The Two Inks Rule.** Type and marks are printed in ink or in ticket blue on white, or in white on ticket blue. No third hue, no colour gradients, no tinted blue washes behind text. The only light-blue value is the white button's hover (#E3EEFD).

**The White-on-Blue Floor Rule.** White text sits only on Ticket Print Blue, Stub Blue, Stub Pressed Blue or Deep Ticket Blue. Logo Blue stays a brand accent; if it ever carries type, the type is large display only.

## Typography

**Display Font:** Mona Sans, variable (wdth 75–125, wght 200–900), self-hosted, with ui-sans-serif / system-ui fallback
**Body Font:** Mona Sans, normal width
**Label/Mono Font:** Martian Mono (wght 100–800), with ui-monospace fallback

**Character:** One grotesque stretched to three widths does the work of a pairing: expanded and tight for the voice of the ticket, normal width for reading. The mono is the ticket printer: it only sets what a machine would print.

### Hierarchy
- **Display** (700, wdth 125, clamp(2.5rem, 6.2vw, 5rem), line-height 0.98, -0.035em): the hero ticket headline, max 12ch.
- **Headline** (700, wdth 125, clamp(2rem, 4vw, 3.25rem), 1.02, -0.03em): the headline of a secondary blue ticket (contact, 404) and the legal page h1.
- **Section** (700, wdth 125, clamp(1.75rem, 3.2vw, 2.5rem), 1.1, -0.025em): section titles set on the ground, above a ticket or strip.
- **Title** (700, wdth 112, 1.375rem, 1.2, -0.01em): coupon titles in the steps strip, stub titles on blue tickets, and the legal page h2.
- **Title Small** (700, normal width, 1.0625rem): feature names and stub headings inside white tickets.
- **Lead** (400, 1.125rem, 1.55): copy on blue tickets, including the hero lead. Max about 30–34rem.
- **Body** (400, 1rem, 1.6): reading text, in Ink Second inside coupons. Legal prose max 44rem.
- **Label** (500, 0.9375rem): nav links.
- **Small** (400, 0.875rem): the footer and short notes such as the demo test-data hint on the stub.
- **Caption** (400, 0.75rem): the "von Milz Informatik" line under the brand name.
- **Mono Numeral** (Martian Mono 500, 2.75rem, 1): step numbers in Ticket Print Blue, and the 404 code.
- **Mono Label** (Martian Mono 500, 0.6875rem, 0.1–0.14em, uppercase): the stub serial (set vertically along the stub edge) and stamp text, on every viewport.

### Named Rules
**The Width Axis Rule.** Hierarchy is carried by width before size: display and headlines at wdth 125, titles at 112, everything read at 100. Weight stays at 700 for headings, 650 for buttons and brand, 500 for labels.

**The Printed Matter Rule.** Martian Mono sets codes, dates, serials, step numbers and stamps, nothing else. It never sets headings, body copy, buttons or navigation.

## Layout

A single centred column, max 1200px, with a fluid gutter (clamp(16px, 4vw, 40px)). Tickets span the full column; sections are separated by a large fluid gap (clamp(72px, 9vw, 120px)) with the section title set on the ground above its ticket.

Every ticket is a two-column grid: a flexible main part and a fixed-width stub (280–360px; the steps strip puts the 360px text stub first and the screenshot second, narrowing to 300px below 1080px). Coupon padding is generous: 40–44px inside stubs and steps, clamp(40px, 6vw, 80px) vertical and clamp(28px, 6vw, 80px) horizontal in a hero ticket. The hero ticket is at least min(620px, 100svh − 120px) tall.

Below 860px every ticket stacks: the stub drops beneath the main part and its vertical perforation turns into a horizontal one, the hero stub becomes a row (small QR, title, tap link) and is the tap target to the demo, and padding tightens to 28–32px. Steps screenshots crop to a per-step aspect ratio and focal point. Below 720px the nav links hide and only the Demo ticket remains in the header.

Spacing steps in use: 8, 12, 16, 24, 28 and 40px, with 6px and 20px for tight label and title stacks.

## Elevation & Depth

Flat. The build has no box-shadow. Depth comes from three printed facts: white card stock against the counter-grey ground, the paler stub of a white ticket or the lighter stub of a blue one, and notches, which are half-circles in the ground colour that make a coupon look cut rather than layered. Focus is a 3px solid outline at 3px offset in Ink (white on blue tickets).

### Named Rules
**The Counter-Flat Rule.** Coupons lie on the counter; they never hover above it. No drop shadows, no glow, no glass or backdrop blur. Hover changes colour, never elevation.

## Shapes

Gently rounded ticket corners (16px), with smaller radii for what sits on a ticket: buttons and the QR panel (10px), nav links, skip link and the mobile QR panel (8px), the stamp (6px). Framed screenshots carry a 1px hairline and 10px corners.

The perforation is the signature shape: a 2px dashed rule (7px dash, 6px gap) inset from the outline by notch + 6px, and at each end a 12px-radius half-circle notch filled with the ground colour, punched where the cut meets the ticket's edge. A cut that runs between two seams inside a strip (text stub to screenshot in a step coupon) is the plain dashed rule without notches. Coupons in a strip are square where they meet and round only at the strip's two ends.

### Named Rules
**The Real Cut Rule.** A perforation only ever marks a real boundary between two coupons: main part and stub, or one coupon and the next in a strip. Never as a section divider, never on a lone card, never as decoration on the ground.

## Components

### Buttons
Solid, confident and squarish; colour shifts only.
- **Shape:** gently rounded (10px), 52px tall, 24px side padding, 2px border slot, label at 650 weight.
- **Light (on blue tickets):** Card Stock fill, Deep Ticket Blue label; hover to a pale blue (#E3EEFD). The primary action on every blue ticket.
- **Outline Light (on blue tickets):** transparent with a white 85% border and white label; hover brings the border to full white over a 12% white wash. The secondary action beside a Light button.
- **Icons:** inline 18px stroke SVGs. A trailing arrow nudges 3px right on hover; a leading icon (mail) stays still.
- **Motion:** background, border and colour transition 0.2s on the ease-out curve.

### Text Links
- On white: Ticket Print Blue, 1px underline at 3px offset, thickening to 2px on hover; long addresses break anywhere.
- On blue: white, 650 weight, 2px underline at 60% white, offset 5px, full white on hover, with a trailing arrow.
- Footer: Ink text with a Strong Hairline underline that darkens to Ink on hover.

### Cards / Containers (Tickets)
- **Corner Style:** 16px on the ticket's outer corners only.
- **Background:** Card Stock (white ticket) or Ticket Print Blue with the guilloche (blue ticket).
- **Shadow Strategy:** none (see Elevation & Depth).
- **Border:** none; the ground defines the edge.
- **Internal Padding:** 40–80px fluid in main parts, 40–44px in stubs, 28–32px on mobile.
- **Guilloche:** two very faint white wave lines (7% and 5% opacity) tiled over the blue print, the security print of a real ticket. Blue tickets only.

### Navigation
- **Header:** logo (36px) plus a two-line brand lockup (name at 650 weight, wdth 125; "von Milz Informatik" at 0.75rem in Ink Second), nav links on the right, then the Demo ticket. No bar, no background: it sits on the ground.
- **Links:** Label style in Ink, no box, 24px apart. On hover and keyboard focus the text turns Ticket Print Blue and a 2px Ticket Print Blue rule draws in under the word from the left (0.35s ease-out; instant under reduced motion).
- **Demo ticket:** the header's one action is a small admission ticket, not a generic button. 44px tall, Ticket Print Blue, 8px radius, with a 6px half-circle notch cut out of each side (a CSS mask, so the ground shows through). A label ("Demo", 0.9375rem, 650) and a stub holding an up-right arrow, separated by a short 1.5px dashed perforation. Hover: fill to Deep Ticket Blue and the arrow nudges 2px out. Press: the ticket drops 1px. Opens the demo in a new tab, announced to screen readers.
- **Mobile:** links hide below 720px; the Demo ticket stays.
- **Footer:** owner line and an underlined link row on the ground, 0.875rem in Ink Second.

### Ticket with Stub (signature)
The main part carries the headline, lead and actions. The stub (Stub Blue on a blue ticket, Paper Tint on a white one) is separated by a vertical perforation with notches. On the hero ticket the whole stub is a link to a real demo sign-up: a white QR panel (14px padding, 10px radius) with the real code, the event name in Title style, a one-line instruction, a test-data note, and a mono serial set vertically along the stub's outer edge. Below 860px the stub stacks under a horizontal perforation, shows a 72px QR and an underlined tap link instead of the scan instruction.

### Coupon Strip (signature)
An ordered list of white coupons joined edge to edge, each separated from the next by a horizontal perforation with notches. Inside each coupon, a text stub (mono step numeral, Title, Body in Ink Second) and a screenshot, separated by a plain perforation. Below 860px the inner cut disappears and the screenshot crops.

### Stamp (signature)
A rubber-stamp mark: Deep Ticket Blue fill, white Mono Label text, uppercase, a 2px white border plus a 1px white outline at 2px offset (the double rule of a stamp), 6px radius, rotated −8° (−10° on the 404 "Ungültig" stamp). On the hero it overlaps the QR panel's lower edge. The one authored motion: it settles in once after load (0.55s, ease-out, 0.5s delay, from 1.7× scale and −14° with a brief 2px blur), and is static under reduced motion.

### Feature List with Left-Out Stub
A white ticket whose main part holds a two-column list of features (Title Small plus Body in Ink Second, separated by hairlines), and whose Paper Tint stub lists what the product deliberately leaves out, each item struck through with a 2px Ticket Print Blue line.

## Do's and Don'ts

### Do:
- **Do** build every content block as a ticket or a strip of coupons on the counter-grey ground, with a main part and a stub.
- **Do** separate a ticket's coupons with the perforation: 2px dashes (7px on, 6px off) plus 12px ground-coloured notches where the cut meets the outline.
- **Do** round only a strip's outer ends (16px) and keep the joins between coupons square.
- **Do** set white text only on Ticket Print Blue (#1A63C6), Stub Blue (#1F6FD3) or darker.
- **Do** use Mona Sans at wdth 125 for display and headlines, 112 for titles, normal width for reading.
- **Do** keep Martian Mono to codes, dates, serials, step numbers and stamps.
- **Do** put the Light button first and the Outline Light button second on a blue ticket.
- **Do** make hover a colour change (0.2s ease-out), with at most a 3px arrow nudge.
- **Do** keep a single authored motion per page, and make it static under reduced motion.

### Don't:
- **Don't** use a perforation anywhere except at a real boundary between two coupons.
- **Don't** add box-shadows, glow, glass or backdrop blur; coupons lie flat on the counter.
- **Don't** fill or tint anything with a colour gradient. CSS gradients may only draw the perforation's dashes and notches.
- **Don't** introduce a third hue or tinted blue panels behind text.
- **Don't** set white body text on Logo Blue (#257DEC); it reaches only 4.0:1.
- **Don't** set headings, buttons or navigation in Martian Mono.
- **Don't** put the guilloche on white coupons or the ground.
