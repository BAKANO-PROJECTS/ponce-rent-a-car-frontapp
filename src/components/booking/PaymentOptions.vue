<script setup lang="ts">
import { useI18n } from '@/i18n'
import { money } from '@/utils/format'

/**
 * Las dos opciones con PayPhone (total o el porcentaje para asegurar) y la
 * alternativa asistida por WhatsApp, cada una con su explicación.
 */
defineProps<{ total: number; deposit: number; balance: number; pct: number; canDeposit: boolean; waLink: string }>()
const emit = defineEmits<{ pay: [mode: 'deposit' | 'full']; whatsapp: [] }>()
const { t } = useI18n()
</script>

<template>
  <div class="popts">
    <article class="popts__opt popts__opt--full">
      <p class="popts__label"><span class="popts__dot popts__dot--red"></span>{{ t('booking.payment.opt1') }}</p>
      <button type="button" class="btn btn--primary btn--lg btn--block btn--shine" @click="emit('pay', 'full')">
        <i class="fa-solid fa-credit-card"></i>{{ t('booking.payment.payFull', { amount: money(total, true) }) }}
      </button>
      <p class="popts__sub">{{ t('booking.payment.payFullSub') }}</p>
    </article>

    <article v-if="canDeposit" class="popts__opt">
      <p class="popts__label"><span class="popts__dot popts__dot--yellow"></span>{{ t('booking.payment.opt2', { pct }) }}</p>
      <button type="button" class="btn btn--blue btn--lg btn--block" @click="emit('pay', 'deposit')">
        <i class="fa-solid fa-lock"></i>{{ t('booking.payment.payDeposit', { pct, amount: money(deposit, true) }) }}
      </button>
      <p class="popts__sub">{{ t('booking.payment.payDepositSub', { pct, balance: money(balance, true) }) }}</p>
    </article>

    <p class="popts__alt">
      <a :href="waLink" target="_blank" rel="noopener" @click="emit('whatsapp')">
        <i class="fa-brands fa-whatsapp"></i>{{ t('booking.payment.opt3') }}
      </a>
    </p>
  </div>
</template>

<style scoped lang="scss">
.popts {
  @include flex(column, stretch, flex-start, 1rem);

  &__opt {
    @include flex(column, stretch, flex-start, 0.55rem);
    padding: 1rem;
    border-radius: $radius-lg;
    background: $surface;
    border: 1.5px solid $line;

    &--full {
      border-color: rgba($accent-deep, 0.5);
    }
  }

  &__label {
    @include flex(row, center, flex-start, 0.5rem);
    font-size: $text-xs;
    font-weight: 800;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: $ink-muted;
  }

  &__dot {
    width: 10px;
    height: 10px;
    border-radius: 50%;

    &--red {
      background: $red;
    }

    &--yellow {
      background: $accent;
    }
  }

  &__sub {
    font-size: $text-xs;
    line-height: 1.5;
    color: $ink-soft;
  }

  &__alt {
    text-align: center;
    font-size: $text-sm;

    a {
      @include flex(row, center, center, 0.45rem);
      min-height: $tap;
      font-weight: 700;
      color: $ink-soft;
      text-decoration: underline;
      text-underline-offset: 3px;

      i {
        color: $whatsapp;
      }
    }
  }
}
</style>
