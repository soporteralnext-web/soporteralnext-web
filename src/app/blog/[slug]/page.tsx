import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { compileMDX } from 'next-mdx-remote/rsc';
import remarkGfm from 'remark-gfm';
import { Suspense } from 'react';

import { CtaBand } from '@/components/sections/cta-band';
import { JsonLd } from '@/components/seo/json-ld';
import { pageMetadata } from '@/lib/page-metadata';
import { breadcrumbSchema, blogPostSchema } from '@/lib/schema';
import { getPostBySlug, getRelatedPosts, generateStaticPostParams } from '@/lib/blog';
import { PostMeta } from '@/components/blog/ui/PostMeta';
import { ShareButtons } from '@/components/blog/ui/PostMeta';
import { TestimonialCard } from '@/components/blog/scrolly/TestimonialCard';
import { Stepper } from '@/components/blog/scrolly/Stepper';
import { MetricsGrid } from '@/components/blog/scrolly/MetricCounter';
import { Gallery } from '@/components/blog/scrolly/Gallery';
import { PostCard } from '@/components/blog/ui/PostCard';
import { blogComponents } from '@/components/mdx/BlogComponents';
import { DisplayHeadline, SectionHeader } from '@/components/blog/layout/DisplayHeadline';
import { BLOG_SERVICE_META } from '@/lib/blog-types';
import { SITE } from '@/lib/site';
import { buildWhatsAppUrl } from '@/lib/whatsapp';
import { ButtonLink } from '@/components/ui/button';
import { WhatsAppIcon } from '@/components/ui/icons';

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return generateStaticPostParams();
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) return {};

  return pageMetadata({
    title: post.title,
    description: post.summary,
    path: `/blog/${post.slug}`,
    openGraph: {
      type: 'article',
      images: [
        {
          url: post.cover,
          width: 1200,
          height: 675,
          alt: post.coverAlt,
        },
      ],
      publishedTime: post.date,
      modifiedTime: post.date,
      authors: [post.author || 'Equipo Ralnext'],
      section: BLOG_SERVICE_META[post.service].name,
      tags: post.tags,
    },
    twitter: {
      card: 'summary_large_image',
      images: [post.cover],
    },
  });
}

