import { site } from '../../config/brand'
import { businessEmail, businessPhone } from '../../utils/phone'
import type { PublicConfig } from '@/types'

// Compartido por la versión HTML inicial y la vista con datos del panel.
// No inferir dirección comercial, precios ni horarios del punto de entrega.
export function localBusinessSchema(b?: PublicConfig['business']) {
  const telephone = businessPhone(b?.phone) || site.phone
  const social = [b?.instagram, b?.facebook, b?.tiktok].filter(Boolean) as string[]
  return {
    '@context': 'https://schema.org',
    '@type': 'AutoRental',
    '@id': `${site.url}/#autorental`,
    name: site.name,
    url: site.url,
    logo: `${site.url}/icons/icon-512.png`,
    image: `${site.url}/og.jpg`,
    telephone,
    email: businessEmail(b?.email) || site.email,
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'reservations',
      availableLanguage: ['es', 'en'],
      telephone,
    },
    currenciesAccepted: 'USD',
    address: {
      '@type': 'PostalAddress',
      streetAddress: b?.address && b.address !== 'Guayaquil, Ecuador' ? b.address : undefined,
      addressLocality: site.city,
      addressRegion: 'Guayas',
      addressCountry: 'EC',
    },
    areaServed: [
      { '@type': 'City', name: 'Guayaquil' },
      { '@type': 'Airport', name: 'Aeropuerto Internacional José Joaquín de Olmedo', iataCode: 'GYE' },
    ],
    sameAs: social.length ? social : Object.values(site.social),
    hasMap: b?.mapsUrl || undefined,
  }
}
