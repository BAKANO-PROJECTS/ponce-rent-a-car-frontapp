<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from '@/i18n'
import { businessSchema } from '@/composables/useSeo'
import { usePageSeo } from '@/composables/content/usePageSeo'
import { useBusiness } from '@/composables/content/useBusiness'
import { IMAGES } from '@/composables/content/images'
import PageHero from '@/components/content/PageHero.vue'
import PageSection from '@/components/content/PageSection.vue'
import BenefitGrid from '@/components/content/BenefitGrid.vue'
import StepsList from '@/components/content/StepsList.vue'
import AffiliateForm from '@/components/content/AffiliateForm.vue'

/**
 * /socio-sobre-ruedas: programa de afiliados. Agentes de viaje, hoteles,
 * conserjes y profesionales que recomiendan la flota y ganan por cada reserva.
 */
const { t } = useI18n()
const biz = useBusiness()

const benefitIcons: Record<string, string> = {
  commission: 'fa-solid fa-sack-dollar',
  corporate: 'fa-solid fa-building-circle-check',
  zero: 'fa-solid fa-hand-holding-heart',
  track: 'fa-solid fa-list-check',
}
const benefits = computed(() =>
  Object.entries(benefitIcons).map(([k, icon]) => ({
    icon,
    title: t(`content.affiliate.benefits.${k}.title`),
    text: t(`content.affiliate.benefits.${k}.text`),
  })),
)

const stepIcons = [
  'fa-solid fa-paper-plane',
  'fa-solid fa-ticket',
  'fa-solid fa-share-nodes',
  'fa-solid fa-wallet',
]
const steps = computed(() =>
  (['apply', 'code', 'refer', 'earn'] as const).map((k, i) => ({
    icon: stepIcons[i] ?? '',
    title: t(`content.affiliate.steps.${k}.title`),
    text: t(`content.affiliate.steps.${k}.text`),
  })),
)

const { h1, intro } = usePageSeo({
  key: () => 'affiliate',
  fallback: () => 'content.affiliate.seo',
  image: () => IMAGES.partner,
  schema: () => businessSchema(),
})
</script>

<template>
  <div class="affiliate">
    <PageHero
      :eyebrow="t('content.affiliate.eyebrow')"
      icon="fa-solid fa-handshake"
      :title="h1"
      :intro="intro"
      :image="IMAGES.partner"
      :image-alt="t('content.affiliate.heroAlt')"
    >
      <template #actions>
        <a href="#afiliado-form" class="btn btn--primary btn--lg">
          {{ t('content.affiliate.heroCta') }}
          <i class="fa-solid fa-arrow-down" aria-hidden="true"></i>
        </a>
        <a
          :href="biz.waLink(t('content.cta.waMessage'))"
          target="_blank"
          rel="noopener"
          class="btn btn--ghost-light btn--lg"
          @click="biz.onWhatsapp('affiliate_hero')"
        >
          <i class="fa-brands fa-whatsapp" aria-hidden="true"></i
          >{{ t('content.affiliate.heroWa') }}
        </a>
      </template>
    </PageHero>

    <PageSection
      id="affiliate-who"
      :eyebrow="t('content.affiliate.whoEyebrow')"
      :title="t('content.affiliate.whoTitle')"
      :lead="t('content.affiliate.whoLead')"
    >
      <BenefitGrid :items="benefits" />
    </PageSection>

    <PageSection
      id="affiliate-steps"
      tone="sand"
      :eyebrow="t('content.affiliate.stepsEyebrow')"
      :title="t('content.affiliate.stepsTitle')"
    >
      <StepsList :steps="steps" />
    </PageSection>

    <section id="afiliado-form" class="affiliate__form" aria-labelledby="affiliate-form-title">
      <div class="affiliate__inner">
        <div v-reveal class="affiliate__copy">
          <p class="affiliate__eyebrow">{{ t('content.affiliate.formEyebrow') }}</p>
          <h2 id="affiliate-form-title" class="affiliate__title">
            {{ t('content.affiliate.formTitle') }}
          </h2>
          <p class="affiliate__lead">{{ t('content.affiliate.formLead') }}</p>
          <RouterLink to="/socio-propietario" class="affiliate__owner">
            <i class="fa-solid fa-key" aria-hidden="true"></i>
            <span
              >{{ t('common.nav.ownerPartner') }}: {{ t('common.footer.ownerPartnerText') }}</span
            >
            <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>
          </RouterLink>
        </div>
        <div v-reveal="120" class="affiliate__card">
          <AffiliateForm />
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped lang="scss">
.affiliate {
  &__form {
    padding: $space-xl 0;
    background: $navy;
    scroll-margin-top: var(--header-h);
  }

  &__inner {
    @include container;
    @include flex(column, stretch, flex-start, 2rem);

    @include from('lg') {
      flex-direction: row;
      align-items: flex-start;
      gap: 4rem;
    }
  }

  &__copy {
    @include from('lg') {
      flex: 1 1 38%;
      position: sticky;
      top: calc(var(--header-h) + 2rem);
    }
  }

  &__card {
    min-width: 0;

    @include from('lg') {
      flex: 1 1 62%;
    }
  }

  &__eyebrow {
    @include eyebrow;
    color: $accent;
  }

  &__title {
    @include display($display-sm);
    color: $surface;
    margin-top: 0.6rem;
  }

  &__lead {
    margin-top: 0.75rem;
    color: $on-dark-soft;
  }

  // Puente al otro programa: quien tiene un auto y no clientes va a /socio-propietario
  &__owner {
    @include flex(row, center, flex-start, 0.6rem);
    margin-top: 1.5rem;
    padding: 0.8rem 1rem;
    border-radius: $radius-md;
    border: 1px dashed rgba($on-dark, 0.3);
    color: $on-dark-soft;
    font-size: $text-sm;
    transition: border-color 0.25s ease;
    @include focus-ring($accent);

    span {
      flex: 1;
    }

    i:first-child {
      color: $accent;
    }

    &:hover {
      border-color: $accent;
    }
  }
}
</style>
