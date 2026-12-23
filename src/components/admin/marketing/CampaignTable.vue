<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import AdminTable from '@/components/admin/AdminTable.vue'
import Pagination from '@/components/admin/Pagination.vue'
import SearchBar from '@/components/admin/SearchBar.vue'
import type { Campaign, Report } from '@/services/marketing.service'
import type { Column } from '@/types/admin'
import { money } from '@/utils/format'

const props = defineProps<{ report: Report }>()
const emit = defineEmits<{ spend: [target: Campaign] }>()
const grouped = ref(false)
const q = ref('')
const page = ref(1)
const size = 10
const rows = computed(() => {
  const records = grouped.value
    ? props.report.bySource.map((r) => ({ ...r, campaign: '' }))
    : props.report.rows
  return records
    .map((r) => ({ ...r, key: r.source + ' ' + r.campaign }))
    .filter((r) => r.key.includes(q.value.toLowerCase()))
})
const visible = computed(() => rows.value.slice((page.value - 1) * size, page.value * size))
watch(rows, () => {
  page.value = 1
})
const columns = computed<Column[]>(() => [
  { key: 'source', label: grouped.value ? 'Plataforma' : 'Campaña' },
  { key: 'visitors', label: 'Visitantes', align: 'right' },
  { key: 'availability', label: 'Consultas', align: 'right' },
  { key: 'requests', label: 'Solicitudes', align: 'right' },
  { key: 'confirmed', label: 'Confirmadas', align: 'right' },
  { key: 'paid', label: 'Pagadas', align: 'right' },
  { key: 'revenue', label: 'Cobrado', align: 'right' },
  { key: 'spend', label: 'Inversión', align: 'right' },
  ...(grouped.value
    ? []
    : [
        { key: 'cpa', label: 'CPA', align: 'right' as const },
        { key: 'roas', label: 'ROAS', align: 'right' as const },
      ]),
  { key: 'leads', label: 'Leads', align: 'right' },
])
</script>

<template>
  <section class="summary">
    <div class="summary__tools">
      <div role="group" aria-label="Agrupar resultados">
        <button type="button" :aria-pressed="!grouped" @click="grouped = false">Campañas</button>
        <button type="button" :aria-pressed="grouped" @click="grouped = true">Plataformas</button>
      </div>
      <SearchBar v-model="q" placeholder="Buscar en la tabla" />
    </div>
    <AdminTable :rows="visible" :columns="columns" row-key="key" empty-title="Sin coincidencias">
      <template #cell-source="{ row }">
        <strong class="summary__name">{{ row.campaign || row.source }}</strong>
        <button
          v-if="row.campaign"
          class="summary__action"
          type="button"
          :aria-label="'Registrar inversión de ' + row.key"
          @click="emit('spend', row)"
        >
          {{ row.source }} · Inversión <i class="fa-solid fa-pen" aria-hidden="true"></i>
        </button>
      </template>
      <template #cell-revenue="{ row }"
        ><strong>{{ money(row.revenue, true) }}</strong></template
      >
      <template #cell-spend="{ row }">
        {{ row.spend === null ? '—' : money(row.spend, true) }}
        <small v-if="row.spendDays && !grouped"
          >{{ row.spendDays }} {{ row.spendDays === 1 ? 'día' : 'días' }}</small
        >
      </template>
      <template #cell-cpa="{ row }">{{ row.cpa === null ? '—' : money(row.cpa, true) }}</template>
      <template #cell-roas="{ row }">{{ row.roas === null ? '—' : row.roas + '×' }}</template>
      <template #cell-availability="{ row }">
        {{ row.availability }}
        <small v-if="row.availabilityRate !== null">{{ row.availabilityRate }}%</small>
      </template>
      <template #cell-requests="{ row }">
        {{ row.requests }}
        <small v-if="row.requestRate !== null">{{ row.requestRate }}%</small>
      </template>
      <template #cell-confirmed="{ row }">
        {{ row.confirmed }}
        <small v-if="row.confirmationRate !== null">{{ row.confirmationRate }}%</small>
      </template>
      <template #cell-paid="{ row }">
        {{ row.paid }}
        <small v-if="row.paymentRate !== null">{{ row.paymentRate }}%</small>
      </template>
    </AdminTable>
    <div class="summary__tools">
      <Pagination v-model:page="page" :pages="Math.ceil(rows.length / size)" :total="rows.length" />
    </div>
  </section>
</template>

<style scoped lang="scss">
.summary {
  @include card;
  min-width: 0;
  font-variant-numeric: tabular-nums;
  overflow: hidden;
  &__tools {
    @include flex(row, center, space-between, 0.75rem);
    flex-wrap: wrap;
    padding: 1rem;
    [role='group'] {
      @include flex(row, center, center, 0.5rem);
      button {
        min-height: 44px;
        font-size: $text-sm;
        padding: 0.5rem 0.85rem;
        border-radius: $radius-pill;
        font-weight: 700;
        color: $ink-soft;
        &[aria-pressed='true'] {
          background: $navy;
          color: $surface;
        }
      }
    }
  }
  &__name {
    display: block;
    overflow-wrap: anywhere;
    color: $ink;
  }
  &__action {
    min-height: 44px;
    color: $blue-deep;
    font-size: 0.8rem;
    font-weight: 700;
    white-space: nowrap;
  }
  small {
    display: block;
    color: $blue-deep;
    font-weight: 600;
  }
  :deep(.atable__table) {
    th,
    td {
      padding: 0.8rem 0.42rem;
      white-space: nowrap;
    }
    th {
      color: $ink-soft;
      letter-spacing: 0.02em;
      font-size: 0.72rem;
      text-transform: none;
    }
    th:first-child,
    td:first-child {
      position: sticky;
      left: 0;
      background: $surface;
      padding-left: 1rem;
      border-right: 1px solid $line;
      min-width: 140px;
      max-width: 180px;
      white-space: normal;
    }
  }
  :deep(.atable__pair dt) {
    color: $ink-soft;
  }
  :deep(.pager) {
    width: 100%;
    padding: 0;
  }
}
</style>
