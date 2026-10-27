<script setup lang="ts">
import { computed, ref, watchEffect } from 'vue'
import { useI18n } from '@/i18n'
import { whatsappLink } from '@/config/site'
import { useCatalogStore } from '@/stores/catalog'
import { track } from '@/composables/useAnalytics'
import { booking } from '@/composables/booking/useBookingState'
import PaymentSummaryCard from './PaymentSummaryCard.vue'
import PaymentOptions from './PaymentOptions.vue'
import PaymentNotIncluded from './PaymentNotIncluded.vue'
import PayphoneBox from './PayphoneBox.vue'

/**
 * Paso 10: resumen transparente, dos opciones con PayPhone (total o el
 * porcentaje para asegurar) y la alternativa por WhatsApp. Sin Payphone
 * configurado se ofrece terminar por WhatsApp con el código: nunca un error sin salida.
 */
const { t } = useI18n()
const catalog = useCatalogStore()

const res = computed(() => booking.reservation)
const enabled = computed(() => Boolean(catalog.config?.payphoneEnabled))
const deposit = computed(() => res.value?.pricing.deposit || 0)
const total = computed(() => res.value?.pricing.total || 0)
const canDeposit = computed(
  () => catalog.config?.booking.depositMode !== 'none' && deposit.value > 0 && deposit.value < total.value,
)
/** Porcentaje que se muestra: el configurado o, con monto fijo, el que resulte del total. */
const pct = computed(() => {
  const b = catalog.config?.booking
  if (b?.depositMode === 'percent') return b.depositValue
  return total.value ? Math.round((deposit.value / total.value) * 100) : 0
})
const balance = computed(() => total.value - deposit.value)
const amount = computed(() => (booking.payMode === 'deposit' && canDeposit.value ? deposit.value : total.value))
const paying = ref(false)

watchEffect(() => {
  if (!canDeposit.value && booking.payMode === 'deposit') booking.payMode = 'full'
})

const waLink = computed(() => whatsappLink(t('booking.payment.whatsappMsg', { code: res.value?.code || '' })))

function pay(mode: 'deposit' | 'full') {
  booking.payMode = mode
  paying.value = true
}

function onWhatsapp() {
  track('whatsapp_open', { source: 'booking_payment', reservation: res.value?.code })
}
</script>

<template>
  <div v-if="res" class="pay">
    <PaymentSummaryCard :amount-now="amount" :mode="booking.payMode" :pct="pct" />

    <Transition name="rise" mode="out-in">
      <div v-if="!enabled" key="soon" class="pay__soon">
        <span class="pay__soon-icon"><i class="fa-solid fa-credit-card"></i></span>
        <h2>{{ t('booking.payment.soonTitle') }}</h2>
        <p>{{ t('booking.payment.soonBody', { code: res.code }) }}</p>
        <a :href="waLink" target="_blank" rel="noopener" class="btn btn--whatsapp btn--lg btn--block" @click="onWhatsapp">
          <i class="fa-brands fa-whatsapp"></i>{{ t('booking.payment.soonCta') }}
        </a>
      </div>

      <PayphoneBox
        v-else-if="paying"
        key="box"
        :code="res.code"
        :token="res.token"
        :mode="booking.payMode"
        :amount="amount"
        @cancel="paying = false"
      />

      <PaymentOptions
        v-else
        key="options"
        :total="total"
        :deposit="deposit"
        :balance="balance"
        :pct="pct"
        :can-deposit="canDeposit"
        :wa-link="waLink"
        @pay="pay"
        @whatsapp="onWhatsapp"
      />
    </Transition>

    <p class="pay__secure">
      <span><i class="fa-solid fa-shield-halved"></i>{{ t('booking.payment.secure') }}</span>
      <span class="pay__logos" aria-hidden="true">
        <i class="fa-brands fa-cc-visa"></i><i class="fa-brands fa-cc-mastercard"></i>
      </span>
    </p>

    <PaymentNotIncluded />
  </div>
</template>

<style scoped lang="scss">
.pay {
  @include flex(column, stretch, flex-start, 1.25rem);

  &__soon {
    @include flex(column, center, flex-start, 0.75rem);
    text-align: center;
    padding: 1.6rem 1.25rem;
    border-radius: $radius-lg;
    background: $surface;
    border: 1.5px dashed $line-strong;

    h2 {
      font-size: $text-xl;
    }

    p {
      font-size: $text-sm;
      color: $ink-soft;
    }
  }

  &__soon-icon {
    @include flex(row, center, center);
    width: 54px;
    height: 54px;
    border-radius: 50%;
    background: $blue-soft;
    color: $blue;
    font-size: 1.3rem;
  }

  &__secure {
    @include flex(row, center, space-between, 0.6rem);
    font-size: $text-xs;
    font-weight: 600;
    color: $ink-muted;

    i {
      margin-right: 0.35rem;
      color: $success;
    }
  }

  &__logos {
    @include flex(row, center, flex-end, 0.4rem);
    font-size: 1.6rem;
    color: $navy;

    i {
      margin: 0;
      color: inherit;
    }
  }
}
</style>
