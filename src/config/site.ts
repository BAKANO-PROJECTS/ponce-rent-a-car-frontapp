/**
 * Datos fijos de la marca. Los textos traducibles viven en src/i18n/messages;
 * lo editable por el dueño (precios, horarios, dirección) llega del API.
 */
export const site = {
  name: "Ponce's Rent a Car",
  shortName: "Ponce's",
  slogan: { es: 'Tu camino, tu elección', en: 'Your road, your choice' },
  url: 'https://poncesrentacar.com.ec',
  // Respaldo cuando el panel no tiene correo cargado (business.email vacío).
  email: 'reservas@poncesrentacar.com.ec',
  // Solo dígitos con código de país
  whatsapp: '593998119853',
  phone: '+593998119853',
  phoneDisplay: '+593 99 811 9853',
  city: 'Guayaquil',
  /**
   * El panel guarda business.hours como texto libre. Mientras conserve el valor
   * con el que se creó, el sitio muestra las dos líneas de horario acordadas
   * (oficina y entregas) que viven en i18n; si el dueño lo edita, manda lo suyo.
   */
  defaultHours: { es: 'Todos los días, 7:00 a 21:00', en: 'Every day, 7:00 am to 9:00 pm' },
  social: {
    instagram: 'https://www.instagram.com/ponces.rent.car/',
    facebook: 'https://www.facebook.com/profile.php?id=61582730782692',
    tiktok: 'https://www.tiktok.com/@ponces_rentacar',
  },
  analytics: {
    // IDs públicos por diseño (van al navegador). Vacíos = no se cargan.
    ga4: import.meta.env.VITE_GA4_ID || '',
    // Con GTM, los tags se administran desde el contenedor; sin él, gtag directo.
    gtm: import.meta.env.VITE_GTM_ID || '',
    metaPixel: import.meta.env.VITE_META_PIXEL_ID || '',
  },
} as const

export function whatsappLink(message = ''): string {
  const text = message ? `?text=${encodeURIComponent(message)}` : ''
  return `https://wa.me/${site.whatsapp}${text}`
}

export const phoneLink = `tel:${site.phone}`
