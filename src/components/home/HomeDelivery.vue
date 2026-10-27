<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from '@/i18n'

/**
 * Puntos de entrega clave: resuelve la logística del viajero antes de pedirle
 * datos. Un solo CTA, cuatro píldoras táctiles.
 */
const { t } = useI18n()

// Aeropuerto al atardecer (Unsplash, licencia libre). Placeholder hasta tener fotos propias.
const photo = 'https://images.unsplash.com/photo-1464037866556-6812c9d1c72e?auto=format&fit=crop&q=70'
const srcset = [800, 1200, 1600].map((w) => `${photo}&w=${w} ${w}w`).join(', ')

const points = computed(() => [
  { icon: 'fa-solid fa-plane-arrival', label: t('home.delivery.points.airport') },
  { icon: 'fa-solid fa-bus', label: t('home.delivery.points.terminal') },
  { icon: 'fa-solid fa-hotel', label: t('home.delivery.points.hotel') },
  { icon: 'fa-solid fa-house', label: t('home.delivery.points.home') },
])
</script>

<template>
  <section class="deliver">
    <div v-reveal class="deliver__card">
      <img
        class="deliver__img"
        :src="`${photo}&w=1200`"
        :srcset="srcset"
        sizes="(min-width: 1160px) 1160px, 100vw"
        alt=""
        loading="lazy"
        decoding="async"
      />
      <div class="deliver__veil" aria-hidden="true"></div>
      <div class="deliver__content">
        <p class="deliver__eyebrow"><i class="fa-solid fa-location-dot"></i>{{ t('home.delivery.eyebrow') }}</p>
        <h2 class="deliver__title">{{ t('home.delivery.title') }}</h2>
        <p class="deliver__text">{{ t('home.delivery.text') }}</p>
        <ul class="deliver__points">
          <li v-for="p in points" :key="p.icon"><i :class="p.icon"></i>{{ p.label }}</li>
        </ul>
        <RouterLink to="/reservar" class="btn btn--primary btn--lg deliver__cta">
          {{ t('home.delivery.cta') }} <i class="fa-solid fa-arrow-right"></i>
        </RouterLink>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.deliver {
  @include container(1160px);
  padding-block: $space-section 0;

  @include until('md') {
    padding-inline: 0.75rem;
  }

  &__card {
    position: relative;
    isolation: isolate;
    overflow: hidden;
    border-radius: $radius-lg;
    background: $navy;
    color: $on-dark;
    min-height: 460px;
    @include flex(column, stretch, flex-end);
    box-shadow: $shadow-lg;

    @include from('md') {
      min-height: 440px;
      justify-content: center;
    }

    @media (hover: hover) {
      &:hover .deliver__img {
        transform: scale(1.04);
      }
    }
  }

  &__img {
    position: absolute;
    inset: 0;
    z-index: -2;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: 60% 50%;
    transition: transform 1.4s $ease;
  }

  &__veil {
    position: absolute;
    inset: 0;
    z-index: -1;
    background: linear-gradient(180deg, rgba($navy, 0.1) 0%, rgba($navy, 0.78) 45%, $navy 100%);

    @include from('md') {
      background: linear-gradient(90deg, $navy 0%, rgba($navy, 0.86) 45%, rgba($navy, 0.12) 100%);
    }
  }

  &__content {
    @include flex(column, flex-start, flex-start, 0.8rem);
    padding: 2rem 1.35rem 1.6rem;
    max-width: 560px;

    @include from('md') {
      padding: 3rem;
    }
  }

  &__eyebrow {
    @include eyebrow;
    @include flex(row, center, flex-start, 0.5rem);
    color: $accent;
    letter-spacing: 0.14em;
  }

  &__title {
    @include display($display-md, 900);
    color: $surface;
  }

  &__text {
    color: $on-dark-soft;
  }

  // Píldoras táctiles: una línea deslizable en móvil, fila en escritorio
  &__points {
    list-style: none;
    @include flex(row, center, flex-start, 0.5rem);
    flex-wrap: wrap;
    margin-block: 0.2rem 0.5rem;

    li {
      @include flex(row, center, flex-start, 0.45rem);
      min-height: 40px;
      padding: 0 0.85rem;
      border-radius: $radius-pill;
      font-size: $text-xs;
      font-weight: 700;
      color: $on-dark;
      background: rgba($on-dark, 0.09);
      border: 1px solid rgba($on-dark, 0.16);
      backdrop-filter: blur(8px);
      -webkit-backdrop-filter: blur(8px);
    }

    i {
      color: $accent;
    }
  }

  &__cta {
    @include until('sm') {
      width: 100%;
    }
  }
}
</style>
