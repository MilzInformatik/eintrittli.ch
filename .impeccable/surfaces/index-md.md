---
version: 1
slug: "index-md"
primary_target: "index.md"
related_targets: ["impressum.md","datenschutz.md"]
---

# Landing page (eintrittli.ch)

Scope: the home page (`index.md`), plus the shared header, footer and legal page shell (`impressum.md`, `datenschutz.md`).
Mode: Persuade.

Audience: small Swiss organisers (clubs, schools, parishes, Gemeinden, small businesses), often volunteers, mostly non-technical.
Job: understand in seconds that Eintrittli collects sign-ups by QR code with almost no effort, then try the demo or write to Jannis.
Primary action: "Demo ausprobieren" (demo.eintrittli.ch). Secondary: e-mail to jannis@eintrittli.ch. Self-hosting is a one-line note with a GitHub link.
Proof: real screenshots, a real QR code that opens a demo sign-up (demo.eintrittli.ch/r/run26, the seeded "Stadtlauf 2026" event, which stays open across the weekly demo reset), and the live demo.
Content: short. Three steps, a handful of key features (forms, QR/link, registration window, several people per sign-up, CSV/Excel export, automatic anonymisation), what is deliberately left out (payment, ticket sales, participant accounts), contact. No checkbox details, no roles.
Constraints: keep the logo and the blue brand family; self-hosted fonts and assets only; no tracking; de-CH, informal "du".

## Direction contract

THESIS: The page is one Eintrittli, a strip of admission tickets torn from one roll. It refuses the centred SaaS hero over a row of icon cards.

OWN-WORLD: Card-stock white coupons on a pale counter-grey ground (#EEF2F7). Ticket blue (#1A63C6 print, #1F6FD3 stub, chosen so white text passes AA; the logo's #257DEC stays as the brand accent) printed as whole coupons, with a faint guilloche line pattern as the security print. Ink #0E1726. Perforations (dashed rule plus half-circle notches) are the only ornament and only ever mark a boundary between coupons. Mona Sans, expanded width for display and normal width for text. Martian Mono for codes, dates, serials and step numbers. No gradients, no glass, no glow shadows.

STORY: A visitor sees the ticket, understands "sign-ups by QR code, nothing to install", scans or clicks into the demo, reads three steps and a short feature list, learns what is deliberately left out, and writes to Jannis.

FIRST VIEWPORT: A full-width blue ticket below a slim header. The main part, left: an expanded headline up to 5rem, one paragraph, the "Demo ausprobieren" button (white) and "Schreib mir" (outline). A vertical perforation with notches. The stub, right: a white QR panel with the real demo code, the demo event name, a mono serial running along the stub edge, and a stamped "Anmeldung offen" mark. On mobile the stub drops below a horizontal perforation and becomes a tap target.

FORM: grounded direction 4 of 7 (Swiss admission ticket), seed:9bedb5b87033b3ec. Signature interaction: the stub's QR is real, so scanning it opens a demo sign-up. Motion grammar: one authored moment, the stamp settling onto the stub after load, static under reduced motion.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
