import type { Metadata } from 'next';

import { WhatsAppNumber } from '@/components/contact/whatsapp-number';
import { PageHeader } from '@/components/layout/page-header';
import { ButtonLink } from '@/components/ui/button';
import { WhatsAppIcon } from '@/components/ui/icons';
import { pageMetadata } from '@/lib/page-metadata';
import { SITE } from '@/lib/site';
import { buildWhatsAppUrl } from '@/lib/whatsapp';

export const metadata: Metadata = pageMetadata({
  title: 'Política de privacidad',
  description:
    'Cómo Ralnext trata los datos que envías mediante el formulario de cotización: finalidad, almacenamiento en Supabase y cómo solicitar su eliminación.',
  path: '/privacidad',
});

const WHATSAPP_HREF = buildWhatsAppUrl(
  `Hola ${SITE.name}, quiero solicitar información sobre el tratamiento de mis datos personales.`,
);

export default function PrivacidadPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="Política de privacidad"
        description="Qué datos recibimos, para qué los usamos y cómo puedes pedir su corrección o eliminación."
        breadcrumbs={[
          { name: 'Inicio', path: '/' },
          { name: 'Privacidad', path: '/privacidad' },
        ]}
      />

      <article className="py-14 sm:py-16">
        <div className="container-page max-w-3xl">
          <p className="text-sm leading-relaxed text-mist">
            En {SITE.name} ({SITE.alias}) tratamos los datos personales que nos envías a través de
            este sitio con la única finalidad de responder tu solicitud y preparar una propuesta
            comercial.
          </p>

          <div className="mt-10 space-y-10">
            <section>
              <h2 className="text-lg font-semibold text-cloud">1. Responsable del tratamiento</h2>
              <p className="mt-3 text-sm leading-relaxed text-mist">
                {SITE.name} — {SITE.alias}, con atención en {SITE.location.locality},{' '}
                {SITE.location.region}, {SITE.location.countryName}. Puedes contactarnos por
                WhatsApp al <WhatsAppNumber /> o por correo a{' '}
                <a
                  href={`mailto:${SITE.contact.email}`}
                  className="text-aqua-300 underline underline-offset-2"
                >
                  {SITE.contact.email}
                </a>
                .
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-cloud">2. Datos que recopilamos</h2>
              <p className="mt-3 text-sm leading-relaxed text-mist">
                Solo los datos que escribes en el formulario de cotización:
              </p>
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-mist">
                <li>Nombre completo.</li>
                <li>Número de WhatsApp.</li>
                <li>Correo electrónico, si decides incluirlo (es opcional).</li>
                <li>Servicio de interés.</li>
                <li>Descripción del requerimiento.</li>
              </ul>
              <p className="mt-3 text-sm leading-relaxed text-mist">
                No solicitamos datos sensibles, documentos de identidad ni información financiera
                a través de este formulario.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-cloud">3. Para qué los usamos</h2>
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-mist">
                <li>Responder tu solicitud y aclarar el alcance del servicio.</li>
                <li>Preparar y enviar una propuesta o cotización.</li>
                <li>Coordinar una visita técnica o una reunión.</li>
                <li>Dar seguimiento a la solicitud mientras exista interés comercial.</li>
              </ul>
              <p className="mt-3 text-sm leading-relaxed text-mist">
                No usamos tus datos para publicidad de terceros ni los vendemos o cedemos.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-cloud">4. Dónde se almacenan</h2>
              <p className="mt-3 text-sm leading-relaxed text-mist">
                Las solicitudes enviadas desde el formulario se guardan en una base de datos
                PostgreSQL alojada en Supabase. La tabla tiene políticas de seguridad a nivel de
                fila (RLS) que permiten únicamente la inserción anónima de una solicitud: el sitio
                público no puede leer, modificar ni eliminar registros. La lectura queda reservada
                al equipo administrador.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-mist">
                Si eliges enviar el resumen por WhatsApp, la conversación se rige además por la
                política de privacidad de WhatsApp (Meta).
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-cloud">5. Conservación</h2>
              <p className="mt-3 text-sm leading-relaxed text-mist">
                Conservamos la solicitud mientras exista interés comercial o hasta que pidas su
                eliminación. Cuando la solicitud no avanza, la depuramos periódicamente.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-cloud">6. Tus derechos</h2>
              <p className="mt-3 text-sm leading-relaxed text-mist">
                Puedes solicitar el acceso, la corrección o la eliminación de los datos que nos
                enviaste. Escríbenos por WhatsApp o correo indicando el número desde el cual
                enviaste la solicitud y atenderemos la petición en un plazo razonable.
              </p>
              <ButtonLink
                href={WHATSAPP_HREF}
                external
                variant="whatsapp"
                size="sm"
                className="mt-4"
              >
                <WhatsAppIcon className="size-[18px]" />
                Solicitar por WhatsApp
              </ButtonLink>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-cloud">7. Cookies y analítica</h2>
              <p className="mt-3 text-sm leading-relaxed text-mist">
                Este sitio no utiliza cookies de seguimiento, píxeles publicitarios ni herramientas
                de analítica de terceros. Solo se cargan recursos propios y la conexión con
                Supabase necesaria para registrar la solicitud.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-cloud">8. Cambios en esta política</h2>
              <p className="mt-3 text-sm leading-relaxed text-mist">
                Si cambiamos la forma de tratar los datos, actualizaremos esta página y su fecha de
                revisión.
              </p>
              <p className="mt-4 font-mono text-xs text-mist">
                Última actualización: 30 de noviembre de 2026.
              </p>
            </section>
          </div>
        </div>
      </article>
    </>
  );
}
