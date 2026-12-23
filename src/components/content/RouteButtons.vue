<script setup lang="ts">
import type { LocationQueryRaw } from 'vue-router'
import { useI18n } from '@/i18n'
import { useCatalogStore } from '@/stores/catalog'
import { track } from '@/composables/useAnalytics'

/** Las dos rutas del sitio como botones de portada (Ruta A verde, Ruta B azul). */
const props = withDefaults(
  defineProps<{ source: string; helpQuery?: LocationQueryRaw; bookQuery?: LocationQueryRaw }>(),
  { helpQuery: () => ({}), bookQuery: () => ({}) },
)
const { t } = useI18n()
const catalog = useCatalogStore()
</script>

<template>
  <RouterLink
    :to="{ path: '/ayudame-a-elegir', query: helpQuery }"
    class="btn btn--whatsapp btn--lg"
  >
    <i class="fa-brands fa-whatsapp" aria-hidden="true"></i> {{ t('common.actions.helpMeChoose') }}
  </RouterLink>
  <RouterLink v-if="catalog.needsAdvisor" to="/contacto" class="btn btn--blue btn--lg">
    <i class="fa-solid fa-headset" aria-hidden="true"></i> {{ t('common.nav.contact') }}
  </RouterLink>
  <RouterLink
    v-else
    :to="{ path: '/reservar', query: bookQuery }"
    class="btn btn--blue btn--lg"
    @click="track('booking_cta_click', { source: props.source })"
  >
    <i class="fa-solid fa-car-side" aria-hidden="true"></i> {{ t('common.actions.bookOnline') }}
  </RouterLink>
</template>
