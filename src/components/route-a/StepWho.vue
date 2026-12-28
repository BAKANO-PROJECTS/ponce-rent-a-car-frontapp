<script setup lang="ts">
import { onBeforeUnmount } from 'vue'
import { useI18n } from '@/i18n'
import { ROUTE_A_CATEGORIES, useRouteA, type RouteACategory } from '@/composables/useRouteA'
import OptionCard from '@/components/ui/OptionCard.vue'

/**
 * Pregunta 3: qué categoría se adapta al viaje. Al elegir se guarda el lead;
 * solo con el lead guardado se pasa a elegir canal. Si la red falla: reintento
 * y, como último recurso, WhatsApp con el mensaje armado en el navegador.
 */
const emit = defineEmits<{ done: [] }>()
const { t } = useI18n()
const { answers, saving, saveError, complete, chooseCategory, fallbackWhatsapp } = useRouteA()

let timer = 0
async function save() {
  if (await complete()) emit('done')
}

function choose(cat: RouteACategory) {
  if (saving.value) return
  chooseCategory(cat)
  window.clearTimeout(timer)
  timer = window.setTimeout(save, 250)
}
onBeforeUnmount(() => window.clearTimeout(timer))
</script>

<template>
  <div class="who" :aria-busy="saving">
    <p id="category-save-note">{{ t('routeA.who.saveNote') }}</p>
    <div class="who__options" role="radiogroup" :aria-label="t('routeA.who.title')" aria-describedby="category-save-note">
      <OptionCard
        v-for="(cat, i) in ROUTE_A_CATEGORIES"
        :key="cat.slug"
        class="who__opt"
        :style="{ '--i': i }"
        :selected="answers.categorySlug === cat.slug"
        :disabled="saving"
        :icon="cat.icon"
        :title="t(`routeA.who.cats.${cat.key}.title`)"
        :badge="t(`routeA.who.cats.${cat.key}.people`)"
        :subtitle="t(`routeA.who.cats.${cat.key}.text`)"
        @select="choose(cat)"
      />
    </div>

    <Transition name="rise" mode="out-in">
      <p v-if="saving" key="saving" class="who__status" role="status">
        <span class="who__spinner" aria-hidden="true"></span>{{ t('routeA.who.saving') }}
      </p>
      <div v-else-if="saveError" key="error" class="who__error" role="alert">
        <p><i class="fa-solid fa-triangle-exclamation"></i>{{ t('routeA.who.error') }}</p>
        <button type="button" class="btn btn--dark btn--block" @click="save">
          <i class="fa-solid fa-rotate-right"></i>{{ t('common.actions.retry') }}
        </button>
        <button type="button" class="btn btn--ghost btn--block" @click="fallbackWhatsapp">
          <i class="fa-brands fa-whatsapp"></i>{{ t('routeA.who.fallback') }}
        </button>
      </div>
    </Transition>
  </div>
</template>

<style scoped lang="scss">
.who {
  @include flex(column, stretch, flex-start, 1.25rem);

  &__options {
    @include flex(column, stretch, flex-start, 0.7rem);
  }

  &__opt {
    animation: who-in 0.5s $ease backwards;
    animation-delay: calc(120ms + var(--i) * 60ms);
  }

  &__status {
    @include flex(row, center, center, 0.7rem);
    min-height: $tap;
    font-weight: 700;
    color: $ink-soft;
  }

  &__spinner {
    width: 20px;
    height: 20px;
    border-radius: 50%;
    border: 2.5px solid $line;
    border-top-color: $blue;
    animation: who-spin 0.8s linear infinite;
  }

  &__error {
    @include flex(column, stretch, flex-start, 0.6rem);
    padding: 1rem;
    border-radius: $radius-md;
    background: $danger-bg;

    p {
      @include flex(row, flex-start, flex-start, 0.55rem);
      font-weight: 600;
      font-size: $text-sm;
      color: darken($danger, 8%);
    }

    i {
      margin-top: 0.2rem;
    }
  }
}

@keyframes who-in {
  from {
    opacity: 0;
    transform: translateY(14px);
  }
}

@keyframes who-spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
