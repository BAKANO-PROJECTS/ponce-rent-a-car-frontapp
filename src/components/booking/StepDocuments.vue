<script setup lang="ts">
import { useI18n } from '@/i18n'
import DocumentUploader from './DocumentUploader.vue'

/** Paso 7: fotos de la licencia y de la cédula o pasaporte. El equipo valida los datos antes de aprobar. */
const { t } = useI18n()
</script>

<template>
  <div class="docs">
    <p class="docs__intro"><i class="fa-solid fa-user-check"></i>{{ t('booking.documents.intro') }}</p>
    <DocumentUploader kind="license" icon="fa-solid fa-id-card" :title="t('booking.documents.license')" />
    <DocumentUploader kind="identity" icon="fa-regular fa-id-card" :title="t('booking.documents.identity')" />
    <p class="docs__privacy"><i class="fa-solid fa-lock"></i>{{ t('booking.documents.privacy') }}</p>
  </div>
</template>

<style scoped lang="scss">
.docs {
  @include flex(column, stretch, flex-start, 1rem);

  &__intro {
    @include flex(row, flex-start, flex-start, 0.5rem);
    padding: 0.75rem 0.9rem;
    border-radius: $radius-md;
    background: $blue-soft;
    font-size: $text-sm;
    color: $blue-deep;

    i {
      margin-top: 0.15rem;
    }
  }

  &__privacy {
    @include flex(row, center, flex-start, 0.5rem);
    font-size: $text-xs;
    color: $ink-muted;
  }
}
</style>
