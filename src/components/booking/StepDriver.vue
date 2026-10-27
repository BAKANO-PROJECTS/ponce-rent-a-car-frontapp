<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from '@/i18n'
import { booking } from '@/composables/booking/useBookingState'
import { fieldError, touched } from '@/composables/booking/useDriverForm'
import { countryOptions } from '@/composables/booking/countries'
import PhoneInput from '@/components/ui/PhoneInput.vue'
import BillingFields from './BillingFields.vue'
import { noUnits } from '@/composables/booking/useBookingFlow'

/**
 * Paso 6: solo lo necesario para apartar (nombre, celular, país, correo) y la
 * facturación. Cédula y licencia van en fotos en el paso siguiente: el equipo
 * las revisa antes de aprobar, así el cliente no digita datos dos veces.
 */
const emit = defineEmits<{ goto: [step: number] }>()
const { t, locale } = useI18n()
const d = booking.driver

const countries = computed(() => countryOptions(locale.value))
const blur = (name: string) => (touched[name] = true)
</script>

<template>
  <form class="driver" novalidate @submit.prevent>
    <Transition name="rise">
      <div v-if="noUnits" class="driver__alert" role="alert">
        <i class="fa-solid fa-car-burst"></i>
        <div>
          <strong>{{ t('booking.driver.noUnitsTitle') }}</strong>
          <p>{{ t('booking.driver.noUnitsBody') }}</p>
          <button type="button" class="btn btn--dark btn--sm" @click="emit('goto', 2)">
            {{ t('booking.driver.noUnitsCta') }}
          </button>
        </div>
      </div>
    </Transition>

    <div class="field" :class="{ 'field--err': fieldError('name') }">
      <label for="drv-name">{{ t('booking.driver.name') }}</label>
      <input id="drv-name" v-model="d.name" type="text" autocomplete="name" autocapitalize="words"
        :placeholder="t('booking.driver.namePh')" :aria-invalid="!!fieldError('name')" @blur="blur('name')" />
      <p v-if="fieldError('name')" class="field__err">{{ fieldError('name') }}</p>
    </div>

    <div class="field" :class="{ 'field--err': fieldError('phone') }">
      <PhoneInput id="drv-phone" v-model="d.phone" :label="t('booking.driver.phone')" :invalid="!!fieldError('phone')"
        @blur="blur('phone')" />
    </div>

    <div class="field" :class="{ 'field--err': fieldError('country') }">
      <label for="drv-country">{{ t('booking.driver.country') }}</label>
      <div class="field__select">
        <select id="drv-country" v-model="d.country" autocomplete="country" @blur="blur('country')">
          <optgroup :label="t('booking.driver.frequent')">
            <option v-for="c in countries.frequent" :key="`f-${c.code}`" :value="c.code">{{ c.name }}</option>
          </optgroup>
          <optgroup :label="t('booking.driver.others')">
            <option v-for="c in countries.rest" :key="c.code" :value="c.code">{{ c.name }}</option>
          </optgroup>
        </select>
        <i class="fa-solid fa-chevron-down" aria-hidden="true"></i>
      </div>
    </div>

    <div class="field" :class="{ 'field--err': fieldError('email') }">
      <label for="drv-email">{{ t('booking.driver.email') }}</label>
      <input id="drv-email" v-model="d.email" type="email" inputmode="email" autocomplete="email" autocapitalize="off"
        spellcheck="false" :aria-invalid="!!fieldError('email')" @blur="blur('email')" />
      <p v-if="fieldError('email')" class="field__err">{{ fieldError('email') }}</p>
      <p v-else class="field__hint">{{ t('booking.driver.emailHint') }}</p>
    </div>

    <p class="driver__docs"><i class="fa-solid fa-camera"></i>{{ t('booking.driver.docsLater') }}</p>

    <BillingFields />

    <p class="driver__privacy"><i class="fa-solid fa-lock"></i>{{ t('booking.driver.privacy') }}</p>
  </form>
</template>

<style scoped lang="scss">
.driver {
  @include flex(column, stretch, flex-start, 1.1rem);

  &__alert {
    @include flex(row, flex-start, flex-start, 0.8rem);
    padding: 1rem;
    border-radius: $radius-md;
    background: $danger-bg;
    color: $ink;

    > i {
      color: $danger;
      font-size: 1.3rem;
      margin-top: 0.15rem;
    }

    p {
      font-size: $text-sm;
      color: $ink-soft;
      margin: 0.2rem 0 0.7rem;
    }
  }

  &__docs {
    @include flex(row, flex-start, flex-start, 0.5rem);
    padding: 0.75rem 0.9rem;
    border-radius: $radius-md;
    background: $blue-soft;
    font-size: $text-xs;
    color: $blue-deep;

    i {
      margin-top: 0.15rem;
    }
  }

  &__privacy {
    @include flex(row, center, flex-start, 0.5rem);
    font-size: $text-xs;
    color: $ink-muted;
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

  &--err input,
  &--err select {
    border-color: $danger;
  }

  &__err,
  &__hint {
    margin-top: 0.35rem;
    font-size: $text-xs;
  }

  &__err {
    color: $danger;
    font-weight: 600;
    animation: field-shake 0.35s $ease;
  }

  &__hint {
    color: $ink-muted;
  }

  &__select {
    position: relative;

    select {
      appearance: none;
      padding-right: 2.5rem;
    }

    i {
      position: absolute;
      right: 1rem;
      top: 50%;
      transform: translateY(-50%);
      font-size: 0.8rem;
      color: $ink-muted;
      pointer-events: none;
    }
  }
}

@keyframes field-shake {
  0%,
  100% {
    transform: translateX(0);
  }
  30% {
    transform: translateX(-4px);
  }
  60% {
    transform: translateX(3px);
  }
}
</style>
