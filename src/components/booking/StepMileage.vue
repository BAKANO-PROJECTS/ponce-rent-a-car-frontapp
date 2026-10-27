<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from '@/i18n'
import { money } from '@/utils/format'
import { useCatalogStore } from '@/stores/catalog'
import { track } from '@/composables/useAnalytics'
import OptionCard from '@/components/ui/OptionCard.vue'
import { booking, localDays } from '@/composables/booking/useBookingState'
import { quote } from '@/composables/booking/useQuote'
import type { MileageOption, MileageRules } from '@/types'

/**
 * Paso 3: kilometraje. Ilimitado viene incluido (o con su precio si la
 * categoría lo cobra); limitado es la opción para ahorrar, con la cuenta
 * hecha con los días reales de esta renta. Reglas por categoría si las tiene.
 */
const { t } = useI18n()
const catalog = useCatalogStore()

const FALLBACK: MileageRules = { limitedKmPerDay: 150, extraKmPrice: 25, unlimitedPricePerDay: 0, limitedDiscountPerDay: 0 }
const m = computed<MileageRules>(() => {
  const own = catalog.bySlug(booking.categorySlug)?.mileage
  const general = catalog.config?.booking.mileage
  return { ...FALLBACK, ...(general || {}), ...(own || {}) }
})
const days = computed(() => quote.value?.days || localDays.value || 1)
const includedKm = computed(() => m.value.limitedKmPerDay * days.value)
const extraPrice = computed(() => money(m.value.extraKmPrice, true))
const saving = computed(() => m.value.limitedDiscountPerDay * days.value)
const daysLabel = computed(() => (days.value === 1 ? t('booking.bar.oneDay') : t('booking.bar.days', { n: days.value })))

const unlimitedPrice = computed(() =>
  m.value.unlimitedPricePerDay
    ? t('booking.mileage.unlimitedPrice', { price: money(m.value.unlimitedPricePerDay) })
    : t('booking.mileage.included'),
)
const limitedPrice = computed(() =>
  m.value.limitedDiscountPerDay
    ? t('booking.mileage.limitedSave', { price: money(m.value.limitedDiscountPerDay) })
    : t('booking.mileage.included'),
)

function choose(value: MileageOption) {
  booking.mileage = value
  track('mileage_select', { mileage: value })
}
</script>

<template>
  <div class="mileage" role="radiogroup">
    <OptionCard
      icon="fa-solid fa-infinity"
      :title="t('booking.mileage.unlimitedTitle')"
      :subtitle="t('booking.mileage.unlimitedSub')"
      :badge="m.unlimitedPricePerDay ? '' : t('booking.mileage.recommended')"
      :price="unlimitedPrice"
      :selected="booking.mileage === 'unlimited'"
      @select="choose('unlimited')"
    />
    <OptionCard
      icon="fa-solid fa-gauge"
      :title="t('booking.mileage.limitedTitle')"
      :subtitle="t('booking.mileage.limitedSub', { km: m.limitedKmPerDay, price: extraPrice })"
      :price="limitedPrice"
      :selected="booking.mileage === 'limited'"
      @select="choose('limited')"
    />
    <Transition name="rise">
      <p v-if="booking.mileage === 'limited'" class="mileage__how">
        <i class="fa-solid fa-calculator"></i>
        <span>
          {{ t('booking.mileage.how', { km: m.limitedKmPerDay, days: daysLabel, total: includedKm, price: extraPrice }) }}
          <strong v-if="saving">{{ t('booking.mileage.savingTotal', { amount: money(saving) }) }}</strong>
        </span>
      </p>
    </Transition>
  </div>
</template>

<style scoped lang="scss">
.mileage {
  @include flex(column, stretch, flex-start, 0.75rem);

  &__how {
    @include flex(row, flex-start, flex-start, 0.65rem);
    padding: 0.85rem 1rem;
    border-radius: $radius-md;
    background: $blue-soft;
    color: $blue-deep;
    font-size: $text-sm;
    line-height: 1.5;

    i {
      margin-top: 0.2rem;
    }

    strong {
      display: block;
      margin-top: 0.3rem;
      color: $success;
    }
  }
}
</style>
