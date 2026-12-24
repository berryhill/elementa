export type Locale = 'es' | 'en';
export type ElementKey = 'agua' | 'tierra' | 'fuego' | 'aire';
export type TicketTierStatus = 'available' | 'upcoming';

export function isLocale(value: string): value is Locale {
  return value === 'es' || value === 'en';
}

export interface HeroSlide {
  src: string;
  element: ElementKey;
  accent: string;
  label: Record<Locale, string>;
}

export interface Headliner {
  id: string;
  name: string;
  image: string;
  origin: Record<Locale, string>;
  bio: Record<Locale, string>;
}

export interface LocalArtist {
  id: string;
  name: string;
  image: string;
  origin: Record<Locale, string>;
}

export interface ScheduleRow {
  id: string;
  element: ElementKey;
  elementLabel: Record<Locale, string>;
  venue: string;
  setting: Record<Locale, string>;
  keywords: Record<Locale, string>;
  image: string;
  imageAlt: Record<Locale, string>;
}

export interface TicketTier {
  id: string;
  status: TicketTierStatus;
  accent: ElementKey;
  eyebrow: Record<Locale, string>;
  name: Record<Locale, string>;
  baseUsd: number;
  feeUsd: string;
  totalUsd: string;
  summary: Record<Locale, string>;
  modalTitle: Record<Locale, string>;
  modalPrice: Record<Locale, string>;
  modalDescription: Record<Locale, string>;
}

export interface FaqItem {
  id: string;
  question: Record<Locale, string>;
  answer: Record<Locale, string>;
}

export const festivalGeo = {
  latitude: 7.432778,
  longitude: -80.193056,
  locality: 'Playa Venao',
  district: 'Pedasí',
  region: 'Los Santos',
  country: 'PA',
} as const;

export const festival = {
  officialName: 'ELEMENTA',
  editionName: 'ORIGINS 2027',
  festivalStartDate: '2027-02-18',
  festivalEndDate: '2027-02-20',
  announcementAt: '2026-10-15T00:00:00-05:00',
  announcementTimeZone: 'America/Panama',
  coordinates: '07°25′58″N 80°11′35″W',
  ticketProvider: 'MiEventos',
  venue: 'Playa Venao, Panama',
  organizer: 'ELEMENTA',
  ticketUrl: 'https://www.mieventos.com/event-detail/elementaorigins2027',
  ticketStatus: 'on-sale',
} as const;

export const heroSlides: readonly HeroSlide[] = [
  {
    src: '/assets/venao-hilltop-sunset.webp',
    element: 'fuego',
    accent: '#ff3619',
    label: { es: 'Foto 01: Atardecer en Cuckoo’s Nest', en: 'Slide 01: Cuckoo’s Nest Sunset' },
  },
  {
    src: '/assets/party-jungle.webp',
    element: 'tierra',
    accent: '#7F9F3D',
    label: { es: 'Foto 02: WAO Jungle', en: 'Slide 02: WAO Jungle' },
  },
  {
    src: '/assets/tiki-twilight.webp',
    element: 'agua',
    accent: '#4CC9C6',
    label: { es: 'Foto 03: WAO Beach al atardecer', en: 'Slide 03: WAO Beach Twilight' },
  },
  {
    src: '/assets/party-sunset.webp',
    element: 'fuego',
    accent: '#ff3619',
    label: { es: 'Foto 04: Atardecer en WAO Beach', en: 'Slide 04: WAO Beach Sunset' },
  },
  {
    src: '/assets/playa-venao.webp',
    element: 'aire',
    accent: '#E5E1D6',
    label: { es: 'Foto 05: Costa de Playa Venao', en: 'Slide 05: Playa Venao Coast' },
  },
];

