// HTML inicial para buscadores, enlaces compartidos y clientes sin JS.
// Vue reemplaza el resumen al montar y conserva los textos editables en vivo.
import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { dirname } from 'node:path'
import { createServer } from 'vite'

const template = await readFile('dist/index.html', 'utf8')
const vite = await createServer({
  configFile: false,
  envFile: false,
  server: { middlewareMode: true, hmr: false, watch: null },
  optimizeDeps: { noDiscovery: true },
})
const source = (path) => vite.ssrLoadModule('/src/' + path + '.ts')
const { localizedPages } = await source('i18n/localizedPaths')
const { localBusinessSchema } = await source('composables/content/localBusiness')
const { site } = await source('config/brand')
const { default: content } = await source('i18n/messages/content')
const { default: home } = await source('i18n/messages/home')
const { default: routeA } = await source('i18n/messages/routeA')
const { default: common } = await source('i18n/messages/common')
const { legalDocs } = await source('i18n/messages/legal')
await vite.close()

const other = {
  business: '/empresas',
  promotions: '/promociones',
  hotels: '/hoteles-aliados',
  affiliate: '/socio-sobre-ruedas',
  'owner-partner': '/socio-propietario',
  careers: '/trabaja-con-nosotros',
  renaissance: '/ponces-renaissance',
  'landing-suv': '/alquiler-suv-guayaquil',
  'landing-trucks': '/alquiler-camionetas-guayaquil',
  'landing-long-term': '/alquiler-autos-larga-duracion-guayaquil',
  terms: '/terminos-y-condiciones',
  privacy: '/politica-de-privacidad',
  cookies: '/politica-de-cookies',
  cancellation: '/politica-de-cancelacion',
  routeA: '/ayudame-a-elegir',
}
const pages = [...localizedPages, ...Object.entries(other).map(([key, es]) => ({ key, es }))]

// Solo endpoints de lectura pública. Si el API no responde se usa i18n local.
// Nunca fijamos en HTML inventario, tarifas o fechas de disponibilidad.
async function publicData(endpoint) {
  if (process.env.PRERENDER_OFFLINE === '1') return null
  try {
    const response = await fetch('https://api.poncesrentacar.com.ec/api/public/' + endpoint, {
      signal: AbortSignal.timeout(4000),
      redirect: 'error',
    })
    if (response.ok) return await response.json()
  } catch {
    // El flujo de reserva y el despliegue no dependen de un servicio externo.
  }
  console.warn('Respaldo local para', endpoint)
  return null
}

const [config, liveQuestions, ...seo] = await Promise.all([
  publicData('config'),
  publicData('faqs'),
  ...pages.map(({ key }) => key in legalDocs.es || key === 'routeA' ? null : publicData('seo/' + key)),
])
// Respaldo de las preguntas públicas de /api/public/faqs (23 dic 2026).
// Una lista vacía publicada por el administrador se respeta.
const questions = liveQuestions ?? JSON.parse(await readFile('scripts/faq.json', 'utf8'))
const business = localBusinessSchema(config?.business)
const esc = (value) => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;').replaceAll('"', '&quot;')
const preview = process.env.VERCEL_ENV === 'preview'
const robots = preview ? '<meta name="robots" content="noindex,nofollow">' : ''

function localCopy(lang, key) {
  const c = content[lang]
  if (key === 'home') return { ...home[lang].seo, h1: home[lang].hero.title, intro: home[lang].hero.subtitle }
  if (key === 'routeA') return routeA[lang].seo
  if (key in legalDocs[lang]) return legalDocs[lang][key]
  if (key.startsWith('landing-')) return c.landing[key.slice(8).replace('long-term', 'longTerm')].seo
  return c[key === 'owner-partner' ? 'partner' : key].seo
}

function summary(key, lang, schema) {
  const airport = content[lang].airport
  let body = ''
  if (key === 'airport') {
    body += '<h2>' + esc(airport.stepsTitle) + '</h2><p>' + esc(airport.stepsLead) + '</p>'
    body += '<ol>' + Object.values(airport.steps).map(step =>
      '<li><strong>' + esc(step.title) + '</strong> ' + esc(step.text) + '</li>').join('') + '</ol>'
  }
  if ((key === 'airport' || key === 'faq') && Array.isArray(questions)) {
    const qa = questions.filter(q => key === 'faq' || q.topic === 'airport')
      .filter(q => q.question?.[lang] && q.answer?.[lang])
    if (qa.length) {
      schema.push({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: qa.map(q => ({
          '@type': 'Question',
          name: q.question[lang],
          acceptedAnswer: { '@type': 'Answer', text: q.answer[lang] },
        })),
      })
      body += qa.map(q => '<h2>' + esc(q.question[lang]) + '</h2><p>' + esc(q.answer[lang]) + '</p>').join('')
    }
  }
  return body
}

