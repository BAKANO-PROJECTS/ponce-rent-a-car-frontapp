<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue'
import AdminDrawer from '@/components/admin/AdminDrawer.vue'
import { marketingService, type Campaign, type Report } from '@/services/marketing.service'
import { useToastStore } from '@/stores/toast'
import { money, ymdInGuayaquil } from '@/utils/format'
import type { ApiError } from '@/types'

const props = defineProps<{ target: Campaign | null; report: Report }>()
const emit = defineEmits<{ close: []; saved: [] }>()
const toast = useToastStore()
const first = ref<HTMLInputElement>()
const source = ref('')
const campaign = ref('')
const day = ref('')
const amount = ref('')
const error = ref('')
const busy = ref(false)
const history = computed(() =>
  props.report.expenses.filter((r) => r.source === source.value && r.campaign === campaign.value),
)
const current = computed(() => history.value.find((r) => r.day === day.value))
function trapFocus(e: KeyboardEvent) {
  if (e.key !== 'Tab') return
  const dialog = first.value?.closest('[role=dialog]')
  if (!dialog) return
  const controls = Array.from(
    dialog.querySelectorAll<HTMLElement>('button:enabled,input:enabled,summary'),
  )
  const start = controls[0]
  const end = controls.at(-1)
  if (!start || !end) return
  if (e.shiftKey && document.activeElement === start) {
    e.preventDefault()
    end.focus()
  } else if (!e.shiftKey && document.activeElement === end) {
    e.preventDefault()
    start.focus()
  }
}
const sources = ['google', 'facebook', 'instagram', 'meta', 'whatsapp', 'bing', 'tiktok', 'otro']
let returnTo: HTMLElement | null = null
watch(
  () => props.target,
  async (target, _, onCleanup) => {
    if (!target) {
      returnTo?.focus()
      return
    }
    window.addEventListener('keydown', trapFocus)
    onCleanup(() => window.removeEventListener('keydown', trapFocus))
    returnTo = document.activeElement as HTMLElement
    day.value = props.report.to < ymdInGuayaquil() ? props.report.to : ymdInGuayaquil()
    source.value = target.source
    campaign.value = target.campaign
    amount.value = error.value = ''
    await nextTick()
    first.value?.focus()
  },
)
watch([day, source, campaign], () => {
  amount.value = error.value = ''
})

async function submit() {
  if (busy.value) return
  if (day.value < props.report.from || day.value > props.report.to) {
    error.value = 'Elige una fecha dentro del período consultado.'
    first.value?.focus()
    return
  }
  busy.value = true
  error.value = ''
  try {
    await marketingService.saveSpend({
      source: source.value,
      campaign: campaign.value,
      day: day.value,
      amount: Math.round(Number(amount.value.replace(',', '.')) * 100),
      revision: current.value?.revision || 0,
    })
    toast.success('Inversión diaria registrada')
    emit('saved')
  } catch (e) {
    error.value = (e as ApiError).message
  } finally {
    busy.value = false
  }
}
</script>

<template>
  <AdminDrawer
    :open="!!target"
    title="Inversión diaria"
    subtitle="Copia el gasto real del administrador de anuncios. Este registro solo afecta al informe."
    @close="!busy && emit('close')"
  >
    <form class="spend" @submit.prevent="submit">
      <label
        >Día en Guayaquil (AAAA-MM-DD)
        <input
          ref="first"
          v-model.trim="day"
          required
          pattern="[0-9]{4}-[0-9]{2}-[0-9]{2}"
          maxlength="10"
        />
      </label>
      <fieldset v-if="!target?.campaign">
        <legend>Plataforma</legend>
        <button
          v-for="option in sources"
          :key="option"
          type="button"
          :aria-pressed="source === option"
          @click="source = option"
        >
          {{ option }}
        </button>
      </fieldset>
      <p v-else>
        Plataforma · <strong>{{ source }}</strong>
      </p>
      <label
        >Campaña (utm_campaign)
        <input
          v-model.trim="campaign"
          :readonly="!!target?.campaign"
          required
          maxlength="80"
          pattern="[a-z0-9][a-z0-9_\-]*"
          title="Minúsculas, números y guiones"
          placeholder="gye-search-es"
        />
      </label>
      <p>Usa el mismo código del anuncio en minúsculas, sin datos personales.</p>
      <details v-if="history.length" class="spend__history">
        <summary>Consultar días registrados ({{ history.length }})</summary>
        <button
          v-for="entry in history"
          :key="entry.day"
          type="button"
          @click="day = entry.day"
          :aria-pressed="entry.day === day"
        >
          <span>{{ entry.day }}</span
          ><strong>{{ money(entry.amount, true) }}</strong>
        </button>
      </details>
      <p v-if="current" role="status" class="spend__note">
        Ya registraste {{ money(current.amount, true) }} ese día. Al corregir, escribe el total
        diario actualizado. Se conservará el historial.
      </p>
      <label
        >Total del día en USD
        <input
          v-model.trim="amount"
          required
          inputmode="decimal"
          pattern="[0-9]{1,7}([.,][0-9]{1,2})?"
          title="Monto en dólares con hasta dos decimales"
          placeholder="0.00"
        />
      </label>
      <p v-if="error" role="alert">{{ error }}</p>
      <button type="submit" class="btn btn--primary" :disabled="busy">
        {{ busy ? 'Guardando…' : current ? 'Corregir total diario' : 'Registrar inversión' }}
      </button>
    </form>
  </AdminDrawer>
</template>

<style scoped lang="scss">
.spend {
  @include flex(column, stretch, flex-start, 1rem);
  font-size: $text-sm;
  color: $ink-soft;
  label {
    margin: 0;
  }
  input {
    margin-top: 0.45rem;
  }
  fieldset {
    border: 0;
  }
  fieldset button {
    min-height: 44px;
    padding: 0.5rem 0.75rem;
    margin: 0.45rem 0.45rem 0 0;
    background: $surface;
    border: 1px solid $line;
    border-radius: $radius-sm;
    text-transform: capitalize;
    &[aria-pressed='true'] {
      background: $navy;
      color: $surface;
    }
  }
  &__history {
    max-height: 200px;
    overflow-y: auto;
    summary {
      cursor: pointer;
      font-weight: 700;
      padding: 0.7rem 0;
    }
    button {
      @include flex(row, center, space-between, 0.5rem);
      width: 100%;
      min-height: 44px;
      padding: 0.5rem;
      border-bottom: 1px solid $line;
      &[aria-pressed='true'] {
        background: $blue-soft;
        color: $blue-deep;
      }
    }
  }
  &__note {
    padding: 1rem;
    background: $accent-soft;
    border-radius: $radius-sm;
  }
  [role='alert'] {
    color: $red;
    font-weight: 700;
  }
}
</style>
