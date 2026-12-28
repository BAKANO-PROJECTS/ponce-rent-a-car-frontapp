import APIBase from './httpBase'
import type {
  BillingInput,
  Category,
  CheckoutConfig,
  Coverage,
  Extra,
  Faq,
  Guide,
  Hotel,
  LeadCreated,
  LeadInput,
  PartnerInput,
  PaymentConfirmation,
  Promotion,
  PublicConfig,
  PublicReservation,
  Quote,
  QuoteInput,
  DriverInput,
  ReservationCreated,
  SeoPage,
  Attribution,
} from '@/types'
import type { PublicVehicle } from '@/types/contract'

/** Todo lo que el sitio público le pide al API. Sin sesión. */
class PublicService extends APIBase {
  async revokeConsent(
    subject: 'lead' | 'reservation',
    id: string,
    proof: string,
    body: Partial<Record<'analytics' | 'marketing', false>>,
  ) {
    const header = subject === 'lead' ? 'X-Lead-Consent' : 'X-Reservation-Token'
    await this.patch(
      `public/${subject}s/${encodeURIComponent(id)}/consent`,
      body,
      { 'Content-Type': 'application/json', [header]: proof },
    )
  }

  async config() {
    return (await this.get<PublicConfig>('public/config')).data
  }
  async geo() {
    return (await this.get<{ country: string }>('public/geo')).data
  }
  /** Con from/to (ISO) el API calcula availableUnits para ese rango. */
  async categories(range?: { from: string; to: string }) {
    const qs = range ? `?from=${encodeURIComponent(range.from)}&to=${encodeURIComponent(range.to)}` : ''
    return (await this.get<Category[]>(`public/categories${qs}`)).data
  }
  async category(slug: string) {
    return (await this.get<Category>(`public/categories/${slug}`)).data
  }
  /** Ficha pública de una unidad (/vehiculos/:categoria/:unidad). */
  async vehicle(slug: string) {
    return (await this.get<PublicVehicle>(`public/vehicles/${encodeURIComponent(slug)}`)).data
  }
  async coverages() {
    return (await this.get<Coverage[]>('public/coverages')).data
  }
  async extras() {
    return (await this.get<Extra[]>('public/extras')).data
  }
  async promotions() {
    return (await this.get<Promotion[]>('public/promotions')).data
  }
  async hotels() {
    return (await this.get<Hotel[]>('public/hotels')).data
  }
  async guides() {
    return (await this.get<Guide[]>('public/guides')).data
  }
  async guide(slug: string) {
    return (await this.get<Guide>(`public/guides/${slug}`)).data
  }
  async faqs(topic = '') {
    return (await this.get<Faq[]>(`public/faqs${topic ? `?topic=${topic}` : ''}`)).data
  }
  async seo(key: string) {
    return (await this.get<SeoPage>(`public/seo/${key}`)).data
  }

  async saveLead(input: LeadInput) {
    return (await this.post<LeadCreated>('public/leads', input)).data
  }
  async partner(input: PartnerInput) {
    // Hasta 5 fotos comprimidas: más lento que un formulario normal.
    return (await this.post<{ _id: string; code: string }>('public/partners', input, undefined, { timeout: 60000 })).data
  }
  async renaissance(input: { name: string; email: string; phone: string; language: 'es' | 'en' }) {
    return (await this.post<{ ok: true }>('public/renaissance', input)).data
  }

  async quote(input: QuoteInput) {
    return (await this.post<Quote>('public/quote', input)).data
  }
  async createReservation(
    input: QuoteInput & {
      driver: DriverInput
      billing: BillingInput
      language: 'es' | 'en'
      eventId: string
      leadId?: string | null
      attribution?: Partial<Attribution>
    },
  ) {
    const result = await this.post<ReservationCreated>('public/reservations', input)
    return { ...result.data, created: result.status === 201 }
  }
  async reservation(code: string, token: string) {
    return (await this.get<PublicReservation>(`public/reservations/${code}?t=${token}`)).data
  }
  /** El cliente corrige su correo o teléfono (E.164) desde el enlace seguro. */
  async updateContact(code: string, token: string, input: { email?: string; phone?: string }) {
    return (await this.patch<PublicReservation>(`public/reservations/${code}/contact?t=${token}`, input)).data
  }
  async uploadDocument(code: string, token: string, kind: 'license' | 'identity', dataUrl: string) {
    return (
      await this.post<{ documents: { license: boolean; identity: boolean }; status: string }>(
        `public/reservations/${code}/documents?t=${token}`,
        { kind, dataUrl },
        undefined,
        { timeout: 60000 },
      )
    ).data
  }
  async checkout(code: string, token: string, mode: 'deposit' | 'full') {
    return (await this.post<CheckoutConfig>(`public/reservations/${code}/checkout?t=${token}`, { mode })).data
  }
  async confirmPayment(id: string, clientTransactionId: string) {
    return (
      await this.post<PaymentConfirmation>('public/payments/confirm', { id, clientTransactionId }, undefined, {
        timeout: 30000,
      })
    ).data
  }
}

export const publicService = new PublicService()
