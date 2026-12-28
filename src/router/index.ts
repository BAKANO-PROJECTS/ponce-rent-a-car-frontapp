import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { site } from '@/config/site'
import { privatePage } from '@/composables/campaign'
import { allowGoogleMeasurement, trackPageView } from '@/composables/useAnalytics'
import { setLocale, useI18n } from '@/i18n'
import { localizedPage, localizedPages, pathLanguage } from '@/i18n/localizedPaths'
import adminRoutes from './admin.routes'

const routes: Array<RouteRecordRaw> = [
  {
    path: '/',
    name: 'Home',
    component: () => import('@/views/HomeView.vue'),
    meta: { seoKey: 'home' },
  },

  // Ruta A — Ayúdame a elegir
  {
    path: '/ayudame-a-elegir',
    name: 'HelpMeChoose',
    component: () => import('@/views/HelpMeChooseView.vue'),
    meta: { focus: true },
  },

  // Ruta B — Reserva directa
  {
    path: '/reservar',
    name: 'Booking',
    component: () => import('@/views/BookingView.vue'),
    meta: { focus: true, noindex: true },
  },
  {
    path: '/reserva/:code',
    name: 'Reservation',
    component: () => import('@/views/ReservationView.vue'),
    meta: { noindex: true },
  },
  {
    path: '/pago/respuesta',
    // URL de respuesta registrada en Payphone Developer: misma vista, mismos query params.
    alias: '/pay-response',
    name: 'PaymentResponse',
    component: () => import('@/views/PaymentResponseView.vue'),
    meta: { focus: true, noindex: true },
  },

  // Flota y contenido
  {
    path: '/vehiculos',
    name: 'Fleet',
    component: () => import('@/views/FleetView.vue'),
    meta: { seoKey: 'fleet' },
  },
  {
    path: '/vehiculos/:slug',
    name: 'Category',
    component: () => import('@/views/CategoryView.vue'),
  },
  { path: '/vehiculos/:slug/:unit', name: 'Unit', component: () => import('@/views/UnitView.vue') },
  {
    path: '/alquiler-autos-aeropuerto-guayaquil',
    name: 'Airport',
    component: () => import('@/views/AirportView.vue'),
    meta: { seoKey: 'airport' },
  },
  { path: '/aeropuerto', redirect: '/alquiler-autos-aeropuerto-guayaquil' },
  {
    path: '/empresas',
    name: 'Business',
    component: () => import('@/views/BusinessView.vue'),
    meta: { seoKey: 'business' },
  },
  {
    path: '/promociones',
    name: 'Promotions',
    component: () => import('@/views/PromotionsView.vue'),
    meta: { seoKey: 'promotions' },
  },
  {
    path: '/hoteles-aliados',
    name: 'Hotels',
    component: () => import('@/views/HotelsView.vue'),
    meta: { seoKey: 'hotels' },
  },
  {
    path: '/guias-de-viaje',
    name: 'Guides',
    component: () => import('@/views/GuidesView.vue'),
    meta: { seoKey: 'guides' },
  },
  {
    path: '/guias-de-viaje/:slug',
    name: 'Guide',
    component: () => import('@/views/GuideView.vue'),
  },
  {
    path: '/preguntas-frecuentes',
    name: 'Faq',
    component: () => import('@/views/FaqView.vue'),
    meta: { seoKey: 'faq' },
  },
  {
    path: '/socio-sobre-ruedas',
    name: 'Partner',
    component: () => import('@/views/PartnerView.vue'),
    meta: { seoKey: 'affiliate' },
  },
  {
    path: '/socio-propietario',
    name: 'OwnerPartner',
    component: () => import('@/views/OwnerPartnerView.vue'),
    meta: { seoKey: 'owner-partner' },
  },
  {
    path: '/trabaja-con-nosotros',
    name: 'Careers',
    component: () => import('@/views/CareersView.vue'),
    meta: { seoKey: 'careers' },
  },

  // Legal: una vista, cuatro documentos
  {
    path: '/terminos-y-condiciones',
    name: 'Terms',
    component: () => import('@/views/legal/LegalView.vue'),
    meta: { legal: 'terms' },
  },
  {
    path: '/politica-de-privacidad',
    name: 'Privacy',
    component: () => import('@/views/legal/LegalView.vue'),
    meta: { legal: 'privacy' },
  },
  {
    path: '/politica-de-cookies',
    name: 'CookiePolicy',
    component: () => import('@/views/legal/LegalView.vue'),
    meta: { legal: 'cookies' },
  },
  {
    path: '/politica-de-cancelacion',
    name: 'Cancellation',
    component: () => import('@/views/legal/LegalView.vue'),
    meta: { legal: 'cancellation' },
  },
  {
    path: '/ponces-renaissance',
    name: 'Renaissance',
    component: () => import('@/views/RenaissanceView.vue'),
    meta: { seoKey: 'renaissance' },
  },
  {
    path: '/contacto',
    name: 'Contact',
    component: () => import('@/views/ContactView.vue'),
    meta: { seoKey: 'contact' },
  },

  // Landings SEO prioritarias del brief
  {
    path: '/alquiler-autos-guayaquil',
    name: 'LandingGuayaquil',
    component: () => import('@/views/LandingView.vue'),
    meta: { seoKey: 'landing-guayaquil', landing: 'guayaquil' },
  },
  {
    path: '/alquiler-suv-guayaquil',
    name: 'LandingSuv',
    component: () => import('@/views/LandingView.vue'),
    meta: { seoKey: 'landing-suv', landing: 'suv' },
  },
  {
    path: '/alquiler-camionetas-guayaquil',
    name: 'LandingTrucks',
    component: () => import('@/views/LandingView.vue'),
    meta: { seoKey: 'landing-trucks', landing: 'trucks' },
  },
  {
    path: '/alquiler-autos-larga-duracion-guayaquil',
    name: 'LandingLongTerm',
    component: () => import('@/views/LandingView.vue'),
    meta: { seoKey: 'landing-long-term', landing: 'long-term' },
  },

  // Panel administrativo
  {
    path: '/guia',
    name: 'GuideSetup',
    component: () => import('@/views/admin/GuideSetupView.vue'),
    meta: {
      title: 'Guía de conexión',
      layout: 'bare',
      requiresAuth: true,
      requiresStaff: true,
      requiresAdmin: true,
      noindex: true,
    },
  },
  {
    path: '/admin/login',
    name: 'Login',
    component: () => import('@/views/LoginView.vue'),
    meta: { title: 'Ingresar', guestOnly: true, layout: 'bare', noindex: true },
  },
  ...adminRoutes,

  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('@/views/NotFoundView.vue'),
    meta: { noindex: true },
  },
]

