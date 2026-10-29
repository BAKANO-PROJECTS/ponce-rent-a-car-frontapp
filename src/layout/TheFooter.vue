<script setup lang="ts">
import { useI18n } from '@/i18n'
import { site } from '@/config/site'
import { useConsent } from '@/composables/useConsent'
import BrandLogo from '@/components/brand/BrandLogo.vue'
import FlagEc from '@/components/brand/FlagEc.vue'
import CardBrands from '@/components/brand/CardBrands.vue'
import LangSwitch from './LangSwitch.vue'
import FooterGroup from './FooterGroup.vue'
import FooterContact from './FooterContact.vue'
import { footerGroups, linkByKey } from './navLinks'

/**
 * Pie: marca y contacto siempre a la vista; servicios, comunidad, alianzas y
 * legal en columnas (escritorio) o acordeones cerrados (móvil). Ningún enlace
 * se repite entre grupos salvo Socio sobre Ruedas, que es a la vez comunidad y alianza.
 */
const { t } = useI18n()
const { openPanel } = useConsent()
const year = new Date().getFullYear()

const groups = [
  { id: 'services', title: 'common.footer.services', links: footerGroups.services.map(linkByKey) },
  {
    id: 'community',
    title: 'common.footer.community',
    links: footerGroups.community.map(linkByKey),
  },
]
const alliances = footerGroups.alliances.map((key) => ({
  ...linkByKey(key),
  text: `common.footer.${key}Text`,
}))
const legal = footerGroups.legal.map(linkByKey)
const navLabel = (key: string) =>
  key === 'airport' ? t('common.nav.airportTerminal') : t(`common.nav.${key}`)
</script>

<template>
  <footer class="footer">
    <div class="footer__inner">
      <div class="footer__brand">
        <RouterLink to="/" class="footer__logo" :aria-label="site.name">
          <BrandLogo variant="light" />
        </RouterLink>
        <p class="footer__seal"><FlagEc />{{ t('common.footer.seal') }}</p>
      </div>

      <FooterGroup v-for="g in groups" :id="g.id" :key="g.id" :title="t(g.title)">
        <RouterLink v-for="link in g.links" :key="link.key" :to="link.to" class="footer__link">
          {{ navLabel(link.key) }}
        </RouterLink>
      </FooterGroup>

      <span id="alianzas" class="footer__anchor" aria-hidden="true"></span>
      <FooterGroup id="alliances" :title="t('common.footer.alliances')" hash="#alianzas">
        <RouterLink
          v-for="link in alliances"
          :key="link.key"
          :to="link.to"
          class="footer__link footer__link--two"
        >
          <span>
            {{ t(`common.nav.${link.key}`) }}
            <small>{{ t(link.text) }}</small>
          </span>
        </RouterLink>
      </FooterGroup>

      <FooterGroup id="legal" :title="t('common.footer.legal')">
        <RouterLink v-for="link in legal" :key="link.key" :to="link.to" class="footer__link">
          {{ t(`common.nav.${link.key}`) }}
        </RouterLink>
        <button type="button" class="footer__link footer__cookies" @click="openPanel">
          <i class="fa-solid fa-cookie-bite"></i>{{ t('common.footer.cookiePrefs') }}
        </button>
        <p class="footer__secure">
          <CardBrands />
          <span><i class="fa-solid fa-lock"></i>{{ t('common.footer.securePay') }}</span>
        </p>
      </FooterGroup>

      <FooterContact />
    </div>

    <div class="footer__bottom">
      <p>
        © {{ year }} {{ site.name }}. {{ t('common.footer.rights') }}
        {{ t('common.footer.madeIn') }}
      </p>
      <div class="footer__meta">
        <LangSwitch />
        <p class="footer__by">
          {{ t('common.footer.madeBy') }}
          <a href="https://bakano.ec" target="_blank" rel="noopener" class="footer__bakano"
            >Bakano</a
          >
        </p>
      </div>
    </div>
  </footer>
