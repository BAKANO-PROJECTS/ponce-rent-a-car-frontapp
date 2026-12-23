/**
 * Documentos legales (BORRADOR). Textos preliminares redactados para dejar la
 * estructura lista; el cliente los reemplaza por las versiones revisadas por su
 * abogado desde este mismo archivo. Cada párrafo es un string; los que empiezan
 * con "- " se pintan como viñetas.
 */

export type LegalKey = 'terms' | 'privacy' | 'cookies' | 'cancellation'

export interface LegalSection {
  id: string
  title: string
  body: string[]
}

export interface LegalDoc {
  title: string
  description: string
  /** YYYY-MM-DD */
  updated: string
  intro: string
  sections: LegalSection[]
}

const COMPANY = "Ponce's Rent a Car"
const EMAIL = 'reservas@poncesrentacar.com.ec'
const UPDATED = '2026-10-27'

const es: Record<LegalKey, LegalDoc> = {
  terms: {
    title: 'Términos y condiciones',
    description: `Condiciones de reserva y alquiler de vehículos de ${COMPANY} en Guayaquil: requisitos, pagos, garantía, kilometraje, combustible, multas y responsabilidades.`,
    updated: UPDATED,
    intro: `Estos términos regulan el uso del sitio poncesrentacar.com.ec y las reservas de alquiler de vehículos que se realizan a través de él. Al reservar aceptas estas condiciones y las políticas de privacidad, cookies y cancelación.`,
    sections: [
      {
        id: 'empresa',
        title: '1. Quiénes somos',
        body: [
          `${COMPANY} es una empresa ecuatoriana de alquiler de vehículos con base en Guayaquil, Ecuador. Puedes contactarnos por WhatsApp, por teléfono o al correo ${EMAIL}.`,
          'Estos términos aplican a toda reserva realizada en el sitio web, por WhatsApp con un asesor o en nuestra oficina.',
        ],
      },
      {
        id: 'requisitos',
        title: '2. Requisitos del conductor',
        body: [
          'Para alquilar y conducir uno de nuestros vehículos la persona debe cumplir con lo siguiente:',
          '- Ser mayor de edad y presentar cédula de identidad o pasaporte vigente.',
          '- Tener licencia de conducir vigente durante todo el período de alquiler, emitida en Ecuador o en su país de origen. Las licencias extranjeras son válidas por el tiempo que permita la ley ecuatoriana para turistas.',
          '- Presentar un medio de pago válido para la garantía (tarjeta de crédito, efectivo o transferencia) al momento de retirar el vehículo.',
          '- Los conductores adicionales deben registrarse en la reserva y cumplir los mismos requisitos. Solo las personas registradas pueden conducir el vehículo.',
          'Nos reservamos el derecho de no entregar el vehículo si los documentos no coinciden con la reserva, presentan alteraciones o no cumplen estos requisitos.',
        ],
      },
      {
        id: 'reserva',
        title: '3. Reserva y pago en línea',
        body: [
          'La reserva en línea se confirma con el pago del anticipo o del total a través de Payphone, la pasarela de pagos certificada que usamos para tarjetas de crédito y débito. No almacenamos los datos de tu tarjeta.',
          'El anticipo corresponde al 30% del valor total de los días reservados. El saldo se paga al retirar el vehículo. Puedes pagar el 100% en línea si lo prefieres.',
          'Mientras completas el proceso, el vehículo queda apartado por un tiempo limitado. Si el pago no se completa en ese plazo, la pre-reserva se libera automáticamente.',
          'El precio mostrado en el sitio incluye los impuestos aplicables. Si necesitas factura con datos (RUC o cédula), indícalo durante la reserva; la emisión de factura con datos puede modificar el valor final según la normativa tributaria vigente.',
          'Las tarifas se calculan por día de 24 horas desde la hora de retiro. Las fracciones de día se cobran como día completo. Los retrasos en la devolución generan cargos por día adicional.',
        ],
      },
      {
        id: 'garantia',
        title: '4. Garantía',
        body: [
          'Al retirar el vehículo se gestiona una garantía cuyo monto depende de la categoría reservada y se muestra antes de confirmar. La garantía no se cobra en línea: se retiene con tarjeta de crédito, en efectivo o por transferencia al momento de la entrega.',
          'La garantía se libera al devolver el vehículo en las condiciones acordadas, descontando únicamente los ajustes documentados en la inspección compartida (combustible, peajes, multas, limpieza extrema o daños no cubiertos). El reflejo de la liberación en tu cuenta depende de los tiempos del banco emisor.',
        ],
      },
      {
        id: 'kilometraje',
        title: '5. Kilometraje, combustible y uso del vehículo',
        body: [
          'Las reservas incluyen kilometraje ilimitado salvo que elijas la opción de kilometraje limitado con descuento. En ese caso, los kilómetros incluidos y el costo del kilómetro adicional se muestran en la reserva y en el contrato.',
          'El vehículo se entrega con un nivel de combustible registrado en la inspección y debe devolverse con el mismo nivel. La diferencia se cobra al precio vigente más un cargo por reabastecimiento.',
          '- El vehículo solo puede circular dentro del territorio ecuatoriano.',
          '- Está prohibido conducir bajo efectos del alcohol o sustancias, subarrendar el vehículo, usarlo para competencias, remolque o transporte de carga peligrosa, y permitir que lo conduzca alguien no registrado.',
          '- El cliente es responsable de usar el vehículo con cuidado y de reportar de inmediato cualquier falla, siniestro o pérdida.',
        ],
      },
      {
        id: 'multas',
        title: '6. Multas, peajes e infracciones',
        body: [
          'Las multas de tránsito, peajes, parqueos y cualquier sanción generada durante el período de alquiler son responsabilidad del cliente, incluso si se notifican después de la devolución. Se descontarán de la garantía o se cobrarán con el respaldo documental correspondiente, más los gastos administrativos que apliquen.',
        ],
      },
      {
        id: 'inspeccion',
        title: '7. Entrega, inspección y devolución',
        body: [
          'En la entrega y en la devolución se realiza una inspección digital compartida: fotos y video que se envían a tu WhatsApp. Esa inspección es la referencia para cualquier ajuste.',
          'La devolución fuera del horario o lugar acordado debe coordinarse con anticipación y puede generar un cargo de logística. Las entregas en aeropuerto, terminal terrestre, hotel o domicilio se coordinan con reserva previa.',
        ],
      },
      {
        id: 'responsabilidad',
        title: '8. Coberturas y responsabilidad',
        body: [
          'Cada reserva incluye la cobertura estándar descrita en el sitio. Puedes elegir una cobertura superior al reservar. Las coberturas no amparan daños por uso indebido, conducción bajo efectos del alcohol o sustancias, conductores no registrados, pérdida de llaves o documentos, ni daños en llantas, vidrios y bajos salvo que la cobertura contratada lo indique.',
          `${COMPANY} no se hace responsable por objetos olvidados en el vehículo ni por pérdidas indirectas derivadas de fallas mecánicas; en ese caso se procura un vehículo de reemplazo o la devolución proporcional del alquiler no disfrutado.`,
        ],
      },
      {
        id: 'cancelacion',
        title: '9. Cancelaciones y cambios',
        body: [
          'Las condiciones de cancelación, cambio de fechas y reembolso se detallan en la Política de cancelación y devolución, que forma parte de estos términos.',
        ],
      },
      {
        id: 'contrato',
        title: '10. Contrato y aceptación electrónica',
        body: [
          'Antes de pagar aceptas en línea el contrato de alquiler generado con los datos de tu reserva. Guardamos la versión exacta del texto aceptado, la fecha, hora y los datos técnicos de la aceptación, conforme a la Ley de Comercio Electrónico, Firmas Electrónicas y Mensajes de Datos del Ecuador. Puedes descargar tu contrato en PDF desde el enlace de tu reserva.',
        ],
      },
      {
        id: 'ley',
        title: '11. Ley aplicable',
        body: [
          'Estos términos se rigen por las leyes de la República del Ecuador. Cualquier controversia se resolverá en primera instancia mediante diálogo directo con nuestro equipo y, de no haber acuerdo, ante los jueces competentes de la ciudad de Guayaquil.',
          `Podemos actualizar estos términos; la versión vigente es la publicada en este sitio con su fecha de actualización. Para consultas: ${EMAIL}.`,
        ],
      },
    ],
  },
  privacy: {
    title: 'Política de privacidad',
    description: `Cómo ${COMPANY} recoge, usa y protege tus datos personales, incluidos los documentos de identidad y licencia que subes al reservar.`,
    updated: UPDATED,
    intro: `En ${COMPANY} tratamos tus datos personales conforme a la Ley Orgánica de Protección de Datos Personales del Ecuador (LOPDP) y su reglamento. Aquí te explicamos qué datos pedimos, para qué, con quién los compartimos y cómo ejercer tus derechos.`,
    sections: [
      {
        id: 'responsable',
        title: '1. Responsable del tratamiento',
        body: [`${COMPANY}, Guayaquil, Ecuador. Contacto para temas de privacidad: ${EMAIL}.`],
      },
      {
        id: 'datos',
        title: '2. Qué datos recogemos',
        body: [
          '- Datos de contacto: nombre, teléfono o WhatsApp, correo electrónico y país de residencia.',
          '- Datos de la reserva: fechas, lugar de entrega, categoría, kilometraje, coberturas, extras y datos de facturación (RUC o cédula y dirección, si los solicitas).',
          '- Documentos del conductor: fotografía de la cédula o pasaporte y de la licencia de conducir, que subes durante la reserva para verificar tu identidad y tu habilitación para conducir.',
          '- Datos de pago: los procesa directamente Payphone. Nosotros recibimos solo la confirmación, el monto y los últimos dígitos de la tarjeta; nunca el número completo.',
          '- Datos de la inspección del vehículo: fotos y video de entrega y devolución, que compartimos contigo por WhatsApp.',
          '- Datos de navegación: dirección IP aproximada, dispositivo, páginas visitadas y campaña de origen, según las cookies que aceptes (ver Política de cookies). No solicitamos tu ubicación GPS.',
        ],
      },
      {
        id: 'finalidad',
        title: '3. Para qué usamos tus datos',
        body: [
          '- Gestionar tu reserva, el contrato de alquiler, la entrega y la devolución del vehículo.',
          '- Verificar la identidad y la licencia del conductor antes de entregar el vehículo, como medida de seguridad para ti y para nuestra flota.',
          '- Procesar pagos, garantías, ajustes, multas y peajes asociados a tu alquiler.',
          '- Responder consultas y dar soporte por WhatsApp, teléfono o correo.',
          '- Enviarte comunicaciones sobre tu reserva y, solo si lo autorizas, promociones y novedades del club Ponce’s Renaissance.',
          '- Medir el rendimiento del sitio y de nuestras campañas publicitarias, con datos agregados y según tu consentimiento de cookies.',
          '- Cumplir obligaciones legales, tributarias y requerimientos de autoridades competentes.',
        ],
      },
      {
        id: 'base',
        title: '4. Base legal',
        body: [
          'Tratamos tus datos para ejecutar el contrato de alquiler que solicitas (artículo 7 de la LOPDP), para cumplir obligaciones legales, por interés legítimo en la seguridad de nuestra flota y en la prevención de fraude, y con tu consentimiento para las cookies de analítica y marketing y para las comunicaciones comerciales. Puedes retirar el consentimiento en cualquier momento sin afectar la validez del tratamiento previo.',
        ],
      },
      {
        id: 'encargados',
        title: '5. Con quién compartimos tus datos',
        body: [
          'No vendemos tus datos. Los compartimos únicamente con proveedores que nos prestan servicios bajo acuerdos de confidencialidad y que los tratan según nuestras instrucciones:',
          '- Payphone (Ecuador): procesamiento de pagos con tarjeta.',
          '- Meta Platforms (WhatsApp Business, Facebook, Instagram): mensajería contigo y medición de anuncios, esta última solo con tu consentimiento.',
          '- Google (Analytics, Tag Manager, Ads): medición del sitio y de campañas, solo con tu consentimiento.',
          '- Resend: envío de correos transaccionales de tu reserva.',
          '- Cloudinary: alojamiento de imágenes públicas del sitio.',
          '- Vercel y MongoDB Atlas: infraestructura y base de datos donde se alojan el sitio y la información de reservas, con cifrado en tránsito y en reposo.',
          'Algunos de estos proveedores operan fuera del Ecuador; la transferencia se realiza con las garantías contractuales que exige la LOPDP. También podemos compartir datos con autoridades cuando la ley lo exija.',
        ],
      },
      {
        id: 'conservacion',
        title: '6. Cuánto tiempo conservamos tus datos',
        body: [
          'Los datos de la reserva y del contrato se conservan durante el tiempo necesario para cumplir obligaciones legales y tributarias (en general, siete años). Los documentos de identidad y licencia se conservan mientras exista una reserva activa o una obligación pendiente y se eliminan después, salvo que seas miembro del club y prefieras mantenerlos para agilizar futuras reservas. Los datos de navegación se conservan según los plazos de cada herramienta, indicados en la Política de cookies.',
        ],
      },
      {
        id: 'seguridad',
        title: '7. Cómo protegemos tus datos',
        body: [
          'Los documentos que subes viajan cifrados (HTTPS), se almacenan en una base de datos privada y solo puede verlos el personal autorizado desde el panel de administración, con usuario, contraseña y registro de auditoría. Los pagos se realizan en la pasarela certificada de Payphone, de modo que tus datos de tarjeta nunca pasan por nuestros servidores.',
        ],
      },
      {
        id: 'derechos',
        title: '8. Tus derechos',
        body: [
          'Puedes ejercer en cualquier momento tus derechos de acceso, rectificación, actualización, eliminación, oposición, portabilidad, limitación del tratamiento y a no ser objeto de decisiones automatizadas, escribiendo a ' +
            EMAIL +
            ' con tu nombre y una copia de tu documento. Responderemos en los plazos que establece la LOPDP. Si consideras que no hemos atendido tu solicitud, puedes acudir a la Superintendencia de Protección de Datos Personales.',
        ],
      },
      {
        id: 'cambios',
        title: '9. Cambios a esta política',
        body: [
          'Publicaremos aquí cualquier cambio con su fecha de actualización. Si el cambio afecta de forma relevante el uso de tus datos, te lo comunicaremos por los medios de contacto que nos diste.',
        ],
      },
    ],
  },
  cookies: {
    title: 'Política de cookies',
    description: `Qué cookies usa poncesrentacar.com.ec, para qué sirven y cómo cambiar tus preferencias de analítica y marketing.`,
    updated: UPDATED,
    intro:
      'Las cookies son pequeños archivos que el sitio guarda en tu navegador. Usamos las necesarias para que la reserva funcione y, solo con tu permiso, otras para medir visitas y campañas. Puedes cambiar tu elección cuando quieras desde "Preferencias de cookies" en el pie de página.',
    sections: [
      {
        id: 'necesarias',
        title: '1. Cookies y almacenamiento necesarios',
        body: [
          'No requieren consentimiento porque sin ellos el sitio no funciona:',
          '- Idioma elegido (ES/EN) y tus preferencias de cookies.',
          '- Estado de la reserva en curso en tu navegador, para que no pierdas lo que ya completaste si recargas la página.',
          '- Seguridad del pago: la Cajita de Pagos de Payphone puede usar cookies propias para procesar la transacción.',
          '- Sesión del panel administrativo, solo para nuestro personal.',
        ],
      },
      {
        id: 'analitica',
        title: '2. Cookies de analítica',
        body: [
          'Con tu consentimiento usamos Google Analytics 4 (y Google Tag Manager para administrar las etiquetas) para saber cuántas personas visitan el sitio, desde qué ciudad o país aproximado llegan, qué páginas ven y qué pasos de la reserva completan. Los datos son agregados y no te identifican por nombre. Google puede conservar estos datos hasta 14 meses.',
          'Guardamos la última campaña en este navegador durante 30 días. Una referencia aleatoria puede viajar en el mensaje a WhatsApp para relacionar tu visita con una solicitud. Puedes borrarla antes de enviar. Si rechazas la analítica, no iniciamos Google Analytics.',
        ],
      },
      {
        id: 'marketing',
        title: '3. Cookies de marketing',
        body: [
          'Con tu consentimiento usamos el Píxel de Meta (Facebook e Instagram) y las etiquetas de Google Ads para medir qué anuncios generan consultas y reservas y para mostrarte anuncios relevantes en esas plataformas. Estas cookies pueden durar hasta 90 días (Meta) o hasta 13 meses (Google). Sin tu consentimiento el Píxel no se carga. Si aceptas marketing, podemos enviar a Google y Meta identificadores de clic y datos de solicitudes, confirmaciones y cobros, incluido el importe. Para cotejarlos podemos enviar tu correo y teléfono transformados con SHA-256.',
        ],
      },
      {
        id: 'gestion',
        title: '4. Cómo gestionar tus preferencias',
        body: [
          '- En este sitio: botón "Preferencias de cookies" en el pie de página. Puedes aceptar todo, dejar solo las necesarias o elegir por categoría.',
          '- En tu navegador: puedes bloquear o borrar cookies desde la configuración de Chrome, Safari, Firefox o Edge. Si bloqueas las necesarias, la reserva en línea puede no funcionar.',
          '- En Google y Meta: puedes administrar la personalización de anuncios desde tu cuenta en cada plataforma.',
        ],
      },
      {
        id: 'contacto',
        title: '5. Contacto',
        body: [`Para dudas sobre cookies o privacidad escríbenos a ${EMAIL}.`],
      },
    ],
  },
  cancellation: {
    title: 'Política de cancelación y devolución',
    description: `Condiciones para cancelar, cambiar fechas o solicitar reembolsos en reservas de ${COMPANY}.`,
    updated: UPDATED,
    intro:
      'Queremos que reservar sea tan simple como cambiar de planes. Estas son las reglas para cancelaciones, cambios y reembolsos de reservas realizadas en línea, por WhatsApp o en oficina.',
    sections: [
      {
        id: 'cancelacion',
        title: '1. Cancelación por parte del cliente',
        body: [
          '- Con 48 horas o más de anticipación a la hora de retiro: reembolso del 100% del anticipo pagado.',
          '- Entre 24 y 48 horas antes: reembolso del 50% del anticipo, o cambio de fecha sin costo dentro de los siguientes 90 días.',
          '- Con menos de 24 horas o si no te presentas: el anticipo no es reembolsable, pero puedes solicitar un cambio de fecha pagando la diferencia de tarifa que aplique.',
          'Para cancelar escríbenos por WhatsApp o al correo con el código de tu reserva. La fecha y hora del mensaje determinan el plazo aplicable.',
        ],
      },
      {
        id: 'cambios',
        title: '2. Cambios de fecha, categoría o lugar',
        body: [
          'Puedes cambiar fechas, categoría o lugar de entrega sin costo administrativo hasta 24 horas antes del retiro, sujeto a disponibilidad. Si la nueva reserva tiene un valor mayor se cobra la diferencia; si es menor, la diferencia queda como saldo a favor para esa misma reserva.',
        ],
      },
      {
        id: 'anticipada',
        title: '3. Devolución anticipada del vehículo',
        body: [
          'Si devuelves el vehículo antes de la fecha acordada, los días no utilizados no se reembolsan, salvo acuerdo previo con nuestro equipo. La tarifa aplicada corresponde a los días originalmente reservados.',
        ],
      },
      {
        id: 'empresa',
        title: '4. Cancelación por parte de la empresa',
        body: [
          'Si por causas de fuerza mayor o indisponibilidad del vehículo no podemos cumplir la reserva, te ofreceremos un vehículo de categoría igual o superior sin costo adicional o el reembolso del 100% de lo pagado, a tu elección.',
        ],
      },
      {
        id: 'reembolsos',
        title: '5. Cómo y cuándo se reembolsa',
        body: [
          'Los reembolsos de pagos con tarjeta se gestionan a través de Payphone a la misma tarjeta; el tiempo de acreditación depende del banco emisor (normalmente de 5 a 15 días hábiles). Los pagos en efectivo o transferencia se devuelven por transferencia bancaria a la cuenta del titular de la reserva.',
          'La garantía retenida al retirar el vehículo se libera al devolverlo, descontando únicamente los ajustes documentados en la inspección compartida.',
        ],
      },
      {
        id: 'contacto',
        title: '6. Contacto',
        body: [
          `Para cancelaciones, cambios o reembolsos: WhatsApp, teléfono o ${EMAIL}, siempre con el código de tu reserva.`,
        ],
      },
    ],
  },
}

