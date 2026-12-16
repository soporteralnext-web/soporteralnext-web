import Link from 'next/link';

import { ButtonLink } from '@/components/ui/button';
import { ArrowRightIcon } from '@/components/ui/icons';
import { SectionHeading } from '@/components/ui/section-heading';
import type { ServiceSlug } from '@/lib/contact-schema';
import { PROJECTS, type Project } from '@/lib/projects';

const SERVICE_BADGE: Record<ServiceSlug, string> = {
  'desarrollo-software': 'Software',
  'soporte-ti': 'Soporte TI',
  'seguridad-electronica': 'CCTV',
};

export function ProjectCard({ project, withDetail }: { project: Project; withDetail?: boolean }) {
  return (
    <article
      id={project.slug}
      className="group flex min-w-0 scroll-mt-24 flex-col overflow-hidden rounded-2xl border border-line bg-ink-900/60 transition duration-300 hover:border-aqua-400/30 hover:bg-ink-850/60"
    >
      <div className="relative aspect-[16/10] overflow-hidden border-b border-line bg-ink-850">
        <img
          src={project.cover}
          alt={project.coverAlt}
          width={800}
          height={500}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
        />
        <span className="absolute left-3 top-3 rounded-full border border-line-strong/80 bg-ink-950/85 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-aqua-300 backdrop-blur">
          {SERVICE_BADGE[project.service]}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-[16px] font-semibold leading-snug tracking-tight text-cloud">
          {project.title}
        </h3>
        <p className="mt-2 text-[13px] leading-relaxed text-mist">{project.summary}</p>

        {withDetail ? (
          <>
            <p className="mt-3 text-[13px] leading-relaxed text-mist">{project.detail}</p>
            <ul className="mt-4 space-y-1.5">
              {project.highlights.map((highlight) => (
                <li key={highlight} className="flex gap-2 text-xs leading-relaxed text-mist-strong">
                  <span aria-hidden="true" className="mt-1.5 size-1 shrink-0 rounded-full bg-aqua-400" />
                  <span className="min-w-0">{highlight}</span>
                </li>
              ))}
            </ul>
          </>
        ) : null}

        <ul className="mt-auto flex flex-wrap gap-1.5 pt-4">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-md border border-line bg-ink-950/50 px-2 py-0.5 font-mono text-[10px] text-mist"
            >
              {tag}
            </li>
          ))}
        </ul>

        {project.caseStudySlug && (
          <Link
            href={`/blog/${project.caseStudySlug}`}
            className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-aqua-300 hover:text-aqua-200 transition-colors"
            aria-label={`Ver caso de estudio: ${project.title}`}
          >
            Ver caso de estudio
            <ArrowRightIcon className="size-3.5 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
          </Link>
        )}
      </div>
    </article>
  );
}

interface PortfolioSectionProps {
  projects?: readonly Project[];
  withDetail?: boolean;
  showAction?: boolean;
}

export function PortfolioSection({
  projects = PROJECTS,
  withDetail = false,
  showAction = true,
}: PortfolioSectionProps) {
  return (
    <section id="proyectos" className="border-b border-line/60 py-16 sm:py-20 lg:py-24">
      <div className="container-page">
        <SectionHeading
          eyebrow="Portafolio"
          title={
            <>
              Proyectos que resuelven <span className="text-gradient">problemas reales</span>
            </>
          }
          description="Cada línea de servicio tiene su propio tipo de reto. Estas son las soluciones que construimos con más frecuencia."
          action={
            showAction ? (
              <ButtonLink href="/proyectos" variant="secondary" size="sm">
                Ver portafolio
              </ButtonLink>
            ) : undefined
          }
        />

        <div className="mt-10 grid gap-5 sm:mt-12 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} withDetail={withDetail} />
          ))}
        </div>

        <p className="mt-6 max-w-2xl text-xs leading-relaxed text-mist">
          Casos representativos de nuestras líneas de servicio. Publicamos fichas con nombres de
          clientes solo con su autorización.
        </p>

        {showAction ? (
          <Link
            href="/proyectos"
            className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-aqua-300 transition hover:text-aqua-200"
          >
            Conoce todos los proyectos
            <ArrowRightIcon className="size-4" />
          </Link>
        ) : null}
      </div>
    </section>
  );
}