export const headliners: readonly Headliner[] = [
  {
    id: 'luis-radio',
    name: 'Luis Radio',
    image: '/assets/artists/luis-radio.webp',
    origin: {
      es: 'ROMA, ITALIA · GROOVEBOM RECORDS',
      en: 'ROME, ITALY · GROOVEBOM RECORDS',
    },
    bio: {
      es: 'Fundador de Groovebom Records, histórico residente de Goa Club Roma y referente durante 8 años en SunceBeat Festival.',
      en: 'Groovebom Records founder, longtime Goa Club Rome resident & 8-year SunceBeat Festival staple.',
    },
  },
  {
    id: 'topper',
    name: 'Topper',
    image: '/assets/artists/topper.webp?v=2',
    origin: {
      es: 'BERLÍN / TURÍN · CLUB DER VISIONÄRE',
      en: 'BERLIN / TURIN · CLUB DER VISIONÄRE',
    },
    bio: {
      es: 'Nacido en Turín, residente en Club der Visionäre de Berlín desde 2009 y artista clave de Sleep is Commercial.',
      en: 'Turin-born, Berlin Club der Visionäre resident since 2009 and Sleep is Commercial core artist.',
    },
  },
  {
    id: 'triptease',
    name: 'TripTease',
    image: '/assets/artists/triptease.webp',
    origin: {
      es: 'BERLÍN / TURÍN · SET EN VIVO',
      en: 'BERLIN / TURIN · LIVE SET',
    },
    bio: {
      es: 'Cuarteto de Berlín y Turín de improvisación en vivo con hardware, sintetizadores y guitarra.',
      en: 'Four-piece Berlin/Turin live hardware, synth, and guitar improvisation collective.',
    },
  },
];

export const localArtists: readonly LocalArtist[] = [
  {
    id: 'joel',
    name: 'JO.EL',
    image: '/assets/artists/joel.webp',
    origin: { es: 'Panamá', en: 'Panama' },
  },
  {
    id: 'funky-josh',
    name: 'Funky Josh',
    image: '/assets/artists/funky-josh.webp',
    origin: { es: 'Panamá', en: 'Panama' },
  },
  {
    id: 'victor-laeme',
    name: 'Victor Laeme',
    image: '/assets/artists/victor-laeme.webp',
    origin: { es: 'Panamá', en: 'Panama' },
  },
  {
    id: 'shio',
    name: 'SHIO',
    image: '/assets/artists/shio.webp',
    origin: { es: 'Panamá', en: 'Panama' },
  },
  {
    id: 'editek',
    name: 'EDITEK',
    image: '/assets/artists/editek.webp',
    origin: { es: 'Panamá', en: 'Panama' },
  },
];

export const scheduleRows: readonly ScheduleRow[] = [
  {
    id: 'agua',
    element: 'agua',
    elementLabel: { es: '01 · AGUA', en: '01 · AGUA' },
    venue: 'WAO Beach',
    setting: { es: 'Sesión frente al mar', en: 'Oceanfront Session' },
    keywords: { es: 'Fluidez · Transformación · Conexión', en: 'Fluidity · Transformation · Connection' },
    image: '/assets/party-sunset.webp',
    imageAlt: { es: 'WAO Beach en Playa Venao', en: 'WAO Beach in Playa Venao' },
  },
  {
    id: 'tierra',
    element: 'tierra',
    elementLabel: { es: '02 · TIERRA', en: '02 · TIERRA' },
    venue: 'WAO Jungle',
    setting: { es: 'Pabellón en la selva', en: 'Canopy Pavilion' },
    keywords: { es: 'Raíces · Presencia · Creación', en: 'Roots · Presence · Creation' },
    image: '/assets/party-jungle.webp',
    imageAlt: { es: 'WAO Jungle en Playa Venao', en: 'WAO Jungle in Playa Venao' },
  },
  {
    id: 'fuego',
    element: 'fuego',
    elementLabel: { es: '03 · FUEGO', en: '03 · FUEGO' },
    venue: 'Cuckoo’s Nest',
    setting: { es: 'Escenario principal', en: 'Main Stage' },
    keywords: { es: 'Energía · Intensidad · Celebración', en: 'Energy · Intensity · Celebration' },
    image: '/assets/venao-hilltop-sunset.webp',
    imageAlt: { es: 'Cuckoo’s Nest escenario Fuego', en: 'Cuckoo’s Nest Fuego stage' },
  },
  {
    id: 'aire',
    element: 'aire',
    elementLabel: { es: '04 · AIRE', en: '04 · AIRE' },
    venue: 'Cuckoo’s Nest',
    setting: { es: 'Segundo nivel', en: 'Second Floor' },
    keywords: { es: 'Movimiento · Apertura · Exploración', en: 'Movement · Openness · Exploration' },
    image: '/assets/tiki-twilight.webp',
    imageAlt: { es: 'Cuckoo’s Nest escenario Aire', en: 'Cuckoo’s Nest Aire stage' },
  },
];

