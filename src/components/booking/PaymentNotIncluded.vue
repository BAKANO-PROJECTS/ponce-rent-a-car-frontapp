<script setup lang="ts">
import { ref } from 'vue'
import { useI18n } from '@/i18n'
import ExpandTransition from '@/components/content/ExpandTransition.vue'

/** Pliegue con lo que no entra en la reserva en línea: garantía, logística especial y ajustes al devolver. */
const { t } = useI18n()
const open = ref(false)
const items = ['guarantee', 'logistics', 'adjustments'] as const
const icons: Record<(typeof items)[number], string> = {
  guarantee: 'fa-solid fa-shield-halved',
  logistics: 'fa-solid fa-truck-ramp-box',
  adjustments: 'fa-solid fa-gas-pump',
}
</script>

<template>
  <section class="pni">
    <button type="button" class="pni__toggle" :aria-expanded="open" @click="open = !open">
      <i class="fa-solid fa-circle-info pni__info"></i>
      <span>{{ t('booking.payment.notIncludedTitle') }}</span>
      <i class="fa-solid fa-chevron-down pni__chev" :class="{ 'pni__chev--open': open }" aria-hidden="true"></i>
    </button>
    <ExpandTransition>
      <ul v-if="open" class="pni__list">
        <li v-for="k in items" :key="k">
          <i :class="icons[k]"></i>
          <div>
            <strong>{{ t(`booking.payment.notIncluded.${k}.title`) }}</strong>
            <p>{{ t(`booking.payment.notIncluded.${k}.text`) }}</p>
          </div>
        </li>
      </ul>
    </ExpandTransition>
    <p class="pni__legal">
      <RouterLink to="/terminos-y-condiciones" target="_blank">{{ t('booking.payment.terms') }}</RouterLink>
      <span aria-hidden="true">·</span>
      <RouterLink to="/politica-de-privacidad" target="_blank">{{ t('booking.payment.privacy') }}</RouterLink>
    </p>
  </section>
</template>

<style scoped lang="scss">
.pni {
  @include flex(column, stretch, flex-start, 0.6rem);

  &__toggle {
    width: 100%;
    min-height: $tap;
    @include flex(row, center, flex-start, 0.6rem);
    padding: 0.7rem 0.9rem;
    border-radius: $radius-md;
    border: 1.5px dashed $line-strong;
    text-align: left;
    font-size: $text-sm;
    font-weight: 700;
    color: $ink-soft;

    span {
      flex: 1;
    }
  }

  &__info {
    color: $blue;
  }

  &__chev {
    font-size: 0.75rem;
    color: $ink-muted;
    transition: transform 0.3s $ease;

    &--open {
      transform: rotate(180deg);
    }
  }

  &__list {
    list-style: none;
    @include flex(column, stretch, flex-start, 0.75rem);
    padding: 0.9rem;
    border-radius: $radius-md;
    background: $surface;
    border: 1px solid $line;

    li {
      @include flex(row, flex-start, flex-start, 0.7rem);
      font-size: $text-sm;

      > i {
        width: 18px;
        margin-top: 0.2rem;
        text-align: center;
        color: $navy;
      }

      strong {
        color: $ink;
      }

      p {
        margin-top: 0.15rem;
        font-size: $text-xs;
        line-height: 1.5;
        color: $ink-soft;
      }
    }
  }

  &__legal {
    @include flex(row, center, center, 0.5rem);
    font-size: $text-xs;
    color: $ink-muted;

    a {
      color: $ink-soft;
      font-weight: 600;
      text-decoration: underline;
      text-underline-offset: 3px;
    }
  }
}
</style>
