// Runs after `vite build` (see package.json "build").
//
// A React single-page app serves the SAME index.html for every URL, so search engines and
// link-preview bots would see the home page's title/description on every page, and static
// hosts like GitHub Pages would answer deep links (/pricing, /team, ...) with a 404 status.
//
// This script fixes that without changing how the app works. From dist/index.html it writes:
//   dist/<route>/index.html   one file per page, with that page's own <title>, description,
//                             canonical URL, social tags and page text (served with a 200 status)
//   dist/404.html             used by the host for unknown URLs (marked noindex)
//   dist/sitemap.xml          every page, generated from src/data (so it never goes stale)
//   dist/robots.txt           only if you don't already ship one in public/
//
// Page titles/descriptions come from src/seo/meta.ts, the same file the app uses at runtime.

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import ts from 'typescript'
import { build } from 'vite'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')

// ---- load the TypeScript data/meta modules (they have no imports, so a plain transpile works) ----
async function loadTs(rel) {
  const source = fs.readFileSync(path.join(root, rel), 'utf8')
  const js = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2020 },
  }).outputText
  return import('data:text/javascript;base64,' + Buffer.from(js).toString('base64'))
}
const { SITE_URL, STATIC_PAGES, absoluteUrl, coachMeta, coachSchema, programMeta, notFoundMeta } = await loadTs('src/seo/meta.ts')
const { coaches } = await loadTs('src/data/coaches.ts')
const { programs } = await loadTs('src/data/programs.ts')

if (!fs.existsSync(path.join(dist, 'index.html'))) {
  console.error('prerender-seo: dist/index.html not found. Run `vite build` first.')
  process.exit(1)
}
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')

// ---- compile the app for Node so each page's content can be rendered to HTML ----
const ssrDir = path.join(root, 'node_modules', '.prerender')
await build({
  root,
  logLevel: 'warn',
  build: { ssr: 'src/entry-server.tsx', outDir: ssrDir, emptyOutDir: true, rollupOptions: { output: { entryFileNames: 'entry-server.mjs' } } },
})
const { render } = await import(pathToFileURL(path.join(ssrDir, 'entry-server.mjs')).href)

// ---- helpers ----
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const escText = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

// Replace a tag's value; fail loudly if the tag is missing so a template change can't silently break SEO.
function replaceOrFail(html, regex, replacement, label) {
  if (!regex.test(html)) throw new Error(`prerender-seo: could not find ${label} in index.html`)
  return html.replace(regex, replacement)
}

