import { WhatsAppNumber } from '@/components/contact/whatsapp-number';
import { ClockIcon, MailIcon, MapPinIcon, WhatsAppIcon } from '@/components/ui/icons';
import { SITE } from '@/lib/site';
import { buildWhatsAppUrl } from '@/lib/whatsapp';

const WHATSAPP_HREF = buildWhatsAppUrl(
  `Hola ${SITE.name}, quiero información sobre sus servicios.`,
);

const COVERAGE = [
  'Charallave',
  'Santa Teresa',
  'Cúa',
  'Ocumare',
  'Valles del Tuy',
] as const;

export function ContactDetails() {
  return (
    <div className="min-w-0 space-y-3">
      <a
        href={WHATSAPP_HREF}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex min-w-0 items-start gap-3 rounded-2xl border border-line bg-ink-900/50 p-4 transition hover:border-emerald-400/30 hover:bg-ink-850/60"
      >
        <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-emerald-400/25 bg-emerald-400/10 text-emerald-300">
          <WhatsAppIcon className="size-5" />
        </span>
        <span className="min-w-0">
          <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-mist">
            WhatsApp
          </span>
          <span className="mt-1 block text-sm font-medium text-cloud">
            <WhatsAppNumber />
          </span>
          <span className="mt-0.5 block text-xs text-mist">
            Canal directo para cotizaciones y soporte.
          </span>
        </span>
      </a>

      <a
        href={`mailto:${SITE.contact.email}`}
        className="group flex min-w-0 items-start gap-3 rounded-2xl border border-line bg-ink-900/50 p-4 transition hover:border-aqua-400/30 hover:bg-ink-850/60"
      >
        <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-aqua-400/25 bg-aqua-400/10 text-aqua-300">
          <MailIcon className="size-5" />
        </span>
        <span className="min-w-0">
          <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-mist">
            Correo
          </span>
          <span className="mt-1 block break-all text-sm font-medium text-cloud">
            {SITE.contact.email}
          </span>
          <span className="mt-0.5 block text-xs text-mist">
            Para propuestas, facturas y documentación.
          </span>
        </span>
      </a>

      <div className="flex min-w-0 items-start gap-3 rounded-2xl border border-line bg-ink-900/50 p-4">
        <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-azure-400/25 bg-azure-400/10 text-azure-300">
          <MapPinIcon className="size-5" />
        </span>
        <div className="min-w-0">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-mist">Ubicación</p>
          <p className="mt-1 text-sm font-medium text-cloud">
            {SITE.location.locality}, {SITE.location.region}, {SITE.location.countryName}
          </p>
          <p className="mt-0.5 text-xs text-mist">Atención en sitio y remota.</p>
        </div>
      </div>

      <div className="flex min-w-0 items-start gap-3 rounded-2xl border border-line bg-ink-900/50 p-4">
        <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-gold-400/25 bg-gold-400/10 text-gold-400">
          <ClockIcon className="size-5" />
        </span>
        <div className="min-w-0">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-mist">
            Horario de atención
          </p>
          {SITE.contact.hours.map((slot) => (
            <p key={slot.days} className="mt-1 text-sm text-cloud">
              {slot.days}: <span className="text-mist-strong">{slot.time}</span>
            </p>
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-line bg-ink-900/50 p-4">
        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-mist">
          Cobertura inmediata
        </p>
        <ul className="mt-2.5 flex flex-wrap gap-1.5">
          {COVERAGE.map((area) => (
            <li
              key={area}
              className="rounded-full border border-line bg-ink-950/60 px-2.5 py-1 text-[11px] text-mist-strong"
            >
              {area}
            </li>
          ))}
        </ul>
      </div>

      <div className="rounded-2xl border border-line bg-ink-900/50 p-4">
        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-mist">
          Cobertura total
        </p>
        <p className="mt-2.5 text-sm text-mist-strong">
          A nivel nacional e internacional en modo remoto.
        </p>
      </div>
    </div>
  );
}
