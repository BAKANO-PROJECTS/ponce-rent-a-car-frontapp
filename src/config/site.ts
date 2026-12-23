import { chatMessage } from '@/composables/campaign'
import { site } from './brand'

export { site }

export function whatsappLink(message = '', number: string = site.whatsapp): string {
  message = chatMessage(message)
  const text = message ? `?text=${encodeURIComponent(message)}` : ''
  return `https://wa.me/${number}${text}`
}

export const phoneLink = `tel:${site.phone}`
