<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useI18n } from '@/i18n'
import { money } from '@/utils/format'
import { publicService } from '@/services/public.service'
import { canSelectCategory } from '@/composables/booking/useBookingStart'
import ExpandTransition from '@/components/content/ExpandTransition.vue'
import TransmissionFilter, { type TransmissionFilterValue } from './TransmissionFilter.vue'
import UnitCard from './UnitCard.vue'
import type { Category, CategoryUnit } from '@/types'

/**
 * Tarjeta de categoría que, al tocarla, despliega sus modelos sin cambiar de
 * página. Los modelos se piden una sola vez por categoría (caché de módulo).
 */
const props = defineProps<{ category: Category; open: boolean; selected: boolean; index: number }>()
const emit = defineEmits<{ toggle: []; select: [unit: CategoryUnit | null] }>()
const { t, tx } = useI18n()

const cache = new Map<string, Promise<CategoryUnit[]>>()
function loadUnits(slug: string) {
  if (!cache.has(slug)) {
    cache.set(
      slug,
      publicService
        .category(slug)
        .then((c) => c.units || [])
        .catch((e) => {
          cache.delete(slug)
          throw e
        }),
    )
  }
  return cache.get(slug)!
}

const units = ref<CategoryUnit[] | null>(null)
const failed = ref(false)
const filter = ref<TransmissionFilterValue>('all')

watch(
  () => props.open,
  async (isOpen) => {
    if (!isOpen || units.value) return
    failed.value = false
    try {
      units.value = await loadUnits(props.category.slug)
    } catch {
      failed.value = true
    }
  },
  { immediate: true },
)

const visible = computed(() =>
  (units.value || []).filter((u) => filter.value === 'all' || u.transmission === filter.value),
)
const soldOut = computed(() => !canSelectCategory(props.category))
const guarantee = computed(() => props.category.guarantee || 0)
</script>

<template>
  <div :id="`cat-${category.slug}`" class="acc" :class="{ 'acc--open': open, 'acc--on': selected, 'acc--off': soldOut }" :style="{ '--i': index }">
    <button
      type="button"
      class="acc__head"
      :aria-expanded="open"
      :disabled="soldOut"
      @click="emit('toggle')"
    >
      <span class="acc__media">
        <img v-if="category.image" :src="category.image" :alt="tx(category.name)" loading="lazy" />
        <i v-else class="fa-solid fa-car-side acc__fallback"></i>
        <span v-if="soldOut" class="acc__flag chip chip--danger">{{ t('booking.category.soldOut') }}</span>
        <span v-else-if="category.availableUnits === 1" class="acc__flag chip chip--accent">{{ t('booking.category.lastUnits') }}</span>
      </span>
      <span class="acc__body">
        <span class="acc__name">{{ tx(category.name) }}</span>
        <span class="acc__tagline">{{ tx(category.tagline) }}</span>
        <span class="acc__specs">
          <span><i class="fa-solid fa-user-group"></i>{{ t('booking.category.passengers', { n: category.passengers }) }}</span>
          <span><i class="fa-solid fa-suitcase-rolling"></i>{{ t('booking.category.luggage', { n: category.luggage }) }}</span>
          <span v-if="guarantee"><i class="fa-solid fa-shield-halved"></i>{{ t('booking.category.guarantee', { amount: money(guarantee) }) }}</span>
        </span>
      </span>
      <span class="acc__side">
        <span class="acc__price">
          <small>{{ t('booking.category.from') }}</small>
          <strong>{{ money(category.pricePerDay) }}</strong><small>{{ t('booking.category.perDay') }}</small>
        </span>
        <i class="fa-solid fa-chevron-down acc__chev" aria-hidden="true"></i>
      </span>
    </button>

    <ExpandTransition>
      <div v-if="open" class="acc__panel">
        <div class="acc__bar">
          <p class="acc__title">{{ t('booking.category.models') }}</p>
          <TransmissionFilter v-model="filter" />
        </div>

        <div v-if="!units && !failed" class="acc__ghosts" aria-busy="true">
          <span v-for="i in 2" :key="i" class="skeleton acc__ghost"></span>
        </div>
        <p v-else-if="failed" class="acc__empty">{{ t('booking.category.unitsError') }}</p>
        <div v-else-if="visible.length" class="acc__units">
          <UnitCard v-for="u in visible" :key="u.slug || `${u.brand}-${u.model}-${u.year}`" :unit="u" :category="category" @select="emit('select', u)" />
        </div>
        <p v-else class="acc__empty">
          {{ units?.length ? t('booking.category.noneForFilter') : t('booking.category.noUnits') }}
        </p>

        <button type="button" class="btn btn--primary btn--block acc__pick" @click="emit('select', null)">
          <i class="fa-solid fa-check"></i>{{ t('booking.category.selectCategory') }}
        </button>
      </div>
    </ExpandTransition>
  </div>
