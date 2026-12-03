const DEFAULT_SITE_URL = 'https://ralnext.pages.dev';
/**
 * Número de WhatsApp de respaldo. Se puede sobrescribir con
 * `NEXT_PUBLIC_WHATSAPP_NUMBER` (solo dígitos, con código de país).
 * Número de contacto: +58 416-5237255.
 */
const DEFAULT_WHATSAPP = '584165237255';
const VENEZUELAN_NUMBER = /^58(\d{3})(\d{7})$/;

function readEnv(value: string | undefined, fallback: string): string {
  const trimmed = value?.trim();
  return trimmed && trimmed.length > 0 ? trimmed : fallback;
}

function normalizeSiteUrl(value: string): string {
  try {
    const url = new URL(value);
    const path = url.pathname === '/' ? '' : url.pathname.replace(/\/+$/, '');
    return `${url.origin}${path}`;
  } catch {
    return DEFAULT_SITE_URL;
  }
}

/** Presenta un número venezolano como `0412-0000000`. */
export function formatWhatsAppDisplay(digits: string): string {
  const clean = digits.replace(/\D/g, '');
  const venezuelan = VENEZUELAN_NUMBER.exec(clean);
  if (venezuelan) {
    return `0${venezuelan[1]}-${venezuelan[2]}`;
  }
  return clean ? `+${clean}` : '';
}

const whatsappDigits = readEnv(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER, DEFAULT_WHATSAPP).replace(
  /\D/g,
  '',
);

const siteUrl = normalizeSiteUrl(readEnv(process.env.NEXT_PUBLIC_SITE_URL, DEFAULT_SITE_URL));

export const SITE = {
  name: 'Ralnext',
  alias: 'SOFTWARE </> Y SOLUCIONES TECNOLÓGICAS',
  url: siteUrl,
  lang: 'es-VE',
  locale: 'es_VE',
  title: 'Ralnext | Software a medida, soporte TI y CCTV en Charallave',
  description:
    'Desarrollo de software a medida, aplicaciones web, soporte técnico TI e instalación de sistemas de seguridad CCTV en Charallave, Valles del Tuy, Miranda, Venezuela.',
  shortDescription:
    'Software a medida, soporte técnico e infraestructura TI, y seguridad electrónica CCTV en Charallave y los Valles del Tuy.',
  keywords: [
    'desarrollo de software Charallave',
    'aplicaciones web Venezuela',
    'soporte técnico TI Charallave',
    'redes y cableado estructurado Valles del Tuy',
    'instalación cámaras CCTV Charallave',
    'seguridad electrónica Miranda',
    'automatización de procesos Venezuela',
    'Ralnext',
  ],
  location: {
    locality: 'Charallave',
    region: 'Miranda',
    regionShort: 'Miranda',
    country: 'VE',
    countryName: 'Venezuela',
    postalCode: '',
    /** Áreas mencionadas en el SEO local y el schema.org. */
    serviceAreas: [
      'Charallave',
      'Santa Teresa del Tuy',
      'Cúa',
      'Ocumare del Tuy',
      'Valles del Tuy',
      'Miranda',
      'Venezuela',
    ],
  },
  contact: {
    whatsapp: {
      digits: whatsappDigits,
      display: formatWhatsAppDisplay(whatsappDigits),
      isVenezuelan: VENEZUELAN_NUMBER.test(whatsappDigits),
    },
    /** Correo de ejemplo: cámbialo en este archivo antes de publicar. */
    email: 'contacto@ralnext.com',
    emailIsPlaceholder: true,
    hours: [
      { days: 'Lunes a viernes', time: '8:00 a 18:00' },
      { days: 'Sábado', time: '8:00 a 12:00' },
    ],
    responseTime: 'Respondemos en horario de atención, normalmente el mismo día.',
  },
} as const;

export const NAV_LINKS = [
  { href: '/', label: 'Inicio' },
  { href: '/servicios', label: 'Servicios' },
  { href: '/proyectos', label: 'Proyectos' },
  { href: '/contacto', label: 'Contacto' },
] as const;

export const SERVICE_AREAS_TEXT = 'Charallave, Santa Teresa, Cúa, Ocumare y los Valles del Tuy';
