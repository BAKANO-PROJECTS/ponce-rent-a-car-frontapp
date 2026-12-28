import { ref } from 'vue'
import { publicService } from '@/services/public.service'
import {
  categories, listenForConsentChanges, onConsentChange, useConsent, withdrawalStamp,
  type ConsentCategory, type WithdrawalStamp,
} from './useConsent'

type Subject = 'lead' | 'reservation'
type Withdrawal = Partial<Record<ConsentCategory, false>>
interface Target {
  subject: Subject
  id: string
  proof: string
  stamp: WithdrawalStamp
  pending: Withdrawal
  acknowledged: Withdrawal
}

const KEY = 'ponce_consent_targets_v1'
function restoreTargets() {
  const restored = new Map<string, Target>()
  try {
    const saved = JSON.parse(sessionStorage.getItem(KEY) ?? '[]') as Target[]
    for (const item of saved) {
      if (!['reservation', 'lead'].includes(item.subject) || !item.id || !item.proof || !item.stamp) continue
      const target = { ...item, pending: {}, acknowledged: {} } as Target
      for (const category of categories) {
        if (item.pending?.[category] === false) target.pending[category] = false
        if (item.acknowledged?.[category] === false) target.acknowledged[category] = false
      }
      restored.set(`${item.subject}:${item.id}`, target)
    }
  } catch {
    // Sesión no disponible o dañada.
  }
  return restored
}

const targets = restoreTargets()
const sending = new Set<string>()
const pending = ref(false)
const failed = ref(false)

function persist() {
  // Las autorizaciones de alcance limitado solo viven en esta pestaña, igual que la reserva.
  try {
    sessionStorage.setItem(KEY, JSON.stringify([...targets.values()]))
  } catch {
    // En modo privado se mantiene el estado en memoria.
  }
}

function updateStatus() {
  pending.value = [...targets.values()].some((target) => Object.keys(target.pending).length > 0)
  if (!pending.value) failed.value = false
}

async function flush(key: string, target: Target) {
  if (sending.has(key) || !Object.keys(target.pending).length) return
  sending.add(key)
  try {
    while (Object.keys(target.pending).length) {
      const batch = { ...target.pending }
      await publicService.revokeConsent(target.subject, target.id, target.proof, batch)
      for (const category of categories) {
        if (batch[category] === false) {
          target.acknowledged[category] = false
          delete target.pending[category]
        }
      }
      persist()
    }
  } catch {
    failed.value = true
  } finally {
    sending.delete(key)
    updateStatus()
  }
}

function sync() {
  const current = withdrawalStamp()
  const consent = useConsent().consent.value
  for (const target of targets.values()) {
    for (const category of categories) {
      if (
        target.acknowledged[category] !== false &&
        (consent?.[category] === false || current[category] !== target.stamp[category])
      )
        target.pending[category] = false
    }
    target.stamp = current
  }
  persist()
  updateStatus()
  for (const [key, target] of targets) void flush(key, target)
}

/** La marca se toma antes del POST para detectar una retirada aunque la respuesta llegue tarde. */
export function rememberConsentTarget(
  subject: Subject,
  id: string,
  proof: string,
  stamp: WithdrawalStamp = withdrawalStamp(),
) {
  if (!id || !proof) return
  const key = `${subject}:${id}`
  const previous = targets.get(key)
  if (!previous) targets.set(key, { subject, id, proof, stamp, pending: {}, acknowledged: {} })
  else previous.proof = proof
  sync()
}

export function startConsentSync() {
  listenForConsentChanges()
  onConsentChange(sync)
  window.addEventListener('online', sync)
  sync()
}

export function useConsentSync() {
  return { pending, failed, retry: sync }
}
