<script setup lang="ts">
import { withBase } from 'vitepress'

const demoUrl = 'https://demo.eintrittli.ch'
// Seeded demo event "Stadtlauf 2026": its registration window stays open across the weekly demo reset.
const demoEventUrl = 'https://demo.eintrittli.ch/r/run26'
const email = 'jannis@eintrittli.ch'

const steps = [
  {
    title: 'Formular und Anlass anlegen',
    text: 'Leg fest, welche Angaben du brauchst und wann die Anmeldung offen ist. Ganz ohne Programmieren.',
    img: '/screenshots/anlass_erstellen.png',
    width: 941,
    height: 403,
    alt: 'Eintrittli: Anlass «Offene Turnhalle 01.02.2026» mit Formular und Anmeldezeitraum erstellen',
    framed: true,
    // Narrow screens show the readable part: event name, form and registration window
    crop: { ratio: '4 / 3', position: 'left top' }
  },
  {
    title: 'QR-Code teilen',
    text: 'Jeder Anlass bekommt einen Link und einen QR-Code. Häng ihn auf oder verschick ihn. Teilnehmer melden sich direkt im Browser an.',
    img: '/screenshots/qr_code_anmeldung.png',
    width: 1427,
    height: 660,
    alt: 'Eintrittli: QR-Code des Anlasses, Anmeldeformular und Bestätigung mit Bestätigungscode',
    framed: false,
    // Narrow screens show the participant's side: sign-up form and confirmation
    crop: { ratio: '3 / 2', position: 'right center' }
  },
  {
    title: 'Anmeldungen ansehen',
    text: 'Alle Anmeldungen in einer Liste, durchsuchbar und filterbar. Mit einem Klick als CSV- oder Excel-Datei exportieren.',
    img: '/screenshots/anmeldungen.png',
    width: 949,
    height: 309,
    alt: 'Eintrittli: Liste der Anmeldungen mit Filter, Suche und Export-Knopf',
    framed: true,
    // Narrow screens show the list title, the event filter and the code and event columns
    crop: { ratio: '3 / 2', position: 'left top' }
  }
]

const features = [
  {
    title: 'Eigene Formulare',
    text: 'Text, Zahl, Datum, E-Mail oder Auswahl, als Pflichtfeld oder freiwillig.'
  },
  {
    title: 'Anmeldezeitraum',
    text: 'Die Anmeldung öffnet und schliesst zum gewählten Zeitpunkt von selbst.'
  },
  {
    title: 'Mehrere Personen',
    text: 'Familien oder Gruppen melden sich in einem Durchgang an. Jede Person erhält einen Bestätigungscode.'
  },
  {
    title: 'Anonymisierung',
    text: 'Ab einem gewählten Datum werden Personendaten automatisch entfernt. Auswertungen bleiben erhalten.'
  }
]

const leftOut = ['Bezahlung', 'Ticketverkauf', 'Konto für Teilnehmer', 'App zum Installieren']
</script>

