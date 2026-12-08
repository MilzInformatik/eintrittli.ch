import { defineConfig, type HeadConfig } from 'vitepress'

// Base path is injected by the GitHub Pages workflow (actions/configure-pages).
// Empty or unset means the site is served from the domain root (custom domain).
const rawBase = process.env.VITEPRESS_BASE ?? ''
const base = `/${rawBase.replace(/^\/+|\/+$/g, '')}/`.replace('//', '/')

// Public address of the site. Canonical URLs, Open Graph tags and the sitemap point here,
// even when a preview build is served under a GitHub Pages project path.
const siteUrl = 'https://eintrittli.ch'

const siteName = 'Eintrittli'
const description =
  'Anmeldungen für deinen Anlass per QR-Code: Formular erstellen, Link teilen, Anmeldungen als Liste. Ohne App und ohne Konto für Teilnehmer. Open Source.'

const ogImage = {
  url: `${siteUrl}/og-image.png`,
  width: '1200',
  height: '630',
  alt: 'Eintrittli: Anmeldungen per QR-Code. Ein blaues Billett mit QR-Code zur Demo.'
}

// Structured data for the home page: what Eintrittli is, without invented ratings or prices.
const softwareJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: siteName,
  description,
  url: `${siteUrl}/`,
  inLanguage: 'de-CH',
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Web',
  license: 'https://opensource.org/licenses/MIT',
  isAccessibleForFree: true,
  image: ogImage.url,
  screenshot: `${siteUrl}/screenshots/anmeldungen.png`,
  sameAs: ['https://github.com/MilzInformatik/eintrittli'],
  author: {
    '@type': 'Organization',
    name: 'Milz Informatik',
    url: `${siteUrl}/`
  }
}

/** The public URL of a page, matching cleanUrls: index.md → /, impressum.md → /impressum */
function pageUrl(relativePath: string): string {
  const path = relativePath.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '')
  return `${siteUrl}/${path}`
}

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: siteName,
  titleTemplate: ':title · Eintrittli',
  description,
  lang: 'de-CH',
  base,
  appearance: false,
  cleanUrls: true,
  // Repository docs and design tooling files are not pages of the site
  srcExclude: ['README.md', 'PRODUCT.md', 'DESIGN.md', '.impeccable/**'],

  sitemap: {
    hostname: `${siteUrl}/`
  },

  head: [
    ['link', { rel: 'icon', type: 'image/x-icon', href: `${base}favicon.ico` }],
    ['link', { rel: 'apple-touch-icon', href: `${base}logo.png` }],
    ['link', { rel: 'preload', href: `${base}fonts/mona-sans-latin.woff2`, as: 'font', type: 'font/woff2', crossorigin: '' }],
    ['link', { rel: 'preload', href: `${base}fonts/martian-mono-latin.woff2`, as: 'font', type: 'font/woff2', crossorigin: '' }],
    ['meta', { name: 'theme-color', content: '#1A63C6' }],
    ['meta', { name: 'author', content: 'Milz Informatik' }],
    ['meta', { property: 'og:site_name', content: siteName }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:locale', content: 'de_CH' }],
    ['meta', { property: 'og:image', content: ogImage.url }],
    ['meta', { property: 'og:image:type', content: 'image/png' }],
    ['meta', { property: 'og:image:width', content: ogImage.width }],
    ['meta', { property: 'og:image:height', content: ogImage.height }],
    ['meta', { property: 'og:image:alt', content: ogImage.alt }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['meta', { name: 'twitter:image:alt', content: ogImage.alt }]
  ],

  // Per-page tags: canonical URL, and Open Graph title, description and URL of this page
  transformHead({ pageData, title, description: pageDescription }) {
    if (pageData.isNotFound || pageData.relativePath === '404.md') {
      return [['meta', { name: 'robots', content: 'noindex' }]]
    }

    const url = pageUrl(pageData.relativePath)
    const head: HeadConfig[] = [
      ['link', { rel: 'canonical', href: url }],
      ['meta', { property: 'og:url', content: url }],
      ['meta', { property: 'og:title', content: title }],
      ['meta', { property: 'og:description', content: pageDescription }]
    ]

    if (pageData.frontmatter.layout === 'home') {
      head.push(['script', { type: 'application/ld+json' }, JSON.stringify(softwareJsonLd)])
    }

    return head
  },

  transformHtml(html, _id, { page }) {
    // The custom theme uses no VitePress icons; drop the empty stylesheet VitePress links anyway
    let result = html.replace(/<link[^>]*vp-icons\.css[^>]*>\s*/g, '')

    // VitePress's built-in 404 page carries English defaults ("404", "Not Found")
    if (page === '404.md') {
      result = result
        .replace(/<title>[^<]*<\/title>/, '<title>Seite nicht gefunden · Eintrittli</title>')
        .replace(/(<meta name="description" content=")[^"]*(")/, '$1Diese Seite gibt es auf eintrittli.ch nicht.$2')
    }

    return result
  }
})
