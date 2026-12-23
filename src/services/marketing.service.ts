import APIBase from './httpBase'

export interface Metrics {
  visitors: number
  availability: number
  leads: number
  requests: number
  confirmed: number
  paid: number
  revenue: number
  spend: number | null
  spendDays: number
  cpa: number | null
  roas: number | null
  availabilityRate: number | null
  requestRate: number | null
  confirmationRate: number | null
  paymentRate: number | null
}

export interface Campaign {
  source: string
  campaign: string
}

export interface Spend extends Campaign {
  day: string
  amount: number
  revision: number
}

export interface Report {
  from: string
  to: string
  totals: Metrics
  rows: (Metrics & Campaign)[]
  bySource: (Metrics & { source: string })[]
  expenses: Spend[]
}

class MarketingService extends APIBase {
  async report(from: string, to: string) {
    const { data } = await this.get<Report>('admin/marketing', undefined, { params: { from, to } })
    return data
  }

  async saveSpend(input: Spend) {
    const { data } = await this.post<Spend>('admin/marketing/spend', input)
    return data
  }
}

export const marketingService = new MarketingService()

function dollars(cents: number | null) {
  return cents === null ? '' : (cents / 100).toFixed(2)
}

// Solo columnas agregadas. No se exportan identificadores de sesión ni historial de gasto.
export function exportReport(report: Report) {
  const rows = [
    [
      'desde_EC',
      'hasta_EC',
      'fuente',
      'campana',
      'visitantes',
      'consultaron_disponibilidad',
      'leads',
      'solicitudes',
      'confirmadas',
      'pagadas_completas',
      'ingresos_USD',
      'gasto_USD',
      'dias_con_gasto_registrado',
      'CPA_USD',
      'ROAS',
      'consulta_pct',
      'solicitud_tras_consulta_pct',
      'confirmacion_pct',
      'pago_pct',
    ],
    ...report.rows.map((r) => [
      report.from,
      report.to,
      r.source,
      r.campaign,
      r.visitors,
      r.availability,
      r.leads,
      r.requests,
      r.confirmed,
      r.paid,
      dollars(r.revenue),
      dollars(r.spend),
      r.spendDays,
      dollars(r.cpa),
      r.roas,
      r.availabilityRate,
      r.requestRate,
      r.confirmationRate,
      r.paymentRate,
    ]),
  ]
  const csv = rows
    .map((r) =>
      r
        .map((value) => {
          const s = String(value ?? '')
            .replace(/^[\s=+\-@]+/, '')
            .replaceAll('"', '""')
          return '"' + s + '"'
        })
        .join(','),
    )
    .join('\r\n')
  const url = URL.createObjectURL(new Blob(['\uFEFF', csv], { type: 'text/csv;charset=utf-8' }))
  const a = document.createElement('a')
  a.href = url
  a.download = 'ponce-campanas-' + report.from + '-' + report.to + '.csv'
  a.click()
  setTimeout(() => URL.revokeObjectURL(url), 30000)
}
