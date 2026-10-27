<script setup lang="ts">
import { ref } from 'vue'
import { useI18n } from '@/i18n'
import { rules, useForm } from '@/composables/content/useForm'
import { useLeadSubmit } from '@/composables/content/useLeadSubmit'
import FormField from './FormField.vue'
import PhoneField from './PhoneField.vue'
import FormSuccess from './FormSuccess.vue'

/** Postulación al programa de afiliados → lead "partner" en el mini CRM. */
const KINDS = ['travel_agent', 'hotel', 'concierge', 'corporate', 'professional', 'other'] as const

const { t } = useI18n()
const { send } = useLeadSubmit('partner')
const code = ref('')

const {
  form,
  errors,
  submitting,
  apiError,
  done,
  validateField: v,
  revalidate: r,
  submit,
  reset,
} = useForm(
  { name: '', whatsapp: '', city: 'Guayaquil', kind: '', comments: '' },
  { name: rules.required, whatsapp: rules.e164, city: rules.required, kind: rules.required },
  'affiliate-form',
)

function onSubmit() {
  return submit(async () => {
    // El CRM no tiene campo de ciudad ni de tipo: viajan en el comentario y en "empresa".
    const kind = t(`content.affiliate.kinds.${form.kind}`)
    const lead = await send({
      name: form.name.trim(),
      phone: form.whatsapp,
      company: kind,
      comments: [`Afiliado · ${kind} · ${form.city.trim()}`, form.comments.trim()]
        .filter(Boolean)
        .join('\n'),
    })
    code.value = lead.code
  })
}
</script>

<template>
  <div class="aform">
    <Transition name="fade" mode="out-in">
      <FormSuccess
        v-if="done"
        :title="t('content.affiliate.successTitle')"
        :text="t('content.affiliate.successText')"
        :code="code"
      >
        <button type="button" class="btn btn--ghost" @click="reset">
          {{ t('content.form.another') }}
        </button>
      </FormSuccess>

      <form v-else id="affiliate-form" class="aform__form" novalidate @submit.prevent="onSubmit">
        <div class="aform__row">
          <FormField id="af-name" v-slot="a" :label="t('content.form.name')" :error="errors.name">
            <input
              v-model="form.name"
              :id="a.id"
              :aria-describedby="a.describedby"
              :aria-invalid="a.invalid"
              autocomplete="name"
              @blur="v('name')"
              @input="r('name')"
            />
          </FormField>
          <PhoneField
            id="af-wa"
            v-model="form.whatsapp"
            :label="t('content.affiliate.whatsapp')"
            :error="errors.whatsapp"
            @blur="v('whatsapp')"
            @update:model-value="r('whatsapp')"
          />
        </div>
        <div class="aform__row">
          <FormField
            id="af-city"
            v-slot="a"
            :label="t('content.affiliate.city')"
            :error="errors.city"
          >
            <input
              v-model="form.city"
              :id="a.id"
              :aria-describedby="a.describedby"
              :aria-invalid="a.invalid"
              autocomplete="address-level2"
              @blur="v('city')"
              @input="r('city')"
            />
          </FormField>
          <FormField
            id="af-kind"
            v-slot="a"
            :label="t('content.affiliate.kind')"
            :error="errors.kind"
          >
            <select
              v-model="form.kind"
              :id="a.id"
              :aria-describedby="a.describedby"
              :aria-invalid="a.invalid"
              @blur="v('kind')"
              @change="r('kind')"
            >
              <option value="" disabled>{{ t('content.form.choose') }}</option>
              <option v-for="k in KINDS" :key="k" :value="k">
                {{ t(`content.affiliate.kinds.${k}`) }}
              </option>
            </select>
          </FormField>
        </div>
        <FormField id="af-comments" v-slot="a" :label="t('content.affiliate.comments')" optional>
          <textarea
            v-model="form.comments"
            :id="a.id"
            :aria-describedby="a.describedby"
            rows="3"
            :placeholder="t('content.affiliate.commentsPh')"
          ></textarea>
        </FormField>
        <p v-if="apiError" class="aform__api" role="alert">
          <i class="fa-solid fa-triangle-exclamation" aria-hidden="true"></i> {{ apiError }}
        </p>
        <button
          type="submit"
          class="btn btn--primary btn--lg btn--block"
          :disabled="submitting"
          :aria-busy="submitting"
        >
          <i
            :class="submitting ? 'fa-solid fa-circle-notch fa-spin' : 'fa-solid fa-paper-plane'"
            aria-hidden="true"
          ></i>
          {{ submitting ? t('content.form.sending') : t('content.affiliate.submit') }}
        </button>
        <p class="aform__privacy">
          <i class="fa-solid fa-lock"></i>{{ t('content.form.privacy') }}
        </p>
      </form>
    </Transition>
  </div>
</template>

<style scoped lang="scss">
.aform {
  @include card;
  border-radius: $radius-lg;
  padding: 1.5rem 1.15rem;
  box-shadow: $shadow-md;

  @include from('md') {
    padding: 2.25rem;
  }

  &__form {
    @include flex(column, stretch, flex-start, 1rem);
  }

  &__row {
    @include flex-cards(220px, 1rem);
  }

  &__api {
    @include flex(row, center, flex-start, 0.5rem);
    padding: 0.8rem 1rem;
    border-radius: $radius-sm;
    background: $danger-bg;
    color: $danger;
    font-weight: 600;
    font-size: $text-sm;
  }

  &__privacy {
    @include flex(row, center, flex-start, 0.5rem);
    font-size: $text-xs;
    color: $ink-muted;
  }
}
</style>
