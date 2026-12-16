'use client';

import { useState, useMemo } from 'react';

import { PageHeader } from '@/components/layout/page-header';
import { CtaBand } from '@/components/sections/cta-band';
import { PostCardGrid } from '@/components/blog/ui/PostCard';
import { SectionHeader } from '@/components/blog/layout/DisplayHeadline';
import { SITE } from '@/lib/site';
import { BLOG_SERVICE_META, BLOG_POSTS_PER_PAGE, type BlogServiceSlug } from '@/lib/blog-types';
import type { BlogPostMeta } from '@/lib/blog-types';

interface BlogClientProps {
  posts: BlogPostMeta[];
  featuredPosts: BlogPostMeta[];
}

export function BlogClient({ posts, featuredPosts }: BlogClientProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const [currentService, setCurrentService] = useState<BlogServiceSlug | 'all'>('all');
  const [currentTag, setCurrentTag] = useState<string | null>(null);

  // Filter posts client-side
  const filteredPosts = useMemo(() => {
    let result = posts;
    if (currentService !== 'all') {
      result = result.filter((p) => p.service === currentService);
    }
    if (currentTag) {
      result = result.filter((p) => p.tags.some((t) => t.toLowerCase() === currentTag.toLowerCase()));
    }
    return result;
  }, [posts, currentService, currentTag]);

  // Pagination
  const totalPosts = filteredPosts.length;
  const totalPages = Math.ceil(totalPosts / BLOG_POSTS_PER_PAGE);
  const paginatedPosts = useMemo(() => {
    const start = (currentPage - 1) * BLOG_POSTS_PER_PAGE;
    return filteredPosts.slice(start, start + BLOG_POSTS_PER_PAGE);
  }, [filteredPosts, currentPage]);

  // All tags for tag cloud
  const allTags = useMemo(() => {
    const tags = new Set<string>();
    posts.forEach((post) => post.tags.forEach((tag) => tags.add(tag)));
    return Array.from(tags).sort();
  }, [posts]);

  return (
    <>
      <PageHeader
        eyebrow="Blog"
        title={
          <>
            Casos de <span className="text-gradient">estudio</span> reales
          </>
        }
        description={`Detrás de cada proyecto hay un problema real, un proceso de diseño, y resultados medibles. ${posts.length} historias de software, infraestructura y seguridad electrónica en ${SITE.location.locality} y los Valles del Tuy.`}
        breadcrumbs={[
          { name: 'Inicio', path: '/' },
          { name: 'Casos de estudio', path: '/blog' },
        ]}
      />

      {/* Filtros */}
      <section className="border-b border-line/60 py-8">
        <div className="container-page">
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por servicio">
              <button
                onClick={() => { setCurrentService('all'); setCurrentPage(1); }}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  currentService === 'all'
                    ? 'bg-aqua-400/20 border border-aqua-400/30 text-aqua-300'
                    : 'bg-ink-900/50 border border-line text-mist hover:border-aqua-400/30 hover:text-cloud'
                }`}
              >
                Todos
              </button>
              {(Object.entries(BLOG_SERVICE_META) as [BlogServiceSlug, typeof BLOG_SERVICE_META[BlogServiceSlug]][]).map(([slug, meta]) => (
                <button
                  key={slug}
                  onClick={() => { setCurrentService(slug); setCurrentPage(1); }}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    currentService === slug
                      ? ({ aqua: 'bg-aqua-400/20 border border-aqua-400/30 text-aqua-300', amber: 'bg-amber-400/20 border border-amber-400/30 text-amber-300', rose: 'bg-rose-400/20 border border-rose-400/30 text-rose-300' }[meta.color])
                      : 'bg-ink-900/50 border border-line text-mist hover:border-aqua-400/30 hover:text-cloud'
                  }`}
                >
                  {meta.shortName}
                </button>
              ))}
            </div>

            {currentTag && (
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-amber-400/20 border border-amber-400/30 text-amber-300 text-sm font-mono">
                  Tag: {currentTag}
                </span>
                <button
                  onClick={() => { setCurrentTag(null); setCurrentPage(1); }}
                  className="text-sm text-mist hover:text-aqua-300"
                >
                  Limpiar filtro
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Posts destacados */}
      {featuredPosts.length > 0 && currentService === 'all' && !currentTag && (
        <section className="border-b border-line/60 py-16">
          <div className="container-page">
            <SectionHeader
              eyebrow="Destacados"
              title="Nuestros casos más representativos"
              description="Proyectos que definen cómo trabajamos: problemas reales, soluciones a medida, resultados medibles."
            />
            <PostCardGrid posts={featuredPosts} columns={3} variant="featured" className="mt-10" />
          </div>
        </section>
      )}

      {/* Listado principal */}
      <section className="border-b border-line/60 py-16">
        <div className="container-page">
          <div className="flex items-center justify-between mb-8">
            <div>
              <p className="text-sm text-mist">
                Mostrando {paginatedPosts.length} de {totalPosts} caso{totalPosts !== 1 ? 's' : ''}
                {currentService !== 'all' && ` en ${BLOG_SERVICE_META[currentService]?.name}`}
                {currentTag && ` etiquetados "${currentTag}"`}
              </p>
            </div>
          </div>

          {paginatedPosts.length > 0 ? (
            <>
              <PostCardGrid posts={paginatedPosts} columns={3} variant="default" />

              {/* Paginación */}
              {totalPages > 1 && (
                <nav className="mt-12 flex items-center justify-center gap-2" aria-label="Paginación">
                  <button
                    onClick={() => setCurrentPage((p) => p - 1)}
                    disabled={currentPage === 1}
                    className={`px-4 py-2 rounded-lg border font-medium transition-colors ${
                      currentPage === 1
                        ? 'border-line bg-ink-900/50 text-mist/40 cursor-not-allowed'
                        : 'border-line bg-ink-900/50 text-mist hover:border-aqua-400/30 hover:text-cloud'
                    }`}
                  >
                    Anterior
                  </button>
                  <div className="flex items-center gap-1">
                    {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
                      let pageNum: number;
                      if (totalPages <= 5) {
                        pageNum = i + 1;
                      } else if (currentPage <= 3) {
                        pageNum = i + 1;
                      } else if (currentPage >= totalPages - 2) {
                        pageNum = totalPages - 4 + i;
                      } else {
                        pageNum = currentPage - 2 + i;
                      }
                      return (
                        <button
                          key={pageNum}
                          onClick={() => setCurrentPage(pageNum)}
                          className={`w-10 h-10 flex items-center justify-center rounded-lg font-medium transition-colors ${
                            pageNum === currentPage
                              ? 'bg-aqua-400/20 border border-aqua-400/30 text-aqua-300'
                              : 'border border-line bg-ink-900/50 text-mist hover:border-aqua-400/30 hover:text-cloud'
                          }`}
                        >
                          {pageNum}
                        </button>
                      );
                    })}
                  </div>
                  <button
                    onClick={() => setCurrentPage((p) => p + 1)}
                    disabled={currentPage === totalPages}
                    className={`px-4 py-2 rounded-lg border font-medium transition-colors ${
                      currentPage === totalPages
                        ? 'border-line bg-ink-900/50 text-mist/40 cursor-not-allowed'
                        : 'border-line bg-ink-900/50 text-mist hover:border-aqua-400/30 hover:text-cloud'
                    }`}
                  >
                    Siguiente
                  </button>
                </nav>
              )}
            </>
          ) : (
            <div className="text-center py-20">
              <p className="text-mist mb-4">No se encontraron casos de estudio con los filtros actuales.</p>
              <button onClick={() => { setCurrentService('all'); setCurrentTag(null); setCurrentPage(1); }} className="inline-flex items-center gap-2 text-aqua-300 hover:text-aqua-200">
                Ver todos los casos
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Tags populares */}
      {allTags.length > 0 && currentService === 'all' && !currentTag && (
        <section className="border-b border-line/60 py-16">
          <div className="container-page">
            <SectionHeader
              eyebrow="Temas"
              title="Etiquetas más usadas"
              align="center"
            />
            <div className="mt-10 flex flex-wrap justify-center gap-2">
              {allTags.slice(0, 20).map((tag) => (
                <button
                  key={tag}
                  onClick={() => { setCurrentTag(tag); setCurrentPage(1); }}
                  className="px-3 py-1.5 rounded-full border border-line bg-ink-900/50 text-sm text-mist hover:border-aqua-400/30 hover:text-aqua-300 hover:bg-ink-800/50 transition-colors"
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBand />
    </>
  );
}
