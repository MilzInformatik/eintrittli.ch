import { defineConfig } from 'vitepress'

// Base path is injected by the GitHub Pages workflow (actions/configure-pages).
// Empty or unset means the site is served from the domain root (custom domain).
const rawBase = process.env.VITEPRESS_BASE ?? ''
const base = `/${rawBase.replace(/^\/+|\/+$/g, '')}/`.replace('//', '/')

const description =
  'Anmeldungen für deinen Anlass per QR-Code: Formular erstellen, Link teilen, Anmeldungen als Liste. Ohne App und ohne Konto für Teilnehmer. Open Source.'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: 'Eintrittli',
  titleTemplate: ':title · Eintrittli',
  description,
  lang: 'de-CH',
  base,
  appearance: false,
  cleanUrls: true,
  // Repository docs and design tooling files are not pages of the site
  srcExclude: ['README.md', 'PRODUCT.md', 'DESIGN.md', '.impeccable/**'],
  head: [
    ['link', { rel: 'icon', type: 'image/x-icon', href: `${base}favicon.ico` }],
    ['link', { rel: 'apple-touch-icon', href: `${base}logo.png` }],
    ['link', { rel: 'preload', href: `${base}fonts/mona-sans-latin.woff2`, as: 'font', type: 'font/woff2', crossorigin: '' }],
    ['link', { rel: 'preload', href: `${base}fonts/martian-mono-latin.woff2`, as: 'font', type: 'font/woff2', crossorigin: '' }],
    ['meta', { name: 'theme-color', content: '#1A63C6' }],
    ['meta', { property: 'og:title', content: 'Eintrittli – Anlass-Registrierung. Einfach gemacht.' }],
    ['meta', { property: 'og:description', content: description }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:locale', content: 'de_CH' }]
  ]
})
