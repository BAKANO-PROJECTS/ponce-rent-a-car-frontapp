<script setup lang="ts">
import { reactive, watch } from 'vue'
import { useI18n } from '@/i18n'
import { useConsent } from '@/composables/useConsent'
import { useConsentSync } from '@/composables/useConsentSync'
import { useBodyScroll } from '@/composables/useBodyScroll'

/** Panel de preferencias: tres categorías, las necesarias siempre encendidas. */
const { t } = useI18n()
const { consent, panelOpen, save, acceptAll, closePanel } = useConsent()
const { pending, failed, retry } = useConsentSync()
const draft = reactive({ analytics: false, marketing: false })

watch(
  panelOpen,
  (open) => {
    if (open)
      Object.assign(draft, {
        analytics: Boolean(consent.value?.analytics),
        marketing: Boolean(consent.value?.marketing),
      })
  },
  { immediate: true },
)
useBodyScroll(panelOpen)

function onSave() {
  save({ ...draft })
  closePanel()
}

function onAll() {
  acceptAll()
  closePanel()
}

const toggles = [
  { key: 'analytics', icon: 'fa-solid fa-chart-simple' },
  { key: 'marketing', icon: 'fa-solid fa-bullhorn' },
] as const
</script>

<template>
  <Teleport to="body">
    <Transition name="fade">
      <div
        v-if="panelOpen"
        class="prefs"
        role="dialog"
        aria-modal="true"
        :aria-label="t('common.cookies.prefsTitle')"
        @click.self="closePanel"
      >
        <div class="prefs__card">
          <header class="prefs__head">
            <h2 class="prefs__title">{{ t('common.cookies.prefsTitle') }}</h2>
            <button
              type="button"
              class="prefs__close"
              :aria-label="t('common.actions.close')"
              @click="closePanel"
            >
              <i class="fa-solid fa-xmark"></i>
            </button>
          </header>
          <p class="prefs__text">{{ t('common.cookies.prefsText') }}</p>
          <p v-if="pending" role="status">{{ t('common.cookies.withdrawalPending') }}</p>
          <button v-if="failed" type="button" class="btn btn--ghost" @click="retry">
            {{ t('common.actions.retry') }}
          </button>

          <ul class="prefs__list">
            <li class="prefs__item">
              <span class="prefs__icon"><i class="fa-solid fa-shield-halved"></i></span>
              <div class="prefs__body">
                <strong>{{ t('common.cookies.necessary') }}</strong>
                <p>{{ t('common.cookies.necessaryText') }}</p>
              </div>
              <span class="prefs__always">{{ t('common.cookies.alwaysOn') }}</span>
            </li>
            <li v-for="tg in toggles" :key="tg.key" class="prefs__item">
              <span class="prefs__icon"><i :class="tg.icon"></i></span>
              <div class="prefs__body">
                <label :for="`ck-${tg.key}`"
                  ><strong>{{ t(`common.cookies.${tg.key}`) }}</strong></label
                >
                <p>{{ t(`common.cookies.${tg.key}Text`) }}</p>
              </div>
              <span class="prefs__switch">
                <input
                  :id="`ck-${tg.key}`"
                  v-model="draft[tg.key]"
                  type="checkbox"
                  role="switch"
                  :aria-checked="draft[tg.key]"
                />
                <span class="prefs__knob" aria-hidden="true"></span>
              </span>
            </li>
          </ul>

          <div class="prefs__actions">
            <button type="button" class="btn btn--ghost" @click="onSave">
              {{ t('common.cookies.save') }}
            </button>
            <button type="button" class="btn btn--primary" @click="onAll">
              {{ t('common.cookies.acceptAll') }}
            </button>
          </div>
          <RouterLink to="/politica-de-cookies" class="prefs__policy" @click="closePanel">
            {{ t('common.cookies.policy') }} <i class="fa-solid fa-arrow-right"></i>
          </RouterLink>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped lang="scss">
.prefs {
  position: fixed;
  inset: 0;
  z-index: 90;
  @include flex(column, center, flex-end);
  padding: 0;
  background: $overlay;

  @include from('md') {
    justify-content: center;
    padding: 1.5rem;
  }

  &__card {
    width: 100%;
    max-width: 560px;
    max-height: calc(100dvh - 2rem);
    overflow-y: auto;
    @include flex(column, stretch, flex-start, 0.9rem);
    padding: 1.35rem 1.25rem calc(1.25rem + env(safe-area-inset-bottom));
    border-radius: $radius-lg $radius-lg 0 0;
    background: $surface;
    color: $ink;
    box-shadow: $shadow-lg;

    @include from('md') {
      padding: 1.75rem;
      border-radius: $radius-lg;
    }
  }

  &__head {
    @include flex(row, center, space-between, 1rem);
  }

  &__title {
    font-size: $text-xl;
  }

  &__close {
    @include flex(row, center, center);
    width: 40px;
    height: 40px;
    border-radius: 50%;
    background: $sand;
    color: $ink;
    @include focus-ring($blue);
  }

  &__text {
    font-size: $text-sm;
    color: $ink-soft;
  }

  &__list {
    list-style: none;
    @include flex(column, stretch, flex-start, 0.5rem);
  }

  &__item {
    @include flex(row, center, flex-start, 0.8rem);
    padding: 0.85rem 0.9rem;
    border-radius: $radius-md;
    background: $paper;
    border: 1px solid $line;
  }

  &__icon {
    @include flex(row, center, center);
    flex: 0 0 auto;
    width: 38px;
    height: 38px;
    border-radius: 11px;
    background: $blue-soft;
    color: $blue;
    font-size: 0.95rem;
  }

  &__body {
    flex: 1;
    min-width: 0;

    label {
      margin: 0;
      font-size: $text-base;
      color: $ink;
      cursor: pointer;
    }

    p {
      font-size: $text-xs;
      color: $ink-muted;
      line-height: 1.4;
    }
  }

  &__always {
    flex: 0 0 auto;
    font-size: 0.66rem;
    font-weight: 800;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: $success;
  }

  // Interruptor accesible: el input real queda encima, invisible
  &__switch {
    position: relative;
    flex: 0 0 auto;
    width: 46px;
    height: 26px;

    input {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      min-height: 0;
      margin: 0;
      padding: 0;
      opacity: 0;
      cursor: pointer;
      z-index: 1;
    }
  }

  &__knob {
    position: absolute;
    inset: 0;
    border-radius: $radius-pill;
    background: $line-strong;
    transition: background-color 0.25s ease;

    &::after {
      content: '';
      position: absolute;
      top: 3px;
      left: 3px;
      width: 20px;
      height: 20px;
      border-radius: 50%;
      background: $surface;
      box-shadow: $shadow-sm;
      transition: transform 0.3s $ease-spring;
    }
  }

  input:checked + &__knob {
    background: $success;

    &::after {
      transform: translateX(20px);
    }
  }

  input:focus-visible + &__knob {
    outline: 2px solid $blue;
    outline-offset: 2px;
  }

  &__actions {
    @include flex(column, stretch, flex-start, 0.6rem);
    margin-top: 0.25rem;

    @include from('sm') {
      flex-direction: row;
      justify-content: flex-end;
    }
  }

  &__policy {
    align-self: center;
    font-size: $text-xs;
    font-weight: 700;
    color: $blue;
    @include focus-ring($blue);
  }
}
</style>