<template>
  <div class="wrap landing">
    <!-- Hero: one admission ticket. The stub carries a real QR code to a demo sign-up. -->
    <section class="ticket ticket-blue hero" aria-labelledby="hero-title">
      <div class="hero-main">
        <h1 id="hero-title" class="hero-title">Anmeldungen per <span class="nowrap">QR-Code.</span></h1>
        <p class="hero-lead">
          Für Vereine, Schulen und alle, die einen Anlass organisieren. Formular erstellen,
          QR-Code aufhängen, fertig. Teilnehmer brauchen weder App noch Konto.
        </p>
        <div class="hero-actions">
          <a class="btn btn-light" :href="demoUrl" target="_blank" rel="noopener">
            Demo ausprobieren
            <svg class="btn-icon" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path d="M4 10h11m0 0-4-4m4 4-4 4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </a>
          <a class="btn btn-outline-light" :href="`mailto:${email}`">Schreib mir</a>
        </div>
      </div>

      <a class="hero-stub perf-v perf-stack" :href="demoEventUrl" target="_blank" rel="noopener">
        <span class="hero-serial" aria-hidden="true">Demo · Anlass run26</span>
        <span class="hero-qr">
          <img :src="withBase('/demo-qr.svg')" width="168" height="168" alt="QR-Code zur Demo-Anmeldung «Stadtlauf 2026»" />
          <span class="stamp" aria-hidden="true">Anmeldung offen</span>
        </span>
        <span class="hero-stub-copy">
          <span class="hero-stub-title">Stadtlauf 2026</span>
          <span class="hero-stub-text hero-stub-text-scan">Scann den Code und melde dich in der Demo an.</span>
          <span class="hero-stub-note">Bitte nur Testdaten eingeben.</span>
          <span class="hero-stub-text hero-stub-text-tap">
            In der Demo anmelden
            <svg class="btn-icon" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path d="M4 10h11m0 0-4-4m4 4-4 4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </span>
        </span>
      </a>
    </section>

    <!-- How it works: three coupons torn from one strip -->
    <section id="so-funktioniert-es" class="section" aria-labelledby="steps-title">
      <h2 id="steps-title" class="section-title">So funktioniert’s</h2>
      <ol class="strip">
        <li v-for="(step, i) in steps" :key="step.title" class="ticket strip-coupon step" :class="{ 'perf-h': i > 0 }">
          <div class="step-text">
            <span class="step-number" aria-hidden="true">{{ i + 1 }}</span>
            <h3 class="step-title">{{ step.title }}</h3>
            <p class="step-body">{{ step.text }}</p>
          </div>
          <div class="step-media perf-v perf-plain perf-hide-sm" :class="{ framed: step.framed }">
            <img
              :style="{ '--crop-ratio': step.crop.ratio, '--crop-position': step.crop.position }"
              :src="withBase(step.img)"
              :alt="step.alt"
              :width="step.width"
              :height="step.height"
            />
          </div>
        </li>
      </ol>
    </section>

    <!-- Features, and what is deliberately left out -->
    <section id="funktionen" class="section" aria-labelledby="features-title">
      <h2 id="features-title" class="section-title">Das steckt drin</h2>
      <div class="ticket features">
        <ul class="feature-list">
          <li v-for="feature in features" :key="feature.title" class="feature">
            <h3 class="feature-title">{{ feature.title }}</h3>
            <p class="feature-text">{{ feature.text }}</p>
          </li>
        </ul>
        <div class="features-stub perf-v perf-stack">
          <h3 class="features-stub-title">Bewusst weggelassen</h3>
          <ul class="left-out">
            <li v-for="item in leftOut" :key="item"><s>{{ item }}</s></li>
          </ul>
          <p class="features-stub-note">Eintrittli macht Anmeldungen. Und das möglichst einfach.</p>
        </div>
      </div>
    </section>

    <!-- Contact: the closing ticket -->
    <section id="kontakt" class="section section-last" aria-labelledby="contact-title">
      <div class="ticket ticket-blue contact">
        <div class="contact-main">
          <h2 id="contact-title" class="contact-title">Fragen? Schreib mir.</h2>
          <p class="contact-text">
            Ich zeige dir Eintrittli gern, helfe dir beim Einrichten oder betreibe es für dich.
            Ganz unverbindlich.
          </p>
          <a class="btn btn-light" :href="`mailto:${email}`">
            <svg class="btn-icon btn-icon-lead" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <rect x="2.5" y="4.5" width="15" height="11" rx="2" stroke="currentColor" stroke-width="1.6" />
              <path d="m3 6 7 5 7-5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
            {{ email }}
          </a>
          <p class="contact-sign">Jannis Milz, Milz Informatik</p>
        </div>
        <div class="contact-stub perf-v perf-stack">
          <h3 class="contact-stub-title">Lieber selbst betreiben?</h3>
          <p class="contact-stub-text">
            Eintrittli ist Open Source (MIT-Lizenz) und läuft mit Docker auf deinem eigenen Server.
          </p>
          <a class="text-link-light" href="https://github.com/MilzInformatik/eintrittli" target="_blank" rel="noopener">
            Zum Code auf GitHub
            <svg class="btn-icon" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path d="M4 10h11m0 0-4-4m4 4-4 4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.landing {
  padding-top: 8px;
}

/* ---- Hero ticket -------------------------------------------------------- */

.hero {
  --stub: 340px;
  display: grid;
  grid-template-columns: minmax(0, 1fr) var(--stub);
  min-height: min(620px, calc(100svh - 120px));
}

.hero-main {
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: clamp(40px, 6vw, 80px) clamp(28px, 6vw, 80px);
}

.hero-title {
  margin: 0;
  max-width: 12ch;
  font-size: clamp(2.5rem, 6.2vw, 5rem);
  font-weight: 700;
  font-stretch: 125%;
  line-height: 0.98;
  letter-spacing: -0.035em;
  text-wrap: balance;
}

