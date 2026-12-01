import type { ServiceSlug } from '@/lib/contact-schema';

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface Service {
  slug: ServiceSlug;
  name: string;
  shortName: string;
  index: string;
  icon: 'code' | 'server' | 'camera';
  tagline: string;
  summary: string;
  description: string;
  bullets: string[];
  deliverables: string[];
  metaTitle: string;
  metaDescription: string;
  faqs: ServiceFaq[];
}

export const SERVICES: readonly Service[] = [
  {
    slug: 'desarrollo-software',
    name: 'Desarrollo de Software y Automatización',
    shortName: 'Software y web',
    index: '01',
    icon: 'code',
    tagline: 'Sistemas que trabajan como tu negocio',
    summary:
      'Aplicaciones web, sistemas de gestión y automatizaciones que ordenan la operación y eliminan el trabajo manual repetitivo.',
    description:
      'Diseñamos y desarrollamos software a la medida de tu proceso: desde un sitio web corporativo con catálogo y formularios hasta un sistema de inventario, ventas o reservas. Trabajamos con tecnologías web modernas, bases de datos seguras y entregas por etapas para que veas avances desde la primera semana.',
    bullets: [
      'Aplicaciones web a medida con Next.js, React y TypeScript.',
      'Sistemas de inventario, ventas, reservas y control de clientes.',
      'Automatización de reportes, correos y tareas repetitivas.',
      'APIs, integraciones y bases de datos PostgreSQL/Supabase.',
    ],
    deliverables: [
      'Levantamiento del proceso y alcance por escrito.',
      'Prototipo navegable antes de programar.',
      'Desarrollo por iteraciones, con pruebas en cada entrega.',
      'Documentación y capacitación para tu equipo.',
    ],
    metaTitle: 'Desarrollo de software y aplicaciones web a medida',
    metaDescription:
      'Aplicaciones web, sistemas de inventario, ventas y automatizaciones a medida en Charallave y los Valles del Tuy. Next.js, React, TypeScript y PostgreSQL.',
    faqs: [
      {
        question: '¿Puedo empezar con algo pequeño?',
        answer:
          'Sí, y es lo recomendado. Empezamos por el módulo que más tiempo te ahorra y crecemos por etapas, sin pagar por funciones que todavía no necesitas.',
      },
      {
        question: '¿El software queda a mi nombre?',
        answer:
          'Sí. Al finalizar el proyecto el código y los accesos quedan a tu nombre, con la documentación necesaria para operar el sistema.',
      },
      {
        question: '¿Trabajan sobre un sistema que ya tengo?',
        answer:
          'Sí, siempre que sea técnicamente viable. Revisamos el sistema actual y proponemos integrar, migrar o reemplazar por partes para no detener la operación.',
      },
    ],
  },
  {
    slug: 'soporte-ti',
    name: 'Soporte Técnico e Infraestructura TI',
    shortName: 'Soporte TI',
    index: '02',
    icon: 'server',
    tagline: 'Tu operación en marcha, sin sorpresas',
    summary:
      'Soporte remoto y en sitio, mantenimiento preventivo, redes y respaldos para que los equipos no detengan tu día.',
    description:
      'Atendemos los problemas del día a día y también lo que nadie ve: respaldos, actualizaciones, cableado y configuración de red. Trabajamos con diagnóstico previo y un registro de cada intervención para que sepas qué se hizo y por qué.',
    bullets: [
      'Soporte remoto y visitas en sitio en Charallave y los Valles del Tuy.',
      'Instalación y configuración de redes LAN, WiFi y cableado estructurado.',
      'Mantenimiento preventivo, limpieza y actualización de equipos.',
      'Respaldos, correo corporativo y herramientas en la nube.',
    ],
    deliverables: [
      'Inventario y diagnóstico de la infraestructura actual.',
      'Plan de mantenimiento y de respaldos.',
      'Configuración de red, equipos y usuarios.',
      'Reporte de intervenciones y recomendaciones.',
    ],
    metaTitle: 'Soporte técnico e infraestructura TI en Charallave',
    metaDescription:
      'Soporte técnico remoto y en sitio, redes LAN/WiFi, mantenimiento preventivo y respaldos para empresas y comercios en Charallave y los Valles del Tuy.',
    faqs: [
      {
        question: '¿Atienden emergencias el mismo día?',
        answer:
          'Priorizamos las fallas que detienen la operación dentro del horario de atención. Escríbenos por WhatsApp y te confirmamos la disponibilidad más cercana.',
      },
      {
        question: '¿Cobran la visita de diagnóstico?',
        answer:
          'La visita y la propuesta se coordinan antes de cualquier trabajo. Recibes el alcance y el costo por escrito, sin cargos sorpresa.',
      },
      {
        question: '¿Pueden administrar equipos que ya compré?',
        answer:
          'Sí. Revisamos compatibilidad y estado de los equipos antes de integrarlos a la red o al plan de respaldos.',
      },
    ],
  },
  {
    slug: 'seguridad-electronica',
    name: 'Seguridad Electrónica y CCTV',
    shortName: 'Seguridad electrónica',
    index: '03',
    icon: 'camera',
    tagline: 'Ver lo que pasa, desde donde estés',
    summary:
      'Diseño e instalación de cámaras IP y analógicas con grabación, acceso remoto y mantenimiento.',
    description:
      'Instalamos sistemas de videovigilancia pensados para el espacio real: ubicación de cámaras, canalización, grabación y acceso desde el celular. Te explicamos cómo revisar el sistema y dejamos el trabajo documentado.',
    bullets: [
      'Cámaras IP y analógicas HD para interiores y exteriores.',
      'Canalización, cableado y montaje profesional.',
      'Grabación local (NVR/DVR) y visualización desde el celular.',
      'Mantenimiento, limpieza de lentes y revisión de grabaciones.',
    ],
    deliverables: [
      'Visita técnica y propuesta de ubicación de cámaras.',
      'Instalación, configuración y pruebas de grabación.',
      'Acceso remoto configurado en tus dispositivos.',
      'Explicación de uso y contactos de soporte.',
    ],
    metaTitle: 'Instalación de cámaras CCTV y seguridad electrónica',
    metaDescription:
      'Instalación de cámaras IP y analógicas, grabación local y acceso remoto desde el celular en Charallave, Valles del Tuy y Miranda.',
    faqs: [
      {
        question: '¿Puedo ver las cámaras desde el teléfono?',
        answer:
          'Sí. Configuramos el acceso remoto en tus dispositivos y verificamos la conexión antes de cerrar el trabajo.',
      },
      {
        question: '¿Cuántas cámaras necesito?',
        answer:
          'Depende del área a cubrir y de los puntos críticos. En la visita técnica definimos cantidad, tipo y ubicación sin sobredimensionar el sistema.',
      },
      {
        question: '¿Qué pasa si se va el internet?',
        answer:
          'La grabación local continúa en el NVR/DVR. El acceso remoto se restablece cuando vuelve la conexión.',
      },
    ],
  },
];

export function getService(slug: string): Service | undefined {
  return SERVICES.find((service) => service.slug === slug);
}

export function getServiceName(slug: ServiceSlug): string {
  return getService(slug)?.name ?? 'Servicio';
}
