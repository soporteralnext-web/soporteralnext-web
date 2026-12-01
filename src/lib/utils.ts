import { SITE } from '@/lib/site';

/** Une clases condicionales sin dependencias adicionales. */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(' ');
}

/** Convierte una ruta interna en URL absoluta para canonical, sitemap y OG. */
export function absoluteUrl(path = '/'): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${SITE.url}${normalized === '/' ? '' : normalized}`;
}

/** `true` si la ruta actual corresponde al enlace (ignora la barra final). */
export function isActivePath(pathname: string | null, href: string): boolean {
  if (!pathname) return false;
  const current = pathname.replace(/\/+$/, '') || '/';
  const target = href.replace(/\/+$/, '') || '/';
  if (target === '/') return current === '/';
  return current === target || current.startsWith(`${target}/`);
}
