<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from '@/i18n'
import { site } from '@/config/site'
import { useBusiness } from '@/composables/content/useBusiness'

/**
 * Columna de contacto y atención: siempre visible (también en móvil). Los
 * horarios acordados con el cliente salen de i18n mientras el panel conserve
 * el texto por defecto; si el dueño lo edita, manda lo suyo.
 */
const { t, tx, locale } = useI18n()
const biz = useBusiness()

const hours = computed(() => {
  const own = biz.hours.value
  const isDefault =
    !own ||
    own === tx(site.defaultHours) ||
    own === site.defaultHours.es ||
    own === site.defaultHours.en
  return isDefault ? [t('common.footer.hoursOffice'), t('common.footer.hoursDelivery')] : [own]
})
const email = computed(() => biz.email.value || site.email)
const socials = computed(() =>
  [
    {
      key: 'instagram',
      icon: 'fa-brands fa-instagram',
      url: biz.social.value.instagram,
      label: 'Instagram',
    },
    {
      key: 'facebook',
      icon: 'fa-brands fa-facebook-f',
      url: biz.social.value.facebook,
      label: 'Facebook',
    },
    { key: 'tiktok', icon: 'fa-brands fa-tiktok', url: biz.social.value.tiktok, label: 'TikTok' },
  ].filter((s) => s.url),
)
void locale
</script>

<template>
  <div class="fcontact">
    <h2 class="fcontact__title">{{ t('common.footer.contact') }}</h2>
    <p class="fcontact__row">
      <i class="fa-solid fa-location-dot"></i>{{ biz.address.value || t('common.footer.city') }}
    </p>
    <a
      :href="`tel:${biz.phone.value}`"
      class="fcontact__row fcontact__row--link"
      @click="biz.onCall('footer')"
    >
      <i class="fa-solid fa-phone"></i>{{ biz.phoneDisplay.value }}
    </a>
    <a
      :href="biz.waLink()"
      target="_blank"
      rel="noopener"
      class="fcontact__row fcontact__row--link"
      @click="biz.onWhatsapp('footer')"
    >
      <i class="fa-brands fa-whatsapp"></i>{{ t('common.footer.chat') }}
    </a>
    <a :href="`mailto:${email}`" class="fcontact__row fcontact__row--link">
      <i class="fa-solid fa-envelope"></i>{{ email }}
    </a>
    <ul class="fcontact__hours">
      <li v-for="line in hours" :key="line"><i class="fa-regular fa-clock"></i>{{ line }}</li>
    </ul>
    <div class="fcontact__social" :aria-label="t('home.layout.followUs')">
      <a
        v-for="s in socials"
        :key="s.key"
        :href="s.url"
        target="_blank"
        rel="noopener"
        class="fcontact__social-link"
        :aria-label="s.label"
      >
        <i :class="s.icon"></i>
      </a>
    </div>
    <a
      v-if="biz.mapsUrl.value"
      :href="biz.mapsUrl.value"
      target="_blank"
      rel="noopener"
      class="fcontact__reviews"
    >
      <i class="fa-brands fa-google"></i>
      <span>{{ t('common.footer.reviews') }}</span>
      <i class="fa-solid fa-star fcontact__star" aria-hidden="true"></i>
    </a>
  </div>
</template>

<style scoped lang="scss">
.fcontact {
  @include flex(column, flex-start, flex-start, 0.1rem);
  flex: 1 1 100%;

  @include from('md') {
    flex: 1 1 220px;
  }

  // Escritorio: ocupa la fila de arriba junto a la marca, en dos columnas
  // (canales a la izquierda, horarios y redes a la derecha).
  @include from('lg') {
    display: block;
    columns: 2;
    column-gap: 2.5rem;

    > * {
      break-inside: avoid;
    }
  }

  &__title {
    font-family: $font-principal;
    font-size: $text-xs;
    font-weight: 800;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: $accent;
    margin-bottom: 0.6rem;

    @include from('lg') {
      column-span: all;
    }
  }

  &__row {
    @include flex(row, center, flex-start, 0.6rem);
    min-height: 40px;
    color: $on-dark-soft;
    font-size: 0.94rem;
    font-weight: 500;

    i {
      width: 1rem;
      text-align: center;
      color: $accent;
    }

    &--link {
      transition: color 0.2s ease;
      @include focus-ring($accent);

      @media (hover: hover) {
        &:hover {
          color: $on-dark;
        }
      }
    }
  }

  &__hours {
    list-style: none;
    @include flex(column, flex-start, flex-start, 0.35rem);
    margin-top: 0.5rem;
    font-size: $text-xs;
    color: $on-dark-soft;

    li {
      @include flex(row, flex-start, flex-start, 0.6rem);
      line-height: 1.45;
    }

    i {
      width: 1rem;
      text-align: center;
      margin-top: 0.15rem;
      color: $accent;
    }
  }

  &__social {
    @include flex(row, center, flex-start, 0.5rem);
    margin-top: 0.9rem;
  }

  &__social-link {
    @include flex(row, center, center);
    width: 44px;
    height: 44px;
    border-radius: 50%;
    border: 1px solid rgba($on-dark, 0.18);
    color: $on-dark;
    transition:
      background-color 0.25s ease,
      color 0.25s ease,
      transform 0.3s $ease-spring;
    @include focus-ring($accent);

    @media (hover: hover) {
      &:hover {
        background: $accent;
        color: $navy;
        transform: translateY(-3px);
      }
    }
  }

  // Badge de reseñas: solo aparece cuando el panel tiene la ficha de Google
  &__reviews {
    @include flex(row, center, flex-start, 0.5rem);
    margin-top: 0.9rem;
    min-height: 40px;
    padding: 0 0.9rem;
    border-radius: $radius-pill;
    border: 1px solid rgba($on-dark, 0.18);
    background: rgba($on-dark, 0.05);
    font-size: $text-xs;
    font-weight: 700;
    color: $on-dark;
    transition: background-color 0.25s ease;
    @include focus-ring($accent);

    @media (hover: hover) {
      &:hover {
        background: rgba($on-dark, 0.12);
      }
    }
  }

  &__star {
    color: $accent;
  }
}
</style>
