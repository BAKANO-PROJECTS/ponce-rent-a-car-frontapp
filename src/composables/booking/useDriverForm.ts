import { computed, reactive, ref } from 'vue'
import { t } from '@/i18n'
import { booking } from './useBookingState'
import { isE164 } from '@/utils/phone'

/**
 * Validación en línea del cliente y de su facturación. Los errores aparecen
 * al salir de cada campo (no mientras se escribe) o todos juntos si se
 * intenta continuar. Documento y licencia ya no se piden: el equipo los
 * revisa en las fotos antes de aprobar.
 */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
/** RUC (13 dígitos), cédula (10) o pasaporte: entre 5 y 20 letras o números. */
const ID_RE = /^[A-Z0-9-]{5,20}$/

/** Cédula ecuatoriana: provincia 01–24 (o 30), tercer dígito < 6 y dígito verificador módulo 10. */
export function isValidCedula(value: string): boolean {
  if (!/^\d{10}$/.test(value)) return false
  const province = Number(value.slice(0, 2))
  if (!((province >= 1 && province <= 24) || province === 30)) return false
  if (Number(value[2]) >= 6) return false
  let sum = 0
  for (let i = 0; i < 9; i++) {
    let n = Number(value[i]) * (i % 2 === 0 ? 2 : 1)
    if (n > 9) n -= 9
    sum += n
  }
  const check = (10 - (sum % 10)) % 10
  return check === Number(value[9])
}

/** Mismo criterio que el backend: sin espacios ni puntos, en mayúsculas. */
export function cleanId(value: string): string {
  return value.replace(/[\s.]/g, '').toUpperCase()
}

export const touched = reactive<Record<string, boolean>>({})
export const submitted = ref(false)

export const driverErrors = computed(() => {
  const d = booking.driver
  const e: Record<string, string> = {}
  if (d.name.trim().split(/\s+/).filter(Boolean).length < 2) e.name = t('booking.driver.errors.name')
  if (!EMAIL_RE.test(d.email.trim())) e.email = t('common.errors.email')
  if (!isE164(d.phone)) e.phone = t('common.errors.phone')
  if (!d.country) e.country = t('common.errors.required')
  const b = booking.billing
  if (b.type === 'invoice') {
    if (b.name.trim().length < 3) e.billingName = t('booking.billing.errors.name')
    const id = cleanId(b.idNumber)
    if (!ID_RE.test(id)) e.billingId = t('booking.billing.errors.id')
    // Una cédula de 10 dígitos se valida como tal; el RUC (13) y el pasaporte solo por forma.
    else if (/^\d{10}$/.test(id) && !isValidCedula(id)) e.billingId = t('booking.billing.errors.cedula')
  }
  return e
})

export const driverValid = computed(() => Object.keys(driverErrors.value).length === 0)

export function fieldError(name: string): string {
  return touched[name] || submitted.value ? driverErrors.value[name] || '' : ''
}
