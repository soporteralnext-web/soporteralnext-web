import type { ServiceSlug } from '@/lib/contact-schema';

export interface Project {
  slug: string;
  title: string;
  service: ServiceSlug;
  /** Descripción corta para la tarjeta. */
  summary: string;
  /** Contexto y solución, visible en la página de proyectos. */
  detail: string;
  cover: string;
  coverAlt: string;
  tags: string[];
  highlights: string[];
  /** Slug del caso de estudio en /blog (opcional). */
  caseStudySlug?: string;
}

/**
 * Portafolio modular: agrega un objeto aquí y aparece en la home y en
 * `/proyectos`. Los casos son representativos de cada línea de servicio; las
 * fichas de clientes se publican solo con su autorización.
 */
export const PROJECTS: readonly Project[] = [
  {
    slug: 'sistema-inventario-ventas',
    title: 'Sistema de inventario y ventas',
    service: 'desarrollo-software',
    summary:
      'Control de stock, ventas diarias y reportes para un comercio local que trabajaba con cuadernos y hojas de cálculo.',
    detail:
      'Panel administrativo con roles, alertas de stock bajo, cierre de caja y consultas rápidas. Se diseñó para funcionar en equipos modestos y con conexión intermitente, priorizando el registro de ventas por encima de todo.',
    cover: '/proyectos/inventario-ventas.svg',
    coverAlt: 'Ilustración abstracta de un panel de inventario y ventas',
    tags: ['Next.js', 'PostgreSQL', 'Supabase'],
    highlights: [
      'Catálogo y stock actualizado al instante.',
      'Cierre de caja diario con exportación.',
      'Interfaz liviana para equipos de bajos recursos.',
    ],
    caseStudySlug: 'sistema-inventario-ventas',
  },
  {
    slug: 'red-cctv-comercio',
    title: 'Red y CCTV para local comercial',
    service: 'seguridad-electronica',
    summary:
      'Red segmentada y ocho cámaras IP con grabación local y acceso remoto para el dueño del negocio.',
    detail:
      'Se reorganizó el cableado, se separó la red de cámaras de la red de atención al público y se configuró grabación de 15 días. El acceso remoto quedó probado en los teléfonos del propietario y del encargado.',
    cover: '/proyectos/red-cctv.svg',
    coverAlt: 'Ilustración abstracta de una red de cámaras de seguridad',
    tags: ['CCTV IP', 'Redes', 'NVR'],
    highlights: [
      'Ocho cámaras con visión nocturna.',
      'Grabación local de 15 días.',
      'Acceso remoto verificado en dos dispositivos.',
    ],
    caseStudySlug: 'red-cctv-comercio',
  },
  {
    slug: 'automatizacion-reportes',
    title: 'Automatización de reportes de venta',
    service: 'desarrollo-software',
    summary:
      'Un proceso que consolida las ventas del día y envía el resumen por correo sin intervención manual.',
    detail:
      'Se reemplazó la tarea diaria de copiar datos entre sistemas por un proceso programado que valida, consolida y envía el reporte. Los errores de digitación se redujeron y el cierre de mes dejó de depender de una sola persona.',
    cover: '/proyectos/automatizacion.svg',
    coverAlt: 'Ilustración abstracta de flujo de datos automatizado',
    tags: ['Node.js', 'Automatización', 'API'],
    highlights: [
      'Reporte diario generado y enviado solo.',
      'Validación automática de montos y fechas.',
      'Historial consultable de envíos.',
    ],
    caseStudySlug: 'automatizacion-reportes',
  },
  {
    slug: 'soporte-oficina',
    title: 'Soporte TI para oficina',
    service: 'soporte-ti',
    summary:
      'Mantenimiento preventivo, respaldos y estandarización de equipos para una oficina administrativa.',
    detail:
      'Se levantó el inventario, se definió un plan de respaldos y se estandarizaron los equipos de trabajo. Las incidencias recurrentes se documentaron con su solución para resolverlas más rápido.',
    cover: '/proyectos/soporte-ti.svg',
    coverAlt: 'Ilustración abstracta de infraestructura y soporte técnico',
    tags: ['Soporte', 'Respaldos', 'Windows'],
    highlights: [
      'Inventario y plan de mantenimiento.',
      'Respaldos verificados periódicamente.',
      'Guía interna de incidencias frecuentes.',
    ],
    caseStudySlug: 'soporte-oficina',
  },
  {
    slug: 'sitio-web-seo-local',
    title: 'Sitio web con SEO local',
    service: 'desarrollo-software',
    summary:
      'Presencia digital con catálogo, formulario de cotización y datos estructurados para búsquedas locales.',
    detail:
      'Un sitio estático rápido, con metadatos locales, sitemap y formulario conectado a una base de datos. El contenido se organizó por servicio para que cada línea tenga su propia página indexable.',
    cover: '/proyectos/sitio-web.svg',
    coverAlt: 'Ilustración abstracta de un sitio web y resultados de búsqueda',
    tags: ['Next.js', 'SEO', 'Supabase'],
    highlights: [
      'Carga rápida en conexiones lentas.',
      'Metadatos y schema.org locales.',
      'Solicitudes centralizadas en base de datos.',
    ],
    caseStudySlug: 'sitio-web-seo-local',
  },
  {
    slug: 'monitoreo-red',
    title: 'Monitoreo de red y enlaces',
    service: 'soporte-ti',
    summary:
      'Supervisión de equipos y enlaces con alertas ante caídas, para actuar antes de que el usuario llame.',
    detail:
      'Se configuró el monitoreo de los equipos críticos y del enlace principal. Las alertas llegan al encargado, que ahora detecta las caídas antes de que afecten la facturación.',
    cover: '/proyectos/monitoreo-red.svg',
    coverAlt: 'Ilustración abstracta de monitoreo de red con alertas',
    tags: ['Redes', 'Monitoreo', 'Alertas'],
    highlights: [
      'Alertas de caída por equipo y enlace.',
      'Historial de disponibilidad.',
      'Menos tiempo de diagnóstico.',
    ],
    caseStudySlug: 'monitoreo-red',
  },
];