</template>

<style scoped lang="scss">
.footer {
  position: relative;
  background: radial-gradient(80% 60% at 100% 0%, rgba($blue, 0.18), transparent 70%), $navy;
  color: $on-dark;
  padding: $space-xl 0 calc(1.5rem + var(--tabbar-h));
  overflow: hidden;

  // Línea amarilla de marca en el borde superior
  &::before {
    content: '';
    position: absolute;
    inset: 0 0 auto;
    height: 3px;
    background: linear-gradient(90deg, $accent, rgba($accent, 0) 70%);
  }

  &__inner {
    @include container(1280px);
    @include flex(column, stretch, flex-start, 0);

    @include from('md') {
      flex-direction: row;
      flex-wrap: wrap;
      align-items: flex-start;
      justify-content: space-between;
      gap: 2.5rem 2rem;
    }

    // Escritorio en dos filas parejas: marca + contacto arriba y las cuatro
    // columnas de enlaces abajo, todas del mismo ancho.
    @include from('lg') {
      gap: 2.25rem 2rem;

      > :deep(.fcontact) {
        order: 1;
        flex: 1 1 calc(100% - 300px - 2rem);
      }

      > :deep(.fgroup) {
        order: 2;
        flex: 1 1 calc(25% - 1.5rem);
        padding-top: 2rem;
        border-top: 1px solid rgba($on-dark, 0.1);
      }
    }
  }

  &__brand {
    @include flex(column, flex-start, flex-start, 0.6rem);
    padding-bottom: 1.5rem;

    @include from('md') {
      flex: 1 1 100%;
      padding-bottom: 0;
    }

    @include from('lg') {
      flex: 0 0 300px;
      gap: 0.9rem;
    }
  }

  &__logo {
    height: 44px;
    @include focus-ring($accent);
  }

  &__seal {
    @include flex(row, center, flex-start, 0.45rem);
    font-size: 0.68rem;
    font-weight: 800;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: $accent;
  }

  // Ancla de "Oportunidades y alianzas" (menú móvil): fuera del acordeón para que exista aunque esté cerrado
  &__anchor {
    display: block;
    width: 100%;
    height: 0;
    scroll-margin-top: calc(var(--header-h) + 1rem);

    // En escritorio el salto de línea lo dan las columnas: el ancla va al final
    @include from('lg') {
      order: 3;
    }
  }

  &__link--two {
    min-height: 48px;

    span {
      @include flex(column, flex-start, center);
      line-height: 1.2;
    }

    small {
      font-size: 0.72rem;
      color: $on-dark-soft;
      opacity: 0.85;
    }
  }

  &__cookies {
    text-align: left;

    i {
      color: $accent;
    }
  }

  // Tarjetas aceptadas + leyenda de pago seguro, lo que a Victor le "muestra serio"
  &__secure {
    @include flex(column, flex-start, flex-start, 0.4rem);
    margin-top: 0.75rem;
    font-size: 0.72rem;
    color: $on-dark-soft;

    > span:last-child {
      @include flex(row, center, flex-start, 0.4rem);
    }

    > span:last-child i {
      color: $accent;
    }
  }

  &__bottom {
    @include container(1280px);
    @include flex(column, flex-start, space-between, 0.75rem);
    margin-top: $space-lg;
    padding-top: 1.25rem;
    border-top: 1px solid rgba($on-dark, 0.1);
    font-size: $text-xs;
    color: $on-dark-soft;

    @include from('md') {
      flex-direction: row;
      align-items: center;
    }
  }

  &__meta {
    @include flex(row, center, flex-start, 1rem);
    flex-wrap: wrap;
  }

  &__by {
    opacity: 0.75;
  }

  &__bakano {
    color: $on-dark;
    font-weight: 700;
    text-decoration: underline;
    text-decoration-color: $accent;
    text-underline-offset: 3px;
    @include focus-ring($accent);
  }
}
</style>
