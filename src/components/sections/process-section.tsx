import { SectionHeading } from '@/components/ui/section-heading';

const STEPS = [
  {
    title: 'Diagnóstico',
    description:
      'Escuchamos tu caso y revisamos la infraestructura o el proceso actual. Sin suposiciones.',
  },
  {
    title: 'Propuesta',
    description:
      'Recibes alcance, tiempos y costo por escrito antes de empezar. Sin sorpresas a mitad de camino.',
  },
  {
    title: 'Ejecución',
    description:
      'Desarrollo o instalación con avances verificables, pruebas y coordinación contigo.',
  },
  {
    title: 'Acompañamiento',
    description:
      'Capacitación, documentación y soporte cuando lo necesites, con contactos claros.',
  },
] as const;

export function ProcessSection() {
  return (
    <section className="border-b border-line/60 bg-ink-925/50 py-16 sm:py-20 lg:py-24">
      <div className="container-page">
        <SectionHeading
          eyebrow="Cómo trabajamos"
          title={
            <>
              Un proceso claro, <span className="text-gradient">sin letra pequeña</span>
            </>
          }
          description="Cuatro etapas simples para que sepas en qué punto está tu proyecto y qué esperar en cada una."
        />

        <ol className="mt-10 grid gap-4 sm:mt-12 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, index) => (
            <li
              key={step.title}
              className="group relative min-w-0 rounded-2xl border border-line bg-ink-900/50 p-5 transition hover:border-aqua-400/30"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-xs text-aqua-300">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span
                  aria-hidden="true"
                  className="h-px flex-1 bg-gradient-to-r from-line to-transparent transition group-hover:from-aqua-400/40"
                />
              </div>
              <h3 className="mt-4 text-[15px] font-semibold text-cloud">{step.title}</h3>
              <p className="mt-2 text-[13px] leading-relaxed text-mist">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