const en: Record<LegalKey, LegalDoc> = {
  terms: {
    title: 'Terms and conditions',
    description: `Booking and rental conditions for ${COMPANY} vehicles in Guayaquil: driver requirements, payments, security deposit, mileage, fuel, fines and liability.`,
    updated: UPDATED,
    intro:
      'These terms govern the use of poncesrentacar.com.ec and the vehicle rental bookings made through it. By booking you accept these terms together with our privacy, cookie and cancellation policies.',
    sections: [
      {
        id: 'empresa',
        title: '1. Who we are',
        body: [
          `${COMPANY} is an Ecuadorian car rental company based in Guayaquil, Ecuador. You can reach us on WhatsApp, by phone or at ${EMAIL}.`,
          'These terms apply to every booking made on the website, on WhatsApp with an agent or at our office.',
        ],
      },
      {
        id: 'requisitos',
        title: '2. Driver requirements',
        body: [
          'To rent and drive one of our vehicles you must:',
          '- Be of legal age and present a valid national ID card or passport.',
          '- Hold a driver’s license valid for the whole rental period, issued in Ecuador or in your home country. Foreign licenses are valid for the period Ecuadorian law allows for tourists.',
          '- Present a valid means of payment for the security deposit (credit card, cash or bank transfer) when picking up the vehicle.',
          '- Register any additional drivers on the booking; they must meet the same requirements. Only registered people may drive the vehicle.',
          'We reserve the right not to hand over the vehicle if the documents do not match the booking, show alterations or do not meet these requirements.',
        ],
      },
      {
        id: 'reserva',
        title: '3. Booking and online payment',
        body: [
          'An online booking is confirmed when the deposit or the full amount is paid through Payphone, the certified payment gateway we use for credit and debit cards. We never store your card details.',
          'The deposit is 30% of the total for the days booked. The balance is paid when you pick up the vehicle. You may pay 100% online if you prefer.',
          'While you complete the process the vehicle is held for a limited time. If payment is not completed within that window the pre-booking is released automatically.',
          'Prices shown on the site include applicable taxes. If you need an invoice with tax details (RUC or ID), say so during booking; issuing an itemized invoice may change the final amount under current tax rules.',
          'Rates are calculated per 24-hour day from the pickup time. Fractions of a day are charged as a full day. Late returns generate additional-day charges.',
        ],
      },
      {
        id: 'garantia',
        title: '4. Security deposit',
        body: [
          'When you pick up the vehicle a security deposit is arranged; the amount depends on the category booked and is shown before you confirm. The deposit is not charged online: it is held on a credit card, in cash or by bank transfer at handover.',
          'The deposit is released when the vehicle is returned in the agreed condition, deducting only the adjustments documented in the shared inspection (fuel, tolls, fines, extreme cleaning or uncovered damage). How soon the release shows in your account depends on your issuing bank.',
        ],
      },
      {
        id: 'kilometraje',
        title: '5. Mileage, fuel and vehicle use',
        body: [
          'Bookings include unlimited mileage unless you choose the discounted limited-mileage option. In that case the kilometres included and the price per extra kilometre are shown in the booking and the contract.',
          'The vehicle is delivered with a fuel level recorded in the inspection and must be returned at the same level. Any difference is charged at the current price plus a refuelling fee.',
          '- The vehicle may only be driven within Ecuador.',
          '- Driving under the influence of alcohol or drugs, subletting the vehicle, using it for racing, towing or hazardous cargo, and letting an unregistered person drive are prohibited.',
          '- You are responsible for using the vehicle with care and reporting any fault, accident or loss immediately.',
        ],
      },
      {
        id: 'multas',
        title: '6. Fines, tolls and offences',
        body: [
          'Traffic fines, tolls, parking fees and any penalty incurred during the rental period are your responsibility, even if notified after the return. They will be deducted from the deposit or charged with supporting documentation, plus any applicable administrative fee.',
        ],
      },
      {
        id: 'inspeccion',
        title: '7. Handover, inspection and return',
        body: [
          'At handover and return we perform a shared digital inspection: photos and video sent to your WhatsApp. That inspection is the reference for any adjustment.',
          'Returning outside the agreed time or place must be arranged in advance and may incur a logistics fee. Airport, bus terminal, hotel and home deliveries are arranged with prior booking.',
        ],
      },
      {
        id: 'responsabilidad',
        title: '8. Coverage and liability',
        body: [
          'Every booking includes the standard coverage described on the site. You may choose a higher coverage when booking. Coverage does not apply to misuse, driving under the influence, unregistered drivers, loss of keys or documents, or damage to tyres, glass and underbody unless the chosen coverage says so.',
          `${COMPANY} is not liable for items left in the vehicle or for indirect losses caused by mechanical failure; in that case we provide a replacement vehicle or a proportional refund of the unused rental.`,
        ],
      },
      {
        id: 'cancelacion',
        title: '9. Cancellations and changes',
        body: [
          'Cancellation, date-change and refund conditions are detailed in the Cancellation and refund policy, which forms part of these terms.',
        ],
      },
      {
        id: 'contrato',
        title: '10. Contract and electronic acceptance',
        body: [
          'Before paying you accept online the rental agreement generated with your booking details. We keep the exact text you accepted, the date, time and technical details of the acceptance, in line with Ecuador’s Electronic Commerce, Electronic Signatures and Data Messages Law. You can download your contract as a PDF from your booking link.',
        ],
      },
      {
        id: 'ley',
        title: '11. Governing law',
        body: [
          'These terms are governed by the laws of the Republic of Ecuador. Any dispute will first be addressed directly with our team and, failing agreement, before the competent courts of Guayaquil.',
          `We may update these terms; the version in force is the one published on this site with its update date. Questions: ${EMAIL}.`,
        ],
      },
    ],
  },
  privacy: {
    title: 'Privacy policy',
    description: `How ${COMPANY} collects, uses and protects your personal data, including the ID and license documents you upload when booking.`,
    updated: UPDATED,
    intro: `At ${COMPANY} we process your personal data under Ecuador’s Organic Law on Personal Data Protection (LOPDP) and its regulations. Here is what we collect, why, who we share it with and how to exercise your rights.`,
    sections: [
      {
        id: 'responsable',
        title: '1. Data controller',
        body: [`${COMPANY}, Guayaquil, Ecuador. Privacy contact: ${EMAIL}.`],
      },
      {
        id: 'datos',
        title: '2. What we collect',
        body: [
          '- Contact details: name, phone or WhatsApp, email and country of residence.',
          '- Booking details: dates, delivery place, category, mileage, coverage, extras and invoicing details (RUC or ID and address, if you request them).',
          '- Driver documents: a photo of your ID card or passport and of your driver’s license, uploaded during booking to verify your identity and your eligibility to drive.',
          '- Payment data: processed directly by Payphone. We only receive the confirmation, the amount and the last digits of the card; never the full number.',
          '- Vehicle inspection data: photos and video at handover and return, shared with you on WhatsApp.',
          '- Browsing data: approximate IP address, device, pages visited and campaign of origin, depending on the cookies you accept (see Cookie policy). We do not request your GPS location.',
        ],
      },
      {
        id: 'finalidad',
        title: '3. Why we use your data',
        body: [
          '- To manage your booking, the rental agreement, the handover and the return of the vehicle.',
          '- To verify the driver’s identity and license before handover, as a safety measure for you and our fleet.',
          '- To process payments, deposits, adjustments, fines and tolls related to your rental.',
          '- To answer questions and provide support on WhatsApp, phone or email.',
          '- To send you communications about your booking and, only with your permission, promotions and news from the Ponce’s Renaissance club.',
          '- To measure site and advertising performance with aggregated data, according to your cookie consent.',
          '- To meet legal and tax obligations and requests from competent authorities.',
        ],
      },
      {
        id: 'base',
        title: '4. Legal basis',
        body: [
          'We process your data to perform the rental contract you request (LOPDP article 7), to comply with legal obligations, on the basis of our legitimate interest in fleet safety and fraud prevention, and with your consent for analytics and marketing cookies and for commercial communications. You can withdraw consent at any time without affecting prior processing.',
        ],
      },
      {
        id: 'encargados',
        title: '5. Who we share your data with',
        body: [
          'We do not sell your data. We share it only with providers that deliver services to us under confidentiality agreements and process it on our instructions:',
          '- Payphone (Ecuador): card payment processing.',
          '- Meta Platforms (WhatsApp Business, Facebook, Instagram): messaging with you and ad measurement, the latter only with your consent.',
          '- Google (Analytics, Tag Manager, Ads): site and campaign measurement, only with your consent.',
          '- Resend: transactional emails about your booking.',
          '- Cloudinary: hosting of the site’s public images.',
          '- Vercel and MongoDB Atlas: infrastructure and database hosting the site and booking information, encrypted in transit and at rest.',
          'Some of these providers operate outside Ecuador; transfers are made with the contractual safeguards required by the LOPDP. We may also share data with authorities when the law requires it.',
        ],
      },
      {
        id: 'conservacion',
        title: '6. How long we keep your data',
        body: [
          'Booking and contract data are kept for as long as needed to meet legal and tax obligations (generally seven years). ID and license documents are kept while a booking is active or an obligation is pending and deleted afterwards, unless you are a club member and prefer to keep them to speed up future bookings. Browsing data is kept for the periods set by each tool, listed in the Cookie policy.',
        ],
      },
      {
        id: 'seguridad',
        title: '7. How we protect your data',
        body: [
          'The documents you upload travel encrypted (HTTPS), are stored in a private database and can only be viewed by authorized staff from the admin panel, with username, password and an audit log. Payments take place on Payphone’s certified gateway, so your card details never pass through our servers.',
        ],
      },
      {
        id: 'derechos',
        title: '8. Your rights',
        body: [
          'You may at any time exercise your rights of access, rectification, update, deletion, objection, portability, restriction of processing and not to be subject to automated decisions by writing to ' +
            EMAIL +
            ' with your name and a copy of your ID. We will reply within the deadlines set by the LOPDP. If you believe we have not handled your request, you may contact the Superintendencia de Protección de Datos Personales.',
        ],
      },
      {
        id: 'cambios',
        title: '9. Changes to this policy',
        body: [
          'Any change will be published here with its update date. If a change materially affects how we use your data, we will notify you through the contact details you gave us.',
        ],
      },
    ],
  },
  cookies: {
    title: 'Cookie policy',
    description:
      'Which cookies poncesrentacar.com.ec uses, what they are for and how to change your analytics and marketing preferences.',
    updated: UPDATED,
    intro:
      'Cookies are small files the site stores in your browser. We use the necessary ones so booking works and, only with your permission, others to measure visits and campaigns. You can change your choice at any time from "Cookie preferences" in the footer.',
    sections: [
      {
        id: 'necesarias',
        title: '1. Necessary cookies and storage',
        body: [
          'These need no consent because the site does not work without them:',
          '- Chosen language (ES/EN) and your cookie preferences.',
          '- The state of your booking in progress in your browser, so you do not lose what you completed if you reload.',
          '- Payment security: Payphone’s payment box may set its own cookies to process the transaction.',
          '- Admin panel session, for our staff only.',
        ],
      },
      {
        id: 'analitica',
        title: '2. Analytics cookies',
        body: [
          'With your consent we use Google Analytics 4 (and Google Tag Manager to manage tags) to learn how many people visit, from which approximate city or country, which pages they view and which booking steps they complete. Data is aggregated and does not identify you by name. Google may keep this data for up to 14 months.',
          'We keep the latest campaign in this browser for 30 days. A random reference may be added to your WhatsApp message to link your visit to an enquiry. You can delete it before sending. If you decline analytics we do not start Google Analytics.',
        ],
      },
      {
        id: 'marketing',
        title: '3. Marketing cookies',
        body: [
          'With your consent we use the Meta Pixel (Facebook and Instagram) and Google Ads tags to measure which ads generate enquiries and bookings and to show you relevant ads on those platforms. These cookies may last up to 90 days (Meta) or up to 13 months (Google). Without your consent the Pixel is not loaded. With marketing consent, we may send Google and Meta click identifiers and enquiry, confirmation and payment events, including amounts. We may share your SHA-256 hashed email and phone to match these events.',
        ],
      },
      {
        id: 'gestion',
        title: '4. Managing your preferences',
        body: [
          '- On this site: the "Cookie preferences" button in the footer. You can accept all, keep only the necessary ones or choose by category.',
          '- In your browser: you can block or delete cookies from the settings of Chrome, Safari, Firefox or Edge. Blocking necessary cookies may break online booking.',
          '- At Google and Meta: you can manage ad personalization from your account on each platform.',
        ],
      },
      {
        id: 'contacto',
        title: '5. Contact',
        body: [`For questions about cookies or privacy write to ${EMAIL}.`],
      },
    ],
  },
  cancellation: {
    title: 'Cancellation and refund policy',
    description: `Conditions to cancel, change dates or request refunds for ${COMPANY} bookings.`,
    updated: UPDATED,
    intro:
      'We want booking to be as simple as changing plans. These are the rules for cancellations, changes and refunds for bookings made online, on WhatsApp or at the office.',
    sections: [
      {
        id: 'cancelacion',
        title: '1. Cancellation by the customer',
        body: [
          '- 48 hours or more before pickup time: 100% refund of the deposit paid.',
          '- Between 24 and 48 hours before: 50% refund of the deposit, or a free date change within the next 90 days.',
          '- Less than 24 hours before, or no-show: the deposit is non-refundable, but you may request a date change paying any applicable rate difference.',
          'To cancel, message us on WhatsApp or email with your booking code. The date and time of the message determine the applicable window.',
        ],
      },
      {
        id: 'cambios',
        title: '2. Changes of date, category or place',
        body: [
          'You can change dates, category or delivery place with no administrative fee up to 24 hours before pickup, subject to availability. If the new booking costs more, the difference is charged; if it costs less, the difference remains as credit for that same booking.',
        ],
      },
      {
        id: 'anticipada',
        title: '3. Early return',
        body: [
          'If you return the vehicle before the agreed date, unused days are not refunded unless agreed in advance with our team. The rate applied corresponds to the days originally booked.',
        ],
      },
      {
        id: 'empresa',
        title: '4. Cancellation by the company',
        body: [
          'If force majeure or vehicle unavailability prevents us from honouring the booking, we will offer a vehicle of the same or higher category at no extra cost or a 100% refund of what you paid, at your choice.',
        ],
      },
      {
        id: 'reembolsos',
        title: '5. How and when refunds are made',
        body: [
          'Card refunds are processed through Payphone to the same card; crediting time depends on the issuing bank (usually 5 to 15 business days). Cash or transfer payments are refunded by bank transfer to the account of the booking holder.',
          'The deposit held at pickup is released when the vehicle is returned, deducting only the adjustments documented in the shared inspection.',
        ],
      },
      {
        id: 'contacto',
        title: '6. Contact',
        body: [
          `For cancellations, changes or refunds: WhatsApp, phone or ${EMAIL}, always with your booking code.`,
        ],
      },
    ],
  },
}

export const legalDocs = { es, en }

/** Para t(): solo los títulos (los textos largos se leen con legalDocs). */
const titles = (docs: Record<LegalKey, LegalDoc>) =>
  Object.fromEntries(
    Object.entries(docs).map(([k, d]) => [k, { title: d.title, description: d.description }]),
  )

export default { es: titles(es), en: titles(en) }
