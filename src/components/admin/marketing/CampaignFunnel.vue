<script setup lang="ts">
import { computed } from 'vue'
import type { Metrics } from '@/services/marketing.service'
import { money } from '@/utils/format'

const props = defineProps<{ totals: Metrics }>()
const stages = computed(
  () =>
    [
      ['Visitantes', props.totals.visitors, null],
      ['Consultaron disponibilidad', props.totals.availability, props.totals.availabilityRate],
      ['Solicitudes', props.totals.requests, props.totals.requestRate],
      ['Confirmadas', props.totals.confirmed, props.totals.confirmationRate],
      ['Pagadas', props.totals.paid, props.totals.paymentRate],
    ] as const,
)
</script>

<template>
  <section class="funnel" aria-label="Resultados comerciales">
    <dl class="funnel__totals">
      <div>
        <dt>Cobrado</dt>
        <dd>{{ money(totals.revenue, true) }}</dd>
      </div>
      <div>
        <dt>Inversión manual</dt>
        <dd>{{ totals.spend === null ? 'Sin registrar' : money(totals.spend, true) }}</dd>
      </div>
      <div>
        <dt>Leads del CRM</dt>
        <dd>{{ totals.leads }}</dd>
      </div>
    </dl>
    <ol class="funnel__steps">
      <li v-for="([title, count, rate], i) in stages" :key="title">
        <span>{{ title }}</span>
        <b>{{ count }}</b>
        <small v-if="i">{{ rate === null ? '—' : rate + '%' }}</small>
      </li>
    </ol>
  </section>
</template>

<style scoped lang="scss">
.funnel {
  border-radius: 14px;
  background: $navy;
  color: $on-dark;
  padding: 1.2rem;
  font-variant-numeric: tabular-nums;
  &__totals {
    @include flex-cards(118px, 1rem);
    padding-bottom: 1rem;
    border-bottom: 1px solid $navy-3;
    dt {
      font-size: 0.8rem;
    }
    dd {
      font: 800 clamp(1.15rem, 2vw, 1.75rem) $font-display;
      overflow-wrap: anywhere;
    }
    div:first-child {
      flex-basis: 100%;
      color: $accent;
      dd {
        font-size: 1.8rem;
      }
    }
  }
  &__steps {
    @include flex(column, stretch, flex-start, 0.65rem);
    list-style: none;
    margin-top: 1rem;
    li {
      @include flex(row, center, flex-start, 0.35rem);
    }
    span {
      flex: 1;
      font-size: 0.84rem;
    }
    b {
      font: 700 1.1rem $font-display;
    }
    small {
      color: $accent;
      min-width: 4.25rem;
      text-align: right;
    }
    li:first-child {
      padding-right: 4.6rem;
    }
  }
  @include from('md') {
    padding: 1.5rem;
    &__totals div:first-child {
      flex-basis: 22%;
    }
    &__steps {
      flex-direction: row;
      gap: 1rem;
      li,
      li:first-child {
        flex: 1;
        flex-wrap: wrap;
        align-items: baseline;
        padding: 0;
      }
      span {
        flex-basis: 100%;
        min-height: 2.5em;
      }
      small {
        min-width: auto;
      }
      b {
        font-size: 1.4rem;
      }
    }
  }
}
</style>
