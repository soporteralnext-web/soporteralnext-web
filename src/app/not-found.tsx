import type { Metadata } from 'next';

import { ButtonLink } from '@/components/ui/button';
import { ArrowRightIcon, WhatsAppIcon } from '@/components/ui/icons';
import { SITE } from '@/lib/site';
import { buildWhatsAppUrl } from '@/lib/whatsapp';

export const metadata: Metadata = {
  title: 'Página no encontrada',
  robots: { index: false, follow: false },
};

const WHATSAPP_HREF = buildWhatsAppUrl(
  `Hola ${SITE.name}, no encontré una página en su sitio y quiero información.`,
);

export default function NotFound() {
  return (
    <section className="relative overflow-hidden border-b border-line/60">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid opacity-50 [mask-image:radial-gradient(70%_70%_at_50%_0%,black,transparent)]"
      />
      <div className="container-page relative flex min-h-[62vh] flex-col items-center justify-center py-20 text-center">
        <p className="font-mono text-sm tracking-[0.3em] text-aqua-300">404</p>
        <h1 className="mt-4 max-w-xl text-3xl font-semibold leading-tight tracking-tight text-cloud text-balance sm:text-4xl">
          Esta página no existe
        </h1>
        <p className="mt-4 max-w-md text-[15px] leading-relaxed text-mist">
          Puede que el enlace haya cambiado o que la dirección esté incompleta. Desde el inicio
          encuentras nuestros servicios y el formulario de cotización.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/" size="md">
            Volver al inicio
            <ArrowRightIcon className="size-4" />
          </ButtonLink>
          <ButtonLink href="/servicios" variant="secondary" size="md">
            Ver servicios
          </ButtonLink>
          <ButtonLink href={WHATSAPP_HREF} external variant="whatsapp" size="md">
            <WhatsAppIcon className="size-[18px]" />
            WhatsApp
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