.hero-lead {
  margin: 28px 0 0;
  max-width: 34rem;
  font-size: 1.125rem;
  line-height: 1.55;
}

.nowrap {
  white-space: nowrap;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 36px;
}

/* The stub: lighter brand blue, separated by the perforation */
.hero-stub {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 48px 40px 40px;
  background-color: var(--blue-stub);
  color: var(--on-blue);
  text-align: center;
  text-decoration: none;
  border-radius: 0 var(--radius) var(--radius) 0;
  transition: background-color 0.25s var(--ease-out);
}

.hero-stub:hover {
  background-color: var(--blue-stub-hover);
}


.hero-serial {
  position: absolute;
  top: 50%;
  right: 14px;
  font-family: var(--font-mono);
  font-size: 0.6875rem;
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  writing-mode: vertical-rl;
  transform: translateY(-50%);
}

.hero-qr {
  position: relative;
  display: block;
  margin-bottom: 34px;
  padding: 14px;
  border-radius: 10px;
  background: #fff;
}

.hero-qr img {
  display: block;
  width: 168px;
  height: 168px;
}

.stamp {
  position: absolute;
  left: 50%;
  bottom: -22px;
  translate: -50% 0;
  padding: 6px 10px;
  border: 2px solid currentColor;
  border-radius: 6px;
  outline: 1px solid currentColor;
  outline-offset: 2px;
  background: var(--blue-deep);
  color: #fff;
  font-family: var(--font-mono);
  font-size: 0.6875rem;
  font-weight: 500;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  white-space: nowrap;
  transform: rotate(-8deg);
}

@media (prefers-reduced-motion: no-preference) {
  .stamp {
    animation: stamp-down 0.55s var(--ease-out) 0.5s backwards;
  }
}

@keyframes stamp-down {
  from {
    opacity: 0;
    transform: rotate(-14deg) scale(1.7);
    filter: blur(2px);
  }
  60% {
    opacity: 1;
    filter: blur(0);
  }
  to {
    transform: rotate(-8deg) scale(1);
  }
}

.hero-stub-copy {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
}

.hero-stub-title {
  font-size: 1.375rem;
  font-weight: 700;
  font-stretch: 112%;
}

.hero-stub-text {
  max-width: 15rem;
  text-wrap: balance;
  font-size: 1.125rem;
  line-height: 1.4;
}

.hero-stub-note {
  margin-top: 10px;
  font-size: 0.875rem;
}

.hero-stub-text-tap {
  display: none;
  align-items: center;
}

/* ---- Sections ----------------------------------------------------------- */

.section {
  margin-top: clamp(72px, 9vw, 120px);
}

.section-title {
  margin: 0 0 28px;
  font-size: clamp(1.75rem, 3.2vw, 2.5rem);
  font-weight: 700;
  font-stretch: 125%;
  line-height: 1.1;
  letter-spacing: -0.025em;
}

/* ---- Steps strip -------------------------------------------------------- */

.strip {
  margin: 0;
  padding: 0;
  list-style: none;
}

.step {
  --stub: 360px;
  display: grid;
  grid-template-columns: var(--stub) minmax(0, 1fr);
  align-items: stretch;
}

.step-text {
  position: relative;
  padding: 40px 40px 40px 44px;
}


.step-number {
  display: block;
  font-family: var(--font-mono);
  font-size: 2.75rem;
  font-weight: 500;
  line-height: 1;
  color: var(--blue);
}

.step-title {
  margin: 20px 0 10px;
  font-size: 1.375rem;
  font-weight: 700;
  font-stretch: 112%;
  line-height: 1.2;
  letter-spacing: -0.01em;
}

.step-body {
  margin: 0;
  color: var(--ink-2);
  line-height: 1.6;
}

.step-media {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 32px clamp(24px, 3vw, 48px);
}

.step-media img {
  display: block;
  width: 100%;
  height: auto;
}

.step-media.framed img {
  border: 1px solid var(--line);
  border-radius: 10px;
}

/* ---- Features ----------------------------------------------------------- */

.features {
  --stub: 320px;
  display: grid;
  grid-template-columns: minmax(0, 1fr) var(--stub);
}

.feature-list {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0 40px;
  margin: 0;
  padding: 24px 44px 28px;
  list-style: none;
}

