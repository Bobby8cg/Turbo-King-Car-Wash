import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { business } from './src/config/business.js'

// Builds the page's <head> from src/config/business.js, so the title, colors
// and hero preload are in the HTML from the first paint.
function businessHead() {
  const toKebab = (key) => key.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)
  const colorTokens = Object.entries(business.colors)
    .map(([key, value]) => `--${toKebab(key)}:${value};`)
    .join('')

  // Tells Google this is a car wash, with its address, phone and hours.
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'AutoWash',
    name: business.name,
    description: business.seo.description,
    address: business.address,
    telephone: business.contact.phone || undefined,
    openingHours: business.hoursForGoogle,
    hasMap: business.links.directions,
  }

  return {
    name: 'business-head',
    transformIndexHtml(html) {
      return {
        html: html.replace('<html>', `<html lang="${business.seo.language}">`),
        tags: [
          { tag: 'title', children: business.seo.title, injectTo: 'head' },
          {
            tag: 'meta',
            attrs: { name: 'description', content: business.seo.description },
            injectTo: 'head',
          },
          {
            tag: 'meta',
            attrs: { name: 'theme-color', content: business.colors.primary },
            injectTo: 'head',
          },
          {
            tag: 'link',
            attrs: { rel: 'icon', type: 'image/png', href: business.icon },
            injectTo: 'head',
          },
          // Same photos and breakpoint as the <picture> in Hero.jsx, so the browser
          // preloads the one it will actually show.
          ...[
            [business.hero.imageMobile, '(max-width: 767px)'],
            [business.hero.image, '(min-width: 768px)'],
          ].map(([href, media]) => ({
            tag: 'link',
            attrs: { rel: 'preload', as: 'image', href, media, fetchpriority: 'high' },
            injectTo: 'head',
          })),
          // Preview shown when the link is shared on WhatsApp or Facebook.
          ...Object.entries({
            'og:type': 'website',
            'og:locale': business.seo.language.replace('-', '_'),
            'og:site_name': business.name,
            'og:title': business.seo.title,
            'og:description': business.seo.description,
            // Previews need full addresses, so these wait for the published site.
            ...(business.seo.siteUrl && {
              'og:url': business.seo.siteUrl,
              'og:image': new URL(business.about.image, business.seo.siteUrl).href,
            }),
          }).map(([property, content]) => ({
            tag: 'meta',
            attrs: { property, content },
            injectTo: 'head',
          })),
          {
            tag: 'script',
            attrs: { type: 'application/ld+json' },
            children: JSON.stringify(structuredData).replace(/</g, '\\u003c'),
            injectTo: 'head',
          },
          { tag: 'style', children: `:root{${colorTokens}}`, injectTo: 'head-prepend' },
        ],
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), businessHead()],
})
