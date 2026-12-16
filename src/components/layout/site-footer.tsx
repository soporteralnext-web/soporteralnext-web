import Link from 'next/link';

import { WhatsAppNumber } from '@/components/contact/whatsapp-number';
import { ButtonLink } from '@/components/ui/button';
import { ClockIcon, MailIcon, MapPinIcon, WhatsAppIcon } from '@/components/ui/icons';
import { SERVICES } from '@/lib/services';
import { SITE } from '@/lib/site';
import { buildWhatsAppUrl } from '@/lib/whatsapp';

const WHATSAPP_HREF = buildWhatsAppUrl(
  `Hola ${SITE.name}, quiero información sobre sus servicios.`,
);

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line/70 bg-ink-925">
      <div className="container-page py-14 sm:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1.1fr_1.2fr]">
          <div className="min-w-0">
            <Link href="/" className="inline-block">
              <img
                src="/brand/ralnext-lockup.png"
                alt="Ralnext — desarrollo de software y soluciones tecnológicas"
                width={760}
                height={373}
                loading="lazy"
                decoding="async"
                className="h-auto w-[260px] max-w-full"
              />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-mist">
              Software a medida, soporte técnico e infraestructura TI, y seguridad electrónica
              para negocios de Charallave y los Valles del Tuy.
            </p>
            <ButtonLink
              href={WHATSAPP_HREF}
              external
              variant="whatsapp"
              size="sm"
              className="mt-5"
            >
              <WhatsAppIcon className="size-[18px]" />
              <WhatsAppNumber />
            </ButtonLink>
          </div>

          <nav aria-label="Secciones del sitio" className="min-w-0">
            <h2 className="font-mono text-[11px] uppercase tracking-[0.2em] text-mist">Sitio</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/" className="text-mist-strong transition hover:text-aqua-300">
                  Inicio
                </Link>
              </li>
              <li>
                <Link href="/servicios" className="text-mist-strong transition hover:text-aqua-300">
                  Servicios
                </Link>
              </li>
              <li>
                <Link href="/proyectos" className="text-mist-strong transition hover:text-aqua-300">
                  Proyectos
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-mist-strong transition hover:text-aqua-300">
                  Casos de estudio
                </Link>
              </li>
              <li>
                <Link href="/contacto" className="text-mist-strong transition hover:text-aqua-300">
                  Contacto
                </Link>
              </li>
              <li>
                <Link href="/privacidad" className="text-mist-strong transition hover:text-aqua-300">
                  Privacidad
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-label="Servicios" className="min-w-0">
            <h2 className="font-mono text-[11px] uppercase tracking-[0.2em] text-mist">
              Servicios
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/servicios/${service.slug}`}
                    className="text-mist-strong transition hover:text-aqua-300"
                  >
                    {service.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="min-w-0">
            <h2 className="font-mono text-[11px] uppercase tracking-[0.2em] text-mist">
              Contacto
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex gap-2.5 text-mist-strong">
                <MapPinIcon className="mt-0.5 size-4 shrink-0 text-aqua-400" />
                <span className="min-w-0">
                  {SITE.location.locality}, {SITE.location.region}
                  <br />
                  {SITE.location.countryName}
                </span>
              </li>
              <li>
                <a
                  href={`mailto:${SITE.contact.email}`}
                  className="flex gap-2.5 text-mist-strong transition hover:text-aqua-300"
                >
                  <MailIcon className="mt-0.5 size-4 shrink-0 text-aqua-400" />
                  <span className="min-w-0 break-all">{SITE.contact.email}</span>
                </a>
              </li>
              <li className="flex gap-2.5 text-mist-strong">
                <ClockIcon className="mt-0.5 size-4 shrink-0 text-aqua-400" />
                <span className="min-w-0">
                  {SITE.contact.hours.map((slot) => (
                    <span key={slot.days} className="block">
                      {slot.days}: {slot.time}
                    </span>
                  ))}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-line/70 pt-6 text-xs text-mist sm:flex-row sm:items-center sm:justify-between">
          <p className="min-w-0">
            © {year} {SITE.name} · {SITE.alias}. Hecho en {SITE.location.locality},{' '}
            {SITE.location.countryName}.
          </p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <Link href="/privacidad" className="transition hover:text-cloud">
              Política de privacidad
            </Link>
            <a href="#contenido" className="transition hover:text-cloud">
              Volver arriba
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
