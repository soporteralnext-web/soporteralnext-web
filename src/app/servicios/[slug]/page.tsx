import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { PageHeader } from '@/components/layout/page-header';
import { CtaBand } from '@/components/sections/cta-band';
import { FaqSection } from '@/components/sections/faq-section';
import { ProcessSection } from '@/components/sections/process-section';
import { ServiceCard } from '@/components/sections/services-section';
import { ButtonLink } from '@/components/ui/button';
import {
  CameraIcon,
  CheckIcon,
  CodeIcon,
  ServerIcon,
  WhatsAppIcon,
} from '@/components/ui/icons';
import { SectionHeading } from '@/components/ui/section-heading';
import { JsonLd } from '@/components/seo/json-ld';
import { pageMetadata } from '@/lib/page-metadata';
import { breadcrumbSchema, faqSchema, serviceSchema } from '@/lib/schema';
import { SERVICES, getService } from '@/lib/services';
import { SITE } from '@/lib/site';
import { buildWhatsAppUrl } from '@/lib/whatsapp';

export const dynamicParams = false;

const SERVICE_ICONS = {
  code: CodeIcon,
  server: ServerIcon,
  camera: CameraIcon,
} as const;

type ServicePageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};

  return pageMetadata({
    title: service.metaTitle,
    description: service.metaDescription,
    path: `/servicios/${service.slug}`,
  });
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const Icon = SERVICE_ICONS[service.icon];
  const whatsappHref = buildWhatsAppUrl(
    `Hola ${SITE.name}, quiero cotizar ${service.name.toLowerCase()}.`,
  );
  const otherServices = SERVICES.filter((item) => item.slug !== service.slug);

  return (
    <>
      <JsonLd
        data={[
          serviceSchema({
            name: service.name,
            description: service.metaDescription,
            slug: service.slug,
            serviceType: service.shortName,
          }),
          faqSchema(service.faqs),
          breadcrumbSchema([
            { name: 'Inicio', path: '/' },
            { name: 'Servicios', path: '/servicios/' },
            { name: service.shortName, path: `/servicios/${service.slug}/` },
          ]),
        ]}
      />

      <PageHeader
        eyebrow={`Servicio ${service.index}`}
        title={service.name}
        description={service.summary}
        breadcrumbs={[
          { name: 'Inicio', path: '/' },
          { name: 'Servicios', path: '/servicios' },
          { name: service.shortName, path: `/servicios/${service.slug}` },
        ]}
      />

      <section className="border-b border-line/60 py-14 sm:py-16">
        <div className="container-page grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
          <div className="min-w-0">
            <div className="flex items-start gap-4">
              <span className="grid size-12 shrink-0 place-items-center rounded-xl border border-aqua-400/25 bg-aqua-400/10 text-aqua-300">
                <Icon className="size-6" />
              </span>
              <div className="min-w-0">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-mist">
                  {service.tagline}
                </p>
                <p className="mt-2 text-[15px] leading-relaxed text-mist-strong">
                  {service.description}
                </p>
              </div>
            </div>

            <div className="mt-10">
              <SectionHeading
                eyebrow="Alcance"
                title="Qué incluye este servicio"
                description="El alcance final se ajusta a tu caso, pero estos son los componentes habituales."
              />
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {service.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex min-w-0 gap-2.5 rounded-xl border border-line bg-ink-900/50 p-4 text-[13px] leading-relaxed text-mist-strong"
                  >
                    <CheckIcon className="mt-0.5 size-4 shrink-0 text-aqua-400" />
                    <span className="min-w-0">{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-10 rounded-2xl border border-line bg-ink-900/40 p-5">
              <p className="eyebrow">Entregables</p>
              <ol className="mt-4 space-y-3">
                {service.deliverables.map((deliverable, index) => (
                  <li key={deliverable} className="flex gap-3 text-sm text-mist-strong">
                    <span className="font-mono text-xs text-aqua-300">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="min-w-0">{deliverable}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <aside className="min-w-0">
            <div className="surface-card rounded-2xl p-6 lg:sticky lg:top-24">
              <p className="eyebrow">Siguiente paso</p>
              <h2 className="mt-2 text-lg font-semibold text-cloud">
                Cotiza este servicio
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-mist">
                Cuéntanos el tamaño del local, la oficina o el proyecto y te enviamos una
                propuesta con alcance y costo.
              </p>
              <div className="mt-5 grid gap-2">
                <ButtonLink href="/contacto" size="md" className="w-full">
                  Solicitar cotización
                </ButtonLink>
                <ButtonLink
                  href={whatsappHref}
                  external
                  variant="whatsapp"
                  size="md"
                  className="w-full"
                >
                  <WhatsAppIcon className="size-[18px]" />
                  WhatsApp directo
                </ButtonLink>
              </div>
              <dl className="mt-5 space-y-3 border-t border-line/70 pt-4 text-xs">
                <div className="flex justify-between gap-3">
                  <dt className="text-mist">Cobertura</dt>
                  <dd className="text-right text-mist-strong">
                    {SITE.location.locality} y Valles del Tuy
                  </dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-mist">Modalidad</dt>
                  <dd className="text-right text-mist-strong">En sitio y remoto</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-mist">Propuesta</dt>
                  <dd className="text-right text-mist-strong">Por escrito</dd>
                </div>
              </dl>
            </div>
          </aside>
        </div>
      </section>

      <ProcessSection />

      <FaqSection
        items={service.faqs}
        title={
          <>
            Dudas sobre <span className="text-gradient">{service.shortName.toLowerCase()}</span>
          </>
        }
        description="Respuestas rápidas a lo que más nos preguntan sobre este servicio."
      />

      <section className="border-b border-line/60 py-14 sm:py-16">
        <div className="container-page">
          <SectionHeading
            eyebrow="Complementos"
            title="Otros servicios"
            description="Muchas soluciones combinan más de una línea. Estas son las otras formas en que podemos ayudar."
          />
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {otherServices.map((item) => (
              <ServiceCard key={item.slug} service={item} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
