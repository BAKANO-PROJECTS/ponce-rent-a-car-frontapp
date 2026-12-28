/**
 * Mapa de secciones del sitio. Header, menú móvil y footer leen de aquí para
 * que un enlace nuevo aparezca en todos lados a la vez.
 * `key` apunta a common.nav.<key>; `hint` (opcional) a common.nav.<hint>.
 */
export interface NavLink {
  key: string
  to: string
  icon: string
  /** Bajada corta para el menú móvil (p. ej. "Club de viajeros"). */
  hint?: string
}

export interface NavGroup {
  key: string
  icon: string
  children: NavLink[]
}

export type NavEntry = NavLink | NavGroup

export const isGroup = (entry: NavEntry): entry is NavGroup => 'children' in entry

export const navLinks: NavLink[] = [
  { key: 'vehicles', to: '/vehiculos', icon: 'fa-solid fa-car-side' },
  { key: 'business', to: '/empresas', icon: 'fa-solid fa-briefcase' },
  { key: 'why', to: '/#por-que-ponces', icon: 'fa-solid fa-shield-heart' },
  { key: 'promotions', to: '/promociones', icon: 'fa-solid fa-tag' },
  { key: 'airport', to: '/alquiler-autos-aeropuerto-guayaquil', icon: 'fa-solid fa-plane-arrival' },
  {
    key: 'renaissance',
    to: '/ponces-renaissance',
    icon: 'fa-solid fa-crown',
    hint: 'renaissanceHint',
  },
  { key: 'partner', to: '/socio-sobre-ruedas', icon: 'fa-solid fa-handshake', hint: 'partnerHint' },
  { key: 'hotels', to: '/hoteles-aliados', icon: 'fa-solid fa-hotel' },
  { key: 'guides', to: '/guias-de-viaje', icon: 'fa-solid fa-map-location-dot' },
  { key: 'alliances', to: '/#alianzas', icon: 'fa-solid fa-people-arrows' },
  { key: 'faq', to: '/preguntas-frecuentes', icon: 'fa-solid fa-circle-question' },
  { key: 'contact', to: '/contacto', icon: 'fa-solid fa-headset' },
  { key: 'ownerPartner', to: '/socio-propietario', icon: 'fa-solid fa-key' },
  { key: 'careers', to: '/trabaja-con-nosotros', icon: 'fa-solid fa-user-tie' },
  { key: 'terms', to: '/terminos-y-condiciones', icon: 'fa-solid fa-file-contract' },
  { key: 'privacy', to: '/politica-de-privacidad', icon: 'fa-solid fa-user-shield' },
  { key: 'cookies', to: '/politica-de-cookies', icon: 'fa-solid fa-cookie-bite' },
  { key: 'cancellation', to: '/politica-de-cancelacion', icon: 'fa-solid fa-rotate-left' },
]

export const linkByKey = (key: string) => navLinks.find((l) => l.key === key)!

/** Comunidad: el único desplegable del header de escritorio. */
export const communityGroup: NavGroup = {
  key: 'community',
  icon: 'fa-solid fa-people-group',
  children: ['renaissance', 'partner', 'hotels'].map(linkByKey),
}

/** Barra del header de escritorio, en el orden pedido por el cliente. */
export const desktopEntries: NavEntry[] = [
  linkByKey('guides'),
  linkByKey('vehicles'),
  linkByKey('business'),
  linkByKey('why'),
  linkByKey('promotions'),
  communityGroup,
]

/** Menú hamburguesa (móvil), en el orden pedido por el cliente. */
export const mobileKeys = [
  'guides',
  'vehicles',
  'business',
  'why',
  'promotions',
  'airport',
  'renaissance',
  'partner',
  'hotels',
  'alliances',
  'faq',
]

/** Columnas del footer. Las legales se listan aparte para los iconos de pago. */
export const footerGroups = {
  services: ['vehicles', 'business', 'promotions', 'airport'],
  community: ['renaissance', 'partner', 'hotels', 'guides'],
  alliances: ['partner', 'ownerPartner', 'careers'],
  legal: ['terms', 'privacy', 'cookies', 'cancellation'],
}
