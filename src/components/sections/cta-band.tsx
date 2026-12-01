import { ButtonLink } from '@/components/ui/button';
import { ArrowRightIcon, WhatsAppIcon } from '@/components/ui/icons';
import { SITE } from '@/lib/site';
import { buildWhatsAppUrl } from '@/lib/whatsapp';

const WHATSAPP_HREF = buildWhatsAppUrl(
  `Hola ${SITE.name}, quiero conversar sobre un proyecto.`,
);

export function CtaBand() {
  return (
    <section className="container-page py-14 sm:py-16">
      <div className="relative overflow-hidden rounded-3xl border border-line bg-gradient-to-br from-ink-850 via-ink-900 to-ink-950 px-5 py-8 sm:px-9 sm:py-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-grid opacity-40 [mask-image:radial-gradient(70%_100%_at_100%_0%,black,transparent)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-20 size-64 rounded-full bg-aqua-400/10 blur-3xl"
        />

        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="min-w-0 max-w-2xl">
            <p className="eyebrow">Siguiente paso</p>
            <h2 className="mt-3 text-2xl font-semibold leading-tight tracking-tight text-cloud text-balance sm:text-3xl">
              Cuéntanos qué necesitas resolver
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-mist sm:text-[15px]">
              Recibe una propuesta clara, con alcance y costo por escrito. Sin compromiso y con
              respuesta en horario de atención.
            </p>
          </div>

          <div className="flex flex-col gap-2.5 sm:flex-row lg:shrink-0 lg:flex-col xl:flex-row">
            <ButtonLink href="/contacto" size="md">
              Solicitar cotización
              <ArrowRightIcon className="size-4" />
            </ButtonLink>
            <ButtonLink href={WHATSAPP_HREF} external variant="whatsapp" size="md">
              <WhatsAppIcon className="size-[18px]" />
              Escribir por WhatsApp
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
