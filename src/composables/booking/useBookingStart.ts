import { watch } from 'vue'
import type { useCatalogStore } from '@/stores/catalog'
import type { Category } from '@/types'

/** Si falta el conteo se puede elegir la categoría. La cotización comprueba las fechas. */
export function canSelectCategory({ availableUnits }: Pick<Category, 'availableUnits'>) {
  return availableUnits === undefined || availableUnits > 0
}

type BookingCatalog = Pick<ReturnType<typeof useCatalogStore>, 'loaded' | 'error' | 'categories'>

/** Emitir una sola vez por vista, incluso si el catálogo llega tras un reintento. */
export function watchBookingStart(catalog: BookingCatalog, onStart: () => void) {
  let started = false
  watch(
    () => catalog.loaded && !catalog.error && catalog.categories.some(canSelectCategory),
    (ready) => {
      if (!ready || started) return
      started = true
      onStart()
    },
    { immediate: true },
  )
}
