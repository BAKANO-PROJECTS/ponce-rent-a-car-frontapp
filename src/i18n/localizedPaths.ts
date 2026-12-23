// Los alias comparten vistas, pero conservan su URL pública y su idioma.
export const localizedPages = [
  { es: '/', en: '/en', key: 'home' },
  { es: '/alquiler-autos-aeropuerto-guayaquil', en: '/en/guayaquil-airport-car-rental', key: 'airport' },
  { es: '/vehiculos', en: '/en/vehicles', key: 'fleet' },
  { es: '/alquiler-autos-guayaquil', en: '/en/car-rental-guayaquil', key: 'landing-guayaquil' },
  { es: '/preguntas-frecuentes', en: '/en/faq', key: 'faq' },
  { es: '/contacto', en: '/en/contact', key: 'contact' },
  { es: '/guias-de-viaje', en: '/en/travel-guides', key: 'guides' },
]

export function localizedPage(path: string) {
  const clean = path.replace(/\/+$/, '') || '/'
  return localizedPages.find((page) => page.es === clean || page.en === clean)
}

export function pathLanguage(path: string) {
  return path === '/en' || path.startsWith('/en/') ? 'en' : 'es'
}
