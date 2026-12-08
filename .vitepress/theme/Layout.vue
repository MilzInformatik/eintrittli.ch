<script setup lang="ts">
import { Content, useData } from 'vitepress'
import SiteHeader from './components/SiteHeader.vue'
import SiteFooter from './components/SiteFooter.vue'
import Landing from './components/Landing.vue'
import NotFound from './components/NotFound.vue'

const { frontmatter, page } = useData()
</script>

<template>
  <a class="skip-link" href="#inhalt">Zum Inhalt springen</a>
  <SiteHeader />
  <main id="inhalt" class="page">
    <NotFound v-if="page.isNotFound" />
    <Landing v-else-if="frontmatter.layout === 'home'" />
    <article v-else class="ticket legal">
      <div class="prose">
        <Content />
      </div>
    </article>
  </main>
  <SiteFooter />
</template>
