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

export type ConsentCategory = keyof Consent
export const categories: ConsentCategory[] = ['analytics', 'marketing']
export type WithdrawalStamp = Record<ConsentCategory, string>
type Listener = (consent: Consent) => void
const listeners: Listener[] = []

function read() {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || 'null')
    if (!raw || raw.v !== VERSION) return null
    return {
      consent: { analytics: raw.analytics === true, marketing: raw.marketing === true },
      withdrawals: {
        analytics: typeof raw.withdrawals?.analytics === 'string' ? raw.withdrawals.analytics : '',
        marketing: typeof raw.withdrawals?.marketing === 'string' ? raw.withdrawals.marketing : '',
      },
    }
  } catch {
    return null
  }
}

const initial = read()
const consent = ref<Consent | null>(initial?.consent ?? null)
let withdrawals: WithdrawalStamp = initial?.withdrawals ?? { analytics: '', marketing: '' }

/** Una nueva aceptación no borra la retirada que ocurrió durante una solicitud. */
export function withdrawalStamp(): WithdrawalStamp {
  return { ...withdrawals }
}

/** Panel de preferencias abierto (desde el banner o desde el footer). */
const panelOpen = ref(false)

export const decided = computed(() => consent.value !== null)

export function setConsent(next: Consent) {
  const previous = read()
  if (previous) withdrawals = previous.withdrawals
  for (const key of categories) {
    if (!next[key] && (consent.value?.[key] || previous?.consent[key] || !consent.value))
      withdrawals[key] = crypto.randomUUID()
  }
  consent.value = next
  try {
    localStorage.setItem(KEY, JSON.stringify({ v: VERSION, ...next, withdrawals, at: new Date().toISOString() }))
  } catch {
    /* modo privado: se aplica igual durante la visita */
  }
  for (const fn of listeners) fn(next)
}

export function refreshConsent() {
  const stored = read()
  if (!stored) return
  if (
    stored.consent.analytics === consent.value?.analytics &&
    stored.consent.marketing === consent.value?.marketing &&
    categories.every((key) => stored.withdrawals[key] === withdrawals[key])
  ) return
  withdrawals = stored.withdrawals
  consent.value = stored.consent
  for (const fn of listeners) fn(stored.consent)
}

export function listenForConsentChanges() {
  window.addEventListener('storage', (event) => {
    if (event.key === KEY) refreshConsent()
  })
  window.addEventListener('pageshow', refreshConsent)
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
