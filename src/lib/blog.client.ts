import { BLOG_SERVICE_META, BLOG_POSTS_PER_PAGE } from '@/lib/blog-types';

/** Formatea fecha para display */
export function formatPostDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('es-VE', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

/** Formatea fecha para SEO (ISO) */
export function formatPostDateISO(dateString: string): string {
  return new Date(dateString).toISOString();
}

/** Configuración de paginación */
export { BLOG_POSTS_PER_PAGE };

/** Servicios con metadatos para UI */
export { BLOG_SERVICE_META };

export type { BlogServiceSlug } from '@/lib/blog-types';
