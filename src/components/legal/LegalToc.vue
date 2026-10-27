<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { useI18n } from '@/i18n'
import type { LegalSection } from '@/i18n/messages/legal'

/** Índice lateral del documento: fijo en escritorio, resaltando la sección a la vista. */
const props = defineProps<{ sections: LegalSection[] }>()
const { t } = useI18n()
const active = ref('')
let observer: IntersectionObserver | null = null

onMounted(() => {
  if (!('IntersectionObserver' in window)) return
  observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
      if (visible[0]) active.value = visible[0].target.id
    },
    { rootMargin: '-30% 0px -60% 0px' },
  )
  for (const s of props.sections) {
    const el = document.getElementById(s.id)
    if (el) observer.observe(el)
  }
})
onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <nav class="toc" :aria-label="t('common.legal.toc')">
    <p class="toc__title">{{ t('common.legal.toc') }}</p>
    <ol class="toc__list">
      <li v-for="s in sections" :key="s.id">
        <a :href="`#${s.id}`" class="toc__link" :class="{ 'toc__link--on': active === s.id }">{{
          s.title
        }}</a>
      </li>
    </ol>
  </nav>
</template>

<style scoped lang="scss">
.toc {
  @include flex(column, stretch, flex-start, 0.4rem);

  &__title {
    @include eyebrow;
  }

  &__list {
    list-style: none;
    @include flex(column, stretch, flex-start, 0.1rem);
  }

  &__link {
    display: block;
    padding: 0.4rem 0.6rem;
    border-left: 2px solid $line;
    font-size: $text-sm;
    color: $ink-soft;
    transition:
      color 0.2s ease,
      border-color 0.2s ease;
    @include focus-ring($blue);

    &:hover,
    &--on {
      color: $ink;
      border-color: $accent;
    }
  }
}
</style>
