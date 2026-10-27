<script setup lang="ts">
import { useI18n } from '@/i18n'

/**
 * Aceptación electrónica con una sola casilla: el cliente confirma que sus
 * datos son correctos y acepta las condiciones. El texto completo se puede
 * leer arriba (el contrato) y en la página de términos.
 */
defineProps<{ errors: { checked: string }; submitting: boolean; note?: string }>()
const emit = defineEmits<{ submit: []; summary: [] }>()
const checked = defineModel<boolean>('checked', { required: true })
const { t } = useI18n()
</script>

<template>
  <form class="caccept" novalidate @submit.prevent="emit('submit')">
    <label class="caccept__check" :class="{ 'caccept__check--err': errors.checked }">
      <input v-model="checked" type="checkbox" />
      <span class="caccept__box" aria-hidden="true"><i class="fa-solid fa-check"></i></span>
      <span>{{ t('booking.contract.check') }}</span>
    </label>
    <p v-if="errors.checked" class="caccept__err" role="alert">{{ errors.checked }}</p>

    <p class="caccept__links">
      <button type="button" class="caccept__link" @click="emit('summary')">
        <i class="fa-solid fa-list-check"></i>{{ t('booking.contract.summaryLink') }}
      </button>
      <span aria-hidden="true">·</span>
      <RouterLink to="/terminos-y-condiciones" target="_blank" class="caccept__link">
        <i class="fa-solid fa-arrow-up-right-from-square"></i>{{ t('booking.contract.fullLink') }}
      </RouterLink>
    </p>

    <p v-if="note" class="caccept__hint">{{ note }}</p>

    <button type="submit" class="btn btn--primary btn--lg btn--block" :disabled="submitting">
      <i :class="submitting ? 'fa-solid fa-spinner fa-spin' : 'fa-solid fa-file-signature'"></i>
      {{ submitting ? t('booking.contract.accepting') : t('booking.contract.accept') }}
    </button>
  </form>
</template>

<style scoped lang="scss">
.caccept {
  @include flex(column, stretch, flex-start, 0.85rem);
  padding: 1rem;
  border-radius: $radius-md;
  background: $surface;
  border: 1.5px solid rgba($blue, 0.3);

  &__check {
    @include flex(row, flex-start, flex-start, 0.7rem);
    min-height: $tap;
    font-weight: 700;
    font-size: $text-sm;
    line-height: 1.45;
    color: $ink;
    cursor: pointer;

    input {
      position: absolute;
      opacity: 0;
      width: 1px;
      height: 1px;
    }

    input:focus-visible + .caccept__box {
      @include focus-ring($blue);
    }

    input:checked + .caccept__box {
      background: $blue;
      border-color: $blue;
      color: $surface;
    }

    &--err .caccept__box {
      border-color: $danger;
    }
  }

  &__box {
    flex: 0 0 24px;
    height: 24px;
    margin-top: 0.1rem;
    border-radius: 7px;
    border: 2px solid $line-strong;
    color: transparent;
    font-size: 0.75rem;
    @include flex(row, center, center);
    transition:
      background-color 0.18s ease,
      border-color 0.18s ease;
  }

  &__err {
    font-size: $text-xs;
    font-weight: 600;
    color: $danger;
  }

  &__links {
    @include flex(row, center, flex-start, 0.5rem);
    flex-wrap: wrap;
    font-size: $text-xs;
    color: $ink-muted;
  }

  &__link {
    @include flex(row, center, center, 0.35rem);
    min-height: 32px;
    font-size: $text-xs;
    font-weight: 700;
    color: $blue;
    text-decoration: underline;
    text-underline-offset: 3px;
  }

  &__hint {
    font-size: $text-xs;
    color: $ink-muted;
  }
}
</style>
