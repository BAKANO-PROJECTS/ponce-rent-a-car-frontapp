<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from '@/i18n'
import { useSeo } from '@/composables/useSeo'
import { formatDate } from '@/utils/format'
import { legalDocs, type LegalKey } from '@/i18n/messages/legal'
import LegalToc from '@/components/legal/LegalToc.vue'

/**
 * Una vista para los cuatro documentos legales: qué documento se muestra lo
 * decide meta.legal de la ruta. Texto largo y legible, índice al costado.
 */
const route = useRoute()
const { t, locale } = useI18n()

const key = computed<LegalKey>(() => (route.meta.legal as LegalKey) || 'terms')
const doc = computed(() => legalDocs[locale.value][key.value])
const updated = computed(() => formatDate(`${doc.value.updated}T12:00:00-05:00`))

const paragraphs = (body: string[]) => {
  // Viñetas consecutivas se agrupan en una sola lista.
  const out: { type: 'p' | 'ul'; items: string[] }[] = []
  for (const line of body) {
    if (line.startsWith('- ')) {
      const last = out[out.length - 1]
      if (last?.type === 'ul') last.items.push(line.slice(2))
      else out.push({ type: 'ul', items: [line.slice(2)] })
    } else out.push({ type: 'p', items: [line] })
  }
  return out
}

useSeo(() => ({
  title: doc.value.title,
  description: doc.value.description,
  canonicalPath: route.path,
}))

const toTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })
</script>

<template>
  <article class="legal">
    <header class="legal__head">
      <div class="legal__head-inner">
        <p class="legal__eyebrow">
          <i class="fa-solid fa-scale-balanced"></i>{{ t('common.footer.legal') }}
        </p>
        <h1 class="legal__title">{{ doc.title }}</h1>
        <p class="legal__intro">{{ doc.intro }}</p>
        <p class="legal__meta">
          <span
            ><i class="fa-regular fa-calendar"></i
            >{{ t('common.legal.updated', { date: updated }) }}</span
          >
          <span class="legal__draft"
            ><i class="fa-solid fa-pen-ruler"></i>{{ t('common.legal.draft') }}</span
          >
        </p>
      </div>
    </header>

    <div class="legal__body">
      <aside class="legal__aside">
        <div class="legal__sticky"><LegalToc :sections="doc.sections" /></div>
      </aside>
      <div class="legal__content">
        <section v-for="s in doc.sections" :id="s.id" :key="s.id" class="legal__section">
          <h2 class="legal__h2">{{ s.title }}</h2>
          <template v-for="(block, i) in paragraphs(s.body)" :key="i">
            <ul v-if="block.type === 'ul'" class="legal__list">
              <li v-for="item in block.items" :key="item">{{ item }}</li>
            </ul>
            <p v-else>{{ block.items[0] }}</p>
          </template>
        </section>
        <a href="#top" class="legal__top" @click.prevent="toTop">
          <i class="fa-solid fa-arrow-up"></i>{{ t('common.legal.back') }}
        </a>
      </div>
    </div>
  </article>
</template>

<style scoped lang="scss">
.legal {
  &__head {
    background: $navy;
    color: $on-dark;
    padding: calc(var(--header-h) + 2.5rem) 0 2.5rem;
  }

  &__head-inner {
    @include container(1080px);
  }

  &__eyebrow {
    @include eyebrow;
    @include flex(row, center, flex-start, 0.5rem);
    color: $accent;
  }

  &__title {
    @include display($display-md);
    color: $surface;
    margin-top: 0.75rem;
  }

  &__intro {
    margin-top: 1rem;
    max-width: 64ch;
    color: $on-dark-soft;
    font-size: $text-lg;
  }

  &__meta {
    @include flex(row, center, flex-start, 0.6rem 1.5rem);
    flex-wrap: wrap;
    margin-top: 1.25rem;
    font-size: $text-xs;
    color: $on-dark-soft;

    span {
      @include flex(row, center, flex-start, 0.45rem);
    }

    i {
      color: $accent;
    }
  }

  &__draft {
    padding: 0.3rem 0.7rem;
    border-radius: $radius-pill;
    background: rgba($accent, 0.14);
    color: $on-dark;
  }

  &__body {
    @include container(1080px);
    @include flex(column, stretch, flex-start, 2rem);
    padding-block: 2.5rem 4rem;

    @include from('lg') {
      flex-direction: row;
      align-items: flex-start;
      gap: 3.5rem;
    }
  }

  &__aside {
    display: none;

    @include from('lg') {
      display: block;
      flex: 0 0 260px;
    }
  }

  &__sticky {
    position: sticky;
    top: calc(var(--header-h) + 1.5rem);
  }

  &__content {
    flex: 1;
    min-width: 0;
    max-width: 72ch;
    @include flex(column, stretch, flex-start, 2rem);
  }

  &__section {
    @include flex(column, stretch, flex-start, 0.8rem);
    scroll-margin-top: calc(var(--header-h) + 1.25rem);
    color: $ink-soft;
    line-height: 1.7;
  }

  &__h2 {
    font-size: $text-xl;
    color: $ink;
  }

  &__list {
    padding-left: 1.2rem;
    @include flex(column, stretch, flex-start, 0.4rem);

    li::marker {
      color: $accent;
    }
  }

  &__top {
    align-self: flex-start;
    @include flex(row, center, flex-start, 0.45rem);
    font-size: $text-sm;
    font-weight: 700;
    color: $blue;
    @include focus-ring($blue);
  }
}
</style>
