<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from '@/i18n'
import { useConsent } from '@/composables/useConsent'
import { useMediaQuery } from '@/composables/useMediaQuery'
import CookiePreferences from './CookiePreferences.vue'

/**
 * Aviso de cookies: una tira abajo, nunca un modal que bloquee. En los
 * asistentes de reserva (meta.focus) se encoge a una línea para no interrumpir
 * el proceso; siempre queda por encima de la barra inferior móvil y por debajo
 * del botón Continuar. En escritorio se ancla abajo a la derecha como una
 * tarjeta estrecha: así no cruza el contenido centrado (botón Continuar,
 * tarjetas del hero) y se percibe como un aviso discreto.
 */
const { t } = useI18n()
const route = useRoute()
const { decided, panelOpen, acceptAll, rejectOptional, openPanel } = useConsent()
const compact = computed(() => Boolean(route.meta.focus))
// En un teléfono el texto largo tapaba las tarjetas del hero: va la versión corta.
const wide = useMediaQuery('(min-width: 768px)')
const short = computed(() => compact.value || !wide.value)

// Se muestra tras un instante para no competir con el primer pantallazo.
const ready = ref(false)
onMounted(() => window.setTimeout(() => (ready.value = true), 900))
const visible = computed(() => ready.value && !decided.value && !panelOpen.value)
</script>

<template>
  <CookiePreferences />
  <Transition name="banner">
    <div
      v-if="visible"
      class="ck"
      :class="{ 'ck--compact': compact }"
      role="region"
      :aria-label="t('common.cookies.title')"
    >
      <div class="ck__inner">
        <span class="ck__icon" aria-hidden="true"><i class="fa-solid fa-cookie-bite"></i></span>
        <div class="ck__text">
          <strong v-if="!short">{{ t('common.cookies.title') }}</strong>
          <p>
            {{ short ? t('common.cookies.short') : t('common.cookies.text') }}
            <RouterLink to="/politica-de-cookies" class="ck__link">{{
              t('common.cookies.policy')
            }}</RouterLink>
            <span aria-hidden="true"> · </span>
            <button type="button" class="ck__link ck__link--btn" @click="openPanel">
              {{ t('common.cookies.configure') }}
            </button>
          </p>
        </div>
        <div class="ck__actions">
          <button type="button" class="ck__btn ck__btn--ghost" @click="rejectOptional">
            {{ t('common.cookies.rejectOptional') }}
          </button>
          <button type="button" class="ck__btn ck__btn--primary" @click="acceptAll">
            {{ t('common.cookies.acceptAll') }}
          </button>
        </div>
      </div>
    </div>
  </Transition>
</template>

<style scoped lang="scss">
.ck {
  position: fixed;
  left: 0;
  right: 0;
  bottom: calc(var(--tabbar-h, 0px) + 0.6rem + env(safe-area-inset-bottom));
  z-index: 57;
  padding-inline: 0.6rem;
  pointer-events: none;

  @include from('md') {
    bottom: 1.25rem;
    padding-inline: 1.25rem;
  }

  // Escritorio: barra fina pegada abajo, fuera del contenido; en los asistentes,
  // tarjeta estrecha a la derecha para no cruzar el botón Continuar.
  @include from('lg') {
    bottom: 0;
    padding-inline: 0;

    &--compact {
      left: auto;
      right: 1.25rem;
      bottom: 1.25rem;
      width: 400px;
    }
  }

  &__inner {
    pointer-events: auto;
    @include container(1040px);
    @include flex(row, flex-start, flex-start, 0.6rem);
    flex-wrap: wrap;
    padding: 0.8rem 0.9rem;
    border-radius: $radius-md;
    background: rgba($navy, 0.96);
    color: $on-dark;
    border: 1px solid rgba($on-dark, 0.12);
    box-shadow: $shadow-lg;
    backdrop-filter: blur(14px);
    -webkit-backdrop-filter: blur(14px);

    @include from('md') {
      align-items: center;
      flex-wrap: nowrap;
      padding: 1rem 1.25rem;
    }

    @include from('lg') {
      max-width: none;
      padding: 0.55rem 2rem;
      border-radius: 0;
      border-width: 1px 0 0;
      box-shadow: 0 -8px 30px rgba($navy, 0.18);
    }
  }

  &--compact &__inner {
    @include from('lg') {
      flex-wrap: wrap;
      align-items: flex-start;
      padding: 1rem 1.1rem;
      border-radius: $radius-md;
      border-width: 1px;
    }
  }

  &__icon {
    display: none;
    @include flex(row, center, center);
    flex: 0 0 auto;
    width: 40px;
    height: 40px;
    border-radius: 12px;
    background: rgba($accent, 0.16);
    color: $accent;

    @include from('md') {
      display: flex;
    }
  }

  &__text {
    flex: 1 1 240px;
    min-width: 0;
    font-size: $text-xs;
    line-height: 1.45;
    color: $on-dark-soft;

    strong {
      display: block;
      font-size: $text-sm;
      color: $on-dark;
      margin-bottom: 0.15rem;
    }

    @include from('lg') {
      strong {
        display: inline;
        margin-right: 0.4rem;
      }

      p {
        display: inline;
      }
    }
  }

  &--compact &__text {
    @include from('lg') {
      strong,
      p {
        display: block;
      }
    }
  }

  &__link {
    color: $accent;
    font-weight: 700;
    text-decoration: underline;
    text-underline-offset: 2px;

    &--btn {
      font: inherit;
      font-weight: 700;
      color: $on-dark-soft;
      min-height: 0;
      padding: 0;
      background: none;
      @include focus-ring($accent);
    }
  }

  &__actions {
    @include flex(row, center, flex-end, 0.4rem);
    flex: 1 1 100%;

    @include from('md') {
      flex: 0 0 auto;
    }

  }

  &--compact &__actions {
    @include from('lg') {
      flex: 1 1 100%;
    }
  }

  &__btn {
    flex: 1 1 0;
    min-height: 40px;
    padding: 0 0.9rem;

    @include from('md') {
      flex: 0 0 auto;
    }
    border-radius: $radius-pill;
    font-size: 0.8rem;
    font-weight: 700;
    white-space: nowrap;
    transition:
      background-color 0.2s ease,
      transform 0.2s $ease;
    @include focus-ring($accent);

    &:active {
      transform: scale(0.97);
    }

    &--ghost {
      border: 1px solid rgba($on-dark, 0.3);
      color: $on-dark;
    }

    &--primary {
      background: $accent;
      color: $navy;
    }
  }

  // Asistentes de reserva: una sola línea, sin título ni icono
  &--compact &__inner {
    padding: 0.6rem 0.8rem;
    gap: 0.5rem;
  }

  &--compact &__text {
    flex-basis: 200px;
  }

  &--compact &__btn {
    min-height: 36px;
    padding-inline: 0.7rem;
    font-size: 0.74rem;
  }

  &--compact &__icon {
    display: none;
  }
}

.banner-enter-active,
.banner-leave-active {
  transition:
    opacity 0.35s ease,
    transform 0.45s $ease;
}

.banner-enter-from,
.banner-leave-to {
  opacity: 0;
  transform: translateY(16px);
}
</style>
