<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from '@/i18n'
import { useFaqs } from '@/composables/content/useFaqs'
import FaqAccordion from '@/components/content/FaqAccordion.vue'
import SectionHeading from './SectionHeading.vue'
import type { Faq } from '@/types'

/**
 * Dudas rápidas: cuatro preguntas del panel (una por tema) y, si el API aún
 * no responde o no hay nada cargado, las cuatro del i18n. Compacto a propósito.
 */
const { t } = useI18n()
const { faqs: remote, loading } = useFaqs(() => ['license', 'damage', 'guarantee', 'airport'])

const fallback = computed<Faq[]>(() =>
  (['q1', 'q2', 'q3', 'q4'] as const).map((key, i) => ({
    _id: `home-${key}`,
    topic: 'guarantee',
    order: i,
    question: { es: t(`home.faq.${key}.q`), en: t(`home.faq.${key}.q`) },
    answer: { es: t(`home.faq.${key}.a`), en: t(`home.faq.${key}.a`) },
  })),
)

// Una pregunta por tema, en el orden pedido: la lista completa vive en /preguntas-frecuentes.
const faqs = computed(() => {
  const seen = new Set<string>()
  const picked = remote.value.filter((f) => !seen.has(f.topic) && seen.add(f.topic))
  return picked.length >= 3 ? picked.slice(0, 4) : fallback.value
})
</script>

<template>
  <section class="hfaq">
    <div class="hfaq__inner">
      <SectionHeading :eyebrow="t('home.faq.eyebrow')" :title="t('home.faq.title')" />
      <div class="hfaq__body">
        <FaqAccordion :faqs="faqs" :loading="loading && !faqs.length" />
        <RouterLink to="/preguntas-frecuentes" class="hfaq__all">
          {{ t('home.faq.all') }} <i class="fa-solid fa-arrow-right"></i>
        </RouterLink>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.hfaq {
  padding-block: $space-section 0;

  &__inner {
    @include container(1160px);
    @include flex(column, stretch, flex-start, 1.5rem);

    @include from('lg') {
      flex-direction: row;
      align-items: flex-start;
      gap: 4rem;

      > :first-child {
        flex: 0 0 32%;
      }
    }
  }

  &__body {
    flex: 1;
    min-width: 0;
    @include flex(column, stretch, flex-start, 1rem);
  }

  &__all {
    align-self: flex-start;
    min-height: $tap;
    @include flex(row, center, flex-start, 0.4rem);
    font-weight: 800;
    font-size: $text-sm;
    color: $blue;
    @include focus-ring($blue);

    i {
      transition: transform 0.3s $ease;
    }

    @media (hover: hover) {
      &:hover i {
        transform: translateX(3px);
      }
    }
  }
}
</style>
