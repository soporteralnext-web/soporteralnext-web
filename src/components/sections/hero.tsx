import { WhatsAppNumber } from '@/components/contact/whatsapp-number';
import { ButtonLink } from '@/components/ui/button';
import { CheckIcon, MapPinIcon, WhatsAppIcon } from '@/components/ui/icons';
import { SITE } from '@/lib/site';
import { buildWhatsAppUrl } from '@/lib/whatsapp';

const WHATSAPP_HREF = buildWhatsAppUrl(
  `Hola ${SITE.name}, quiero cotizar un servicio para mi negocio.`,
);

const TRUST_POINTS = [
  'Atención directa con el equipo técnico',
  'Soporte en sitio y remoto',
  'Propuesta por escrito antes de empezar',
];

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-line/60">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid opacity-60 [mask-image:radial-gradient(80%_65%_at_50%_0%,black,transparent)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-radial-fade"
      />

      <div className="container-page relative pb-16 pt-12 sm:pb-20 sm:pt-16 lg:pb-24 lg:pt-20">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          <div className="min-w-0 animate-rise">
            <p className="inline-flex max-w-full items-center gap-2 rounded-full border border-line bg-ink-900/70 px-3 py-1.5 text-[11px] font-medium text-mist-strong sm:text-xs">
              <span className="relative flex size-2 shrink-0" aria-hidden="true">
                <span className="absolute inline-flex size-full rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
              </span>
              <MapPinIcon className="size-3.5 shrink-0 text-aqua-300" />
              <span className="min-w-0 truncate">
                {SITE.location.locality} · Valles del Tuy · {SITE.location.region}
              </span>
            </p>

            <h1 className="mt-5 text-[2.05rem] font-semibold leading-[1.08] tracking-tight text-cloud text-balance sm:text-[2.8rem] lg:text-[3.35rem]">
              Software a medida, soporte TI y{' '}
              <span className="text-gradient">CCTV</span> para tu negocio.
            </h1>

            <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-mist sm:text-base">
              Desarrollamos software, mantenemos tu infraestructura y protegemos tu local con
              videovigilancia. Atención local en {SITE.location.locality} y los Valles del Tuy.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/contacto" size="lg" className="w-full sm:w-auto">
                Solicitar cotización
              </ButtonLink>
              <ButtonLink
                href="/servicios"
                variant="secondary"
                size="lg"
                className="w-full sm:w-auto"
              >
                Ver servicios
              </ButtonLink>
            </div>

            <a
              href={WHATSAPP_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-mist transition hover:text-emerald-300"
            >
              <WhatsAppIcon className="size-4 shrink-0 text-emerald-400" />
              <span>Escríbenos por WhatsApp</span>
              <span className="hidden font-mono text-xs text-mist-strong sm:inline">
                <WhatsAppNumber />
              </span>
            </a>

            <ul className="mt-8 flex flex-col gap-2.5 text-[13px] text-mist-strong sm:flex-row sm:flex-wrap sm:gap-x-5">
              {TRUST_POINTS.map((point) => (
                <li key={point} className="flex items-start gap-2">
                  <CheckIcon className="mt-0.5 size-4 shrink-0 text-aqua-400" />
                  <span className="min-w-0">{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative min-w-0 animate-rise-delayed">
            <div
              aria-hidden="true"
              className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-tr from-aqua-400/10 via-azure-500/10 to-transparent blur-2xl"
            />

            <div
              aria-hidden="true"
              className="relative overflow-hidden rounded-2xl border border-line-strong/80 bg-ink-900/90 shadow-2xl shadow-ink-950/60"
            >
              <div className="flex items-center gap-2 border-b border-line/80 bg-ink-950/40 px-4 py-3">
                <span className="size-2.5 rounded-full bg-rose-400/70" />
                <span className="size-2.5 rounded-full bg-amber-300/70" />
                <span className="size-2.5 rounded-full bg-emerald-400/70" />
                <span className="ml-2 truncate font-mono text-[11px] text-mist">
                  ralnext.config.ts
                </span>
                <span className="ml-auto hidden rounded-md border border-line px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-mist sm:inline">
                  ts
                </span>
              </div>

              <div className="overflow-x-auto px-4 py-4 sm:px-5 sm:py-5">
                <pre className="font-mono text-[11px] leading-[1.85] sm:text-[12.5px]">
                  <code>
                    <span className="text-azure-300">const</span>
                    <span className="text-mist"> solucion </span>
                    <span className="text-mist">=</span>
                    <span className="text-azure-300"> await</span>
                    <span className="text-cloud"> ralnext</span>
                    <span className="text-mist">({'{'}</span>
                    {'\n'}
                    <span className="text-mist">{'  '}software</span>
                    <span className="text-mist">: </span>
                    <span className="text-emerald-300">&apos;a medida&apos;</span>
                    <span className="text-mist">,</span>
                    {'\n'}
                    <span className="text-mist">{'  '}soporte</span>
                    <span className="text-mist">: </span>
                    <span className="text-emerald-300">&apos;continuo&apos;</span>
                    <span className="text-mist">,</span>
                    {'\n'}
                    <span className="text-mist">{'  '}cctv</span>
                    <span className="text-mist">: </span>
                    <span className="text-emerald-300">&apos;remoto&apos;</span>
                    <span className="text-mist">,</span>
                    {'\n'}
                    <span className="text-mist">{'}'});</span>
                    {'\n\n'}
                    <span className="text-mist/70">{'// Un solo equipo, todo resuelto'}</span>
                  </code>
                </pre>
              </div>

              <div className="flex items-center justify-between gap-3 border-t border-line/80 bg-ink-950/40 px-4 py-3">
                <span className="flex items-center gap-1.5 font-mono text-[10px] text-emerald-300">
                  <span className="size-1.5 animate-pulse-soft rounded-full bg-emerald-400" />
                  sistema operativo
                </span>
                <span className="font-mono text-[10px] text-mist">
                  {SITE.location.locality}, {SITE.location.country}
                </span>
              </div>
            </div>

            <div className="absolute -right-2 -top-4 hidden items-center gap-2 rounded-xl border border-line-strong bg-ink-900/95 px-3 py-2 shadow-lg shadow-ink-950/50 backdrop-blur lg:flex">
              <span className="size-1.5 rounded-full bg-gold-400" />
              <span className="font-mono text-[10px] uppercase tracking-wider text-mist-strong">
                CCTV IP
              </span>
            </div>
            <div className="absolute -bottom-4 -left-2 hidden items-center gap-2 rounded-xl border border-line-strong bg-ink-900/95 px-3 py-2 shadow-lg shadow-ink-950/50 backdrop-blur lg:flex">
              <span className="size-1.5 rounded-full bg-aqua-400" />
              <span className="font-mono text-[10px] uppercase tracking-wider text-mist-strong">
                Soporte local
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
