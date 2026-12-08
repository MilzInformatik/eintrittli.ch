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
        <a :href="withBase('/#so-funktioniert-es')" class="site-nav-link">Ablauf</a>
        <a :href="withBase('/#funktionen')" class="site-nav-link">Funktionen</a>
        <a :href="withBase('/#kontakt')" class="site-nav-link">Kontakt</a>
        <a href="https://demo.eintrittli.ch" class="btn btn-blue btn-small" target="_blank" rel="noopener">Demo</a>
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
  gap: 8px;
}

.site-nav-link {
  padding: 10px 12px;
  border-radius: 8px;
  color: var(--ink);
  font-size: 0.9375rem;
  font-weight: 500;
  text-decoration: none;
  transition: background-color 0.2s var(--ease-out);
}

.site-nav-link:hover {
  background: var(--card);
}

@media (max-width: 720px) {
  .site-nav-link {
    display: none;
  }
}
</style>