export const ticketTiers: readonly TicketTier[] = [
  {
    id: 'tier-1',
    status: 'available',
    accent: 'agua',
    eyebrow: { es: 'TIER 1 · PRIMERAS 100 ENTRADAS', en: 'TIER 1 · FIRST 100 TICKETS' },
    name: { es: 'Tier 1 — Pase 3 Días', en: 'Tier 1 — 3-Day Pass' },
    baseUsd: 93,
    feeUsd: '6.15',
    totalUsd: '99.15',
    summary: {
      es: 'Primeras 100 entradas · Las 3 noches en WAO Beach (Agua), WAO Jungle (Tierra) y Cuckoo’s Nest (Fuego y Aire)',
      en: 'First 100 tickets · All 3 nights across WAO Beach (Agua), WAO Jungle (Tierra) & Cuckoo’s Nest (Fuego & Aire)',
    },
    modalTitle: {
      es: 'Tier 1 — Pase Completo 3 Días (Primeras 100)',
      en: 'Tier 1 — Full 3-Day Pass (First 100)',
    },
    modalPrice: {
      es: '$99.15 USD ($93.00 + $6.15 cargo)',
      en: '$99.15 USD ($93.00 + $6.15 fee)',
    },
    modalDescription: {
      es: 'Primeras 100 entradas. Incluye las 3 noches, 3 sedes y 4 fiestas elementales (18–20 feb 2027). Base $93.00 + $6.15 cargo de servicio MiEventos.',
      en: 'First 100 tickets. Includes all 3 nights, 3 venues & 4 elemental stages (Feb 18–20, 2027). Base $93.00 + $6.15 MiEventos service fee.',
    },
  },
  {
    id: 'tier-2',
    status: 'upcoming',
    accent: 'tierra',
    eyebrow: { es: 'TIER 2 · HASTA 31/01/2027', en: 'TIER 2 · UNTIL 31/01/2027' },
    name: { es: 'Tier 2 — Pase 3 Días', en: 'Tier 2 — 3-Day Pass' },
    baseUsd: 141,
    feeUsd: '8.55',
    totalUsd: '149.55',
    summary: {
      es: 'Después de las primeras 100 entradas hasta el 31 de enero de 2027 · Acceso completo de 3 días en las 3 sedes',
      en: 'After first 100 tickets through Jan 31, 2027 · Complete 3-day admission across all 3 venues',
    },
    modalTitle: {
      es: 'Tier 2 — Pase Completo 3 Días (Hasta 31 Ene 2027)',
      en: 'Tier 2 — Full 3-Day Pass (Until Jan 31, 2027)',
    },
    modalPrice: {
      es: '$149.55 USD ($141.00 + $8.55 cargo)',
      en: '$149.55 USD ($141.00 + $8.55 fee)',
    },
    modalDescription: {
      es: 'Disponible tras las primeras 100 entradas hasta el 31 de enero de 2027. Acceso completo de 3 noches en Playa Venao. Base $141.00 + $8.55 cargo MiEventos.',
      en: 'After first 100 tickets until Jan 31, 2027. Complete 3-night festival access across Playa Venao. Base $141.00 + $8.55 MiEventos service fee.',
    },
  },
  {
    id: 'tier-3',
    status: 'upcoming',
    accent: 'fuego',
    eyebrow: { es: 'TIER 3 · DESDE 01/02/2027', en: 'TIER 3 · FROM 01/02/2027' },
    name: { es: 'Tier 3 — Pase 3 Días', en: 'Tier 3 — 3-Day Pass' },
    baseUsd: 188,
    feeUsd: '10.90',
    totalUsd: '198.90',
    summary: {
      es: 'Etapa final desde el 1 de febrero de 2027 · Admisión completa de 3 noches en WAO Beach, WAO Jungle y Cuckoo’s Nest',
      en: 'Final release starting Feb 1, 2027 · Full 3-night admission across WAO Beach, WAO Jungle & Cuckoo’s Nest',
    },
    modalTitle: {
      es: 'Tier 3 — Pase Completo 3 Días (Desde 1 Feb 2027)',
      en: 'Tier 3 — Full 3-Day Pass (From Feb 1, 2027)',
    },
    modalPrice: {
      es: '$198.90 USD ($188.00 + $10.90 cargo)',
      en: '$198.90 USD ($188.00 + $10.90 fee)',
    },
    modalDescription: {
      es: 'Etapa final desde el 1 de febrero de 2027. Acceso completo de 3 noches en las 3 sedes de Playa Venao. Base $188.00 + $10.90 cargo MiEventos.',
      en: 'Final release starting Feb 1, 2027. Full 3-night festival access across all 3 Playa Venao venues. Base $188.00 + $10.90 MiEventos service fee.',
    },
  },
];

