<script setup lang="ts">
import { withBase } from 'vitepress'
</script>

<template>
  <header class="site-header">
    <div class="wrap site-header-inner">
      <a :href="withBase('/')" class="brand" aria-label="Eintrittli, zur Startseite">
        <img :src="withBase('/logo.png')" alt="" width="36" height="36" class="brand-logo" />
        <span class="brand-text">
          <span class="brand-name">Eintrittli</span>
          <span class="brand-by">von Milz Informatik</span>
        </span>
      </a>
      <nav class="site-nav" aria-label="Hauptnavigation">
        <ul class="site-nav-links">
          <li><a :href="withBase('/#so-funktioniert-es')" class="site-nav-link">Ablauf</a></li>
          <li><a :href="withBase('/#funktionen')" class="site-nav-link">Funktionen</a></li>
          <li><a :href="withBase('/#kontakt')" class="site-nav-link">Kontakt</a></li>
        </ul>
        <!-- The demo link is a small admission ticket: notched sides, perforated stub -->
        <a href="https://demo.eintrittli.ch" class="nav-ticket" target="_blank" rel="noopener">
          <span class="nav-ticket-body">
            <span class="nav-ticket-label">Demo</span>
            <span class="nav-ticket-stub" aria-hidden="true">
              <svg class="nav-ticket-icon" viewBox="0 0 20 20" fill="none">
                <path d="M6 14 14 6m0 0H7.5M14 6v6.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </span>
          </span>
          <span class="visually-hidden">(öffnet in neuem Tab)</span>
        </a>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.site-header {
  padding-block: 20px;
}

.site-header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  color: var(--ink);
  text-decoration: none;
  border-radius: 8px;
}

.brand-logo {
  display: block;
  width: 36px;
  height: 36px;
}

.brand-text {
  display: flex;
  flex-direction: column;
  gap: 3px;
  line-height: 1;
}

.brand-name {
  font-size: 1.125rem;
  font-weight: 650;
  font-stretch: 125%;
  letter-spacing: -0.01em;
}

.brand-by {
  font-size: 0.75rem;
  color: var(--ink-2);
}

.site-nav {
  display: flex;
  align-items: center;
  gap: 28px;
}

/* ---- Text links: a ticket-blue rule draws in under the word ------------- */

.site-nav-links {
  display: flex;
  gap: 24px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.site-nav-link {
  position: relative;
  display: block;
  padding: 10px 0;
  color: var(--ink);
  font-size: 0.9375rem;
  font-weight: 500;
  text-decoration: none;
  transition: color 0.2s var(--ease-out);
}

.site-nav-link::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: 4px;
  height: 2px;
  background: var(--blue);
  transform: scaleX(0);
  transform-origin: left center;
  transition: transform 0.35s var(--ease-out);
}

.site-nav-link:hover,
.site-nav-link:focus-visible {
  color: var(--blue);
}

.site-nav-link:hover::after,
.site-nav-link:focus-visible::after {
  transform: scaleX(1);
}

/* ---- Demo ticket --------------------------------------------------------- */

.nav-ticket {
  --notch: 6px;
  display: inline-flex;
  border-radius: 10px;
  color: #fff;
  text-decoration: none;
}

/* Two half-masks, each cutting one side notch, so the ground shows through */
.nav-ticket-body {
  display: inline-flex;
  align-items: stretch;
  height: 44px;
  border-radius: 8px;
  background: var(--blue);
  -webkit-mask:
    radial-gradient(circle var(--notch) at 0 50%, #0000 calc(var(--notch) - 0.5px), #000 var(--notch)) left / 51% 100% no-repeat,
    radial-gradient(circle var(--notch) at 100% 50%, #0000 calc(var(--notch) - 0.5px), #000 var(--notch)) right / 51% 100% no-repeat;
  mask:
    radial-gradient(circle var(--notch) at 0 50%, #0000 calc(var(--notch) - 0.5px), #000 var(--notch)) left / 51% 100% no-repeat,
    radial-gradient(circle var(--notch) at 100% 50%, #0000 calc(var(--notch) - 0.5px), #000 var(--notch)) right / 51% 100% no-repeat;
  transition: background-color 0.2s var(--ease-out), transform 0.2s var(--ease-out);
}

.nav-ticket-label {
  display: flex;
  align-items: center;
  padding: 0 14px 0 20px;
  font-size: 0.9375rem;
  font-weight: 650;
  letter-spacing: 0.005em;
}

/* The stub, behind a short perforation */
.nav-ticket-stub {
  display: flex;
  align-items: center;
  padding: 0 14px 0 12px;
  background: repeating-linear-gradient(to bottom, rgba(255, 255, 255, 0.7) 0 3px, transparent 3px 6px) left center / 1.5px calc(100% - 14px) no-repeat;
}

.nav-ticket-icon {
  width: 16px;
  height: 16px;
  transition: transform 0.25s var(--ease-out);
}

.nav-ticket:hover .nav-ticket-body {
  background: var(--blue-deep);
}

.nav-ticket:hover .nav-ticket-icon {
  transform: translate(2px, -2px);
}

.nav-ticket:active .nav-ticket-body {
  transform: translateY(1px);
}

.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
  border: 0;
}

@media (prefers-reduced-motion: reduce) {
  .site-nav-link::after,
  .nav-ticket-body,
  .nav-ticket-icon {
    transition: none;
  }
}

@media (max-width: 720px) {
  .site-nav-links {
    display: none;
  }
}
</style>
