import type { Metadata } from 'next';

import { PageHeader } from '@/components/layout/page-header';
import { CtaBand } from '@/components/sections/cta-band';
import { FaqSection } from '@/components/sections/faq-section';
import { ProcessSection } from '@/components/sections/process-section';
import { ServiceCard } from '@/components/sections/services-section';
import { WhyUsSection } from '@/components/sections/why-us-section';
import { JsonLd } from '@/components/seo/json-ld';
import { HOME_FAQS } from '@/lib/faqs';
import { pageMetadata } from '@/lib/page-metadata';
import { breadcrumbSchema, faqSchema } from '@/lib/schema';
import { SERVICES } from '@/lib/services';
import { SITE } from '@/lib/site';

export const metadata: Metadata = pageMetadata({
  title: 'Servicios de software, soporte TI y CCTV',
  description:
    'Desarrollo de software a medida, soporte técnico e infraestructura TI, e instalación de cámaras CCTV en Charallave y los Valles del Tuy, Miranda.',
  path: '/servicios',
});

export default function ServiciosPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: 'Inicio', path: '/' },
            { name: 'Servicios', path: '/servicios/' },
          ]),
          faqSchema(HOME_FAQS),
        ]}
      />

      <PageHeader
        eyebrow="Servicios"
        title={
          <>
            Software, infraestructura y seguridad{' '}
            <span className="text-gradient">para tu operación</span>
          </>
        }
        description={`Tres líneas de servicio que se complementan: si tu negocio necesita software, red y cámaras, lo resolvemos con un solo equipo en ${SITE.location.locality} y los Valles del Tuy.`}
        breadcrumbs={[
          { name: 'Inicio', path: '/' },
          { name: 'Servicios', path: '/servicios' },
        ]}
      />

      <section className="border-b border-line/60 py-14 sm:py-16">
        <div className="container-page grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
      </section>

      <WhyUsSection />
      <ProcessSection />
      <FaqSection items={HOME_FAQS} />
      <CtaBand />
    </>
  );
}
