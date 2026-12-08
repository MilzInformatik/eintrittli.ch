// Custom theme: no VitePress default theme, so the site ships only its own CSS and markup.
// https://vitepress.dev/guide/custom-theme
import type { Theme } from 'vitepress'
import Layout from './Layout.vue'
import './style.css'

export default {
  Layout
} satisfies Theme
