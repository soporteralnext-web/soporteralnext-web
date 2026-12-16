import type { MetadataRoute } from 'next';
import { getAllPostsMeta } from '@/lib/blog';

import { SERVICES } from '@/lib/services';
import { SITE } from '@/lib/site';

/** Exportado estáticamente en `out/sitemap.xml`. */
export const dynamic = 'force-static';

/** Respeta `trailingSlash: true` para que las URLs coincidan con el canonical. */
function pageUrl(pathStr: string): string {
  if (pathStr === '/') return SITE.url;
  return `${SITE.url}${pathStr.replace(/\/+$/, '')}/`;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const lastModified = new Date();
  const blogSlugs = (await getAllPostsMeta()).map((post) => post.slug);

  const routes: Array<{ path: string; priority: number; changeFrequency: 'monthly' | 'yearly' }> = [
    { path: '/', priority: 1, changeFrequency: 'monthly' },
    { path: '/servicios', priority: 0.9, changeFrequency: 'monthly' },
    { path: '/proyectos', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/blog', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/contacto', priority: 0.8, changeFrequency: 'yearly' },
    { path: '/privacidad', priority: 0.2, changeFrequency: 'yearly' },
    ...SERVICES.map((service) => ({
      path: `/servicios/${service.slug}`,
      priority: 0.7,
      changeFrequency: 'monthly' as const,
    })),
    ...blogSlugs.map((slug) => ({
      path: `/blog/${slug}`,
      priority: 0.6,
      changeFrequency: 'monthly' as const,
    })),
  ];

  return routes.map((route) => ({
    url: pageUrl(route.path),
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