// Replacements are functions so a "$" in the text (e.g. a price like "$119") is kept as written.
function renderPage(meta, { home = false } = {}) {
  const url = absoluteUrl(meta.path)
  let html = template
  html = replaceOrFail(html, /<title>[\s\S]*?<\/title>/, `<title>${escText(meta.title)}</title>`, '<title>')
  html = replaceOrFail(html, /(<meta name="description" content=")[^"]*(")/, (_, a, b) => a + esc(meta.description) + b, 'meta description')
  html = replaceOrFail(html, /(<meta property="og:title" content=")[^"]*(")/, (_, a, b) => a + esc(meta.title) + b, 'og:title')
  html = replaceOrFail(html, /(<meta property="og:description" content=")[^"]*(")/, (_, a, b) => a + esc(meta.description) + b, 'og:description')
  html = replaceOrFail(html, /(<meta property="og:url" content=")[^"]*(")/, (_, a, b) => a + url + b, 'og:url')
  html = replaceOrFail(html, /(<meta name="twitter:title" content=")[^"]*(")/, (_, a, b) => a + esc(meta.title) + b, 'twitter:title')
  html = replaceOrFail(html, /(<meta name="twitter:description" content=")[^"]*(")/, (_, a, b) => a + esc(meta.description) + b, 'twitter:description')
  html = replaceOrFail(html, /(<meta name="twitter:url" content=")[^"]*(")/, (_, a, b) => a + url + b, 'twitter:url')

  if (meta.noindex) {
    html = replaceOrFail(html, /(<meta name="robots" content=")[^"]*(")/, (_, a, b) => a + 'noindex, follow' + b, 'meta robots')
    html = html.replace(/\s*<link rel="canonical"[^>]*>/, '') // no canonical on noindex pages
  } else {
    html = replaceOrFail(html, /(<link rel="canonical" href=")[^"]*(")/, (_, a, b) => a + url + b, 'canonical')
  }

  // Structured data that only describes the home page (e.g. the intro video) is dropped elsewhere.
  if (!home) {
    html = html.replace(/\s*<script type="application\/ld\+json" data-home-only>[\s\S]*?<\/script>/g, '')
    html = html.replace(/\s*<link rel="preload"[^>]*data-home-only[^>]*>/g, '')
  }
  // Put the page's rendered content inside the app's root element.
  const body = render(meta.path)
  html = replaceOrFail(html, /<div id="root"><\/div>/, () => `<div id="root">${body}</div>`, 'empty #root')
  return html
}

function write(file, contents) {
  fs.mkdirSync(path.dirname(file), { recursive: true })
  fs.writeFileSync(file, contents)
}

// ---- build the list of pages ----
const pages = [
  { meta: STATIC_PAGES['/'], home: true },
  ...Object.values(STATIC_PAGES).filter((m) => m.path !== '/').map((meta) => ({ meta })),
  ...coaches.map((c) => ({ meta: coachMeta(c), schema: coachSchema(c) })),
  ...programs.map((p) => ({ meta: programMeta(p) })),
]

const jsonLd = (attr, data) => `  <script type="application/ld+json" ${attr}="true">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>\n`

for (const { meta, home, schema } of pages) {
  let html = renderPage(meta, { home })
  if (schema) {
    const tags = jsonLd('data-coach-schema', schema.person) + jsonLd('data-breadcrumb-schema', schema.breadcrumb)
    html = replaceOrFail(html, /<\/head>/, () => `${tags}</head>`, '</head>')
  }
  const file = home ? path.join(dist, 'index.html') : path.join(dist, meta.path.replace(/^\//, ''), 'index.html')
  write(file, html)
}

// 404 page for unknown URLs (GitHub Pages serves dist/404.html with a 404 status)
write(path.join(dist, '404.html'), renderPage(notFoundMeta('/404')))

// ---- sitemap.xml ----
const urls = pages.map(({ meta }) => absoluteUrl(meta.path))
const sitemap =
  '<?xml version="1.0" encoding="UTF-8"?>\n' +
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  urls.map((u) => `  <url><loc>${u}</loc></url>`).join('\n') +
  '\n</urlset>\n'
write(path.join(dist, 'sitemap.xml'), sitemap)

// ---- robots.txt (only if the project doesn't already provide one) ----
const robotsPath = path.join(dist, 'robots.txt')
let robotsNote = 'kept your existing robots.txt'
if (!fs.existsSync(robotsPath)) {
  write(robotsPath, `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`)
  robotsNote = 'created robots.txt'
}

// ---- _redirects: send addresses without the trailing slash to the slash version permanently ----
const redirectsPath = path.join(dist, '_redirects')
const existing = fs.existsSync(redirectsPath) ? fs.readFileSync(redirectsPath, 'utf8') : ''
const taken = new Set(existing.split('\n').map((line) => line.trim().split(/\s+/)[0]))
const slashRules = urls
  .map((u) => new URL(String(u.loc || u)).pathname.replace(/\/$/, ''))
  .filter((from) => from && !taken.has(from))
  .map((from) => `${from} ${from}/ 301`)
write(redirectsPath, `${existing.trimEnd()}\n# Add the trailing slash (generated by scripts/prerender-seo.mjs)\n${slashRules.join('\n')}\n`)

console.log(`prerender-seo: wrote ${pages.length} pages + 404.html, sitemap.xml (${urls.length} URLs); ${robotsNote}`)
