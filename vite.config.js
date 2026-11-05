import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { photoSrcSet } from './src/components/ui/photoSrcSet.js'
import { business } from './src/config/business.js'

// Builds the page's <head> from src/config/business.js, so the title, colors
// and hero preload are in the HTML from the first paint.
function businessHead() {
  const toKebab = (key) => key.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)
  const colorTokens = Object.entries(business.colors)
    .map(([key, value]) => `--${toKebab(key)}:${value};`)
    .join('')
  const icon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="8" fill="${business.colors.primary}"/><path d="M7 22 5.5 10.5l6 4.5L16 8l4.500 7 6-4.500L25 22Z" fill="${business.colors.white}"/></svg>`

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
            attrs: {
              rel: 'icon',
              type: 'image/svg+xml',
              href: `data:image/svg+xml,${encodeURIComponent(icon)}`,
            },
            injectTo: 'head',
          },
          {
            tag: 'link',
            // Same candidates and sizes as the <img> in Hero.jsx, so the browser
            // preloads the file it will actually use on this screen.
            attrs: {
              rel: 'preload',
              as: 'image',
              href: business.hero.image,
              imagesrcset: photoSrcSet(business.hero.image),
              imagesizes: '100vw',
              fetchpriority: 'high',
            },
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
