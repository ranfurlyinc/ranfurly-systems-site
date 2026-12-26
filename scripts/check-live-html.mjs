import assert from 'node:assert/strict'
import { mainWordCount } from './html-metrics.mjs'

const urls = [
  'https://ranfurly.us/',
  'https://www.ranfurly.us/',
  'https://ranfurly.us/services/software-development',
]

let failures = 0
for (const url of urls) {
  try {
    let response = await fetch(url, { redirect: 'manual', signal: AbortSignal.timeout(20000) })
    if (url.includes('www.')) {
      assert.equal(response.status, 301, 'www must redirect with 301')
      const destination = new URL(response.headers.get('location'), url).href
      assert.equal(destination, 'https://ranfurly.us/', 'www must redirect directly to apex')
      response = await fetch(destination, { redirect: 'manual', signal: AbortSignal.timeout(20000) })
    }
    assert.equal(response.status, 200, 'final response must be 200')
    const html = await response.text()
    for (const tag of ['h1', 'nav', 'main', 'footer']) {
      assert.match(html, new RegExp(`<${tag}[\\s>]`), `missing ${tag} in initial HTML`)
    }
    assert.ok(mainWordCount(html) > 300, 'initial HTML needs more than 300 main-content words')
    console.log(`PASS ${url}`)
  } catch (error) {
    failures++
    console.error(`FAIL ${url}: ${error.message}`)
  }
}
if (failures) process.exitCode = 1
