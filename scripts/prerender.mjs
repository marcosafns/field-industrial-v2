/**
 * Pré-renderização — grava um HTML completo para cada endereço do site.
 *
 * Cada página sai com título, descrição, compartilhamento, H1 e todo o
 * conteúdo já no HTML (o Google lê os números finais, não "0+"). O React
 * só "assume" a página no navegador.
 *
 *   dist/index.html                              → /
 *   dist/servicos/projeto-de-equipamentos.html   → /servicos/projeto-de-equipamentos
 *   dist/cases.html                              → /cases
 *   …
 *
 * Variáveis opcionais no build:
 *   GA_MEASUREMENT_ID   ID do Google Analytics 4 (ex.: G-XXXXXXXXXX)
 *   GSC_VERIFICATION    código da meta tag de verificação do Search Console
 */

import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const ssrDir = join(root, 'dist-ssr')

const { render, routes } = await import(pathToFileURL(join(ssrDir, 'entry-server.js')).href)

const template = readFileSync(join(dist, 'index.html'), 'utf8')
for (const mark of ['<!--app-head-->', '<!--app-html-->', '<!--app-analytics-->']) {
  if (!template.includes(mark)) throw new Error(`Template sem o marcador ${mark}`)
}

const GA = (process.env.GA_MEASUREMENT_ID || '').trim()
const GSC = (process.env.GSC_VERIFICATION || '').trim()
if (GA && !/^G-[A-Z0-9]+$/.test(GA)) throw new Error(`GA_MEASUREMENT_ID inválido: ${GA}`)

let extra = ''
if (GSC) extra += `<meta name="google-site-verification" content="${GSC.replace(/"/g, '')}" />\n    `
if (GA) {
  extra +=
    `<script async src="https://www.googletagmanager.com/gtag/js?id=${GA}"></script>\n    ` +
    `<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}` +
    `gtag('js',new Date());gtag('config','${GA}');</script>`
}

for (const { path } of routes) {
  const { html, head } = render(path)
  const page = template
    .replace('<!--app-head-->', head)
    .replace('<!--app-analytics-->', extra)
    .replace('<!--app-html-->', html)

  const file = path === '/' ? join(dist, 'index.html') : join(dist, `${path.slice(1)}.html`)
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, page)
  console.log(`  ✓ ${path.padEnd(40)} → ${file.slice(dist.length + 1).replace(/\\/g, '/')}`)
}

// Sitemap com todas as páginas
const today = new Date().toISOString().slice(0, 10)
const site = 'https://fieldindustrial.com.br'
const sitemap =
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  routes
    .map(
      ({ path }) =>
        `  <url>\n    <loc>${site}${path === '/' ? '/' : path}</loc>\n    <lastmod>${today}</lastmod>\n` +
        `    <priority>${path === '/' ? '1.0' : path.split('/').length > 2 ? '0.7' : '0.8'}</priority>\n  </url>`,
    )
    .join('\n') +
  `\n</urlset>\n`
writeFileSync(join(dist, 'sitemap.xml'), sitemap)
console.log(`  ✓ sitemap.xml (${routes.length} páginas)`)
console.log(GA ? `  ✓ Google Analytics ${GA}` : '  · Google Analytics: sem GA_MEASUREMENT_ID, não incluído')

rmSync(ssrDir, { recursive: true, force: true })
