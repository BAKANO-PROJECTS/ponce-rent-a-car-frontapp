<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from '@/i18n'

/** Vista desplegada de "Por qué Ponce's": los cuatro compromisos. */
const { t } = useI18n()

const cards = computed(() =>
  (
    [
      ['c1', 'fa-solid fa-thumbtack'],
      ['c2', 'fa-solid fa-credit-card'],
      ['c3', 'fa-solid fa-camera'],
      ['c4', 'fa-solid fa-lock-open'],
    ] as const
  ).map(([key, icon]) => ({ key, icon, title: t(`home.why.${key}.title`), text: t(`home.why.${key}.text`) })),
)
</script>

<template>
  <div class="gua">
    <header class="gua__head">
      <h3 class="gua__title">{{ t('home.why.inner.title') }}</h3>
      <p class="gua__subtitle">{{ t('home.why.inner.subtitle') }}</p>
    </header>
    <ul class="gua__list">
      <li v-for="c in cards" :key="c.key" class="gua__item">
        <span class="gua__icon" aria-hidden="true"><i :class="c.icon"></i></span>
        <div>
          <h4 class="gua__name">{{ c.title }}</h4>
          <p class="gua__text">{{ c.text }}</p>
        </div>
      </li>
    </ul>
  </div>
</template>

<style scoped lang="scss">
.gua {
  @include flex(column, stretch, flex-start, 1.25rem);
  padding-top: 1.5rem;

  &__head {
    @include flex(column, flex-start, flex-start, 0.35rem);
  }

  &__title {
    font-size: $text-xl;
    color: $surface;
  }

  &__subtitle {
    font-size: $text-sm;
    color: $on-dark-soft;
  }

  &__list {
    list-style: none;
    @include flex-cards(250px, 0.85rem);
  }

  &__item {
    @include flex(row, flex-start, flex-start, 0.9rem);
    padding: 1.1rem 1.1rem;
    border-radius: $radius-md;
    background: rgba($on-dark, 0.05);
    border: 1px solid rgba($on-dark, 0.1);
  }

  &__icon {
    @include flex(row, center, center);
    flex: 0 0 auto;
    width: 42px;
    height: 42px;
    border-radius: 13px;
    background: rgba($accent, 0.14);
    color: $accent;
    font-size: 1rem;
  }

  &__name {
    font-size: 1.02rem;
    color: $surface;
    margin-bottom: 0.25rem;
  }

  &__text {
    font-size: $text-sm;
    color: $on-dark-soft;
    line-height: 1.5;
  }
}
</style>
