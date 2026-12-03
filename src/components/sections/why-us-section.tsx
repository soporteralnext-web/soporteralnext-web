import { MapPinIcon, MessageIcon, ShieldCheckIcon, ZapIcon } from '@/components/ui/icons';
import { SectionHeading } from '@/components/ui/section-heading';
import { SITE } from '@/lib/site';

const REASONS = [
  {
    icon: MessageIcon,
    title: 'Trato directo, sin intermediarios',
    description:
      'Hablas con quien diseña, instala y da soporte a tu solución. Menos vueltas, decisiones más rápidas.',
  },
  {
    icon: ZapIcon,
    title: 'Soluciones a tu medida',
    description:
      'Nada de plantillas forzadas: ajustamos el alcance a tu proceso, tu presupuesto y el equipo que ya tienes.',
  },
  {
    icon: ShieldCheckIcon,
    title: 'Documentación y respaldo',
    description:
      'Cada entrega incluye accesos, documentación y recomendaciones para que no dependas de una sola persona.',
  },
  {
    icon: MapPinIcon,
    title: 'Cobertura local',
    description:
      'Charallave, Santa Teresa, Cúa, Ocumare y el resto de los Valles del Tuy. Visitas coordinadas y soporte remoto.',
  },
] as const;

export function WhyUsSection() {
  return (
    <section className="border-b border-line/60 py-16 sm:py-20 lg:py-24">
      <div className="container-page">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          <div className="min-w-0">
            <SectionHeading
              eyebrow="Por qué Ralnext"
              title={
                <>
                  Tecnología que <span className="text-gradient">responde</span>, no que complica
                </>
              }
              description="No vendemos licencias ni cajas: resolvemos el problema concreto de tu operación y te dejamos claro qué se hizo, cuánto cuesta y qué sigue."
            />

            <div className="mt-8 rounded-2xl border border-line bg-ink-900/50 p-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-mist">
                Enfoque de trabajo
              </p>
              <p className="mt-3 text-sm leading-relaxed text-mist-strong">
                Primero entendemos el proceso, luego proponemos. Si algo no te conviene, te lo
                decimos antes de cobrarlo.
              </p>
              <p className="mt-4 font-mono text-xs text-aqua-300">
                {`// ${SITE.alias} · Charallave, VE`}
              </p>
            </div>
          </div>

          <ul className="grid gap-4 sm:grid-cols-2">
            {REASONS.map((reason) => {
              const Icon = reason.icon;
              return (
                <li
                  key={reason.title}
                  className="min-w-0 rounded-2xl border border-line bg-ink-900/50 p-5 transition hover:border-line-strong hover:bg-ink-850/60"
                >
                  <span className="grid size-10 place-items-center rounded-xl border border-line-strong bg-ink-950/60 text-aqua-300">
                    <Icon className="size-5" />
                  </span>
                  <h3 className="mt-4 text-[15px] font-semibold leading-snug text-cloud">
                    {reason.title}
                  </h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-mist">
                    {reason.description}
                  </p>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
