import assert from 'node:assert/strict'
import test from 'node:test'
import { effectScope, nextTick, reactive } from 'vue'
import { canSelectCategory, watchBookingStart } from '../src/composables/booking/useBookingStart.ts'

function observe(t, catalog) {
  const scope = effectScope()
  t.after(() => scope.stop())
  const starts = t.mock.fn()
  scope.run(() => watchBookingStart(catalog, starts))
  return starts
}

for (const [label, category, selectable] of [
  ['conteo ausente', {}, true],
  ['cero unidades', { availableUnits: 0 }, false],
  ['una unidad', { availableUnits: 1 }, true],
  ['varias unidades', { availableUnits: 3 }, true],
]) {
  test(`Selección e inicio de reserva con ${label}`, async (t) => {
    assert.equal(canSelectCategory(category), selectable)
    const catalog = reactive({ loaded: false, error: '', categories: [category] })
    const starts = observe(t, catalog)
    assert.equal(starts.mock.callCount(), 0)
    catalog.loaded = true
    await nextTick()
    assert.equal(starts.mock.callCount(), selectable ? 1 : 0)
  })
}

test('Un catálogo precargado con categorías mixtas inicia la reserva una sola vez', async (t) => {
  const catalog = reactive({ loaded: true, error: '', categories: [{ availableUnits: 0 }, {}] })
  const starts = observe(t, catalog)
  assert.equal(starts.mock.callCount(), 1)
  catalog.categories = [{ availableUnits: 0 }]
  await nextTick()
  catalog.categories = [{ availableUnits: 2 }]
  await nextTick()
  assert.equal(starts.mock.callCount(), 1)
})

test('Un catálogo vacío o con error espera al reintento exitoso', async (t) => {
  const catalog = reactive({ loaded: true, error: '', categories: [] })
  const starts = observe(t, catalog)
  assert.equal(starts.mock.callCount(), 0)
  catalog.error = 'Error'
  catalog.categories = [{}]
  await nextTick()
  assert.equal(starts.mock.callCount(), 0)
  catalog.error = ''
  await nextTick()
  assert.equal(starts.mock.callCount(), 1)
})
