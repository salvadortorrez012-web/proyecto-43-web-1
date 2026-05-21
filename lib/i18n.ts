export type Locale = 'es' | 'en'

export const defaultLocale: Locale = 'es'

const translations = {
  es: {
    // Header
    nav_activities: 'ACTIVIDADES',
    nav_groups: 'GRUPOS',
    nav_contact: 'CONTACTO',
    nav_whatsapp: 'Escríbenos',
    lang_toggle: 'English',
    // WhatsApp tooltip
    whatsapp_tooltip: '¿Tienes dudas? 💬 Respondemos en menos de 10 minutos.',
    // Experience card
    card_from: 'Desde',
    card_view: 'Ver Excursión →',
    card_badge: 'Pocas plazas',
    // Experience detail
    detail_back: 'Volver a actividades',
    detail_about: 'Sobre esta actividad',
    detail_highlights: 'Destacados',
    detail_includes: 'Qué incluye',
    detail_requirements: 'Requisitos',
    detail_pricing: 'Precios y opciones',
    detail_book: 'Reservar ahora',
    detail_price_from: 'Precio desde',
    detail_gallery: 'Galería de fotos',
    detail_max: 'Máx',
    // Checkout
    checkout_back: 'Volver a la actividad',
    checkout_select: 'Selecciona tu opción',
    checkout_details: 'Tus datos',
    checkout_name: 'Nombre completo',
    checkout_email: 'Email',
    checkout_phone: 'Teléfono',
    checkout_people: 'Número de personas',
    checkout_date: 'Fecha preferida',
    checkout_time: 'Hora',
    checkout_special: 'Peticiones especiales (opcional)',
    checkout_pay_deposit: 'Pagar depósito',
    checkout_pay_full: 'Pagar',
    checkout_redirecting: 'Redirigiendo al pago…',
    checkout_secure: 'Pago seguro · PCI DSS Nivel 1 · PayComet',
    checkout_summary: 'Resumen del pedido',
    checkout_total: 'Total',
    checkout_book_now: 'Reserva ahora',
    checkout_remaining: 'Resto en el lugar',
    checkout_full_price: 'Precio total actividad',
    checkout_per_person: '/pers',
    checkout_flat_note: 'Precio fijo — barco completo',
    checkout_deposit_note: 'Solo se cobra la reserva ahora — el resto se paga en el lugar',
    checkout_cancellation: 'Cancelación gratuita hasta 48h antes',
    checkout_confirmation: 'Confirmación en menos de 2 horas',
    checkout_safety: 'Equipo de seguridad incluido',
    checkout_card_note: 'Tus datos de tarjeta nunca llegan a nuestros servidores',
    checkout_per_person_label: 'Por persona',
    checkout_people_label: 'Personas',
    checkout_closing: 'Las reservas cierran a las 23:30 el día anterior.',
    checkout_closed_prefix: 'La ventana de reservas de esta noche ha cerrado (23:30). La fecha más temprana es',
    checkout_deposit_badge: 'Reserva',
    checkout_fixed_label: 'Total fijo',
    nav_account: 'Mi Cuenta',
    nav_cart: 'Mi Carrito',
    nav_faq: 'Preguntas',
  },
  en: {
    // Header
    nav_activities: 'ACTIVITIES',
    nav_groups: 'GROUPS',
    nav_contact: 'CONTACT US',
    nav_whatsapp: 'WhatsApp us',
    lang_toggle: 'Español',
    // WhatsApp tooltip
    whatsapp_tooltip: 'Any questions? 💬 We reply in under 10 minutes.',
    // Experience card
    card_from: 'From',
    card_view: 'View Tour →',
    card_badge: 'Likely to Sell Out',
    // Experience detail
    detail_back: 'Back to activities',
    detail_about: 'About this activity',
    detail_highlights: 'Highlights',
    detail_includes: "What's included",
    detail_requirements: 'Requirements',
    detail_pricing: 'Prices & Options',
    detail_book: 'Book Now',
    detail_price_from: 'Price from',
    detail_gallery: 'Photo Gallery',
    detail_max: 'Max',
    // Checkout
    checkout_back: 'Back to activity',
    checkout_select: 'Select your option',
    checkout_details: 'Your details',
    checkout_name: 'Full name',
    checkout_email: 'Email',
    checkout_phone: 'Phone',
    checkout_people: 'Number of people',
    checkout_date: 'Preferred date',
    checkout_time: 'Time',
    checkout_special: 'Special requests (optional)',
    checkout_pay_deposit: 'Pay deposit',
    checkout_pay_full: 'Pay',
    checkout_redirecting: 'Redirecting to payment…',
    checkout_secure: 'Secure payment · PCI DSS Level 1 · PayComet',
    checkout_summary: 'Order Summary',
    checkout_total: 'Total',
    checkout_book_now: 'Book now',
    checkout_remaining: 'Remaining at venue',
    checkout_full_price: 'Total activity price',
    checkout_per_person: '/pers',
    checkout_flat_note: 'Fixed price — full boat',
    checkout_deposit_note: 'Only deposit charged now — rest paid at venue',
    checkout_cancellation: 'Free cancellation up to 48h before',
    checkout_confirmation: 'Confirmation within 2 hours',
    checkout_safety: 'Safety equipment included',
    checkout_card_note: 'Your card details never touch our servers',
    checkout_per_person_label: 'Per person',
    checkout_people_label: 'People',
    checkout_closing: 'Bookings close at 23:30 the day before your chosen date.',
    checkout_closed_prefix: "Tonight's booking window has closed (23:30). The earliest available date is",
    checkout_deposit_badge: 'Deposit',
    checkout_fixed_label: 'Fixed price',
    nav_account: 'My Account',
    nav_cart: 'My Cart',
    nav_faq: 'FAQ',
  },
} as const

export type Translations = typeof translations.en

export function getTranslations(locale: Locale): Translations {
  return translations[locale] as unknown as Translations
}

export function detectLocale(acceptLanguage: string): Locale {
  if (acceptLanguage.toLowerCase().startsWith('en')) return 'en'
  return 'es'
}