.feature {
  padding: 20px 0;
  border-bottom: 1px solid var(--line);
}

.feature:nth-last-child(-n + 2) {
  border-bottom: 0;
}

.feature-title {
  margin: 0 0 6px;
  font-size: 1.0625rem;
  font-weight: 700;
}

.feature-text {
  margin: 0;
  color: var(--ink-2);
  line-height: 1.55;
}

.features-stub {
  position: relative;
  padding: 44px 40px;
  background: var(--paper-tint);
  border-radius: 0 var(--radius) var(--radius) 0;
}


.features-stub-title {
  margin: 0 0 16px;
  font-size: 1.0625rem;
  font-weight: 700;
}

.left-out {
  margin: 0;
  padding: 0;
  list-style: none;
}

.left-out li {
  padding: 4px 0;
  color: var(--ink-2);
}

.left-out s {
  text-decoration-thickness: 2px;
  text-decoration-color: var(--blue);
}

.features-stub-note {
  margin: 20px 0 0;
  color: var(--ink);
  line-height: 1.55;
}

/* ---- Contact ticket ----------------------------------------------------- */

.contact {
  --stub: 360px;
  display: grid;
  grid-template-columns: minmax(0, 1fr) var(--stub);
}

.contact-main {
  padding: clamp(40px, 5vw, 64px) clamp(28px, 5vw, 64px);
}

.contact-title {
  margin: 0;
  font-size: clamp(2rem, 4vw, 3.25rem);
  font-weight: 700;
  font-stretch: 125%;
  line-height: 1.02;
  letter-spacing: -0.03em;
}

.contact-text {
  margin: 20px 0 32px;
  max-width: 30rem;
  font-size: 1.125rem;
  line-height: 1.55;
}

.contact-sign {
  margin: 28px 0 0;
  font-size: 0.9375rem;
}

.contact-stub {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 40px;
  background-color: var(--blue-stub);
  border-radius: 0 var(--radius) var(--radius) 0;
}


.contact-stub-title {
  margin: 0 0 10px;
  font-size: 1.375rem;
  font-weight: 700;
  font-stretch: 112%;
  line-height: 1.2;
}

.contact-stub-text {
  margin: 0 0 18px;
  font-size: 1.125rem;
  line-height: 1.5;
}

/* ---- Responsive --------------------------------------------------------- */

@media (max-width: 1080px) {
  .step {
    --stub: 300px;
  }
}

@media (max-width: 860px) {
  .hero,
  .contact,
  .features,
  .step {
    grid-template-columns: minmax(0, 1fr);
  }

  .hero {
    min-height: 0;
  }

  .hero-stub,
  .contact-stub,
  .features-stub {
    border-radius: 0 0 var(--radius) var(--radius);
  }

  .hero-stub {
    flex-direction: row;
    justify-content: flex-start;
    gap: 28px;
    padding: 28px;
    text-align: left;
  }

  .hero-serial {
    display: none;
  }

  .hero-qr {
    flex: none;
    margin: 0 0 10px;
    padding: 8px;
    border-radius: 8px;
  }

  .hero-qr img {
    width: 72px;
    height: 72px;
  }

  .stamp {
    bottom: -16px;
    padding: 3px 6px;
    font-size: 0.6875rem;
    border-width: 1.5px;
  }

  .hero-stub-copy {
    align-items: flex-start;
  }

  .hero-stub-text-scan {
    display: none;
  }

  .hero-stub-text-tap {
    display: inline-flex;
    gap: 6px;
    max-width: none;
    white-space: nowrap;
    font-size: 1rem;
    text-decoration: underline;
    text-decoration-color: rgba(255, 255, 255, 0.6);
    text-decoration-thickness: 2px;
    text-underline-offset: 5px;
  }

  .step-text {
    padding: 32px 28px 8px;
  }

  .step-media {
    padding: 16px 20px 28px;
  }

  .step-media img {
    aspect-ratio: var(--crop-ratio);
    object-fit: cover;
    object-position: var(--crop-position);
  }

  .step-media:not(.framed) img {
    border: 1px solid var(--line);
    border-radius: 10px;
  }

  .feature-list {
    grid-template-columns: minmax(0, 1fr);
    padding: 12px 28px 16px;
  }

  .feature:nth-last-child(2) {
    border-bottom: 1px solid var(--line);
  }

  .features-stub,
  .contact-stub {
    padding: 32px 28px;
  }
}
</style>
