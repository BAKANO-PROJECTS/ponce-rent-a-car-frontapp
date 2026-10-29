<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from '@/i18n'
import { formatDate, money } from '@/utils/format'
import { useCatalogStore } from '@/stores/catalog'
import { booking, pickupAt, returnAt } from '@/composables/booking/useBookingState'

/**
 * Bloque transparente antes de pagar: vehículo, fechas, subtotal del alquiler,
 * IVA si aplica y lo que cubre la reserva hoy (total o el porcentaje).
 */
const props = defineProps<{ amountNow: number; mode: 'deposit' | 'full'; pct: number }>()
const { t, tx } = useI18n()
const catalog = useCatalogStore()

const res = computed(() => booking.reservation)
const category = computed(() => catalog.bySlug(booking.categorySlug))
const vehicle = computed(() => [tx(category.value?.name), booking.preferredUnit].filter(Boolean).join(' · '))
const days = computed(() => res.value?.pricing.days || 0)
const daysLabel = computed(() => (days.value === 1 ? t('booking.bar.oneDay') : t('booking.bar.days', { n: days.value })))
const dates = computed(() => {
  if (!pickupAt.value || !returnAt.value) return ''
  const f = (v: string) => formatDate(v, { day: 'numeric', month: 'short' })
  return `${f(pickupAt.value)} – ${f(returnAt.value)}`
})
const tax = computed(() => res.value?.pricing.lines.find((l) => l.key === 'tax')?.amount || 0)
const subtotal = computed(() => (res.value?.pricing.total || 0) - tax.value)
const nowLabel = computed(() =>
  props.mode === 'full'
    ? t('booking.payment.coversFull')
    : props.pct
      ? t('booking.payment.coversPct', { pct: props.pct })
      : t('booking.payment.coversDeposit'),
)
</script>

<template>
  <section v-if="res" class="psum">
    <h2 class="psum__title">{{ t('booking.payment.summaryTitle') }}</h2>
    <ul class="psum__rows">
      <li><i class="fa-solid fa-car-side"></i><span>{{ t('booking.payment.vehicle') }}</span><strong>{{ vehicle }}</strong></li>
      <li><i class="fa-regular fa-calendar"></i><span>{{ t('booking.payment.dates') }}</span><strong>{{ daysLabel }} · {{ dates }}</strong></li>
      <li><i class="fa-solid fa-receipt"></i><span>{{ t('booking.payment.subtotal') }}</span><strong class="psum__amount">{{ money(subtotal, true) }}</strong></li>
      <li v-if="tax"><i class="fa-solid fa-file-invoice-dollar"></i><span>{{ t('booking.payment.tax') }}</span><strong class="psum__amount">{{ money(tax, true) }}</strong></li>
      <li class="psum__now"><i class="fa-solid fa-thumbtack"></i><span>{{ nowLabel }}</span><strong class="psum__amount">{{ money(amountNow, true) }}</strong></li>
    </ul>
  </section>
</template>

<style scoped lang="scss">
.psum {
  @include flex(column, stretch, flex-start, 0.7rem);
  padding: 1rem 1.1rem;
  background: $surface;
  border: 1px solid $line;
  border-radius: $radius-lg;
  box-shadow: $shadow-sm;

  &__title {
    font-family: $font-principal;
    font-size: $text-sm;
    font-weight: 800;
    letter-spacing: 0;
    color: $ink;
  }

  &__rows {
    list-style: none;
    @include flex(column, stretch, flex-start, 0.5rem);

    li {
      @include flex(row, baseline, flex-start, 0.55rem);
      font-size: $text-sm;
      color: $ink-soft;

      i {
        width: 16px;
        text-align: center;
        color: $blue;
      }

      // La etiqueta puede partirse en dos líneas; el monto nunca. Antes la
      // etiqueta no cedía y en Android el monto quedaba de una letra por línea.
      span {
        flex: 0 1 auto;
        min-width: 0;
      }

      strong {
        flex: 1 1 auto;
        text-align: right;
        color: $ink;
        font-variant-numeric: tabular-nums;
        overflow-wrap: anywhere;
      }

      .psum__amount {
        flex: 0 0 auto;
        margin-left: auto;
        white-space: nowrap;
        overflow-wrap: normal;
      }
    }
  }

  &__now {
    margin-top: 0.3rem;
    padding: 0.6rem 0.7rem;
    border-radius: $radius-sm;
    background: $accent-soft;

    i {
      color: darken($accent-deep, 12%) !important;
    }

    strong {
      font-family: $font-display;
      font-size: $text-lg;
    }
  }
}
</style>
