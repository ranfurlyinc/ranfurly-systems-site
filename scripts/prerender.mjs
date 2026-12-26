import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { createServer } from 'vite'
import React from 'react'
import { renderToString } from 'react-dom/server'

const escapeHtml = (value) => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
const server = await createServer({ server: { middlewareMode: true, ws: false }, appType: 'custom' })
try {
  const { default: App } = await server.ssrLoadModule('/src/App.jsx')
  const { pagePaths, getPageMetadata } = await server.ssrLoadModule('/src/pageMetadata.js')
  const { serializeStructuredData } = await server.ssrLoadModule('/src/structuredData.js')
  const template = await readFile('dist/index.html', 'utf8')
  for (const path of pagePaths) {
    const { title, description, url } = getPageMetadata(path)
    const markup = renderToString(React.createElement(App, { initialPath: path }))
    const html = template
      .replace('<script id="site-structured-data" type="application/ld+json">{}</script>', () => `<script id="site-structured-data" type="application/ld+json">${serializeStructuredData(path)}</script>`)
      .replace('<div id="root"></div>', () => `<div id="root" data-prerendered="true">${markup}</div>`)
      .replace(/<title>.*?<\/title>/, `<title>${escapeHtml(title)}</title>`)
      .replace(/(<meta name="description" content=")[^"]*(")/, `$1${escapeHtml(description)}$2`)
      .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${escapeHtml(title)}$2`)
      .replace(/(<meta property="og:description" content=")[^"]*(")/, `$1${escapeHtml(description)}$2`)
      .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`)
      .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`)
    const file = join('dist', path === '/' ? '' : path.slice(1), 'index.html')
    await mkdir(dirname(file), { recursive: true })
    await writeFile(file, html)
  }
} finally {
  await server.close()
}
