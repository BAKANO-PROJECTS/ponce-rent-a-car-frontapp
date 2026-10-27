<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from '@/i18n'
import { money } from '@/utils/format'
import { useCatalogStore } from '@/stores/catalog'
import OptionCard from '@/components/ui/OptionCard.vue'
import { booking, needsAddress } from '@/composables/booking/useBookingState'
import type { LocationCode, LocationOption } from '@/types'

/**
 * Lugar de entrega y devolución. "¿Mismo lugar u otro?" se pregunta a
 * propósito, sin preselección: antes pasaba desapercibido. Otra dirección sin
 * tarifa cargada se cotiza aparte al coordinar la entrega.
 */
const { t, tx } = useI18n()
const catalog = useCatalogStore()

const ICONS: Record<LocationCode, string> = {
  airport: 'fa-solid fa-plane-arrival',
  office: 'fa-solid fa-building',
  hotel: 'fa-solid fa-hotel',
  other: 'fa-solid fa-location-dot',
}

const fallback: LocationOption[] = (['airport', 'office', 'hotel', 'other'] as LocationCode[]).map((code) => ({
  code,
  label: { es: '', en: '' },
  fee: 0,
}))
const locations = computed(() => catalog.config?.booking.locations?.length ? catalog.config.booking.locations : fallback)
const label = (l: LocationOption) => tx(l.label) || t(`common.locations.${l.code}`)
const isPending = (l: LocationOption) => (l.code === 'other' || l.code === 'hotel') && !l.fee
const fee = (l: LocationOption) =>
  l.fee ? t('booking.dates.fee', { fee: money(l.fee) }) : isPending(l) ? t('booking.dates.toQuote') : ''
const pendingChosen = computed(() => {
  const codes = [booking.pickupLocation, booking.sameReturn === false ? booking.returnLocation : '']
  return locations.value.some((l) => codes.includes(l.code) && isPending(l))
})
</script>

<template>
  <div class="place">
    <h2 class="place__q">{{ t('booking.dates.placeQ') }}</h2>
    <div class="place__list" role="radiogroup">
      <OptionCard
        v-for="l in locations"
        :key="l.code"
        compact
        :icon="ICONS[l.code]"
        :title="label(l)"
        :price="fee(l)"
        :selected="booking.pickupLocation === l.code"
        @select="booking.pickupLocation = l.code"
      />
    </div>

    <Transition name="rise">
      <div v-if="needsAddress" class="place__address">
        <label for="pickup-address">{{ t('booking.dates.address') }}</label>
        <input
          id="pickup-address"
          v-model="booking.pickupAddress"
          type="text"
          autocomplete="street-address"
          maxlength="160"
          :placeholder="t('booking.dates.addressPh')"
        />
        <p class="place__hint">{{ t('booking.dates.addressHint') }}</p>
      </div>
    </Transition>

    <h3 class="place__q place__q--sm">{{ t('booking.dates.returnQ') }}</h3>
    <div class="place__list" role="radiogroup" :aria-label="t('booking.dates.returnQ')">
      <OptionCard
        compact
        icon="fa-solid fa-rotate-left"
        :title="t('booking.dates.sameReturn')"
        :subtitle="t('booking.dates.sameReturnSub')"
        :selected="booking.sameReturn === true"
        @select="booking.sameReturn = true"
      />
      <OptionCard
        compact
        icon="fa-solid fa-flag-checkered"
        :title="t('booking.dates.otherReturn')"
        :subtitle="t('booking.dates.otherReturnSub')"
        :selected="booking.sameReturn === false"
        @select="booking.sameReturn = false"
      />
    </div>

    <Transition name="rise">
      <div v-if="booking.sameReturn === false" class="place__return">
        <h3 class="place__q place__q--sm">{{ t('booking.dates.returnPlace') }}</h3>
        <div class="place__list" role="radiogroup">
          <OptionCard
            v-for="l in locations"
            :key="l.code"
            compact
            :icon="ICONS[l.code]"
            :title="label(l)"
            :price="fee(l)"
            :selected="booking.returnLocation === l.code"
            @select="booking.returnLocation = l.code"
          />
        </div>
      </div>
    </Transition>

    <Transition name="rise">
      <p v-if="pendingChosen" class="place__pending">
        <i class="fa-solid fa-circle-info"></i>{{ t('booking.dates.pendingNote') }}
      </p>
    </Transition>
  </div>
</template>

<style scoped lang="scss">
.place {
  @include flex(column, stretch, flex-start, 0.9rem);

  &__q {
    font-size: $text-lg;
    font-stretch: 105%;

    &--sm {
      font-size: $text-base;
      margin-top: 0.4rem;
    }
  }

  &__list {
    @include flex-cards(240px, 0.6rem);
  }

  &__hint {
    margin-top: 0.35rem;
    font-size: $text-xs;
    color: $ink-muted;
  }

  &__return {
    @include flex(column, stretch, flex-start, 0.75rem);
  }

  &__pending {
    @include flex(row, flex-start, flex-start, 0.5rem);
    padding: 0.75rem 0.9rem;
    border-radius: $radius-md;
    background: $accent-soft;
    font-size: $text-sm;
    color: $ink-soft;

    i {
      margin-top: 0.15rem;
      color: darken($accent-deep, 12%);
    }
  }
}
</style>
