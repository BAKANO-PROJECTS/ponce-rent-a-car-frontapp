<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from '@/i18n'
import { site } from '@/config/site'
import { businessSchema } from '@/composables/useSeo'
import { usePageSeo } from '@/composables/content/usePageSeo'
import { useBusiness } from '@/composables/content/useBusiness'
import PageHero from '@/components/content/PageHero.vue'
import PageSection from '@/components/content/PageSection.vue'
import BenefitGrid from '@/components/content/BenefitGrid.vue'

/** /trabaja-con-nosotros: página corta de reclutamiento. Se postula por WhatsApp o correo. */
const { t } = useI18n()
const biz = useBusiness()

const roleIcons: Record<string, string> = {
  delivery: 'fa-solid fa-key',
  support: 'fa-solid fa-headset',
  ops: 'fa-solid fa-screwdriver-wrench',
  sales: 'fa-solid fa-handshake',
}
const roles = computed(() =>
  Object.entries(roleIcons).map(([k, icon]) => ({
    icon,
    title: t(`content.careers.roles.${k}.title`),
    text: t(`content.careers.roles.${k}.text`),
  })),
)
const email = computed(() => biz.email.value || site.email)
const mailto = computed(
  () => `mailto:${email.value}?subject=${encodeURIComponent(t('content.careers.mailSubject'))}`,
)

const { h1, intro } = usePageSeo({
  key: () => 'careers',
  fallback: () => 'content.careers.seo',
  schema: () => businessSchema(),
})
</script>

<template>
  <div class="careers">
    <PageHero
      :eyebrow="t('content.careers.eyebrow')"
      icon="fa-solid fa-user-tie"
      :title="h1"
      :intro="intro"
    >
      <template #actions>
        <a
          :href="biz.waLink(t('content.careers.waMessage'))"
          target="_blank"
          rel="noopener"
          class="btn btn--whatsapp btn--lg"
          @click="biz.onWhatsapp('careers')"
        >
          <i class="fa-brands fa-whatsapp" aria-hidden="true"></i>{{ t('content.careers.heroCta') }}
        </a>
        <a :href="mailto" class="btn btn--ghost-light btn--lg">
          <i class="fa-solid fa-envelope" aria-hidden="true"></i>{{ t('content.careers.heroMail') }}
        </a>
      </template>
    </PageHero>

    <PageSection
      id="careers-why"
      :eyebrow="t('content.careers.whyEyebrow')"
      :title="t('content.careers.whyTitle')"
      :lead="t('content.careers.whyLead')"
    >
      <BenefitGrid :items="roles" />
    </PageSection>

    <PageSection
      id="careers-how"
      tone="sand"
      :title="t('content.careers.howTitle')"
      :lead="t('content.careers.howText')"
    >
      <div class="careers__actions">
        <a
          :href="biz.waLink(t('content.careers.waMessage'))"
          target="_blank"
          rel="noopener"
          class="btn btn--whatsapp btn--lg"
          @click="biz.onWhatsapp('careers_how')"
        >
          <i class="fa-brands fa-whatsapp" aria-hidden="true"></i>{{ t('content.careers.heroCta') }}
        </a>
        <a :href="mailto" class="btn btn--dark btn--lg">
          <i class="fa-solid fa-envelope" aria-hidden="true"></i>{{ email }}
        </a>
      </div>
    </PageSection>
  </div>
</template>

<style scoped lang="scss">
.careers {
  &__actions {
    @include flex(column, stretch, flex-start, 0.75rem);

    @include from('sm') {
      flex-direction: row;
      flex-wrap: wrap;
      align-items: center;
    }
  }
}
</style>
