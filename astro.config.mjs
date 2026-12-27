import { writeFile } from 'node:fs/promises'
import { defineConfig } from 'astro/config'
import { site } from './src/lib/projeto.ts'

export default defineConfig({
  output: 'static',
  site: site ?? undefined,
  build: { inlineStylesheets: 'never' },
  vite: { build: { assetsInlineLimit: 0 } },
  integrations: [{
    name: 'indice-publico',
    hooks: {
      async 'astro:build:done'({ pages, dir }) {
        let regras = 'User-agent: *\nAllow: /\n'
        if (site) {
          const urls = pages.map(p => new URL(p.pathname, site).pathname)
            .filter(p => !/^\/404(\.html|\/)?$/.test(p)).sort()
            .map(p => '  <url><loc>' + site + p + '</loc></url>')
          const xml = ['<?xml version="1.0" encoding="UTF-8"?>',
            '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
            ...urls, '</urlset>', ''].join('\n')
          await writeFile(new URL('sitemap.xml', dir), xml)
          regras += 'Sitemap: ' + site + '/sitemap.xml\n'
        }
        await writeFile(new URL('robots.txt', dir), regras)
      },
    },
  }],
})