export const faqItems: readonly FaqItem[] = [
  {
    id: 'dates-format',
    question: {
      es: '¿Cuándo y dónde es ELEMENTA ORIGINS 2027?',
      en: 'When and where is ELEMENTA ORIGINS 2027?',
    },
    answer: {
      es: 'Del 18 al 20 de febrero de 2027 en Playa Venao, Pedasí, Los Santos, Panamá (07°25′58″N 80°11′35″W). Tres noches a través de tres sedes y cuatro fiestas elementales: Agua, Tierra, Fuego y Aire.',
      en: 'February 18–20, 2027 in Playa Venao, Pedasí, Los Santos, Panama (07°25′58″N 80°11′35″W). Three nights across three venues and four elemental parties: Agua, Tierra, Fuego, and Aire.',
    },
  },
  {
    id: 'passes-tickets',
    question: {
      es: '¿Cómo funcionan los pases y precios en MiEventos?',
      en: 'How do 3-day passes and MiEventos pricing work?',
    },
    answer: {
      es: 'ELEMENTA ORIGINS ofrece únicamente pases completos de 3 días con acceso a las 3 sedes y 4 fiestas elementales, vendidos oficialmente en MiEventos. Tier 1 (primeras 100 entradas) está disponible por $93.00 + $6.15 de cargo ($99.15 total); Tier 2 será $141.00 ($149.55 total) hasta el 31 de enero de 2027; Tier 3 será $188.00 ($198.90 total) desde el 1 de febrero de 2027.',
      en: 'ELEMENTA ORIGINS offers full 3-day festival passes only covering all 3 venues and 4 elemental parties, sold officially via MiEventos. Tier 1 (first 100 passes) is live now at $93.00 + $6.15 fee ($99.15 total); Tier 2 is $141.00 ($149.55 total) through January 31, 2027; Tier 3 is $188.00 ($198.90 total) from February 1, 2027.',
    },
  },
  {
    id: 'venues-schedule',
    question: {
      es: '¿Cuáles son las sedes y cuándo se anuncian los horarios?',
      en: 'What are the venues and when will set times be announced?',
    },
    answer: {
      es: 'El festival se celebra en WAO Beach (Agua), WAO Jungle (Tierra) y Cuckoo’s Nest (Fuego en el escenario principal y Aire en el segundo nivel). Los horarios diarios y el orden por escenario se anunciarán próximamente.',
      en: 'The festival takes place across WAO Beach (Agua), WAO Jungle (Tierra), and Cuckoo’s Nest (Fuego main stage and Aire second floor). Daily schedules and per-stage set times will be announced closer to the festival.',
    },
  },
  {
    id: 'getting-there',
    question: {
      es: '¿Cómo llegar a Playa Venao desde Ciudad de Panamá?',
      en: 'How do I get to Playa Venao from Panama City?',
    },
    answer: {
      es: 'Playa Venao está en la Península de Azuero, aproximadamente a 5 horas por carretera desde Ciudad de Panamá y el Aeropuerto Internacional de Tocumen (PTY) vía Chitré y Pedasí, o mediante vuelos regionales hacia el aeropuerto de Pedasí (a unos 35 minutos en auto).',
      en: 'Playa Venao sits on the Azuero Peninsula, roughly a 5-hour drive from Panama City and Tocumen International Airport (PTY) via Chitré and Pedasí, or via regional flights into Pedasí Airport (about 35 minutes away by car).',
    },
  },
  {
    id: 'age-policy',
    question: {
      es: '¿Cuál es la edad mínima para asistir?',
      en: 'What is the minimum age to attend?',
    },
    answer: {
      es: 'ELEMENTA ORIGINS 2027 es un evento estrictamente para mayores de 18 años (18+) con documento de identidad válido en la entrada.',
      en: 'ELEMENTA ORIGINS 2027 is strictly 18+ with valid government-issued photo ID required at entry.',
    },
  },
];

