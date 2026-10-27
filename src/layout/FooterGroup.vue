<script setup lang="ts">
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useMediaQuery } from '@/composables/useMediaQuery'
import ExpandTransition from '@/components/content/ExpandTransition.vue'

/**
 * Columna del footer. En escritorio es una lista abierta con su título; en
 * móvil el título es un botón y la lista arranca cerrada, para que el pie no
 * sea una pared de enlaces.
 */
const props = withDefaults(defineProps<{ id: string; title: string; hash?: string }>(), {
  hash: '',
})
const desktop = useMediaQuery('(min-width: 768px)')
const open = ref(false)
const panelId = `footer-${props.id}`

// Llegar con #alianzas desde el menú móvil abre el acordeón al que apunta.
const route = useRoute()
watch(
  () => route.hash,
  (hash) => {
    if (props.hash && hash === props.hash) open.value = true
  },
  { immediate: true },
)
</script>

<template>
  <nav class="fgroup" :class="{ 'fgroup--open': open || desktop }" :aria-label="title">
    <h2 v-if="desktop" class="fgroup__title">{{ title }}</h2>
    <button
      v-else
      type="button"
      class="fgroup__toggle"
      :aria-expanded="open"
      :aria-controls="panelId"
      @click="open = !open"
    >
      {{ title }}
      <i class="fa-solid fa-chevron-down fgroup__caret" aria-hidden="true"></i>
    </button>
    <ExpandTransition>
      <div v-show="open || desktop" :id="panelId" class="fgroup__panel">
        <slot />
      </div>
    </ExpandTransition>
  </nav>
</template>

<style scoped lang="scss">
.fgroup {
  @include flex(column, stretch, flex-start);
  border-bottom: 1px solid rgba($on-dark, 0.1);

  @include from('md') {
    flex: 1 1 150px;
    border-bottom: none;
  }

  @include from('lg') {
    flex: 1 1 0;
  }

  &__title,
  &__toggle {
    font-family: $font-principal;
    font-size: $text-xs;
    font-weight: 800;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: $accent;
    text-align: left;
  }

  &__title {
    margin-bottom: 0.6rem;
  }

  &__toggle {
    @include flex(row, center, space-between, 0.75rem);
    min-height: 52px;
    width: 100%;
    @include focus-ring($accent);
  }

  &__caret {
    font-size: 0.7rem;
    color: $on-dark-soft;
    transition: transform 0.3s $ease;
  }

  &--open &__caret {
    transform: rotate(180deg);
  }

  &__panel {
    @include flex(column, flex-start, flex-start, 0.15rem);
    padding-bottom: 0.75rem;

    @include from('md') {
      padding-bottom: 0;
    }
  }

  :deep(.footer__link) {
    @include flex(row, center, flex-start, 0.6rem);
    min-height: 40px;
    color: $on-dark-soft;
    font-size: 0.94rem;
    font-weight: 500;
    transition:
      color 0.2s ease,
      transform 0.25s $ease;
    @include focus-ring($accent);

    @media (hover: hover) {
      &:hover {
        color: $on-dark;
        transform: translateX(3px);
      }
    }
  }
}
</style>