function LoadingFallback() {
  return (
    <div className="container-page py-20">
      <div className="animate-pulse space-y-8">
        <div className="h-8 bg-ink-800 rounded w-1/3" />
        <div className="aspect-[16/9] bg-ink-800 rounded-2xl" />
        <div className="space-y-4">
          <div className="h-4 bg-ink-800 rounded w-1/4" />
          <div className="h-4 bg-ink-800 rounded w-1/2" />
          <div className="h-4 bg-ink-800 rounded w-3/4" />
        </div>
      </div>
    </div>
  );
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) notFound();

  const serviceMeta = BLOG_SERVICE_META[post.service];
  const relatedPosts = await getRelatedPosts(slug, 3);
  const whatsappHref = buildWhatsAppUrl(`Hola ${SITE.name}, vi el caso de estudio "${post.title}" y quiero saber más.`);

  // Compilar MDX
  const { content: MDXContent } = await compileMDX({
    source: post.content,
    components: blogComponents,
    options: { parseFrontmatter: false, mdxOptions: { remarkPlugins: [remarkGfm] } },
  });

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: 'Inicio', path: '/' },
            { name: 'Casos de estudio', path: '/blog/' },
            { name: post.title, path: `/blog/${post.slug}/` },
          ]),
          blogPostSchema({
            title: post.title,
            description: post.summary,
            url: `${SITE.url}/blog/${post.slug}`,
            datePublished: post.date,
            dateModified: post.date,
            author: post.author || 'Equipo Ralnext',
            publisher: SITE.name,
            image: post.cover,
            imageAlt: post.coverAlt,
            section: serviceMeta.name,
            tags: post.tags,
            readingTime: post.readingTime,
          }),
        ]}
      />

      {/* Hero del post */}
      <article className="relative">
        <div className="relative w-full min-h-[640px] sm:min-h-[560px] lg:min-h-[600px] overflow-hidden">
          <img
            src={post.cover}
            alt={post.coverAlt}
            className="w-full h-full object-cover"
            loading="eager"
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-950/90 via-ink-950/30 to-transparent" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-ink-950/20 to-ink-950/50" />

          <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-10 lg:p-16">
            <div className="container-page max-w-4xl">
              <PostMeta
                post={post}
                showAuthor={true}
                showTags={true}
                showReadingTime={true}
                showDate={true}
                className="mb-6"
              />
              <DisplayHeadline
                size="2xl"
                weight={800}
                lineHeight="tight"
                color="cloud"
                stagger={true}
                className="max-w-3xl"
              >
                {post.title}
              </DisplayHeadline>
              {post.client && (
                <p
                  className="mt-4 text-lg sm:text-xl text-mist-strong font-medium max-w-2xl"
                >
                  {post.client}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Contenido MDX con scrollytelling */}
        <div className="container-page py-12 lg:py-20">
          <div className="max-w-4xl mx-auto">
            <Suspense fallback={<LoadingFallback />}>
              <div className="prose prose-invert max-w-none">
                {MDXContent}
              </div>
            </Suspense>

            {/* Sección narrativa estructurada (fallback si no hay MDX sections) */}
            {post.sections.length > 0 && (
              <>
                <hr className="border-line/30 my-16" />

                {post.sections.map((section, sectionIndex) => (
                  <section key={section.id} className="mb-20 lg:mb-24" id={section.id}>
                    {section.type === 'challenge' && (
                      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-ink-900/60 via-ink-850/60 to-ink-900/60 border border-rose-400/20 p-8 sm:p-12">
                        {section.background && (
                          <div className="absolute inset-0 -z-10 opacity-10">
                            <img src={section.background} alt={section.backgroundAlt || ''} className="w-full h-full object-cover" />
                          </div>
                        )}
                        <SectionHeader
                          eyebrow="Reto"
                          title={section.headline}
                          description={section.copy}
                          delay={sectionIndex * 100}
                        />
                      </div>
                    )}

                    {section.type === 'process' && section.steps && (
                      <>
                        <SectionHeader
                          eyebrow="Proceso"
                          title={section.headline}
                          delay={sectionIndex * 100}
                        />
                        <Stepper steps={section.steps} className="mt-10" />
                      </>
                    )}

                    {section.type === 'results' && (
                      <div className="space-y-12">
                        <SectionHeader
                          eyebrow="Resultados"
                          title={section.headline}
                          delay={sectionIndex * 100}
                        />

                        {section.metrics && section.metrics.length > 0 && (
                          <MetricsGrid metrics={section.metrics} columns={section.metrics.length <= 2 ? 2 : section.metrics.length === 3 ? 3 : 4} className="mt-8" />
                        )}

                        {section.testimonial && (
                          <TestimonialCard data={section.testimonial} variant="featured" className="mt-8" />
                        )}

                        {section.gallery && section.gallery.length > 0 && (
                          <Gallery images={section.gallery} alts={section.galleryAlt} columns={3} className="mt-8" />
                        )}
                      </div>
                    )}
                  </section>
                ))}

                {/* CTA final del post */}
                <hr className="border-line/30 my-16" />
                <div className="rounded-3xl bg-gradient-to-r from-aqua-400/10 via-ink-900/60 to-ink-900/60 border border-aqua-400/20 p-8 sm:p-12 text-center">
                  <DisplayHeadline as="h2" size="lg" weight={700} className="mb-4">
                    ¿Tienes un reto similar?
                  </DisplayHeadline>
                  <p className="text-lg text-mist-strong mb-8 max-w-2xl mx-auto">
                    Cada negocio es único. Cuéntanos tu situación y te proponemos una solución a medida, con alcance y costo por escrito.
                  </p>
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <ButtonLink href="/contacto" size="lg">
                      Solicitar cotización
                    </ButtonLink>
                    <ButtonLink href={whatsappHref} external variant="whatsapp" size="lg">
                      <WhatsAppIcon className="size-[18px]" />
                      WhatsApp directo
                    </ButtonLink>
                  </div>
                </div>
              </>
            )}

            {/* Posts relacionados */}
            {relatedPosts.length > 0 && (
              <>
                <hr className="border-line/30 my-16" />
                <SectionHeader
                  eyebrow="Más casos"
                  title="Casos de estudio relacionados"
                  description="Otros proyectos de la misma línea de servicio."
                  align="center"
                />
                <div className="mt-10 grid gap-6 md:grid-cols-3">
                  {relatedPosts.map((relatedPost) => (
                    <PostCard key={relatedPost.slug} post={relatedPost} variant="compact" />
                  ))}
                </div>
              </>
            )}

            {/* Compartir */}
            <div className="mt-16 pt-8 border-t border-line/30">
              <ShareButtons
                url={`${SITE.url}/blog/${post.slug}`}
                title={post.title}
                className="flex items-center gap-4"
              />
            </div>
          </div>
        </div>
      </article>

      <CtaBand />
    </>
  );
}
