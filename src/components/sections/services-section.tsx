import Link from 'next/link';

import { ButtonLink } from '@/components/ui/button';
import { ArrowUpRightIcon, CameraIcon, CheckIcon, CodeIcon, ServerIcon } from '@/components/ui/icons';
import { SectionHeading } from '@/components/ui/section-heading';
import type { ServiceSlug } from '@/lib/contact-schema';
import { SERVICES, type Service } from '@/lib/services';

const SERVICE_ICONS = {
  code: CodeIcon,
  server: ServerIcon,
  camera: CameraIcon,
} as const;

const ICON_TONES: Record<ServiceSlug, string> = {
  'desarrollo-software': 'border-aqua-400/25 bg-aqua-400/10 text-aqua-300',
  'soporte-ti': 'border-azure-400/25 bg-azure-400/10 text-azure-300',
  'seguridad-electronica': 'border-gold-400/25 bg-gold-400/10 text-gold-400',
};

export function ServiceCard({ service }: { service: Service }) {
  const Icon = SERVICE_ICONS[service.icon];

  return (
    <article className="group relative flex min-w-0 flex-col overflow-hidden rounded-2xl border border-line bg-ink-900/60 p-5 transition duration-300 hover:border-aqua-400/30 hover:bg-ink-850/70 sm:p-6">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-aqua-400/0 to-transparent transition duration-300 group-hover:via-aqua-400/50"
      />
      <div className="flex items-start justify-between gap-3">
        <span
          className={`grid size-11 shrink-0 place-items-center rounded-xl border ${ICON_TONES[service.slug]}`}
        >
          <Icon className="size-5" />
        </span>
        <span className="font-mono text-[11px] text-line-strong" aria-hidden="true">
          / {service.index}
        </span>
      </div>

      <h3 className="mt-5 text-[17px] font-semibold leading-snug tracking-tight text-cloud">
        <Link href={`/servicios/${service.slug}`} className="transition hover:text-aqua-200">
          {service.name}
        </Link>
      </h3>
      <p className="mt-2.5 text-sm leading-relaxed text-mist">{service.summary}</p>

      <ul className="mt-5 space-y-2.5">
        {service.bullets.map((bullet) => (
          <li key={bullet} className="flex gap-2.5 text-[13px] leading-relaxed text-mist-strong">
            <CheckIcon className="mt-0.5 size-4 shrink-0 text-aqua-400" />
            <span className="min-w-0">{bullet}</span>
          </li>
        ))}
      </ul>

      <Link
        href={`/servicios/${service.slug}`}
        className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-medium text-aqua-300 transition hover:text-aqua-200"
        aria-label={`Conocer el servicio de ${service.name}`}
      >
        Conocer el servicio
        <ArrowUpRightIcon className="size-4" />
      </Link>
    </article>
  );
}

export function ServicesSection() {
  return (
    <section id="servicios" className="border-b border-line/60 py-16 sm:py-20 lg:py-24">
      <div className="container-page">
        <SectionHeading
          eyebrow="Servicios"
          title={
            <>
              Tres líneas de servicio,{' '}
              <span className="text-gradient">un mismo equipo</span>
            </>
          }
          description="Software, infraestructura y seguridad electrónica coordinados por el mismo equipo técnico. Sin intermediarios ni proveedores que se culpen entre sí."
          action={
            <ButtonLink href="/servicios" variant="secondary" size="sm">
              Ver todos los servicios
            </ButtonLink>
          }
        />

        <div className="mt-10 grid gap-5 sm:mt-12 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}