for (const page of localizedPages) {
  const record = routes.find((r) => r.path === page.es)
  if (record) record.alias = page.en
}

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) return { el: to.hash, behavior: 'smooth', top: 80 }
    // Cambiar solo la query (pasos del wizard) no debe saltar arriba.
    if (to.path === from.path) return false
    return { left: 0, top: 0 }
  },
})

router.beforeEach(async (to, from) => {
  const page = localizedPage(to.path)
  if (page) {
    // Al abrir un enlace prevalece su idioma. Los enlaces internos tradicionales
    // apuntan a la ruta ES, así que en inglés se resuelve el alias equivalente.
    const lang = pathLanguage(to.path)
    if (from.matched.length && lang === 'es' && useI18n().isEnglish.value) {
      return { path: page.en, query: to.query, hash: to.hash }
    }
    setLocale(lang, false)
  }

  const userStore = useUserStore()

  if (to.meta.requiresAuth || to.meta.guestOnly) {
    await userStore.restore()
  }

  if (to.meta.requiresAuth && !userStore.isAuthenticated) {
    return { name: 'Login', query: { next: to.fullPath }, replace: true }
  }

  // Un cliente con sesión (si existiera) no entra al panel: vuelve al login.
  if (to.meta.requiresStaff && !userStore.isStaff) {
    userStore.clear()
    return { name: 'Login', query: { next: to.fullPath }, replace: true }
  }

  // Un empleado que abre una sección de administrador cae en el dashboard.
  if (to.meta.requiresAdmin && !userStore.isAdmin) {
    return { path: '/admin', replace: true }
  }

  if (to.meta.guestOnly && userStore.isStaff) {
    return { path: '/admin', replace: true }
  }
})

router.beforeResolve((to) => {
  if (privatePage(to.path) || 't' in to.query) allowGoogleMeasurement(false)
})

router.afterEach((to, _from, failure) => {
  if (failure) return
  // Las vistas públicas fijan su título con useSeo; esto cubre las demás.
  const title = to.meta.title as string | undefined
  if (title) {
    document.title = `${title} | ${site.name}`
    // Login y panel: fuera del índice y sin arrastrar el canonical de la última
    // página pública (el login decía ser el home).
    let robots = document.head.querySelector('meta[name="robots"]')
    if (!robots) {
      robots = document.createElement('meta')
      robots.setAttribute('name', 'robots')
      document.head.appendChild(robots)
    }
    robots.setAttribute('content', 'noindex,nofollow')
    document.head.querySelector('link[rel="canonical"]')?.remove()
    document.head.querySelectorAll('link[hreflang]').forEach((link) => link.remove())
    document.getElementById('ld-json')?.remove()
  }
  trackPageView(to.fullPath)
})

export default router
