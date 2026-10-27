import { site } from '@/config/site'
import type { Attribution } from '@/types'
import { onConsentChange, useConsent, type Consent } from './useConsent'

/**
 * Medición comercial: GA4 (o GTM) + Meta Pixel, con Consent Mode v2.
 *
 * Qué se mide y con qué evento se evalúa cada campaña:
 * - Visitas y origen ........ page_view (GA4 lee utm_*, gclid y fbclid de la URL;
 *                             además se guarda el primer toque en localStorage y
 *                             viaja con cada lead/reserva al backend).
 * - Consultas ............... generate_lead ← whatsapp_open, call_click,
 *                             callback_request, route_a_complete, lead_form_submit.
 * - Reservas iniciadas ...... begin_checkout ← route_b_start;
 *                             add_payment_info ← reservation_created.
 * - Reservas completadas .... purchase ← deposit_payment / full_payment
 *                             (transaction_id, value, currency).
 * Cada evento lleva un eventId que el backend reenvía a Conversions API para
 * que Meta lo deduplique con el Pixel.
 *
 * Consentimiento: GA4 arranca con todo "denied" (solo pings sin cookies) y se
 * actualiza cuando el visitante decide. El Pixel no se carga sin marketing.
 */

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
    fbq?: ((...args: unknown[]) => void) & { callMethod?: unknown; queue?: unknown[] }
  }
}

const ATTR_KEY = 'ponce_attr'

// Eventos de Meta estándar a los que se mapean los nuestros.
const META_STANDARD: Record<string, string> = {
  route_a_complete: 'Lead',
  whatsapp_open: 'Contact',
  call_click: 'Contact',
  callback_request: 'Lead',
  lead_form_submit: 'Lead',
  route_b_start: 'ViewContent',
  reservation_created: 'InitiateCheckout',
  deposit_payment: 'Purchase',
  full_payment: 'Purchase',
}

// Eventos recomendados de GA4: así los informes de conversión salen sin configurar nada.
const GA4_RECOMMENDED: Record<string, string> = {
  route_b_start: 'begin_checkout',
  reservation_created: 'add_payment_info',
  deposit_payment: 'purchase',
  full_payment: 'purchase',
  whatsapp_open: 'generate_lead',
  call_click: 'generate_lead',
  callback_request: 'generate_lead',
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
  window.fbq!('track', 'PageView')
}

/** Se llama una vez al arrancar; el consentimiento guardado se aplica de inmediato. */
export function loadAnalytics() {
  if (loaded) return
  loaded = true
  const initial = useConsent().consent.value
  const { ga4, gtm, metaPixel } = site.analytics
  if (!ga4 && !gtm && !metaPixel) return

  ensureGtag()
  // El "default" debe ir antes de cargar cualquier tag de Google.
  window.gtag!('consent', 'default', { ...consentPayload(null), wait_for_update: 500 })
  if (initial) window.gtag!('consent', 'update', consentPayload(initial))

  if (gtm) {
    window.dataLayer!.push({ 'gtm.start': Date.now(), event: 'gtm.js' })
    loadScript(`https://www.googletagmanager.com/gtm.js?id=${gtm}`)
  } else if (ga4) {
    loadScript(`https://www.googletagmanager.com/gtag/js?id=${ga4}`)
    window.gtag!('js', new Date())
    window.gtag!('config', ga4, { send_page_view: false })
  }

  if (initial?.marketing) loadPixel()
  onConsentChange((c) => {
    window.gtag?.('consent', 'update', consentPayload(c))
    if (c.marketing) loadPixel()
  })
}

export function newEventId(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`
}

function pushGa(name: string, params: Record<string, unknown>) {
  if (site.analytics.gtm) window.dataLayer?.push({ event: name, ...params })
  else window.gtag?.('event', name, params)
}

export function trackPageView(path: string) {
  const attr = getAttribution()
  pushGa('page_view', {
    page_path: path,
    page_location: window.location.href,
    page_title: document.title,
    page_referrer: document.referrer || undefined,
    first_touch_source: attr.utmSource || undefined,
    first_touch_campaign: attr.utmCampaign || undefined,
  })
  window.fbq?.('track', 'PageView')
}

export function track(event: string, params: Record<string, unknown> = {}, eventId = newEventId()) {
  const ga = GA4_RECOMMENDED[event]
  // El evento propio siempre viaja; el recomendado se suma para los informes estándar.
  pushGa(event, { ...params, event_id: eventId })
  if (ga)
    pushGa(ga, {
      ...params,
      event_id: eventId,
      source_event: event,
      currency: params.currency ?? 'USD',
    })
  const standard = META_STANDARD[event]
  if (standard) window.fbq?.('track', standard, params, { eventID: eventId })
  else window.fbq?.('trackCustom', event, params, { eventID: eventId })
  return eventId
}

/**
 * Primer toque: se guarda la campaña con la que llegó el visitante para
 * saber después qué fuente genera reservas, no solo clics.
 */
export function captureAttribution() {
  try {
    const params = new URLSearchParams(window.location.search)
    const hasCampaign = ['utm_source', 'fbclid', 'gclid'].some((k) => params.get(k))
    if (!hasCampaign && localStorage.getItem(ATTR_KEY)) return
    const attr: Attribution = {
      utmSource: params.get('utm_source') || '',
      utmMedium: params.get('utm_medium') || '',
      utmCampaign: params.get('utm_campaign') || '',
      utmContent: params.get('utm_content') || '',
      utmTerm: params.get('utm_term') || '',
      fbclid: params.get('fbclid') || '',
      gclid: params.get('gclid') || '',
      referrer: document.referrer || '',
      landingPage: window.location.pathname,
    }
    localStorage.setItem(ATTR_KEY, JSON.stringify(attr))
  } catch {
    /* sin storage: se pierde la atribución, no el lead */
  }
}

export function getAttribution(): Partial<Attribution> {
  try {
    return JSON.parse(localStorage.getItem(ATTR_KEY) || '{}')
  } catch {
    return {}
  }
}
