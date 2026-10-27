<script setup lang="ts">
import { useI18n } from '@/i18n'
import { useSeo } from '@/composables/useSeo'
import { whatsappLink } from '@/config/site'
import { track } from '@/composables/useAnalytics'

/** 404 con salida: volver al inicio o cotizar por WhatsApp, nunca una pantalla blanca. */
const { t } = useI18n()

// Sin esto la 404 heredaba la descripción y el canonical de la página anterior.
useSeo(() => ({
  title: t('common.notFound.title'),
  description: t('common.notFound.text'),
  noindex: true,
}))
</script>

<template>
  <section class="nf">
    <div class="nf__road" aria-hidden="true">
      <span class="nf__line"></span>
      <span class="nf__car"><i class="fa-solid fa-car-side"></i></span>
    </div>
    <p class="nf__code">404</p>
    <h1 class="nf__title">{{ t('common.notFound.heading') }}</h1>
    <p class="nf__text">{{ t('common.notFound.text') }}</p>
    <div class="nf__actions">
      <RouterLink to="/" class="btn btn--primary btn--lg">
        <i class="fa-solid fa-house"></i>{{ t('common.notFound.home') }}
      </RouterLink>
      <a
        :href="whatsappLink(t('common.notFound.waMessage'))"
        target="_blank"
        rel="noopener"
        class="btn btn--whatsapp btn--lg"
        @click="track('whatsapp_open', { from: 'not_found' })"
      >
        <i class="fa-brands fa-whatsapp"></i>{{ t('common.notFound.whatsapp') }}
      </a>
    </div>
  </section>
</template>

<style scoped lang="scss">
.nf {
  @include container(640px);
  @include flex(column, center, center, 0.8rem);
  flex: 1;
  text-align: center;
  // El header es fijo y superpuesto: esta vista no tiene hero que lo compense.
  padding-block: calc(var(--header-h) + #{$space-section}) $space-section;

  // Carretera con un auto que avanza: el guiño de marca para un callejón sin salida
  &__road {
    position: relative;
    width: min(100%, 320px);
    height: 64px;
    margin-bottom: 0.5rem;
  }

  &__line {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 10px;
    height: 3px;
    border-radius: 2px;
    background: repeating-linear-gradient(90deg, $accent 0 22px, transparent 22px 40px);
    opacity: 0.8;
  }

  &__car {
    position: absolute;
    bottom: 14px;
    left: 0;
    font-size: 2.2rem;
    color: $navy;
    animation: nf-drive 3.2s $ease-in-out infinite alternate;

    @include reduced-motion {
      animation: none;
      left: 45%;
    }
  }

  &__code {
    @include eyebrow;
    font-size: $text-base;
  }

  &__title {
    @include display($display-md);
  }

  &__text {
    color: $ink-soft;
    max-width: 44ch;
    margin-bottom: 0.6rem;
  }

  &__actions {
    @include flex(column, stretch, center, 0.7rem);
    width: 100%;

    @include from('sm') {
      flex-direction: row;
      width: auto;
    }
  }
}

@keyframes nf-drive {
  to {
    left: calc(100% - 2.4rem);
  }
}
</style>
