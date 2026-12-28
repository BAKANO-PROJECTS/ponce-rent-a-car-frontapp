// Namespace "home". Mantener las mismas claves en es y en.
const es = {
  // Etiquetas cortas del layout que no están en common
  layout: {
    book: 'Reservar',
    followUs: 'Síguenos',
    call: 'Llamar',
  },
  seo: {
    title: 'Renta de autos en Guayaquil',
    description:
      'Alquiler de autos en Guayaquil con entrega en aeropuerto y hotel. Reserva en línea o con la ayuda de un asesor en minutos.',
  },
  hero: {
    eyebrow: 'Alquiler de autos en Guayaquil',
    flag: 'Bandera de Ecuador con el escudo nacional',
    title: 'Tu próximo viaje por Guayaquil.',
    subtitle: 'Muévete por Guayaquil con libertad. Entrega en el aeropuerto o en tu hotel.',
    trust: {
      lines: 'Sin filas',
      personal: 'Atención personalizada',
      bilingual: 'Servicio inglés/español',
    },
    scroll: 'Descubre más',
  },
  routes: {
    ask: 'Escríbenos',
    label: 'Elige cómo quieres reservar',
    a: {
      tag: 'Con asesor',
      title: 'Ayúdame a elegir',
      text: 'Encuentra el auto ideal para ti.',
    },
    b: {
      tag: 'En línea',
      title: 'Reserva online',
      text: 'Consulta disponibilidad.',
    },
  },
  categories: {
    eyebrow: 'Flota',
    title: 'Catálogo de la flota',
    subtitle: 'Consulta las opciones según tus fechas y el número de pasajeros.',
    passengers: '{n} pasajeros',
    luggage: '{n} maletas',
    automatic: 'Automático',
    manual: 'Manual',
    ac: 'A/C',
    book: 'Reservar',
    empty: 'Un asesor puede ayudarte a consultar la disponibilidad.',
    error: 'No pudimos cargar las categorías.',
    swipe: 'Desliza para ver más',
  },
  steps: {
    eyebrow: 'Así de simple',
    title: 'Cómo funciona',
    s1: { title: 'Elige tu camino', text: 'Asesoría rápida en 3 preguntas o reserva directa.' },
    s2: { title: 'Dinos cuándo y dónde', text: 'Fecha, hora y punto de entrega.' },
    s3: { title: 'Recibe y disfruta', text: 'Entrega puntual sin filas ni trámites molestos.' },
  },
  delivery: {
    eyebrow: 'Puntos de entrega',
    title: 'Aterriza o llega a Guayaquil y tu auto ya te espera',
    text: 'Te entregamos el vehículo en la mano donde estés.',
    points: {
      airport: 'Aeropuerto GYE',
      terminal: 'Terminal Terrestre',
      hotel: 'Hotel / Oficina',
      home: 'Domicilio',
    },
    cta: 'Alquilar mi auto ahora',
  },
  why: {
    eyebrow: '¿Por qué Ponce’s?',
    title: 'Cercanía, claridad y respaldo',
    p1: {
      title: 'Trato directo y cercano',
      text: 'Un equipo dispuesto a brindarte la mejor atención y asistencia 24/7.',
    },
    p2: {
      title: 'Cero letras pequeñas',
      text: 'Tarifas transparentes en dólares y contratos claros.',
    },
    p3: {
      title: 'Atención bilingüe ES / EN',
      text: 'Acompañamiento en español e inglés durante tu viaje.',
    },
    toggle: 'Conoce nuestras garantías y compromisos',
    close: 'Ocultar garantías',
    inner: {
      title: 'Tu viaje merece certezas, no sorpresas',
      subtitle: 'Sabes lo que pagas, sabes lo que reservas.',
    },
    c1: {
      title: 'Vehículo y categoría garantizada',
      text: 'Tu reserva se respeta. El auto que eliges es el auto que recibes.',
    },
    c2: {
      title: 'Garantía flexible',
      text: 'Conoce tu garantía antes de reservar. Retención ajustada al vehículo: tarjeta, efectivo o transferencia al retirar.',
    },
    c3: {
      title: 'Inspección digital compartida',
      text: 'Fotos y video en tiempo real compartidos contigo vía WhatsApp y/o correo.',
    },
    c4: {
      title: 'Liberación ágil de garantía',
      text: 'Gestión de liberación inmediata al devolver el vehículo en las condiciones acordadas.',
    },
  },
  community: {
    eyebrow: 'Comunidad Ponce’s',
    title: 'Club y afiliados',
    renaissance: {
      tag: 'Club de Viajeros VIP',
      title: 'Ponce’s Renaissance',
      text: 'Tu club de recompensas y descuentos acumulables. Acumula beneficios en cada alquiler y viaja siempre con tarifas preferenciales.',
      cta: 'Unirme al club',
    },
    partner: {
      tag: 'Programa de afiliados',
      title: 'Socio sobre Ruedas',
      text: 'Recomienda nuestra flota y gana comisiones o beneficios por cada cliente que reserve con tu código.',
      cta: 'Quiero ser socio',
    },
  },
  hub: {
    eyebrow: 'Más de Ponce’s',
    title: 'Todo para moverte mejor',
    business: {
      title: 'Empresas / PYMES',
      text: 'Renting flexible y flotas corporativas con factura deducible.',
      cta: 'Ver soluciones empresas',
    },
    promotions: {
      title: 'Promociones',
      text: 'Ofertas de temporada y tarifas especiales.',
      cta: 'Ver promociones',
    },
    hotels: {
      title: 'Hoteles aliados',
      text: 'Beneficios exclusivos en hospedaje.',
      cta: 'Ver hoteles aliados',
    },
    guides: {
      title: 'Guías de viaje',
      text: 'Rutas y destinos recomendados desde Guayaquil.',
      cta: 'Explorar guías',
    },
  },
  faq: {
    eyebrow: 'Dudas rápidas',
    title: 'Preguntas frecuentes',
    all: 'Ver todas las preguntas',
    q1: {
      q: '¿Qué necesito para retirar el vehículo?',
      a: 'Licencia de conducir vigente, cédula o pasaporte y una tarjeta, efectivo o transferencia para la garantía. Todo se valida antes de la entrega para que el retiro tome minutos.',
    },
    q2: {
      q: '¿Cómo funciona la inspección digital?',
      a: 'Al entregarte las llaves revisamos el auto contigo y te compartimos fotos y video por WhatsApp. Al devolverlo se repite el mismo registro: sin discusiones ni sorpresas.',
    },
    q3: {
      q: '¿Cómo funciona la garantía flexible?',
      a: 'Cada categoría tiene una garantía definida que ves antes de reservar. Se retiene al retirar con tarjeta, efectivo o transferencia y se libera al devolver el vehículo en las condiciones acordadas.',
    },
    q4: {
      q: '¿Entregan en el aeropuerto o la terminal?',
      a: 'Sí. Coordinamos la entrega con tu hora de llegada al aeropuerto José Joaquín de Olmedo o a la Terminal Terrestre, y también en tu hotel u oficina.',
    },
  },
  final: {
    title: '¿Prefieres hablar con alguien?',
    text: 'Una llamada o un mensaje y un asesor deja tu auto listo.',
    whatsappMessage: 'Hola, quiero información para alquilar un vehículo en Guayaquil.',
  },
}

