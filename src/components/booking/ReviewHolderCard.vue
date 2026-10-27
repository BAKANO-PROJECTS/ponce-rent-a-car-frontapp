<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from '@/i18n'
import { booking } from '@/composables/booking/useBookingState'

/** Ficha del titular precargada: valida de un vistazo y, si hay un error, vuelve al paso 6 sin perder nada. */
const emit = defineEmits<{ edit: [] }>()
const { t } = useI18n()

const rows = computed(() => {
  const d = booking.driver
  const b = booking.billing
  return [
    { icon: 'fa-solid fa-user', value: d.name },
    { icon: 'fa-brands fa-whatsapp', value: d.phone },
    { icon: 'fa-solid fa-envelope', value: d.email },
    {
      icon: 'fa-solid fa-file-invoice',
      value: b.type === 'invoice' ? t('booking.review.billingInvoice', { name: b.name, id: b.idNumber }) : t('booking.review.billingFinal'),
    },
  ].filter((r) => r.value)
})
</script>

<template>
  <section class="holder">
    <header class="holder__head">
      <h3><i class="fa-solid fa-id-badge"></i>{{ t('booking.review.holder') }}</h3>
      <button type="button" class="holder__edit" @click="emit('edit')">
        <i class="fa-solid fa-pen"></i>{{ t('booking.review.edit') }}
      </button>
    </header>
    <ul class="holder__list">
      <li v-for="h in rows" :key="h.icon"><i :class="h.icon"></i><span>{{ h.value }}</span></li>
    </ul>
  </section>
</template>

<style scoped lang="scss">
.holder {
  @include flex(column, stretch, flex-start, 0.6rem);
  padding: 0.9rem 1rem;
  background: $surface;
  border: 1px solid $line;
  border-radius: $radius-md;

  &__head {
    @include flex(row, center, space-between, 0.6rem);

    h3 {
      font-family: $font-principal;
      font-size: $text-sm;
      font-weight: 800;
      letter-spacing: 0;

      i {
        margin-right: 0.45rem;
        color: $blue;
      }
    }
  }

  &__edit {
    @include flex(row, center, center, 0.35rem);
    min-height: 36px;
    padding: 0 0.8rem;
    border-radius: $radius-pill;
    background: $sand;
    font-size: $text-xs;
    font-weight: 800;
    color: $ink;
  }

  &__list {
    list-style: none;
    @include flex(column, stretch, flex-start, 0.4rem);
    font-size: $text-sm;
    color: $ink;

    li {
      @include flex(row, center, flex-start, 0.6rem);
      min-width: 0;

      span {
        overflow-wrap: anywhere;
      }
    }

    i {
      width: 16px;
      text-align: center;
      color: $ink-muted;
    }
  }
}
</style>