</template>

<style scoped lang="scss">
.acc {
  background: $surface;
  border: 1.5px solid $line;
  border-radius: $radius-lg;
  box-shadow: $shadow-sm;
  overflow: hidden;
  transition:
    border-color 0.25s ease,
    box-shadow 0.3s $ease;
  scroll-margin-top: calc(var(--header-h) + 1rem);

  &--open,
  &--on {
    border-color: $blue;
    box-shadow:
      0 0 0 3px rgba($blue, 0.14),
      $shadow-md;
  }

  &--off {
    opacity: 0.55;
  }

  &__head {
    width: 100%;
    @include flex(row, center, flex-start, 0.8rem);
    padding: 0.7rem;
    text-align: left;

    &:disabled {
      cursor: not-allowed;
    }
  }

  &__media {
    position: relative;
    flex: 0 0 92px;
    height: 72px;
    border-radius: $radius-sm;
    overflow: hidden;
    background: radial-gradient(120% 90% at 50% 100%, $sand, $paper 70%);
    @include flex(row, center, center);

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    @include from('sm') {
      flex-basis: 118px;
      height: 84px;
    }
  }

  &__fallback {
    font-size: 1.8rem;
    color: $line-strong;
  }

  &__flag {
    position: absolute;
    top: 0.35rem;
    left: 0.35rem;
    font-size: 0.58rem;
  }

  &__body {
    flex: 1;
    min-width: 0;
    @include flex(column, flex-start, center, 0.2rem);
  }

  &__name {
    font-family: $font-display;
    font-size: 1.1rem;
    font-weight: 800;
    font-stretch: 110%;
    color: $ink;
    line-height: 1.15;
  }

  &__tagline {
    font-size: $text-xs;
    color: $ink-soft;
    line-height: 1.35;
  }

  &__specs {
    @include flex(row, center, flex-start, 0.25rem 0.7rem);
    flex-wrap: wrap;
    font-size: 0.7rem;
    font-weight: 600;
    color: $ink-muted;

    i {
      margin-right: 0.3rem;
      color: $blue;
    }
  }

  &__side {
    flex: 0 0 auto;
    @include flex(column, flex-end, center, 0.3rem);
  }

  &__price {
    white-space: nowrap;
    color: $ink-soft;
    text-align: right;

    small {
      font-size: 0.66rem;
      font-weight: 600;
    }

    strong {
      font-size: 1.05rem;
      color: $ink;
      margin-inline: 0.2rem;
    }
  }

  &__chev {
    font-size: 0.75rem;
    color: $ink-muted;
    transition: transform 0.3s $ease;
  }

  &--open &__chev {
    transform: rotate(180deg);
  }

  &__panel {
    @include flex(column, stretch, flex-start, 0.8rem);
    padding: 0.4rem 0.7rem 0.8rem;
    border-top: 1px dashed $line;
  }

  &__bar {
    @include flex(row, center, space-between, 0.6rem);
    flex-wrap: wrap;
    padding-top: 0.6rem;
  }

  &__title {
    font-size: $text-xs;
    font-weight: 800;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: $ink-muted;
  }

  &__units {
    @include flex-cards(200px, 0.6rem);
  }

  &__ghosts {
    @include flex-cards(200px, 0.6rem);
  }

  &__ghost {
    height: 200px;
    border-radius: $radius-md;
  }

  &__empty {
    font-size: $text-sm;
    color: $ink-muted;
    text-align: center;
    padding: 0.6rem 0;
  }

  &__pick {
    margin-top: 0.2rem;
  }
}
</style>
