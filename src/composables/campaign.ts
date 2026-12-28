import { shallowRef } from 'vue'
import type { Attribution } from '@/types'
import { useConsent, withdrawalStamp } from './useConsent'
import { resolveApiBaseUrl } from '@/services/httpBase'

const key = 'ponce_campaign_v2'
const lifetime = 30 * 86400000
type Origin = Partial<Attribution> & { expires: number; visitorId?: string; visitorUntil?: number }
const current = shallowRef<Origin>()
const arrival = new URL(location.href)
const arrivalMarketingStamp = withdrawalStamp().marketing

export function privatePage(path = location.pathname) {
  return (
    /^\/(?:admin|guia|pago|pay-response|reserva|contrato)(?:\/|$)/i.test(path) ||
    new URLSearchParams(location.search).has('t')
  )
}

function read() {
  try {
    const data: Origin | null = JSON.parse(localStorage.getItem(key) || 'null')
    if (data && data.expires > Date.now()) return data
  } catch {
    /* almacenamiento bloqueado */
  }
}

function id() {
  return Array.from(crypto.getRandomValues(new Uint8Array(12)), (n) =>
    n.toString(16).padStart(2, '0'),
  ).join('')
}

function source(name: string) {
  const value = arrival.searchParams.get(name)?.trim() || ''
  return /^[a-z0-9_.~ -]{1,150}$/i.test(value) && !/\d{9}/.test(value) ? value : ''
}

function click(name: string) {
  // Una aceptación posterior no debe volver a leer el clic de la llegada ya revocada.
  if (withdrawalStamp().marketing !== arrivalMarketingStamp) return ''
  const value = arrival.searchParams.get(name) || ''
  return /^[a-zA-Z0-9._~-]{1,500}$/.test(value) ? value : ''
}

// Última campaña explícita durante 30 días. Una visita directa conserva el origen.
export function captureAttribution() {
  const c = useConsent().consent.value
  try {
    localStorage.removeItem('ponce_attr')
  } catch {
    /* opcional */
  }
  if (!c?.analytics && !c?.marketing) {
    current.value = undefined
    try {
      localStorage.removeItem(key)
    } catch {
      /* opcional */
    }
    return
  }
  const previous = current.value || read()
  const safe = !privatePage(arrival.pathname)
  const tagged =
    safe &&
    (source('utm_source') ||
      source('utm_campaign') ||
      (c.marketing && ['gclid', 'gbraid', 'wbraid', 'fbclid'].some(click)))
  const reuse = previous && previous.expires > Date.now() && !tagged
  const origin: Origin = reuse
    ? { ...previous }
    : {
        expires: Date.now() + lifetime,
        utmSource: safe ? source('utm_source') : '',
        utmMedium: safe ? source('utm_medium') : '',
        utmCampaign: safe ? source('utm_campaign') : '',
        utmContent: safe ? source('utm_content') : '',
        utmTerm: safe ? source('utm_term') : '',
        landingPage: safe ? arrival.pathname : '/',
        referrer: document.referrer.startsWith('http') ? new URL(document.referrer).origin : '',
      }
  const sameCampaign =
    previous &&
    previous.expires > Date.now() &&
    previous.utmSource === origin.utmSource &&
    previous.utmCampaign === origin.utmCampaign &&
    previous.utmMedium === origin.utmMedium
  if (c.analytics) {
    const active = previous?.visitorId && (previous.visitorUntil ?? 0) > Date.now()
    origin.visitorId = active ? previous.visitorId : id()
    origin.visitorUntil = active ? previous.visitorUntil : Date.now() + lifetime
  } else {
    delete origin.visitorId
    delete origin.visitorUntil
  }
  origin.visitId = c.analytics ? ((reuse || sameCampaign) && previous?.visitId) || id() : undefined
  for (const k of ['gclid', 'gbraid', 'wbraid', 'fbclid'] as const) {
    origin[k] = c.marketing ? (reuse ? previous[k] : safe ? click(k) : '') : undefined
  }
  if (!c.marketing) delete origin.fbc
  else if (origin.fbclid && !origin.fbc) origin.fbc = `fb.1.${Date.now()}.${origin.fbclid}`
  if (!origin.utmSource) {
    if (origin.gclid || origin.wbraid || origin.gbraid) origin.utmSource = 'google'
    else if (origin.fbclid) origin.utmSource = 'meta'
  }
  current.value = origin
  try {
    localStorage.setItem(key, JSON.stringify(origin))
  } catch {
    /* solo en memoria */
  }
}

function cookie(name: string) {
  try {
    return document.cookie
      .split('; ')
      .find((s) => s.startsWith(name + '='))
      ?.slice(name.length + 1)
  } catch {
    return undefined
  }
}

export const gaIdentity: { client?: string; session?: string } = {}
export function getAttribution(): Partial<Attribution> {
  const consent = useConsent().consent.value
  const analytics = consent?.analytics
  const marketing = consent?.marketing
  const result: Partial<Attribution> = {
    analyticsConsent: analytics ? 'granted' : 'denied',
    marketingConsent: marketing ? 'granted' : 'denied',
  }
  if (!analytics && !marketing) return result
  if (!current.value || current.value.expires <= Date.now()) captureAttribution()
  const { expires: _expires, visitorId: _id, visitorUntil: _until, ...origin } = current.value || {}
  if (analytics) {
    result.gaClientId = gaIdentity.client || cookie('_ga')?.match(/(\d+\.\d+)$/)?.[1]
    result.gaSessionId = gaIdentity.session
  }
  if (marketing && withdrawalStamp().marketing === arrivalMarketingStamp) {
    result.fbp = cookie('_fbp')
    result.fbc = current.value?.fbc || cookie('_fbc')
  }
  return { ...origin, ...result }
}

export function chatMessage(message: string) {
  const { visitId, utmSource, utmCampaign } = current.value || {}
  if (
    !useConsent().consent.value?.analytics ||
    !visitId ||
    !(utmSource || utmCampaign) ||
    privatePage() ||
    /\b(?:R\d{4,}|PON-\d+)\b/i.test(message)
  )
    return message
  return `${message} [WEB-${visitId}]`.trim()
}

const sent = new Set<string>()
export function recordVisit(event: 'visit' | 'availability') {
  if (!useConsent().consent.value?.analytics || privatePage()) return
  const { visitId, analyticsConsent, utmSource, utmMedium, utmCampaign } = getAttribution()
  const eventKey = [
    visitId,
    event,
    new Date(Date.now() - 18000000).toISOString().slice(0, 10),
  ].join('/')
  if (!visitId || sent.has(eventKey)) return
  sent.add(eventKey)
  void fetch(resolveApiBaseUrl() + '/public/marketing/visit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    keepalive: true,
    referrerPolicy: 'no-referrer',
    body: JSON.stringify({
      event,
      attribution: {
        visitId,
        visitorId: current.value?.visitorId,
        analyticsConsent,
        utmSource,
        utmMedium,
        utmCampaign,
      },
    }),
  })
    .then((r) => {
      if (!r.ok) sent.delete(eventKey)
    })
    .catch(() => sent.delete(eventKey))
}
