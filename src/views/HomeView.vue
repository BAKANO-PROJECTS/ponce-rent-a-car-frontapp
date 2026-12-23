<script setup lang="ts">
import { ref } from 'vue'
import { useI18n } from '@/i18n'
import { publicService } from '@/services/public.service'
import { businessSchema, useSeo } from '@/composables/useSeo'
import type { SeoPage } from '@/types'
import HomeHero from '@/components/home/HomeHero.vue'
import HomeCategories from '@/components/home/HomeCategories.vue'
import HomeSteps from '@/components/home/HomeSteps.vue'
import HomeDelivery from '@/components/home/HomeDelivery.vue'
import HomeWhy from '@/components/home/HomeWhy.vue'
import HomeCommunity from '@/components/home/HomeCommunity.vue'
import HomeHub from '@/components/home/HomeHub.vue'
import HomeFaq from '@/components/home/HomeFaq.vue'
import HomeFinalCta from '@/components/home/HomeFinalCta.vue'

const { t, locale } = useI18n()

// SEO editable desde el panel; si el API no responde, el copy del i18n.
const seoPage = ref<SeoPage | null>(null)
publicService
  .seo('home')
  .then((page) => (seoPage.value = page))
  .catch(() => {})

// useSeo ya agrega la marca al final: se quita si el título editable la trae.
const stripBrand = (title: string) => title.replace(/\s*[|—–-]\s*Ponce.s Rent a Car\s*$/i, '')

useSeo(() => ({
  title: stripBrand(seoPage.value?.title?.[locale.value] || '') || t('home.seo.title'),
  description: seoPage.value?.description?.[locale.value] || t('home.seo.description'),
  canonicalPath: '/',
  image: seoPage.value?.ogImage || undefined,
  schema: businessSchema(),
}))
</script>

<template>
  <div class="home">
    <HomeHero />
    <HomeCategories />
    <HomeSteps />
    <HomeDelivery />
    <HomeWhy />
    <HomeCommunity />
    <HomeHub />
    <HomeFaq />
    <HomeFinalCta />
  </div>
</template>

<style scoped lang="scss">
.home {
  overflow-x: clip;
}
</style>
