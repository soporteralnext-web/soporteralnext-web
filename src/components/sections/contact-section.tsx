import { ContactDetails } from '@/components/contact/contact-details';
import { QuoteForm } from '@/components/contact/quote-form';
import { SectionHeading } from '@/components/ui/section-heading';
import { SITE } from '@/lib/site';

export function ContactSection() {
  return (
    <section id="cotizacion" className="border-b border-line/60 bg-ink-925/50 py-16 sm:py-20">
      <div className="container-page grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
        <div className="min-w-0">
          <SectionHeading
            eyebrow="Contacto"
            title={
              <>
                Hablemos de tu <span className="text-gradient">proyecto</span>
              </>
            }
            description={`Cuéntanos el problema y te proponemos una solución concreta. Atendemos en ${SITE.location.locality} y los Valles del Tuy.`}
          />

          <div className="mt-8">
            <ContactDetails />
          </div>

          <p className="mt-5 text-xs leading-relaxed text-mist">
            {SITE.contact.responseTime}
          </p>
        </div>

        <div className="min-w-0">
          <QuoteForm />
        </div>
      </div>
    </section>
  );
}