function links(page, lang) {
  const nav = common[lang].nav
  const labels = { ...nav, fleet: nav.vehicles, 'landing-guayaquil': home[lang].hero.eyebrow }
  const links = localizedPages.filter(p => p !== page).map(p =>
    '<a href="' + p[lang] + '">' + esc(labels[p.key]) + '</a>')
  const swap = lang === 'es' ? 'en' : 'es'
  if (page[swap]) links.push('<a hreflang="' + swap + '" href="' + page[swap] +
    '">' + (swap === 'en' ? 'English' : 'Español') + '</a>')
  return '<nav>' + links.join(' · ') + '</nav>'
}

async function render(page, lang, remote) {
  const path = page[lang]
  const url = site.url + path
  const local = localCopy(lang, page.key)
  const get = field => remote?.[field]?.[lang] || local[field]
  const title = get('title')
  const fullTitle = title.includes(site.shortName) ? title : title + ' | ' + site.name
  const description = get('description')
  const image = /^https:\/\//.test(remote?.ogImage) ? remote.ogImage : site.url + '/og.jpg'
  const primary = ['home', 'airport', 'contact', 'fleet'].includes(page.key) || page.key.startsWith('landing-')
  const schema = primary ? [business] : []
  const article = summary(page.key, lang, schema)
  const alternates = page.en ? ['es', 'en', 'x-default'].map(code =>
    '<link rel="alternate" hreflang="' + code + '" href="' + site.url +
    (code === 'en' ? page.en : page.es) + '">').join('\n') : ''
  const ld = schema.length ? '<script type="application/ld+json" id="ld-json">' +
    JSON.stringify(schema).replaceAll('<', '\\u003c') + '</script>' : ''
  const html = template
    .replace('</head>', path === '/'
      ? '  <meta name="google-site-verification" content="8sjzI-m-EWRftWreXUwL1Toc5YYnxCrNSLUSswL9org" />\n  </head>'
      : '</head>')
    .replace('<html lang="es">', '<html lang="' + lang + '">')
    .replace(/<title>.*?<\/title>/, () => '<title>' + esc(fullTitle) + '</title>')
    .replace(/<meta\s+name="description"[^>]*>/, () => '<meta name="description" content="' + esc(description) + '">')
    .replace(/<link rel="canonical"[^>]*>/, () => '<link rel="canonical" href="' + url + '">\n' + alternates + ld + robots)
    .replace(/<meta property="og:(title|description|url|image|locale)"[^>]*>/g, (_, prop) => {
      const values = { title: fullTitle, description, url, image, locale: lang === 'es' ? 'es_EC' : 'en_US' }
      return '<meta property="og:' + prop + '" content="' + esc(values[prop]) + '">'
    })
    .replace('<div id="app"></div>', () => `<div id="app">
      <main style="max-width:50rem;margin:auto;padding:2rem 1rem;line-height:1.6;overflow-wrap:anywhere">
      <strong>${esc(site.name)}</strong>
      <h1>${esc(get('h1') || title)}</h1>
      <p>${esc(get('intro') || description)}</p>
      ${article}
      <p><a href="tel:${esc(business.telephone)}">${esc(business.telephone)}</a> · <a href="mailto:${esc(business.email)}">${esc(business.email)}</a></p>
      ${links(page, lang)}
      </main></div>`)
  if (
    html.match(/<h1>/g)?.length !== 1 ||
    !html.includes('<link rel="canonical" href="' + url + '">') ||
    !html.includes('<meta property="og:url" content="' + url + '">') ||
    (page.en && html.match(/<link rel="alternate" hreflang=/g)?.length !== 3) ||
    !description || html.includes('>undefined<')
  ) {
    throw new Error('HTML incompleto: ' + path)
  }
  const file = 'dist' + (path === '/' ? '/index' : path) + '.html'
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, html)
}

// Los detalles dinámicos no heredan el canonical ni la descripción de portada.
const shell = template.replace(/<link rel="canonical"[^>]*>/, robots)
  .replace(/<meta property="og:url"[^>]*>/, '')
await writeFile('dist/spa.html', shell)
for (const [index, page] of pages.entries()) {
  await render(page, 'es', seo[index])
  if (page.en) await render(page, 'en', seo[index])
}
console.log('HTML público en ES y EN:', pages.length + localizedPages.length)
