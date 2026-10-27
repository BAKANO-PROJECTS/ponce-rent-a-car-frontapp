<script setup lang="ts">
import { useI18n } from '@/i18n'
import { money } from '@/utils/format'
import type { Category, CategoryUnit } from '@/types'

/** Tarjeta de un modelo dentro de la categoría: foto, specs y el botón que avanza al paso 2. */
defineProps<{ unit: CategoryUnit; category: Category }>()
const emit = defineEmits<{ select: [] }>()
const { t } = useI18n()
</script>

<template>
  <article class="unit">
    <div class="unit__media">
      <img v-if="unit.image || category.image" :src="unit.image || category.image" :alt="`${unit.brand} ${unit.model}`" loading="lazy" decoding="async" />
      <i v-else class="fa-solid fa-car-side unit__fallback"></i>
    </div>
    <div class="unit__body">
      <p class="unit__name">{{ unit.brand }} {{ unit.model }}<small v-if="unit.year"> · {{ unit.year }}</small></p>
      <ul class="unit__specs">
        <li><i class="fa-solid fa-user-group"></i>{{ unit.seats || category.passengers }}</li>
        <li><i class="fa-solid fa-suitcase-rolling"></i>{{ category.luggage }}</li>
        <li><i class="fa-solid fa-gears"></i>{{ t(`booking.category.${unit.transmission}`) }}</li>
        <li v-if="category.airConditioning"><i class="fa-solid fa-snowflake"></i>A/C</li>
      </ul>
      <div class="unit__foot">
        <p class="unit__price">
          <strong>{{ money(category.pricePerDay) }}</strong><small>{{ t('booking.category.perDay') }}</small>
        </p>
        <button type="button" class="btn btn--blue btn--sm" @click="emit('select')">
          {{ t('booking.category.selectModel') }}<i class="fa-solid fa-arrow-right"></i>
        </button>
      </div>
    </div>
  </article>
</template>

<style scoped lang="scss">
.unit {
  @include flex(column, stretch, flex-start);
  background: $surface;
  border: 1.5px solid $line;
  border-radius: $radius-md;
  overflow: hidden;

  &__media {
    height: 120px;
    background: radial-gradient(120% 90% at 50% 100%, $sand, $paper 70%);
    @include flex(row, center, center);
    overflow: hidden;

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  }

  &__fallback {
    font-size: 2.2rem;
    color: $line-strong;
  }

  &__body {
    @include flex(column, stretch, flex-start, 0.5rem);
    padding: 0.8rem 0.9rem 0.9rem;
  }

  &__name {
    font-weight: 800;
    color: $ink;
    line-height: 1.2;

    small {
      font-weight: 600;
      color: $ink-muted;
    }
  }

  &__specs {
    list-style: none;
    @include flex(row, center, flex-start, 0.35rem 0.8rem);
    flex-wrap: wrap;
    font-size: $text-xs;
    font-weight: 600;
    color: $ink-muted;

    li {
      @include flex(row, center, flex-start, 0.3rem);
    }

    i {
      color: $blue;
    }
  }

  &__foot {
    @include flex(row, center, space-between, 0.6rem);
    margin-top: 0.2rem;
  }

  &__price {
    color: $ink-soft;

    strong {
      font-size: 1.05rem;
      color: $ink;
    }

    small {
      font-size: $text-xs;
      font-weight: 600;
    }
  }
}
</style>
