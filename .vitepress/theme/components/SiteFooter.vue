<script setup lang="ts">
import { withBase } from 'vitepress'
</script>

<template>
  <footer class="site-footer">
    <div class="wrap site-footer-inner">
      <p class="site-footer-owner">© 2026 Milz Informatik, Wangen-Brüttisellen</p>
      <nav class="site-footer-links" aria-label="Rechtliches und Links">
        <a :href="withBase('/impressum')">Impressum</a>
        <a :href="withBase('/datenschutz')">Datenschutz</a>
        <a href="https://github.com/MilzInformatik/eintrittli" target="_blank" rel="noopener">GitHub</a>
      </nav>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  padding-block: 40px 48px;
  font-size: 0.875rem;
  color: var(--ink-2);
}

.site-footer-inner {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px 32px;
}

.site-footer-owner {
  margin: 0;
}

.site-footer-links {
  display: flex;
  gap: 24px;
}

.site-footer-links a {
  color: var(--ink);
  text-decoration: underline;
  text-decoration-color: var(--line-strong);
  text-underline-offset: 4px;
  transition: text-decoration-color 0.2s var(--ease-out);
}

.site-footer-links a:hover {
  text-decoration-color: var(--ink);
}
</style>
