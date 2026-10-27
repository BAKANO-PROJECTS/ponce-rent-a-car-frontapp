<script setup lang="ts">
import { nextTick, onBeforeUnmount, ref, watch } from 'vue'
import { useI18n } from '@/i18n'
import { phoneLink, whatsappLink } from '@/config/site'
import { useBodyScroll } from '@/composables/useBodyScroll'
import { useMobileMenu } from '@/composables/useMobileMenu'
import { track } from '@/composables/useAnalytics'
import LangSwitch from './LangSwitch.vue'
import { linkByKey, mobileKeys } from './navLinks'

/**
 * Menú a pantalla completa (móvil y tablet). Se monta por debajo del header
 * para que la X de la hamburguesa siga a mano. Orden y textos: los que pidió
 * el cliente; cada fila tiene 56px de alto para el pulgar.
 */
const { t } = useI18n()
const menu = useMobileMenu()
const panel = ref<HTMLElement | null>(null)
const links = mobileKeys.map(linkByKey)

useBodyScroll(menu.open)

function onKey(e: KeyboardEvent) {
  if (e.key === 'Escape') menu.close()
}

watch(menu.open, async (isOpen) => {
  if (isOpen) {
    window.addEventListener('keydown', onKey)
    await nextTick()
    panel.value?.querySelector<HTMLElement>('a')?.focus({ preventScroll: true })
  } else {
    window.removeEventListener('keydown', onKey)
  }
})
onBeforeUnmount(() => window.removeEventListener('keydown', onKey))

// Etiqueta larga en el menú para las dos entradas que el cliente quiere más explícitas.
const label = (key: string) =>
  key === 'business'
    ? t('common.nav.businessLong')
    : key === 'airport'
      ? t('common.nav.airportLong')
      : t(`common.nav.${key}`)
</script>

<template>
  <Teleport to="body">
    <Transition name="menu">
      <div
        v-if="menu.open.value"
        id="mobile-menu"
        ref="panel"
        class="menu"
        role="dialog"
        aria-modal="true"
        :aria-label="t('common.nav.menu')"
      >
        <nav class="menu__inner">
          <ul class="menu__list">
            <li v-for="(link, i) in links" :key="link.key" class="menu__item" :style="{ '--i': i }">
              <RouterLink :to="link.to" class="menu__link" @click="menu.close">
                <span class="menu__icon"><i :class="link.icon"></i></span>
                <span class="menu__label">
                  {{ label(link.key) }}
                  <small v-if="link.hint">{{ t(`common.nav.${link.hint}`) }}</small>
                </span>
                <i class="fa-solid fa-arrow-right menu__arrow"></i>
              </RouterLink>
            </li>
          </ul>

          <div class="menu__foot menu__item" :style="{ '--i': links.length }">
            <div class="menu__contact">
              <a
                :href="whatsappLink()"
                target="_blank"
                rel="noopener"
                class="btn btn--whatsapp"
                @click="track('whatsapp_open', { from: 'menu' })"
              >
                <i class="fa-brands fa-whatsapp"></i>{{ t('common.nav.whatsappDirect') }}
              </a>
              <a
                :href="phoneLink"
                class="btn btn--ghost-light"
                @click="track('call_click', { from: 'menu' })"
              >
                <i class="fa-solid fa-phone"></i>{{ t('common.nav.call') }}
              </a>
            </div>
            <p class="menu__bilingual">
              <i class="fa-solid fa-language"></i>{{ t('common.nav.bilingual') }}
            </p>
            <div class="menu__lang">
              <span>{{ t('common.lang.label') }}</span>
              <LangSwitch />
            </div>
          </div>
        </nav>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped lang="scss">
.menu {
  position: fixed;
  inset: 0;
  z-index: 55;
  padding-top: var(--header-h);
  background:
    radial-gradient(120% 60% at 100% 0%, rgba($blue, 0.35), transparent 60%),
    radial-gradient(90% 50% at 0% 100%, rgba($accent, 0.12), transparent 60%), $navy;
  color: $on-dark;
  overflow-y: auto;
  overscroll-behavior: contain;

  &__inner {
    @include container(640px);
    @include flex(column, stretch, flex-start, 1.25rem);
    padding-block: 0.5rem calc(2rem + var(--tabbar-h) + env(safe-area-inset-bottom));
  }

  &__list {
    list-style: none;
    @include flex(column, stretch, flex-start);
  }

  &__link {
    @include flex(row, center, flex-start, 0.9rem);
    min-height: 56px;
    padding: 0.3rem 0.25rem;
    border-bottom: 1px solid rgba($on-dark, 0.08);
    font-family: $font-display;
    font-size: 1.12rem;
    font-weight: 700;
    font-stretch: 110%;
    letter-spacing: -0.01em;
    transition: color 0.2s ease;
    @include focus-ring($accent);

    &.router-link-active {
      color: $accent;
    }

    &:active .menu__arrow {
      transform: translateX(4px);
    }
  }

  &__icon {
    @include flex(row, center, center);
    flex: 0 0 auto;
    width: 36px;
    height: 36px;
    border-radius: 11px;
    background: rgba($on-dark, 0.07);
    color: $accent;
    font-size: 0.9rem;
  }

  &__label {
    flex: 1;
    @include flex(column, flex-start, center);
    line-height: 1.15;

    small {
      font-family: $font-principal;
      font-size: 0.72rem;
      font-weight: 500;
      color: $on-dark-soft;
      letter-spacing: 0;
    }
  }

  &__arrow {
    font-size: 0.85rem;
    opacity: 0.5;
    transition: transform 0.25s $ease;
  }

  &__foot {
    @include flex(column, stretch, flex-start, 0.75rem);
  }

  // Dos botones de impacto, lado a lado, al alcance del pulgar
  &__contact {
    @include flex(row, stretch, stretch, 0.6rem);

    > * {
      flex: 1 1 0;
      min-width: 0;
      padding-inline: 0.75rem;
      font-size: 0.88rem;
    }
  }

  &__bilingual {
    @include flex(row, center, center, 0.5rem);
    font-size: $text-xs;
    font-weight: 600;
    color: $on-dark-soft;

    i {
      color: $accent;
    }
  }

  &__lang {
    @include flex(row, center, space-between);
    padding-top: 0.5rem;
    border-top: 1px solid rgba($on-dark, 0.08);
    font-size: $text-sm;
    color: $on-dark-soft;
  }

  // Los enlaces entran escalonados, uno tras otro
  &__item {
    transition:
      opacity 0.45s $ease,
      transform 0.5s $ease;
    transition-delay: calc(80ms + var(--i, 0) * 30ms);
  }
}

.menu-enter-active,
.menu-leave-active {
  transition:
    opacity 0.3s ease,
    transform 0.45s $ease;
}

.menu-leave-active {
  transition-duration: 0.2s;
}

.menu-enter-from,
.menu-leave-to {
  opacity: 0;
  transform: translateY(-12px);
}

.menu-enter-from .menu__item {
  opacity: 0;
  transform: translateY(16px);
}

.menu-leave-active .menu__item {
  transition-delay: 0ms;
}
</style>
