import type { Metadata } from 'next';

import { ContactDetails } from '@/components/contact/contact-details';
import { QuoteForm } from '@/components/contact/quote-form';
import { PageHeader } from '@/components/layout/page-header';
import { JsonLd } from '@/components/seo/json-ld';
import { pageMetadata } from '@/lib/page-metadata';
import { breadcrumbSchema } from '@/lib/schema';
import { SITE } from '@/lib/site';

export const metadata: Metadata = pageMetadata({
  title: 'Contacto y cotizaciones',
  description:
    'Solicita una cotización de software a medida, soporte técnico o cámaras CCTV en Charallave y los Valles del Tuy. Respuesta por WhatsApp o correo.',
  path: '/contacto',
});

export default function ContactoPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Inicio', path: '/' },
          { name: 'Contacto', path: '/contacto/' },
        ])}
      />

      <PageHeader
        eyebrow="Contacto"
        title={
          <>
            Cuéntanos qué necesitas y te <span className="text-gradient">respondemos</span>
          </>
        }
        description="Completa el formulario para dejar tu solicitud registrada o escríbenos por WhatsApp. Atendemos visitas en Charallave y los Valles del Tuy."
        breadcrumbs={[
          { name: 'Inicio', path: '/' },
          { name: 'Contacto', path: '/contacto' },
        ]}
      />

      <section className="py-14 sm:py-16">
        <div className="container-page grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <div className="min-w-0">
            <ContactDetails />
            <div className="mt-6 rounded-2xl border border-line bg-ink-900/40 p-5">
              <p className="eyebrow">Antes de escribir</p>
              <p className="mt-2 text-sm leading-relaxed text-mist">
                Mientras más contexto nos des —tipo de negocio, cantidad de equipos, metros del
                local o el proceso que quieres mejorar— más precisa será la propuesta.
              </p>
              <p className="mt-3 text-xs leading-relaxed text-mist">{SITE.contact.responseTime}</p>
            </div>
          </div>

          <div className="min-w-0">
            <QuoteForm />
          </div>
        </div>
      </section>
    </>
  );
}
