<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from '@/i18n'
import { booking } from '@/composables/booking/useBookingState'
import { fieldError, touched } from '@/composables/booking/useDriverForm'
import type { BillingType } from '@/types'

/**
 * Datos de facturación. Consumidor final mantiene el precio del paso 1
 * (factura simplificada); factura con datos despliega RUC/cédula y dirección
 * y suma el IVA 15% en vivo.
 */
const { t } = useI18n()
const b = booking.billing
const isInvoice = computed(() => b.type === 'invoice')
const blur = (name: string) => (touched[name] = true)

const options: { type: BillingType; icon: string }[] = [
  { type: 'final', icon: 'fa-solid fa-receipt' },
  { type: 'invoice', icon: 'fa-solid fa-file-invoice-dollar' },
]
</script>

<template>
  <fieldset class="billing">
    <legend class="billing__title"><i class="fa-solid fa-file-invoice"></i>{{ t('booking.billing.title') }}</legend>

    <div class="billing__options" role="radiogroup" :aria-label="t('booking.billing.title')">
      <label v-for="o in options" :key="o.type" class="billing__opt" :class="{ 'billing__opt--on': b.type === o.type }">
        <input v-model="b.type" type="radio" name="billing-type" :value="o.type" class="billing__radio" />
        <span class="billing__dot" aria-hidden="true"></span>
        <span class="billing__text">
          <strong><i :class="o.icon"></i>{{ t(`booking.billing.${o.type}.title`) }}</strong>
          <small>{{ t(`booking.billing.${o.type}.note`) }}</small>
        </span>
      </label>
    </div>

    <Transition name="rise">
      <div v-if="isInvoice" class="billing__fields">
        <div class="field" :class="{ 'field--err': fieldError('billingName') }">
          <label for="bill-name">{{ t('booking.billing.name') }}</label>
          <input id="bill-name" v-model="b.name" type="text" autocomplete="organization" autocapitalize="words"
            :placeholder="t('booking.billing.namePh')" :aria-invalid="!!fieldError('billingName')" @blur="blur('billingName')" />
          <p v-if="fieldError('billingName')" class="field__err">{{ fieldError('billingName') }}</p>
        </div>
        <div class="field" :class="{ 'field--err': fieldError('billingId') }">
          <label for="bill-id">{{ t('booking.billing.id') }}</label>
          <input id="bill-id" v-model="b.idNumber" type="text" inputmode="numeric" maxlength="20" autocomplete="off"
            autocapitalize="characters" spellcheck="false" :aria-invalid="!!fieldError('billingId')" @blur="blur('billingId')" />
          <p v-if="fieldError('billingId')" class="field__err">{{ fieldError('billingId') }}</p>
        </div>
        <div class="field">
          <label for="bill-address">{{ t('booking.billing.address') }}</label>
          <input id="bill-address" v-model="b.address" type="text" autocomplete="street-address" maxlength="160"
            :placeholder="t('booking.billing.addressPh')" />
        </div>
      </div>
    </Transition>
  </fieldset>
</template>

<style scoped lang="scss">
.billing {
  @include flex(column, stretch, flex-start, 0.9rem);
  border: 0;
  padding: 1.1rem 0 0;
  margin: 0;
  border-top: 1px solid $line;

  &__title {
    @include flex(row, center, flex-start, 0.5rem);
    font-weight: 700;
    font-size: $text-sm;
    color: $ink;
    padding: 0;
    margin-bottom: 0.9rem;

    i {
      color: $accent;
    }
  }

  &__options {
    @include flex(column, stretch, flex-start, 0.6rem);
  }

  &__opt {
    position: relative;
    @include flex(row, flex-start, flex-start, 0.75rem);
    padding: 0.85rem 0.95rem;
    border: 1.5px solid $line;
    border-radius: $radius-md;
    background: $surface;
    cursor: pointer;
    transition:
      border-color 0.2s ease,
      box-shadow 0.25s ease;

    &--on {
      border-color: $blue;
      box-shadow: 0 0 0 3px rgba($blue, 0.14);
    }
  }

  &__radio {
    position: absolute;
    opacity: 0;
    width: 1px;
    height: 1px;
    min-height: 0;
  }

  &__dot {
    flex: 0 0 22px;
    height: 22px;
    margin-top: 0.1rem;
    border-radius: 50%;
    border: 2px solid $line-strong;
    background: $surface;
    transition:
      border-color 0.2s ease,
      box-shadow 0.2s ease;
  }

  &__radio:checked + &__dot {
    border-color: $blue;
    box-shadow: inset 0 0 0 5px $blue;
  }

  &__radio:focus-visible + &__dot {
    outline: 2px solid $blue;
    outline-offset: 2px;
  }

  &__text {
    @include flex(column, flex-start, flex-start, 0.25rem);
    min-width: 0;

    strong {
      font-size: $text-sm;
      color: $ink;

      i {
        margin-right: 0.4rem;
        color: $blue;
      }
    }

    small {
      font-size: $text-xs;
      line-height: 1.45;
      color: $ink-soft;
    }
  }

  &__fields {
    @include flex(column, stretch, flex-start, 1rem);
    padding: 0.9rem;
    border-radius: $radius-md;
    background: $paper;
    border: 1px solid $line;
  }
}

.field {
  label {
    display: block;
    font-size: 0.82rem;
    font-weight: 600;
    color: $ink-soft;
    margin-bottom: 0.4rem;
  }

  &--err input {
    border-color: $danger;
  }

  &__err {
    margin-top: 0.35rem;
    font-size: $text-xs;
    font-weight: 600;
    color: $danger;
  }
}
</style>
