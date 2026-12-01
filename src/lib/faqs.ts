export interface FaqItem {
  question: string;
  answer: string;
}

export const HOME_FAQS: readonly FaqItem[] = [
  {
    question: '¿Atienden en Charallave y los Valles del Tuy?',
    answer:
      'Sí. Trabajamos en Charallave, Santa Teresa del Tuy, Cúa, Ocumare del Tuy y el resto de los Valles del Tuy. Para proyectos fuera de la zona coordinamos visitas puntuales y soporte remoto.',
  },
  {
    question: '¿Cómo pido una cotización?',
    answer:
      'Completa el formulario de la página de contacto o escríbenos por WhatsApp con un resumen de lo que necesitas. Te respondemos con el alcance y el costo por escrito antes de comenzar.',
  },
  {
    question: '¿Trabajan con negocios pequeños?',
    answer:
      'Sí. Atendemos comercios, oficinas y emprendimientos. Podemos empezar por un módulo, una instalación puntual o un plan de mantenimiento, y crecer por etapas.',
  },
  {
    question: '¿Puedo contratar solo una parte del servicio?',
    answer:
      'Sí. Puedes contratar solo el desarrollo, solo el soporte o solo el CCTV. Si el proyecto necesita varias líneas, las coordinamos como un mismo equipo.',
  },
  {
    question: '¿Qué hacen con los datos que envío?',
    answer:
      'Solo los usamos para responder tu solicitud y preparar la propuesta. No los compartimos con terceros ni los usamos para publicidad. Puedes pedir su eliminación escribiéndonos por WhatsApp.',
  },
];
