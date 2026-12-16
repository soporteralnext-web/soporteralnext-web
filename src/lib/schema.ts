import { SITE } from '@/lib/site';

type JsonLdValue = Record<string, unknown> | Array<Record<string, unknown>>;

/** Serializa JSON-LD sin permitir que `</script>` rompa el documento. */
export function serializeJsonLd(data: JsonLdValue): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

const ORGANIZATION_ID = `${SITE.url}/#organization`;
const WEBSITE_ID = `${SITE.url}/#website`;

export function organizationSchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': ORGANIZATION_ID,
    name: SITE.name,
    alternateName: SITE.alias,
    description: SITE.description,
    url: SITE.url,
    image: `${SITE.url}/og.png`,
    logo: `${SITE.url}/icon.svg`,
    telephone: SITE.contact.whatsapp.digits ? `+${SITE.contact.whatsapp.digits}` : undefined,
    email: SITE.contact.email,
    address: {
      '@type': 'PostalAddress',
      addressLocality: SITE.location.locality,
      addressRegion: SITE.location.region,
      addressCountry: SITE.location.country,
    },
    areaServed: [
      {
        '@type': 'AdministrativeArea',
        name: `${SITE.location.locality}, ${SITE.location.region}, ${SITE.location.countryName}`,
      },
      {
        '@type': 'AdministrativeArea',
        name: `Valles del Tuy, ${SITE.location.region}, ${SITE.location.countryName}`,
      },
      { '@type': 'Country', name: SITE.location.countryName },
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Servicios tecnológicos de Ralnext',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Desarrollo de Software y Aplicaciones Web',
            url: `${SITE.url}/servicios/desarrollo-software/`,
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Soporte Técnico e Infraestructura TI',
            url: `${SITE.url}/servicios/soporte-ti/`,
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Sistemas de Seguridad Electrónica y CCTV',
            url: `${SITE.url}/servicios/seguridad-electronica/`,
          },
        },
      ],
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '08:00',
        closes: '18:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Saturday'],
        opens: '08:00',
        closes: '12:00',
      },
    ],
    knowsAbout: [
      'Desarrollo de software',
      'Aplicaciones web',
      'Automatización de procesos',
      'Soporte técnico',
      'Infraestructura TI',
      'Redes de datos',
      'Videovigilancia CCTV',
      'Seguridad electrónica',
    ],
  };
}

export function websiteSchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: SITE.url,
    name: SITE.name,
    description: SITE.description,
    inLanguage: SITE.lang,
    publisher: { '@id': ORGANIZATION_ID },
  };
}

export function serviceSchema(input: {
  name: string;
  description: string;
  slug: string;
  serviceType: string;
}): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: input.name,
    serviceType: input.serviceType,
    description: input.description,
    url: `${SITE.url}/servicios/${input.slug}/`,
    provider: { '@id': ORGANIZATION_ID },
    areaServed: {
      '@type': 'AdministrativeArea',
      name: `${SITE.location.locality}, ${SITE.location.region}, ${SITE.location.countryName}`,
    },
  };
}

export function faqSchema(items: ReadonlyArray<{ question: string; answer: string }>): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };
}

export function breadcrumbSchema(items: ReadonlyArray<{ name: string; path: string }>): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${SITE.url}${item.path}`,
    })),
  };
}
