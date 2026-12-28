<script setup lang="ts">
import { nextTick, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from '@/i18n'
import { useCatalogStore } from '@/stores/catalog'
import { track } from '@/composables/useAnalytics'
import { booking, openCategory } from '@/composables/booking/useBookingState'
import { canSelectCategory } from '@/composables/booking/useBookingStart'
import CategoryAccordion from './CategoryAccordion.vue'
import type { Category, CategoryUnit } from '@/types'

/**
 * Paso 1: las categorías con su "desde". Tocar una despliega sus modelos
 * (filtro manual/automático) sin cambiar de página; elegir un modelo o la
 * categoría entera avanza a las fechas.
 */
const emit = defineEmits<{ picked: [] }>()
const { t } = useI18n()
const catalog = useCatalogStore()
const route = useRoute()

// Llegando por enlace se abre esa categoría (sin elegirla); si no, la ya elegida.
const open = ref(openCategory.value || booking.categorySlug)
const linked = openCategory.value
openCategory.value = ''

async function scrollToLinked() {
  await nextTick()
  // Después de que la vista limpie la URL (router.replace) y termine la entrada del paso.
  await new Promise((r) => setTimeout(r, 400))
  document.getElementById(`cat-${linked}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
// El catálogo puede llegar después del montaje: se baja cuando la tarjeta exista.
onMounted(() => {
  if (!linked) return
  if (catalog.categories.length) scrollToLinked()
  else {
    const stop = watch(
      () => catalog.categories.length,
      (n) => {
        if (!n) return
        stop()
        scrollToLinked()
      },
    )
  }
})
watch(
  () => booking.categorySlug,
  (slug) => {
    if (slug) open.value = slug
  },
)

function toggle(c: Category) {
  open.value = open.value === c.slug ? '' : c.slug
}

function pick(c: Category, unit: CategoryUnit | null) {
  if (!canSelectCategory(c)) return
  if (booking.categorySlug !== c.slug) booking.reservation = null
  booking.categorySlug = c.slug
  booking.preferredUnit = unit ? `${unit.brand} ${unit.model}${unit.year ? ` ${unit.year}` : ''}`.trim() : ''
  track('category_select', { category: c.slug, value: c.pricePerDay / 100, unit: booking.preferredUnit || undefined })
  // Pausa corta para que se vea la selección antes de pasar de pantalla.
  setTimeout(() => emit('picked'), 220)
}
</script>

<template>
  <div class="cats">
    <template v-if="!catalog.categories.length && !catalog.needsAdvisor">
      <div v-for="i in 3" :key="i" class="cats__ghost">
        <span class="skeleton cats__ghost-img"></span>
        <span class="skeleton cats__ghost-line"></span>
        <span class="skeleton cats__ghost-line cats__ghost-line--short"></span>
      </div>
    </template>

    <div v-else-if="!catalog.categories.length" class="cats__empty" role="status">
      <i class="fa-solid fa-headset" aria-hidden="true"></i>
      <p>{{ t(catalog.error ? 'booking.category.empty' : 'booking.category.noCatalog') }}</p>
      <RouterLink
        :to="{ path: '/ayudame-a-elegir', query: { lugar: route.query.lugar, categoria: linked || undefined } }"
        class="btn btn--blue"
      >
        {{ t('common.actions.helpMeChoose') }}
      </RouterLink>
      <button v-if="catalog.error" type="button" class="btn btn--ghost" @click="catalog.load(true)">
        {{ t('common.actions.retry') }}
      </button>
    </div>

    <TransitionGroup v-else name="stagger" tag="div" class="cats__list" appear>
      <CategoryAccordion
        v-for="(c, i) in catalog.categories"
        :key="c.slug"
        :category="c"
        :index="i"
        :open="open === c.slug"
        :selected="booking.categorySlug === c.slug"
        @toggle="toggle(c)"
        @select="(unit) => pick(c, unit)"
      />
    </TransitionGroup>

    <p v-if="catalog.categories.length" class="cats__hint"><i class="fa-solid fa-circle-info"></i>{{ t('booking.category.hint') }}</p>
  </div>
</template>

<style scoped lang="scss">
.cats {
  @include flex(column, stretch, flex-start, 0.9rem);

  &__list {
    @include flex(column, stretch, flex-start, 0.75rem);
  }

  &__ghost {
    @include flex(column, stretch, flex-start, 0.6rem);
    margin-bottom: 1rem;

    &-img {
      height: 96px;
      border-radius: $radius-md;
    }

    &-line {
      height: 16px;

      &--short {
        width: 55%;
      }
    }
  }

  &__empty {
    @include flex(column, center, center, 0.8rem);
    text-align: center;
    padding: 2.5rem 1rem;
    color: $ink-soft;

    i {
      font-size: 2rem;
      color: $ink-muted;
    }
  }

  &__hint {
    @include flex(row, flex-start, flex-start, 0.5rem);
    font-size: $text-xs;
    color: $ink-muted;

    i {
      margin-top: 0.15rem;
      color: $blue;
    }
  }
}
</style>
