<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from '@/i18n'
import SectionHeading from './SectionHeading.vue'

/** Comunidad Ponce's: el club de viajeros y el programa de afiliados, lado a lado. */
const { t } = useI18n()

const cards = computed(() => [
  {
    key: 'renaissance',
    to: '/ponces-renaissance',
    icon: 'fa-solid fa-crown',
    tag: t('home.community.renaissance.tag'),
    title: t('home.community.renaissance.title'),
    text: t('home.community.renaissance.text'),
    cta: t('home.community.renaissance.cta'),
  },
  {
    key: 'partner',
    to: '/socio-sobre-ruedas',
    icon: 'fa-solid fa-handshake',
    tag: t('home.community.partner.tag'),
    title: t('home.community.partner.title'),
    text: t('home.community.partner.text'),
    cta: t('home.community.partner.cta'),
  },
])
</script>

<template>
  <section class="club">
    <SectionHeading :eyebrow="t('home.community.eyebrow')" :title="t('home.community.title')" />
    <ul class="club__list">
      <li v-for="(c, i) in cards" :key="c.key" v-reveal="i * 100" class="club__item" :class="`club__item--${c.key}`">
        <span class="club__icon" aria-hidden="true"><i :class="c.icon"></i></span>
        <p class="club__tag">{{ c.tag }}</p>
        <h3 class="club__title">{{ c.title }}</h3>
        <p class="club__text">{{ c.text }}</p>
        <RouterLink :to="c.to" class="btn club__cta" :class="c.key === 'renaissance' ? 'btn--primary' : 'btn--dark'">
          {{ c.cta }} <i class="fa-solid fa-arrow-right"></i>
        </RouterLink>
      </li>
    </ul>
  </section>
</template>

<style scoped lang="scss">
.club {
  @include container(1160px);
  padding-block: $space-section 0;

  &__list {
    list-style: none;
    margin-top: 2rem;
    @include flex-cards(300px, 1rem);

    @include from('md') {
      gap: 1.5rem;
    }
  }

  &__item {
    position: relative;
    overflow: hidden;
    @include flex(column, flex-start, flex-start, 0.5rem);
    padding: 1.6rem 1.4rem 1.6rem;
    border-radius: $radius-lg;
    border: 1px solid $line;
    background: $surface;
    box-shadow: $shadow-sm;

    @include from('md') {
      padding: 2.2rem 2rem;
    }
  }

  // El club es la joya: navy con brillo dorado
  &__item--renaissance {
    background:
      radial-gradient(80% 70% at 100% 0%, rgba($accent, 0.22), transparent 60%),
      linear-gradient(145deg, $navy-2, $navy);
    border-color: $navy;
    color: $on-dark;

    .club__title {
      color: $surface;
    }

    .club__text {
      color: $on-dark-soft;
    }

    .club__icon {
      background: $accent;
      color: $navy;
    }
  }

  &__item--partner {
    background:
      radial-gradient(80% 70% at 100% 0%, rgba($blue, 0.1), transparent 60%),
      $surface;

    .club__icon {
      background: $blue-soft;
      color: $blue;
    }
  }

  &__icon {
    @include flex(row, center, center);
    width: 50px;
    height: 50px;
    border-radius: 16px;
    font-size: 1.25rem;
    margin-bottom: 0.5rem;
  }

  &__tag {
    @include eyebrow;
    color: $accent;
  }

  &__item--partner &__tag {
    color: $blue;
  }

  &__title {
    @include display($display-sm, 900);
    color: $ink;
  }

  &__text {
    font-size: $text-sm;
    line-height: 1.55;
    color: $ink-soft;
    max-width: 46ch;
  }

  &__cta {
    margin-top: auto;
    padding-top: 0.6rem;

    @include until('sm') {
      width: 100%;
    }
  }
}
</style>
