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
import { getFeaturedPosts } from '@/lib/blog';
import { PostCardGrid } from '@/components/blog/ui/PostCard';
import { SectionHeader } from '@/components/blog/layout/DisplayHeadline';
import Link from 'next/link';
import { ArrowRightIcon } from '@/components/ui/icons';

export default async function HomePage() {
  const featuredPosts = await getFeaturedPosts(3);

  return (
    <>
      <JsonLd data={faqSchema(HOME_FAQS)} />

      <Hero />
      <TechStrip />
      <ServicesSection />
      <WhyUsSection />
      <PortfolioSection projects={PROJECTS.slice(0, 3)} />
      <ProcessSection />

      {featuredPosts.length > 0 && (
        <section className="border-b border-line/60 py-16 sm:py-20 lg:py-24">
          <div className="container-page">
            <SectionHeader
              eyebrow="Casos de estudio"
              title={<>Historias que <span className="text-gradient">cuentan resultados</span></>}
              description="Detrás de cada proyecto hay un problema real, un proceso de diseño y métricas que importan."
            />
            <PostCardGrid posts={featuredPosts} columns={3} variant="featured" className="mt-10" />
            <div className="mt-8 text-center">
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 text-sm font-medium text-aqua-300 hover:text-aqua-200 transition-colors"
              >
                Ver todos los casos
                <ArrowRightIcon className="size-4" />
              </Link>
            </div>
          </div>
        </section>
      )}

      <FaqSection items={HOME_FAQS} id="preguntas-frecuentes" />
      <ContactSection />
    </>
  );
}
