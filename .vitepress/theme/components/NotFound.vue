<script setup lang="ts">
import { withBase } from 'vitepress'
</script>

<template>
  <div class="wrap">
    <section class="ticket ticket-blue not-found" aria-labelledby="not-found-title">
      <div class="not-found-main">
        <h1 id="not-found-title" class="not-found-title">Diese Seite gibt es nicht.</h1>
        <p class="not-found-text">Vielleicht hat sich die Adresse geändert. Auf der Startseite findest du alles Wichtige.</p>
        <a class="btn btn-light" :href="withBase('/')">Zur Startseite</a>
      </div>
      <div class="not-found-stub perf-v perf-stack" aria-hidden="true">
        <span class="not-found-code">404</span>
        <span class="not-found-stamp">Ungültig</span>
      </div>
    </section>
  </div>
</template>

<style scoped>
.not-found {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 280px;
  margin-top: 8px;
}

.not-found-main {
  padding: clamp(40px, 6vw, 80px) clamp(28px, 6vw, 80px);
}

.not-found-title {
  margin: 0;
  max-width: 14ch;
  font-size: clamp(2rem, 4vw, 3.25rem);
  font-weight: 700;
  font-stretch: 125%;
  line-height: 1.02;
  letter-spacing: -0.03em;
}

.not-found-text {
  margin: 20px 0 32px;
  max-width: 30rem;
  font-size: 1.125rem;
  line-height: 1.55;
}

.not-found-stub {
  display: grid;
  place-items: center;
  padding: 40px;
  background-color: var(--blue-stub);
  border-radius: 0 var(--radius) var(--radius) 0;
}

.not-found-code {
  grid-area: 1 / 1;
  font-family: var(--font-mono);
  font-size: 2.75rem;
  font-weight: 500;
  line-height: 1;
}

.not-found-stamp {
  grid-area: 1 / 1;
  padding: 6px 12px;
  border: 2px solid #fff;
  border-radius: 6px;
  outline: 1px solid #fff;
  outline-offset: 2px;
  background: var(--blue-deep);
  font-family: var(--font-mono);
  font-size: 0.6875rem;
  font-weight: 500;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  transform: translateY(44px) rotate(-10deg);
}

@media (max-width: 860px) {
  .not-found {
    grid-template-columns: minmax(0, 1fr);
  }

  .not-found-stub {
    padding: 32px 28px 56px;
    border-radius: 0 0 var(--radius) var(--radius);
  }
}
</style>
