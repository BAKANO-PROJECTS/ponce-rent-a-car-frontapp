<script setup lang="ts">
import { useI18n } from '@/i18n'

/** Píldoras [Todos] [Manual] [Automático]: filtran los modelos al instante. */
export type TransmissionFilterValue = 'all' | 'manual' | 'automatic'

const model = defineModel<TransmissionFilterValue>({ required: true })
const { t } = useI18n()

const options: { value: TransmissionFilterValue; icon: string }[] = [
  { value: 'all', icon: 'fa-solid fa-layer-group' },
  { value: 'manual', icon: 'fa-solid fa-gears' },
  { value: 'automatic', icon: 'fa-solid fa-wand-magic-sparkles' },
]
</script>

<template>
  <div class="tfilter" role="radiogroup" :aria-label="t('booking.category.filterLabel')">
    <button
      v-for="o in options"
      :key="o.value"
      type="button"
      class="tfilter__pill"
      :class="{ 'tfilter__pill--on': model === o.value }"
      role="radio"
      :aria-checked="model === o.value"
      @click="model = o.value"
    >
      <i :class="o.icon"></i>{{ t(`booking.category.filter.${o.value}`) }}
    </button>
  </div>
</template>

<style scoped lang="scss">
.tfilter {
  @include flex(row, center, flex-start, 0.4rem);
  flex-wrap: wrap;

  &__pill {
    @include flex(row, center, center, 0.4rem);
    min-height: 36px;
    padding: 0 0.85rem;
    border-radius: $radius-pill;
    border: 1.5px solid $line;
    background: $surface;
    font-size: $text-xs;
    font-weight: 700;
    color: $ink-soft;
    transition:
      border-color 0.2s ease,
      background-color 0.2s ease,
      color 0.2s ease;

    i {
      font-size: 0.75rem;
      color: $ink-muted;
    }

    &--on {
      border-color: $navy;
      background: $navy;
      color: $surface;

      i {
        color: $accent;
      }
    }
  }
}
</style>
