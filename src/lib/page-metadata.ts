import type { Metadata } from 'next';

import { SITE } from '@/lib/site';

interface PageMetadataInput {
  title: string;
  description: string;
  path: string;
}

/**
 * Metadatos consistentes por página: canonical absoluto, Open Graph y Twitter.
 * El `title` pasa por la plantilla `%s | Ralnext` definida en el layout raíz.
 */
export function pageMetadata({ title, description, path }: PageMetadataInput): Metadata {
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
    },
    twitter: {
      card: 'summary_large_image',
      title: socialTitle,
      description,
      images: [`${SITE.url}/og.png`],
    },
  };
}
