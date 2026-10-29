<script setup lang="ts">
import { reactive } from 'vue'
import CrudPanel from '../CrudPanel.vue'
import CrudItem from '../CrudItem.vue'
import StatusBadge from '../StatusBadge.vue'
import I18nField from '../I18nField.vue'
import ImageUpload from '../ImageUpload.vue'
import ToggleSwitch from '../ToggleSwitch.vue'
import FormRow from '../FormRow.vue'
import MoneyInput from '../MoneyInput.vue'
import { useCrud } from '@/composables/admin/useCrud'
import { emptyI18n, es, shortDate } from '@/composables/admin/helpers'
import type { Promotion } from '@/types'

const empty = (): Partial<Promotion> => ({
  slug: '',
  title: emptyI18n(),
  body: emptyI18n(),
  conditions: emptyI18n(),
  badge: emptyI18n(),
  ctaLabel: emptyI18n(),
  ctaUrl: '/reservar',
  image: '',
  categorySlug: '',
  discount: { type: 'none', value: 0, minDays: 1 },
  startsAt: '',
  endsAt: '',
  isActive: true,
  order: 0,
})

// Las fechas viajan como ISO; el input date solo entiende YYYY-MM-DD.
const crud = reactive(
  useCrud<Promotion, Partial<Promotion>>('promotions', {
    empty,
    toForm: (p) => ({
      ...empty(),
      ...JSON.parse(JSON.stringify(p)),
      discount: { ...empty().discount!, ...p.discount },
      startsAt: p.startsAt?.slice(0, 10) || '',
      endsAt: p.endsAt?.slice(0, 10) || '',
    }),
    toBody: (f) => ({
      ...f,
      startsAt: f.startsAt ? `${f.startsAt}T00:00:00-05:00` : null,
      endsAt: f.endsAt ? `${f.endsAt}T23:59:59-05:00` : null,
    }),
  }),
)

function vigencia(p: Promotion) {
  if (!p.startsAt && !p.endsAt) return 'Sin fecha de fin'
  if (!p.startsAt) return `Hasta el ${shortDate(p.endsAt)}`
  if (!p.endsAt) return `Desde el ${shortDate(p.startsAt)}`
  return `${shortDate(p.startsAt)} – ${shortDate(p.endsAt)}`
}

const expired = (p: Promotion) => Boolean(p.endsAt && new Date(p.endsAt).getTime() < Date.now())
</script>

<template>
  <CrudPanel
    :crud="crud"
    noun="promoción"
    feminine plural="promociones"
    icon="fa-solid fa-percent"
    hint="Se muestran en /promociones y en el inicio mientras estén activas y vigentes."
    toggle-field="isActive"
    toggle-label="Activa"
    :sort="(a, b) => (a.order || 0) - (b.order || 0)"
    wide
  >
    <template #item="{ item }">
      <CrudItem :title="es(item.title)" :sub="vigencia(item)" :image="item.image" icon="fa-solid fa-percent">
        <StatusBadge v-if="es(item.badge)" status="badge" :label="es(item.badge)" tone="accent" />
        <StatusBadge v-if="expired(item)" status="expired" label="Vencida" tone="danger" />
      </CrudItem>
    </template>
    <template #form>
      <I18nField v-model="crud.form.title" label="Título" required />
      <FormRow>
        <div>
          <label for="pr-slug">Slug</label>
          <input id="pr-slug" v-model.trim="crud.form.slug" type="text" placeholder="semana-suv" />
        </div>
        <I18nField v-model="crud.form.badge" label="Etiqueta" hint="Ej.: -15%" />
      </FormRow>
      <I18nField v-model="crud.form.body" label="Descripción" multiline :rows="3" />
      <I18nField v-model="crud.form.conditions" label="Condiciones" multiline :rows="2" />
      <FormRow>
        <div>
          <label for="pr-from">Desde</label>
          <input id="pr-from" v-model="crud.form.startsAt" type="date" />
        </div>
        <div>
          <label for="pr-to">Hasta</label>
          <input id="pr-to" v-model="crud.form.endsAt" type="date" />
        </div>
      </FormRow>
      <FormRow>
        <I18nField v-model="crud.form.ctaLabel" label="Texto del botón" />
        <div>
          <label for="pr-url">Enlace del botón</label>
          <input id="pr-url" v-model.trim="crud.form.ctaUrl" type="text" placeholder="/reservar" />
        </div>
      </FormRow>
      <FormRow>
        <div>
          <label for="pr-cat">Categoría (slug, opcional)</label>
          <input id="pr-cat" v-model.trim="crud.form.categorySlug" type="text" placeholder="suv" />
        </div>
        <div>
          <label for="pr-order">Orden</label>
          <input id="pr-order" v-model.number="crud.form.order" type="number" />
        </div>
      </FormRow>
      <!-- Lo que la promo descuenta al reservar con ella (el backend lo aplica en la cotización) -->
      <FormRow>
        <div>
          <label for="pr-dtype">Descuento al reservar</label>
          <select id="pr-dtype" v-model="crud.form.discount!.type">
            <option value="none">Sin descuento (solo informativa)</option>
            <option value="percent">Porcentaje del alquiler</option>
            <option value="fixed">Monto fijo</option>
            <option value="free_days">Días gratis (ej. 7x6)</option>
            <option value="free_delivery">Entrega gratis</option>
          </select>
        </div>
        <div v-if="crud.form.discount!.type === 'percent'">
          <label for="pr-dpct">Porcentaje</label>
          <input id="pr-dpct" v-model.number="crud.form.discount!.value" type="number" min="1" max="100" />
        </div>
        <MoneyInput v-else-if="crud.form.discount!.type === 'fixed'" v-model="crud.form.discount!.value" label="Monto" />
        <div v-else-if="crud.form.discount!.type === 'free_days'">
          <label for="pr-dfree">Días gratis por bloque</label>
          <input id="pr-dfree" v-model.number="crud.form.discount!.value" type="number" min="1" />
        </div>
      </FormRow>
      <div v-if="crud.form.discount!.type !== 'none'">
        <label for="pr-dmin">{{ crud.form.discount!.type === 'free_days' ? 'Cada cuántos días (7 en un 7x6)' : 'Días mínimos de alquiler' }}</label>
        <input id="pr-dmin" v-model.number="crud.form.discount!.minDays" type="number" min="1" />
      </div>
      <ImageUpload :model-value="crud.form.image || ''" label="Imagen" @update:model-value="(v) => (crud.form.image = v)" />
      <ToggleSwitch v-model="crud.form.isActive" label="Activa" />
    </template>
  </CrudPanel>
</template>
