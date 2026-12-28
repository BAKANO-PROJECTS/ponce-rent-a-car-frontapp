import { site } from '@/config/site'
import { onConsentChange, useConsent, type Consent } from './useConsent'
import {
  captureAttribution,
  getAttribution,
  gaIdentity,
  privatePage,
  recordVisit,
} from './campaign'
export { captureAttribution, getAttribution } from './campaign'

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
    fbq?: ((...args: unknown[]) => void) & { callMethod?: unknown; queue?: unknown[] }
  }
}

// Eventos de Meta estándar a los que se mapean los nuestros.
const META_STANDARD: Record<string, string> = {
  route_a_complete: 'Lead',
  whatsapp_open: 'Contact',
  call_click: 'Contact',
  lead_form_submit: 'Lead',
  route_b_start: 'ViewContent',
  reservation_created: 'InitiateCheckout',
  fleet_availability: 'Search',
}

// Eventos recomendados de GA4: así los informes de conversión salen sin configurar nada.
const GA4_RECOMMENDED: Record<string, string> = {
  route_b_start: 'begin_checkout',
  payment_start: 'add_payment_info',
  fleet_availability: 'search',
  route_a_complete: 'generate_lead',
  lead_form_submit: 'generate_lead',
}

let loaded = false
let pixelLoaded = false

function ensureGtag() {
  window.dataLayer = window.dataLayer || []
  if (!window.gtag) {
    window.gtag = function gtag() {
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer!.push(arguments)
    }
  }
}

function consentPayload(c: Consent | null) {
  const analytics = c?.analytics ? 'granted' : 'denied'
  const marketing = c?.marketing ? 'granted' : 'denied'
  return {
    analytics_storage: analytics,
    ad_storage: marketing,
    ad_user_data: marketing,
    ad_personalization: marketing,
    functionality_storage: 'granted',
    security_storage: 'granted',
  }
}

function loadScript(src: string) {
  const s = document.createElement('script')
  s.async = true
  s.src = src
  document.head.appendChild(s)
}

function loadPixel() {
  if (pixelLoaded || !site.analytics.metaPixel) return
  pixelLoaded = true
  /* Snippet oficial del Pixel, reescrito sin minificar. */
  const fbq = function (...args: unknown[]) {
    const f = fbq as unknown as { callMethod?: (...a: unknown[]) => void; queue: unknown[] }
    if (f.callMethod) f.callMethod(...args)
    else f.queue.push(args)
  } as Window['fbq'] & { queue: unknown[]; loaded: boolean; version: string; push: unknown }
  fbq!.queue = []
  fbq!.loaded = true
  fbq!.version = '2.0'
  window.fbq = fbq
  loadScript('https://connect.facebook.net/en_US/fbevents.js')
  window.fbq!('init', site.analytics.metaPixel)
}

// El contenedor observa cambios de historial incluso sin eventos de Vue.
export function allowGoogleMeasurement(allowed: boolean) {
  const id = site.analytics.ga4
  if (id) Reflect.set(window, `ga-disable-${id}`, !allowed)
}

function activate(c: Consent | null) {
  allowGoogleMeasurement(Boolean(c?.analytics) && !privatePage())
  if (!c?.marketing && pixelLoaded) window.fbq?.('consent', 'revoke')
  if (!c?.analytics) gaIdentity.client = gaIdentity.session = undefined
  if (privatePage()) return
  const { ga4, gtm } = site.analytics
  if (c?.marketing) {
    loadPixel()
    window.fbq?.('consent', 'grant')
  }
  if (!c?.analytics) return
  if (loaded || (!gtm && !ga4)) return
  loaded = true
  if (gtm) {
    window.dataLayer!.push({ 'gtm.start': Date.now(), event: 'gtm.js' })
    loadScript(`https://www.googletagmanager.com/gtm.js?id=${gtm}`)
  } else {
    loadScript(`https://www.googletagmanager.com/gtag/js?id=${ga4}`)
    window.gtag!('js', new Date())
    window.gtag!('config', ga4, { send_page_view: false })
  }
}

export function loadAnalytics() {
  ensureGtag()
  const initial = useConsent().consent.value
  window.gtag!('consent', 'default', consentPayload(null))
  if (initial) window.gtag!('consent', 'update', consentPayload(initial))
  activate(initial)
  let previous = initial
  onConsentChange((c) => {
    captureAttribution()
    if (!c.analytics) allowGoogleMeasurement(false)
    window.gtag?.('consent', 'update', consentPayload(c))
    activate(c)
    if (c.analytics && !previous?.analytics) pageAnalytics()
    if (c.marketing && !previous?.marketing && !privatePage()) window.fbq?.('track', 'PageView')
    previous = c
  })
}

export function newEventId(): string {
  return crypto.randomUUID()
}

function pushGa(name: string, params: Record<string, unknown>) {
  if (!useConsent().consent.value?.analytics || !loaded || privatePage()) return
  const fields = {
    ...params,
    page_location: location.origin + location.pathname,
    page_referrer: getAttribution().referrer || '',
  }
  if (site.analytics.gtm && site.analytics.ga4) {
    // El contenedor publicado ya envía la visita inicial y los cambios de ruta.
    // Sus etiquetas no tienen un disparador para los eventos propios de la web.
    if (name !== 'page_view') window.gtag?.('event', name, { ...fields, send_to: site.analytics.ga4 })
  } else if (site.analytics.gtm) window.dataLayer?.push({ event: name, ...fields })
  else window.gtag?.('event', name, fields)
}

function pageAnalytics() {
  if (privatePage() || !useConsent().consent.value?.analytics) return
  recordVisit('visit')
  const attr = getAttribution()
  pushGa('page_view', {
    page_path: location.pathname,
    page_title: document.title,
    campaign_source: attr.utmSource || undefined,
    campaign_medium: attr.utmMedium || undefined,
    campaign_name: attr.utmCampaign || undefined,
  })
  if (site.analytics.ga4) {
    window.gtag?.('get', site.analytics.ga4, 'client_id', (v: string) => {
      gaIdentity.client = v
    })
    window.gtag?.('get', site.analytics.ga4, 'session_id', (v: number) => {
      gaIdentity.session = String(v)
    })
  }
}

export function trackPageView(_path: string) {
  if (privatePage()) return
  const c = useConsent().consent.value
  activate(c)
  pageAnalytics()
  if (c?.marketing) window.fbq?.('track', 'PageView')
}

export function track(event: string, params: Record<string, unknown> = {}, eventId = newEventId()) {
  if (privatePage()) return eventId
  if (event === 'fleet_availability') recordVisit('availability')
  const safe = Object.fromEntries(
    Object.entries(params).filter(([key]) =>
      [
        'category',
        'source',
        'duration',
        'currency',
        'value',
        'mode',
        'step',
        'available',
        'count',
        'mileage',
        'coverage',
      ].includes(key),
    ),
  )
  pushGa(event, { ...safe, event_id: eventId })
  const ga = GA4_RECOMMENDED[event]
  if (ga)
    pushGa(ga, {
      ...safe,
      event_id: eventId,
      source_event: event,
      currency: params.currency ?? 'USD',
    })
  const standard = META_STANDARD[event]
  if (useConsent().consent.value?.marketing) {
    window.fbq?.(standard ? 'track' : 'trackCustom', standard || event, safe, { eventID: eventId })
  }
  return eventId
}
