import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { pagePaths, getPageMetadata } from '../src/pageMetadata.js'
import { mainWordCount, wordCountPaths } from './html-metrics.mjs'

for (const path of pagePaths) {
  const file = join('dist', path.slice(1), 'index.html')
  const html = await readFile(file, 'utf8')
  const { url } = getPageMetadata(path)
  assert.match(html, /<h1[\s>]/, `${path} needs a rendered heading`)
  for (const tag of ['nav', 'main', 'footer']) {
    assert.match(html, new RegExp(`<${tag}[\\s>]`), `${path} needs a rendered ${tag}`)
  }
  if (wordCountPaths.has(path)) {
    const count = mainWordCount(html)
    assert.ok(count > 300, `${path} needs more than 300 main-content words, found ${count}`)
    console.log(`${path}: ${count} main-content words`)
  }
  assert.ok(html.includes(`<link rel="canonical" href="${url}"`), `${path} needs its canonical URL`)
  assert.ok(html.includes(`property="og:url" content="${url}"`), `${path} needs its social URL`)
  assert.ok(html.includes('data-prerendered="true"'), `${path} needs rendered content`)
  const match = html.match(/<script id="site-structured-data" type="application\/ld\+json">(.*?)<\/script>/s)
  assert.ok(match, `${path} needs structured data`)
  const graph = JSON.parse(match[1])['@graph']
  assert.ok(graph.some((node) => node['@type'] === 'Organization'), `${path} needs organization data`)
  if (path !== '/') assert.ok(graph.some((node) => node['@type'] === 'BreadcrumbList'), `${path} needs breadcrumbs`)
  if (path.startsWith('/services/')) assert.ok(graph.some((node) => node['@type'] === 'Service'), `${path} needs service data`)
}
console.log(`Verified ${pagePaths.length} prerendered pages.`)
