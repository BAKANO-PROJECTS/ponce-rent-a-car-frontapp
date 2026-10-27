<script setup lang="ts">
import { computed, ref } from 'vue'
import { useI18n } from '@/i18n'
import ExpandTransition from '@/components/content/ExpandTransition.vue'
import SectionHeading from './SectionHeading.vue'
import HomeGuarantees from './HomeGuarantees.vue'

/**
 * Por qué Ponce's: tres razones a la vista y las garantías plegadas detrás de
 * un botón, para que el bloque no cargue el home de entrada.
 */
const { t } = useI18n()
const open = ref(false)

const points = computed(() =>
  (
    [
      ['p1', 'fa-solid fa-handshake'],
      ['p2', 'fa-solid fa-file-lines'],
      ['p3', 'fa-solid fa-language'],
    ] as const
  ).map(([key, icon]) => ({ key, icon, title: t(`home.why.${key}.title`), text: t(`home.why.${key}.text`) })),
)
</script>

<template>
  <section id="por-que-ponces" class="why">
    <div class="why__inner">
      <SectionHeading :eyebrow="t('home.why.eyebrow')" :title="t('home.why.title')" tone="dark" />

      <div class="why__body">
        <ul class="why__list">
          <li v-for="(p, i) in points" :key="p.key" v-reveal="i * 90" class="why__item">
            <span class="why__icon" aria-hidden="true"><i :class="p.icon"></i></span>
            <div>
              <h3 class="why__name">{{ p.title }}</h3>
              <p class="why__text">{{ p.text }}</p>
            </div>
          </li>
        </ul>

        <button
          type="button"
          class="why__toggle"
          :class="{ 'why__toggle--open': open }"
          :aria-expanded="open"
          aria-controls="ponces-guarantees"
          @click="open = !open"
        >
          <i class="fa-solid fa-shield-halved"></i>
          <span>{{ open ? t('home.why.close') : t('home.why.toggle') }}</span>
          <i class="fa-solid fa-chevron-down why__chev" aria-hidden="true"></i>
        </button>

        <ExpandTransition>
          <div v-show="open" id="ponces-guarantees">
            <HomeGuarantees />
          </div>
        </ExpandTransition>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.why {
  margin-top: $space-section;
  padding-block: $space-section;
  scroll-margin-top: var(--header-h);
  background:
    radial-gradient(70% 60% at 0% 0%, rgba($blue, 0.28), transparent 60%),
    radial-gradient(60% 50% at 100% 100%, rgba($accent, 0.1), transparent 60%),
    $navy;
  color: $on-dark;

  &__inner {
    @include container(1160px);
    @include flex(column, stretch, flex-start, 2rem);

    @include from('lg') {
      flex-direction: row;
      align-items: flex-start;
      gap: 4rem;

      > :first-child {
        flex: 0 0 32%;
        position: sticky;
        top: calc(var(--header-h) + 2rem);
      }
    }
  }

  &__body {
    flex: 1;
    min-width: 0;
    @include flex(column, stretch, flex-start, 1.1rem);
  }

  &__list {
    list-style: none;
    @include flex-cards(230px, 0.9rem);
  }

  &__item {
    @include flex(row, flex-start, flex-start, 0.9rem);
    padding: 1.2rem 1.15rem;
    border-radius: $radius-md;
    background: rgba($on-dark, 0.05);
    border: 1px solid rgba($on-dark, 0.1);
  }

  &__icon {
    @include flex(row, center, center);
    flex: 0 0 auto;
    width: 44px;
    height: 44px;
    border-radius: 14px;
    background: rgba($accent, 0.14);
    color: $accent;
    font-size: 1.05rem;
  }

  &__name {
    font-size: 1.08rem;
    color: $surface;
    margin-bottom: 0.3rem;
  }

  &__text {
    font-size: $text-sm;
    color: $on-dark-soft;
    line-height: 1.5;
  }

  // Botón amplio: abre las garantías sin salir del home
  &__toggle {
    @include flex(row, center, center, 0.65rem);
    min-height: $tap-lg;
    padding: 0 1.25rem;
    border-radius: $radius-pill;
    border: 1.5px solid rgba($accent, 0.55);
    background: rgba($accent, 0.08);
    color: $surface;
    font-weight: 800;
    font-size: $text-sm;
    transition:
      background-color 0.25s ease,
      border-color 0.25s ease;
    @include focus-ring($accent);

    > i:first-child {
      color: $accent;
    }

    @media (hover: hover) {
      &:hover {
        background: rgba($accent, 0.16);
        border-color: $accent;
      }
    }

    &--open .why__chev {
      transform: rotate(180deg);
    }
  }

  &__chev {
    font-size: 0.75rem;
    opacity: 0.7;
    transition: transform 0.35s $ease;
  }
}
</style>
