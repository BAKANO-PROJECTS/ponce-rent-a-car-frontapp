import { readFile } from 'node:fs/promises'
import assert from 'node:assert/strict'

const base = 'https://poncesrentacar.com.ec'
const airport = ['/alquiler-autos-aeropuerto-guayaquil','/en/guayaquil-airport-car-rental']
for (const page of ['/', '/en', ...airport, '/vehiculos', '/en/vehicles', '/contacto', '/en/contact', '/preguntas-frecuentes', '/en/faq']) {
  const html = await readFile('dist' + (page === '/' ? '/index' : page) + '.html', 'utf8')
  assert.equal(html.match(/<h1\b/g)?.length, 1, page)
  assert.ok(html.includes('rel="canonical" href="' + base + page + '"'), page)
  assert.ok(html.includes('hreflang="en"') && html.includes('hreflang="es'), page)
  assert.ok(!html.includes('noindex'), page)
  const schemas = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)]
  if (!page.endsWith('faq') && !page.endsWith('frecuentes')) assert.ok(schemas.length, page)
  else if (process.env.PRERENDER_OFFLINE === '1') assert.ok(html.includes('FAQPage'), page)
  for (const schema of schemas) JSON.parse(schema[1])
}
console.log('HTML inicial, canonical, idioma y datos estructurados verificados')