export const copy = {
  es: {
    essence: 'Un festival de música electrónica con raíces en Playa Venao, Panamá.',
    festivalLabel: 'EL FESTIVAL',
    dates: '18–20 de febrero de 2027',
    location: 'Playa Venao, Panamá',
    countdown: 'El lineup y las entradas llegan en',
    units: ['Días', 'Horas', 'Minutos', 'Segundos'],
    releaseDate: '15 de octubre de 2026',
    releaseTime: '15 de octubre de 2026, 00:00, hora de Panamá (UTC−5).',
    pending: 'Próximamente, todos los detalles.',
    releaseHeading: 'Lineup y entradas',
    description:
      '18–20 feb 2027 · 3 sedes, 4 elementos en Playa Venao. Luis Radio, Topper, TripTease Live y favoritos de Panamá. Entradas Tier 1 disponibles.',
    language: 'Idioma',
    credit: 'Fotografía',
    pause: 'Pausar movimiento',
    resume: 'Activar movimiento',
    pauseLabel: 'Pausar movimiento y actualizaciones del contador',
    resumeLabel: 'Reanudar movimiento y contador',
    cta: 'Quiero recibir novedades',
    signupTitle: 'Sigue cerca de ELEMENTA.',
    intro: 'Recibe novedades del festival, horarios, anuncios del lineup y promociones en tu correo.',
    email: 'Correo electrónico',
    consent: 'Me interesa recibir novedades de ELEMENTA sobre el lineup, las entradas, el festival y las promociones.',
    privacy:
      'Al suscribirte, guardamos tu correo, idioma y consentimiento para enviarte novedades y promociones de ELEMENTA. No guardamos tu dirección IP con la suscripción.',
    submit: 'Unirme a la lista',
    close: 'Cerrar',
    result: 'Te hemos añadido a nuestra lista de correo.',
    thanks: 'Gracias por seguir cerca de ELEMENTA.',
    sending: 'Enviando…',
    error: 'No pudimos confirmar tu suscripción. Inténtalo de nuevo.',
    noScript: 'Activa JavaScript para abrir el formulario de suscripción.',
    back: 'Volver a ELEMENTA',
    navLineup: '01 Lineup',
    navSchedule: '02 Sedes',
    navPasses: '03 Pases',
    buyTickets: 'Entradas',
    buyTicketsArrow: 'Entradas ↗',
    tierUpcoming: 'Próximamente',
    heroKicker: 'ORIGINS 2027 · 18–20 FEB · PLAYA VENAO, PANAMÁ · PASES 3 DÍAS DESDE $93',
    heroLines: ['SONIDO.', 'SELVA.', 'PACÍFICO.'] as readonly [string, string, string],
    metaLineupLabel: 'LINEUP',
    metaLineupValue: 'Roma, Berlín y Turín + Favoritos de Panamá',
    metaVenuesLabel: 'SEDES',
    metaVenuesValue: 'WAO Beach · WAO Jungle · Cuckoo’s Nest',
    metaPassesLabel: 'PASES (3 DÍAS)',
    metaPassesValue: 'Tier 1 $93 · Tier 2 $141 · Tier 3 $188',
    rosterKicker: '01 / ROSTER',
    rosterHeading: 'HEADLINERS Y FAVORITOS LOCALES',
    rosterIntro:
      'Sin ruido decorativo. Retratos de galería poniendo a Luis Radio, Topper y TripTease Live al frente del cartel — horarios y escenarios por artista próximamente.',
    scheduleKicker: '02 / SEDES Y CUATRO ELEMENTOS · HORARIOS PRÓXIMAMENTE',
    ticketsKicker: '03 / BOLETERÍA · SOLO PASES DE 3 DÍAS · USD',
    faqKicker: '04 / INFORMACIÓN Y PREGUNTAS FRECUENTES',
    navInfo: '04 Info',
    feeFormat: (fee: string, total: string) => `+$${fee} cargo · $${total} total`,
    ticketDialogEyebrow: 'ELEMENTA ORIGINS 2027 · MIEVENTOS',
    ticketDialogNote:
      'Precios base: $93 / $141 / $188 (+ $1.50 + 5% cargo MiEventos → $99.15 / $149.55 / $198.90 total). La compra final se realiza directamente en MiEventos.',
    ticketDialogExternalCta: 'Continuar a MiEventos ↗',
    ticketDialogNotifyCta: 'Avisarme al abrir MiEventos',
    updatesTitle: 'NOVEDADES DEL FESTIVAL',
    updatesBody: 'Recibe horarios oficiales, anuncios del lineup y promociones de ELEMENTA.',
    footerSummaryLine1: '07°25′58″N 80°11′35″W · PLAYA VENAO, PANAMÁ',
    footerSummaryLine2: '18—20 FEB 2027 · AGUA · TIERRA · FUEGO · AIRE.',
    footerIndexTitle: '01 / Índice',
    footerVenuesTitle: '02 / Sedes',
    footerAccessTitle: '03 / Acceso',
    footerCredits: 'Créditos de fotografía',
    footerLocaleSwitch: 'English (EN)',
    footerLegalLeft: '© 2027 ELEMENTA ORIGINS · PLAYA VENAO, PANAMÁ',
    footerLegalRight: 'SIEMPRE HAY OTRA FORMA · 18+',
    primaryNavLabel: 'Navegación principal',
    reelNavLabel: 'Seleccionar fotografía del escenario',
  },
  en: {
    essence: 'An electronic music festival rooted in Playa Venao, Panama.',
    festivalLabel: 'THE FESTIVAL',
    dates: 'February 18–20, 2027',
    location: 'Playa Venao, Panama',
    countdown: 'Lineup & tickets release in',
    units: ['Days', 'Hours', 'Minutes', 'Seconds'],
    releaseDate: 'October 15, 2026',
    releaseTime: 'October 15, 2026, 00:00, Panama time (UTC−5).',
    pending: 'Full details coming soon.',
    releaseHeading: 'Lineup & tickets',
    description:
      'Feb 18–20, 2027 · 3 venues, 4 elements in Playa Venao. Luis Radio, Topper, TripTease Live & Panama favorites. Tier 1 passes on sale now.',
    language: 'Language',
    credit: 'Photography',
    pause: 'Pause motion',
    resume: 'Enable motion',
    pauseLabel: 'Pause motion and countdown updates',
    resumeLabel: 'Resume motion and countdown',
    cta: 'Keep me updated',
    signupTitle: 'Stay close to ELEMENTA.',
    intro: 'Get festival updates, set times, lineup announcements and promotions in your inbox.',
    email: 'Email address',
    consent: 'I am interested in ELEMENTA lineup and ticket updates, festival news and promotions.',
    privacy:
      'When you subscribe, we store your email, language and consent for ELEMENTA updates and promotions. We do not store your IP address with your subscription.',
    submit: 'Join the list',
    close: 'Close',
    result: 'You have been added to our mailing list.',
    thanks: 'Thanks for staying close to ELEMENTA.',
    sending: 'Sending…',
    error: 'We could not confirm your subscription. Please try again.',
    noScript: 'Enable JavaScript to open the signup form.',
    back: 'Back to ELEMENTA',
    navLineup: '01 Lineup',
    navSchedule: '02 Venues',
    navPasses: '03 Passes',
    buyTickets: 'Buy Tickets',
    buyTicketsArrow: 'Buy Tickets ↗',
    tierUpcoming: 'Coming Soon',
    heroKicker: 'ORIGINS 2027 · FEB 18–20 · PLAYA VENAO, PANAMA · FULL PASSES FROM $93',
    heroLines: ['SOUND.', 'JUNGLE.', 'PACIFIC.'] as readonly [string, string, string],
    metaLineupLabel: 'LINEUP',
    metaLineupValue: 'Rome, Berlin & Turin + Panama Favorites',
    metaVenuesLabel: 'VENUES',
    metaVenuesValue: 'WAO Beach · WAO Jungle · Cuckoo’s Nest',
    metaPassesLabel: 'PASSES (3-DAY)',
    metaPassesValue: 'Tier 1 $93 · Tier 2 $141 · Tier 3 $188',
    rosterKicker: '01 / ROSTER',
    rosterHeading: 'HEADLINERS & LOCAL FAVORITES',
    rosterIntro:
      'Zero decorative clutter. Monochrome-to-color gallery portraits putting Luis Radio, Topper, and TripTease Live at the top of the bill — daily schedule & set times announced soon.',
    scheduleKicker: '02 / VENUES & FOUR ELEMENTS · SET TIMES TBA',
    ticketsKicker: '03 / BOX OFFICE · 3-DAY PASSES ONLY · USD',
    faqKicker: '04 / FESTIVAL INFO & FAQ',
    navInfo: '04 Info',
    feeFormat: (fee: string, total: string) => `+$${fee} fee · $${total} total`,
    ticketDialogEyebrow: 'ELEMENTA ORIGINS 2027 · MIEVENTOS',
    ticketDialogNote:
      'Base prices: $93 / $141 / $188 (+ $1.50 + 5% MiEventos service fee → $99.15 / $149.55 / $198.90 total). Checkout is completed directly on MiEventos.',
    ticketDialogExternalCta: 'Continue to MiEventos ↗',
    ticketDialogNotifyCta: 'Notify me when MiEventos opens',
    updatesTitle: 'FESTIVAL & SCHEDULE UPDATES',
    updatesBody: 'Get official set times, lineup announcements and ELEMENTA promotions.',
    footerSummaryLine1: '07°25′58″N 80°11′35″W · PLAYA VENAO, PANAMA',
    footerSummaryLine2: '18—20 FEB 2027 · AGUA · TIERRA · FUEGO · AIRE.',
    footerIndexTitle: '01 / Index',
    footerVenuesTitle: '02 / Venues',
    footerAccessTitle: '03 / Access',
    footerCredits: 'Photography credits',
    footerLocaleSwitch: 'Español (ES)',
    footerLegalLeft: '© 2027 ELEMENTA ORIGINS · PLAYA VENAO, PANAMA',
    footerLegalRight: 'SIEMPRE HAY OTRA FORMA · 18+',
    primaryNavLabel: 'Primary navigation',
    reelNavLabel: 'Select hero venue photo',
  },
} as const;
