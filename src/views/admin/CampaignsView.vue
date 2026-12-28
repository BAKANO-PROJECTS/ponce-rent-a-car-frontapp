<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import PageHeader from '@/components/admin/PageHeader.vue'
import EmptyState from '@/components/admin/EmptyState.vue'
import CampaignFunnel from '@/components/admin/marketing/CampaignFunnel.vue'
import CampaignTable from '@/components/admin/marketing/CampaignTable.vue'
import SpendDrawer from '@/components/admin/marketing/SpendDrawer.vue'
import {
  marketingService,
  exportReport,
  type Campaign,
  type Report,
} from '@/services/marketing.service'
import { ymdInGuayaquil } from '@/utils/format'
import type { ApiError } from '@/types'

const from = ref(ymdInGuayaquil(-29))
const to = ref(ymdInGuayaquil())
const report = ref<Report>()
const busy = ref(false)
const error = ref('')
const target = ref<Campaign | null>(null)
const changed = computed(() => report.value?.from !== from.value || report.value.to !== to.value)
async function load() {
  if (busy.value) return
  target.value = null
  busy.value = true
  error.value = ''
  try {
    report.value = await marketingService.report(from.value, to.value)
  } catch (e) {
    error.value = (e as ApiError).message
  } finally {
    busy.value = false
  }
}
function last(days: number) {
  from.value = ymdInGuayaquil(1 - days)
  to.value = ymdInGuayaquil()
  load()
}
onMounted(load)
</script>

<template>
  <div class="campaigns">
    <PageHeader
      title="Campañas"
      subtitle="Reservas por fecha de solicitud y estado actual. Solo actividad con permiso de análisis."
    >
      <RouterLink to="/guia" class="btn btn--ghost">
        <i class="fa-solid fa-book-open" aria-hidden="true"></i> Guía de conexión
      </RouterLink>
      <button
        type="button"
        class="btn btn--ghost"
        :disabled="busy || !!error || !report?.rows.length || changed"
        @click="report && exportReport(report)"
      >
        <i class="fa-solid fa-file-csv" aria-hidden="true"></i> CSV para Claude
      </button>
      <button
        type="button"
        class="btn btn--primary"
        :disabled="busy || !!error || changed"
        @click="target = { source: 'google', campaign: '' }"
      >
        <i class="fa-solid fa-plus" aria-hidden="true"></i> Inversión
      </button>
    </PageHeader>
    <form class="campaigns__filters" @submit.prevent="load">
      <label
        >Desde<input
          v-model.trim="from"
          placeholder="AAAA-MM-DD"
          pattern="[0-9]{4}-[0-9]{2}-[0-9]{2}"
          required
          :disabled="busy"
      /></label>
      <label
        >Hasta<input
          v-model.trim="to"
          placeholder="AAAA-MM-DD"
          pattern="[0-9]{4}-[0-9]{2}-[0-9]{2}"
          required
          :disabled="busy"
      /></label>
      <button type="submit" class="btn btn--dark" :disabled="busy">Consultar</button>
      <button
        v-for="days in [7, 30]"
        :key="days"
        type="button"
        class="btn btn--ghost"
        :disabled="busy"
        @click="last(days)"
      >
        {{ days }} días
      </button>
    </form>
    <div v-if="busy" role="status" aria-label="Actualizando informe">
      <div class="skeleton campaigns__sk"></div>
      <div v-for="i in 4" :key="i" class="skeleton campaigns__sk-row"></div>
    </div>
    <EmptyState v-else-if="error" error :message="error" @retry="load" />
    <p v-else-if="changed" role="status">
      Pulsa Consultar para ver el nuevo período en hora de Guayaquil.
    </p>
    <template v-else-if="report">
      <template v-if="report.rows.length">
        <CampaignFunnel :totals="report.totals" />
        <p class="campaigns__note">
          El CPA divide la inversión registrada por las reservas confirmadas y pagadas en su
          totalidad. El ROAS divide lo cobrado por la inversión. Completa el gasto diario antes de
          comparar campañas.
        </p>
        <CampaignTable :report="report" @spend="target = $event" />
      </template>
      <EmptyState
        v-else
        title="Aún no hay actividad en este período"
        message="Prueba con otras fechas o registra la inversión diaria de una campaña."
      />
      <details>
        <summary>Cómo interpretar el informe y usarlo con Claude</summary>
        <p>
          Las fechas incluyen ambos días en hora de Guayaquil. Cada navegador se cuenta una vez por
          período y grupo. Un visitante puede figurar en varias campañas. Los leads se cuentan
          aparte de las solicitudes de reserva.
        </p>
        <p>
          Las dos primeras tasas muestran qué porcentaje consultó disponibilidad y qué porcentaje de
          quienes consultaron también solicitó una reserva en el período. Después se mide la
          proporción de solicitudes confirmadas y la de confirmadas pagadas por completo.
        </p>
        <p>
          Las confirmadas incluyen vehículos entregados y alquileres completados. Los ingresos
          incluyen abonos aprobados hasta hoy. Se excluyen cobros anulados, devueltos y de reservas
          canceladas o expiradas.
        </p>
        <p>
          La inversión se introduce manualmente en USD por día, fuente y campaña. Un guion indica
          que faltan datos o que la tasa no se puede calcular.
        </p>
        <p>
          El CSV contiene todas las campañas del período. Revísalo antes de adjuntarlo en Claude y
          pide «Compara CPA, ROAS y tasas por plataforma. Señala datos incompletos, diferencias de
          volumen y dos pruebas para mejorar las reservas pagadas».
        </p>
      </details>
      <SpendDrawer :target="target" :report="report" @close="target = null" @saved="load" />
    </template>
  </div>
</template>

<style scoped lang="scss">
.campaigns {
  &__filters {
    @include flex(row, flex-end, flex-start, 0.5rem);
    flex-wrap: wrap;
    margin-bottom: 1rem;
    label {
      flex: 1 1 125px;
      max-width: 180px;
      margin: 0;
    }
    input {
      margin-top: 0.3rem;
      padding-inline: 0.6rem;
    }
    button {
      padding-inline: 1rem;
    }
  }
  :deep(.phead__subtitle) {
    color: $ink-soft;
  }
  :deep(.phead__actions) {
    justify-content: flex-start;
    button {
      padding-inline: 1rem;
      font-size: $text-sm;
    }
  }
  p,
  summary {
    font-size: $text-sm;
    color: $ink-soft;
    margin: 1rem 0;
  }
  summary {
    font-weight: 700;
    cursor: pointer;
    padding: 0.8rem 0;
  }
  &__sk {
    height: 210px;
    border-radius: 14px;
  }
  &__sk-row {
    margin-top: 1rem;
    height: 52px;
  }
}
</style>
