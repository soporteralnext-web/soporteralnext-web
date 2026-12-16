import type { Metadata } from 'next';

import { SITE } from '@/lib/site';

interface OpenGraphImage {
  url: string;
  width?: number;
  height?: number;
  alt?: string;
}

interface OpenGraph {
  type?: string;
  locale?: string;
  url?: string;
  siteName?: string;
  title?: string;
  description?: string;
  images?: OpenGraphImage[];
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
  section?: string;
  tags?: string[];
}

interface Twitter {
  card?: string;
  title?: string;
  description?: string;
  images?: string[];
}

interface PageMetadataInput {
  title: string;
  description: string;
  path: string;
  openGraph?: Partial<OpenGraph>;
  twitter?: Partial<Twitter>;
}

/**
 * Metadatos consistentes por página: canonical absoluto, Open Graph y Twitter.
 * El `title` pasa por la plantilla `%s | Ralnext` definida en el layout raíz.
 */
export function pageMetadata({ title, description, path, openGraph, twitter }: PageMetadataInput): Metadata {
  const canonical =
    path === '/' ? SITE.url : `${SITE.url}${path.replace(/\/+$/, '')}/`;
  const socialTitle = `${title} | ${SITE.name}`;

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      type: 'website',
      locale: SITE.locale,
      url: canonical,
      siteName: SITE.name,
      title: socialTitle,
      description,
      images: [
        {
          url: `${SITE.url}/og.png`,
          width: 1200,
          height: 630,
          alt: `${SITE.name} — ${SITE.alias}`,
        },
      ],
      ...openGraph,
    },
    twitter: {
      card: 'summary_large_image',
      title: socialTitle,
      description,
      images: [`${SITE.url}/og.png`],
      ...twitter,
    },
  };
}