<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue'
import { useI18n } from '@/i18n'
import type { NavGroup } from './navLinks'

/**
 * Desplegable del header (Comunidad). Abre con hover en escritorio y con clic
 * o teclado; Escape y el foco fuera lo cierran. aria-expanded para lectores.
 */
const props = defineProps<{ group: NavGroup }>()
const { t } = useI18n()
const open = ref(false)
const root = ref<HTMLElement | null>(null)
let closeTimer = 0

function show() {
  window.clearTimeout(closeTimer)
  open.value = true
}

function hide(delay = 120) {
  window.clearTimeout(closeTimer)
  closeTimer = window.setTimeout(() => (open.value = false), delay)
}

function onKey(e: KeyboardEvent) {
  if (e.key === 'Escape') {
    open.value = false
    root.value?.querySelector<HTMLElement>('button')?.focus()
  }
}

function onFocusOut(e: FocusEvent) {
  if (!root.value?.contains(e.relatedTarget as Node | null)) open.value = false
}

onBeforeUnmount(() => window.clearTimeout(closeTimer))
</script>

<template>
  <div
    ref="root"
    class="drop"
    :class="{ 'drop--open': open }"
    @mouseenter="show"
    @mouseleave="hide()"
    @keydown="onKey"
    @focusout="onFocusOut"
  >
    <button
      type="button"
      class="drop__btn"
      :aria-expanded="open"
      :aria-controls="`drop-${props.group.key}`"
      @click="open ? (open = false) : show()"
    >
      {{ t(`common.nav.${props.group.key}`) }}
      <i class="fa-solid fa-chevron-down drop__caret" aria-hidden="true"></i>
    </button>
    <Transition name="drop">
      <ul v-show="open" :id="`drop-${props.group.key}`" class="drop__panel">
        <li v-for="link in props.group.children" :key="link.key">
          <RouterLink :to="link.to" class="drop__item" @click="open = false">
            <span class="drop__icon" aria-hidden="true"><i :class="link.icon"></i></span>
            <span class="drop__text">
              <strong>{{ t(`common.nav.${link.key}`) }}</strong>
              <small v-if="link.hint">{{ t(`common.nav.${link.hint}`) }}</small>
            </span>
          </RouterLink>
        </li>
      </ul>
    </Transition>
  </div>
</template>

<style scoped lang="scss">
.drop {
  position: relative;

  &__btn {
    @include flex(row, center, center, 0.4rem);
    padding: 0.55rem 0.7rem;
    font-size: 0.86rem;
    font-weight: 600;
    color: $on-dark-soft;
    white-space: nowrap;
    border-radius: $radius-sm;
    transition: color 0.2s ease;
    @include focus-ring($accent);
  }

  &--open &__btn,
  &__btn:hover {
    color: $on-dark;
  }

  &__caret {
    font-size: 0.6rem;
    transition: transform 0.3s $ease;
  }

  &--open &__caret {
    transform: rotate(180deg);
  }

  &__panel {
    list-style: none;
    position: absolute;
    top: calc(100% + 0.5rem);
    left: 50%;
    transform: translateX(-50%);
    min-width: 260px;
    padding: 0.5rem;
    border-radius: $radius-md;
    background: $surface;
    color: $ink;
    border: 1px solid $line;
    box-shadow: $shadow-md;

    // Puente invisible para que el ratón no "caiga" al bajar al panel
    &::before {
      content: '';
      position: absolute;
      inset: -0.6rem 0 auto;
      height: 0.6rem;
    }
  }

  &__item {
    @include flex(row, center, flex-start, 0.75rem);
    min-height: 48px;
    padding: 0.45rem 0.6rem;
    border-radius: $radius-sm;
    transition: background-color 0.2s ease;
    @include focus-ring($blue);

    &:hover,
    &.router-link-active {
      background: $sand;
    }
  }

  &__icon {
    @include flex(row, center, center);
    flex: 0 0 auto;
    width: 34px;
    height: 34px;
    border-radius: 10px;
    background: $blue-soft;
    color: $blue;
    font-size: 0.85rem;
  }

  &__text {
    @include flex(column, flex-start, center, 0.05rem);
    line-height: 1.2;

    strong {
      font-size: 0.9rem;
      font-weight: 700;
    }

    small {
      font-size: 0.72rem;
      color: $ink-muted;
    }
  }
}

.drop-enter-active,
.drop-leave-active {
  transition:
    opacity 0.2s ease,
    transform 0.25s $ease;
}

.drop-enter-from,
.drop-leave-to {
  opacity: 0;
  transform: translate(-50%, -6px);
}
</style>