const en: typeof es = {
  layout: {
    book: 'Book',
    followUs: 'Follow us',
    call: 'Call',
  },
  seo: {
    title: 'Car rental in Guayaquil',
    description:
      'Rent a car in Guayaquil with airport and hotel delivery. Book online or with the help of an agent in minutes.',
  },
  hero: {
    eyebrow: 'Car rental in Guayaquil',
    flag: 'Flag of Ecuador with the national coat of arms',
    title: 'Your next drive in Guayaquil.',
    subtitle: 'Get around Guayaquil freely. Delivered at the airport or your hotel.',
    trust: {
      lines: 'No lines',
      personal: 'Personal service',
      bilingual: 'English/Spanish service',
    },
    scroll: 'Discover more',
  },
  routes: {
    ask: 'Contact us',
    label: 'Choose how you want to book',
    a: {
      tag: 'With an agent',
      title: 'Help me choose',
      text: 'Find the right car for you.',
    },
    b: {
      tag: 'Online',
      title: 'Book online',
      text: 'Check availability.',
    },
  },
  categories: {
    eyebrow: 'Fleet',
    title: 'Fleet catalog',
    subtitle: 'Check options for your dates and group size.',
    passengers: '{n} passengers',
    luggage: '{n} bags',
    automatic: 'Automatic',
    manual: 'Manual',
    ac: 'A/C',
    book: 'Book',
    empty: 'An agent can help you check availability.',
    error: "We couldn't load the categories.",
    swipe: 'Swipe to see more',
  },
  steps: {
    eyebrow: 'That simple',
    title: 'How it works',
    s1: { title: 'Pick your path', text: 'Quick 3-question advice or book directly.' },
    s2: { title: 'Tell us when and where', text: 'Date, time and delivery point.' },
    s3: { title: 'Get it and enjoy', text: 'On-time delivery with no lines or paperwork.' },
  },
  delivery: {
    eyebrow: 'Delivery points',
    title: 'Land in Guayaquil and your car is already waiting',
    text: 'We hand you the vehicle wherever you are.',
    points: {
      airport: 'GYE Airport',
      terminal: 'Bus terminal',
      hotel: 'Hotel / Office',
      home: 'Home address',
    },
    cta: 'Rent my car now',
  },
  why: {
    eyebrow: 'Why Ponce’s?',
    title: 'Closeness, clarity and backing',
    p1: {
      title: 'Direct, personal service',
      text: 'A team ready to give you the best attention and 24/7 assistance.',
    },
    p2: {
      title: 'Zero fine print',
      text: 'Transparent rates in dollars and clear contracts.',
    },
    p3: {
      title: 'Bilingual service EN / ES',
      text: 'Support in English and Spanish throughout your trip.',
    },
    toggle: 'See our guarantees and commitments',
    close: 'Hide guarantees',
    inner: {
      title: 'Your trip deserves certainty, not surprises',
      subtitle: 'You know what you pay, you know what you book.',
    },
    c1: {
      title: 'Vehicle and category guaranteed',
      text: 'Your booking is honored. The car you choose is the car you get.',
    },
    c2: {
      title: 'Flexible security deposit',
      text: 'Know your deposit before booking. A hold sized to the vehicle: card, cash or transfer at pickup.',
    },
    c3: {
      title: 'Shared digital inspection',
      text: 'Real-time photos and video shared with you via WhatsApp and/or email.',
    },
    c4: {
      title: 'Fast deposit release',
      text: 'Immediate release when you return the vehicle in the agreed condition.',
    },
  },
  community: {
    eyebrow: 'Ponce’s community',
    title: 'Club and partners',
    renaissance: {
      tag: 'VIP travelers club',
      title: 'Ponce’s Renaissance',
      text: 'Your rewards club with stackable discounts. Earn benefits on every rental and always travel at preferred rates.',
      cta: 'Join the club',
    },
    partner: {
      tag: 'Affiliate program',
      title: 'Partner on Wheels',
      text: 'Recommend our fleet and earn commissions or perks for every customer who books with your code.',
      cta: 'Become a partner',
    },
  },
  hub: {
    eyebrow: 'More from Ponce’s',
    title: 'Everything to move better',
    business: {
      title: 'Business / SMEs',
      text: 'Flexible renting and corporate fleets with deductible invoicing.',
      cta: 'See business solutions',
    },
    promotions: {
      title: 'Deals',
      text: 'Seasonal offers and special rates.',
      cta: 'See deals',
    },
    hotels: {
      title: 'Partner hotels',
      text: 'Exclusive perks on your stay.',
      cta: 'See partner hotels',
    },
    guides: {
      title: 'Travel guides',
      text: 'Recommended routes and destinations from Guayaquil.',
      cta: 'Explore guides',
    },
  },
  faq: {
    eyebrow: 'Quick answers',
    title: 'Frequently asked questions',
    all: 'See all questions',
    q1: {
      q: 'What do I need to pick up the vehicle?',
      a: 'A valid driver’s license, your ID or passport, and a card, cash or transfer for the security deposit. Everything is checked before delivery so pickup takes minutes.',
    },
    q2: {
      q: 'How does the digital inspection work?',
      a: 'When you get the keys we walk around the car with you and send photos and video to your WhatsApp. The same record is repeated at return: no arguments, no surprises.',
    },
    q3: {
      q: 'How does the flexible deposit work?',
      a: 'Each category has a set deposit you see before booking. It is held at pickup by card, cash or transfer and released when you return the vehicle in the agreed condition.',
    },
    q4: {
      q: 'Do you deliver at the airport or the bus terminal?',
      a: 'Yes. We time the delivery to your arrival at José Joaquín de Olmedo Airport or the bus terminal, and we also deliver to your hotel or office.',
    },
  },
  final: {
    title: 'Rather talk to someone?',
    text: 'One call or message and an agent gets your car ready.',
    whatsappMessage: "Hi, I'd like information about renting a vehicle in Guayaquil.",
  },
}

export default { es, en }
