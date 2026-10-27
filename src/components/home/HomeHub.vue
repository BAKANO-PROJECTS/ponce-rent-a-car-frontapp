<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from '@/i18n'
import SectionHeading from './SectionHeading.vue'

/** "Todo para moverte mejor": cuatro puertas a las páginas secundarias. */
const { t } = useI18n()

const ITEMS = [
  { key: 'business', to: '/empresas', icon: 'fa-solid fa-briefcase' },
  { key: 'promotions', to: '/promociones', icon: 'fa-solid fa-tag' },
  { key: 'hotels', to: '/hoteles-aliados', icon: 'fa-solid fa-hotel' },
  { key: 'guides', to: '/guias-de-viaje', icon: 'fa-solid fa-map-location-dot' },
] as const

const items = computed(() =>
  ITEMS.map((item) => ({
    ...item,
    title: t(`home.hub.${item.key}.title`),
    text: t(`home.hub.${item.key}.text`),
    cta: t(`home.hub.${item.key}.cta`),
  })),
)
</script>

<template>
  <section class="hub">
    <SectionHeading :eyebrow="t('home.hub.eyebrow')" :title="t('home.hub.title')" />
    <ul class="hub__list">
      <li v-for="(item, i) in items" :key="item.key" v-reveal="i * 70" class="hub__item">
        <RouterLink :to="item.to" class="hub__card">
          <span class="hub__icon" aria-hidden="true"><i :class="item.icon"></i></span>
          <span class="hub__title">{{ item.title }}</span>
          <span class="hub__text">{{ item.text }}</span>
          <span class="hub__cta">{{ item.cta }} <i class="fa-solid fa-arrow-right"></i></span>
        </RouterLink>
      </li>
    </ul>
  </section>
</template>

<style scoped lang="scss">
.hub {
  @include container(1160px);
  padding-block: $space-section 0;

  &__list {
    list-style: none;
    margin-top: 2rem;
    @include flex-cards(220px, 0.75rem);

    @include from('md') {
      gap: 1rem;
    }

    // En escritorio las cuatro caben en una fila
    @include from('lg') {
      > * {
        flex-basis: 0;
      }
    }
  }

  &__card {
    position: relative;
    height: 100%;
    @include flex(column, flex-start, flex-start, 0.35rem);
    padding: 1.2rem 1.1rem 1.2rem;
    background: $surface;
    border: 1px solid $line;
    border-radius: $radius-md;
    transition:
      transform 0.35s $ease,
      border-color 0.25s ease;
    @include focus-ring($blue);

    &:active {
      transform: scale(0.97);
    }

    @media (hover: hover) {
      &:hover {
        transform: translateY(-4px);
        border-color: $navy;
      }

      &:hover .hub__icon {
        transform: rotate(-6deg) scale(1.06);
      }

      &:hover .hub__cta i {
        transform: translateX(3px);
      }
    }
  }

  &__icon {
    @include flex(row, center, center);
    width: 44px;
    height: 44px;
    border-radius: 14px;
    background: $blue-soft;
    color: $blue;
    font-size: 1.1rem;
    margin-bottom: 0.5rem;
    transition: transform 0.4s $ease-spring;
  }

  &__title {
    font-family: $font-display;
    font-size: 1.08rem;
    font-weight: 800;
    font-stretch: 108%;
    line-height: 1.15;
    color: $ink;
  }

  &__text {
    font-size: 0.82rem;
    line-height: 1.4;
    color: $ink-soft;
  }

  &__cta {
    margin-top: auto;
    padding-top: 0.6rem;
    font-size: $text-xs;
    font-weight: 800;
    color: $blue;

    i {
      margin-left: 0.25rem;
      transition: transform 0.3s $ease;
    }
  }
}
</style>
