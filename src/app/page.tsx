import { ContactSection } from '@/components/sections/contact-section';
import { FaqSection } from '@/components/sections/faq-section';
import { Hero } from '@/components/sections/hero';
import { PortfolioSection } from '@/components/sections/portfolio-section';
import { ProcessSection } from '@/components/sections/process-section';
import { ServicesSection } from '@/components/sections/services-section';
import { TechStrip } from '@/components/sections/tech-strip';
import { WhyUsSection } from '@/components/sections/why-us-section';
import { JsonLd } from '@/components/seo/json-ld';
import { HOME_FAQS } from '@/lib/faqs';
import { PROJECTS } from '@/lib/projects';
import { faqSchema } from '@/lib/schema';

export default function HomePage() {
  return (
    <>
      <JsonLd data={faqSchema(HOME_FAQS)} />

      <Hero />
      <TechStrip />
      <ServicesSection />
      <WhyUsSection />
      <PortfolioSection projects={PROJECTS.slice(0, 3)} />
      <ProcessSection />
      <FaqSection items={HOME_FAQS} id="preguntas-frecuentes" />
      <ContactSection />
    </>
  );
}
