import type { Metadata } from 'next';

import { PageHeader } from '@/components/layout/page-header';
import { CtaBand } from '@/components/sections/cta-band';
import { PortfolioSection } from '@/components/sections/portfolio-section';
import { JsonLd } from '@/components/seo/json-ld';
import { pageMetadata } from '@/lib/page-metadata';
import { breadcrumbSchema } from '@/lib/schema';
import { SITE } from '@/lib/site';

export const metadata: Metadata = pageMetadata({
  title: 'Portafolio de proyectos',
  description:
    'Sistemas de inventario, automatizaciones, redes, CCTV y soporte TI implementados para negocios de Charallave y los Valles del Tuy.',
  path: '/proyectos',
});

export default function ProyectosPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Inicio', path: '/' },
          { name: 'Proyectos', path: '/proyectos/' },
        ])}
      />

      <PageHeader
        eyebrow="Portafolio"
        title={
          <>
            Soluciones que ya están <span className="text-gradient">trabajando</span>
          </>
        }
        description={`Casos representativos de software, infraestructura y seguridad electrónica. Cada proyecto se adapta al tamaño y presupuesto del negocio, en ${SITE.location.locality} y los Valles del Tuy.`}
        breadcrumbs={[
          { name: 'Inicio', path: '/' },
          { name: 'Proyectos', path: '/proyectos' },
        ]}
      />

      <PortfolioSection withDetail showAction={false} />
      <CtaBand />
    </>
  );
}
