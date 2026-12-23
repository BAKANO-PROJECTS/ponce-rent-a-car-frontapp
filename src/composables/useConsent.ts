import { computed, ref } from 'vue'

/**
 * Consentimiento de cookies (estado de módulo). Las necesarias siempre van;
 * analítica y marketing solo con el sí del visitante. Se guarda con versión:
 * si cambian las categorías, se vuelve a preguntar.
 */

export interface Consent {
  analytics: boolean
  marketing: boolean
}

const KEY = 'ponce_consent'
const VERSION = 2

type Listener = (consent: Consent) => void
const listeners: Listener[] = []

function read(): Consent | null {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || 'null')
    if (!raw || raw.v !== VERSION) return null
    return { analytics: Boolean(raw.analytics), marketing: Boolean(raw.marketing) }
  } catch {
    return null
  }
}

const consent = ref<Consent | null>(read())
/** Panel de preferencias abierto (desde el banner o desde el footer). */
const panelOpen = ref(false)

export const decided = computed(() => consent.value !== null)

export function setConsent(next: Consent) {
  consent.value = next
  try {
    localStorage.setItem(KEY, JSON.stringify({ v: VERSION, ...next, at: new Date().toISOString() }))
  } catch {
    /* modo privado: se aplica igual durante la visita */
  }
  for (const fn of listeners) fn(next)
}

/** Analítica se entera cuando el visitante decide, sin importar ni importar a nadie. */
export function onConsentChange(fn: Listener) {
  listeners.push(fn)
}

export function useConsent() {
  return {
    consent,
    decided,
    panelOpen,
    acceptAll: () => setConsent({ analytics: true, marketing: true }),
    rejectOptional: () => setConsent({ analytics: false, marketing: false }),
    save: (next: Consent) => setConsent(next),
    openPanel: () => (panelOpen.value = true),
    closePanel: () => (panelOpen.value = false),
  }
}
