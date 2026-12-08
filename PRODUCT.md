# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Small organisers in Switzerland who need people to sign up for something: clubs (Vereine), schools, parishes, Gemeinden, and small businesses. Clubs are one audience among several, not the only one. The typical visitor runs an event, a training, an open gym or a course alongside other work, often as a volunteer. They want sign-ups to be easy to collect without building a form and without asking participants to create an account.

Self-hosters are a secondary audience: people comfortable running a Docker container who want the open-source software on their own server.

Participants, the people who register, never visit this website. They only see the registration form of an Eintrittli installation, which they reach through a QR code or a link.

## Product Purpose

Eintrittli is an event registration system (Anlass-Registrierung). An organiser builds a form, creates an event (Anlass) with a registration window, and shares the event's QR code or link. Participants register without logging in. The organiser sees the registrations in a dashboard and exports them as CSV.

This website (eintrittli.ch) explains the product, points to the live demo, and invites visitors to get in touch. Success means a visitor understands what Eintrittli does, tries the demo, and writes an email if they want help, more information or a hosted installation.

## Positioning

- No login for participants: they scan, fill in the form, and receive a confirmation code.
- No payment system, on purpose. Eintrittli handles registration and nothing else.
- Open source under the MIT licence, self-hostable with Docker, so organisers keep full control of their data.
- A person behind it: visitors write directly to Jannis Milz, not to a sales team.

## Operating Context

- A typical flow has four steps: create a form, create an event (pick the form and set the registration window, which generates a QR code automatically), participants register (one submission can hold several registrations, each with its own confirmation code), and the organiser reviews registrations in the dashboard and exports CSV for Excel, Google Sheets or other tools.
- QR codes go wherever the organiser puts them: on printed notices, at the venue entrance, or in newsletters and chat groups.
- The live demo runs at https://demo.eintrittli.ch. Data entered there is stored, so it should only be used with test data.
- Source code and self-hosting instructions: https://github.com/weborb-ch/eintrittli.

## Capabilities and Constraints

Product capabilities, as the current site states them:
- Configurable forms with text, e-mail, date, selection and other field types, built without programming.
- An automatic QR code and shareable link for each event.
- An admin dashboard listing registrations, with search and filters.
- CSV export.
- Registration start and end dates; forms close automatically once the window ends.
- Self-hosting with Docker.

Website constraints:
- Built with VitePress (custom theme on top of the default theme), deployed as a static site to GitHub Pages through `.github/workflows/deploy.yml`. The same build works under a project path and under the custom domain.
- No cookies, no analytics, no tracking or advertising services. Fonts and all other resources are self-hosted: no Google Fonts and no CDNs. The privacy policy (`datenschutz.md`) promises this, so any new dependency has to keep that promise.
- Contact is by e-mail only (jannis@eintrittli.ch). The site has no contact form and no backend.
- Language: German, `de-CH`, with Swiss spelling (ss, never ß).
- The footer's "© 2026 WebOrb" is a leftover and should read Milz Informatik. WebOrb survives only in the GitHub organisation name in repository URLs.

Undecided:
- No commercial model is published. Jannis offers hosting to anyone who asks, but there is no pricing page or published package, and none should be invented.

## Brand Commitments

- Name: **Eintrittli**. Operator and legal entity: **Milz Informatik** (Jannis Milz, owner, Wangen-Brüttisellen). The nav shows "Eintrittli – von Milz Informatik".
- Voice: German, informal "du", personal and first-person singular from Jannis ("Schreib mir einfach eine E-Mail, dann helfe ich dir gerne weiter!"). Legal pages use the formal "Sie".
- Tone toward visitors: helpful, informative, and free of pressure. Contact means a conversation about help, more information or a hosted installation, never a sales funnel. No urgency, no "book a call", no upsell language.
- Existing assets: the logo (`public/logo.png`), the favicon (`public/favicon.ico`), and the Mona Sans Expanded SemiBold font (`public/fonts/`), which is used as the display face.

## Evidence on Hand

- Product composite mockup: `public/eintrittli_mockup.png` (QR code dialog, registration form, confirmation, registrations overview).
- Screenshots: `public/screenshots/formular_erstellen.png`, `anlass_erstellen.png`, `qr_code_anmeldung.png`, `anmeldungen.png`.
- A working public demo at demo.eintrittli.ch.
- Public source code and MIT licence on GitHub.

Not available, so never fabricate them: testimonials, customer or club logos, usage numbers, case studies, press coverage, pricing, uptime or security claims.

## Product Principles

1. **Registration, done simply.** Every feature and every sentence should make collecting sign-ups easier. Anything that suggests payments, ticketing or participant accounts misrepresents the product.
2. **Show the real thing.** Real screenshots and the live demo make the case. Claims stay within what the software actually does.
3. **A person, not a pitch.** The site invites a conversation with Jannis. It informs and offers help, and it does not sell.
4. **Open and in your control.** Open source, self-hostable, no tracking on the site itself. The website practises the data restraint the product promises.
5. **Written for non-technical organisers.** Volunteers come first. Self-hosting details are offered to people who want them, not put in everyone's way.
