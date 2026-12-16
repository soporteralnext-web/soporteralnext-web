import type { Metadata } from 'next';

import { JsonLd } from '@/components/seo/json-ld';
import { pageMetadata } from '@/lib/page-metadata';
import { breadcrumbSchema, blogSchema } from '@/lib/schema';
import { getAllPostsMeta, getFeaturedPosts } from '@/lib/blog';
import { SITE } from '@/lib/site';
import { BlogClient } from './BlogClient';

export const metadata: Metadata = pageMetadata({
  title: 'Casos de estudio',
  description: 'Historias reales de software, infraestructura y seguridad electrónica implementadas para negocios de Charallave y los Valles del Tuy. Detalles técnicos, resultados medibles y lecciones aprendidas.',
  path: '/blog',
});

async function getBlogData() {
  const [posts, featuredPosts] = await Promise.all([
    getAllPostsMeta(),
    getFeaturedPosts(3),
  ]);
  return { posts, featuredPosts };
}

export default async function BlogPage() {
  const { posts, featuredPosts } = await getBlogData();

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: 'Inicio', path: '/' },
            { name: 'Casos de estudio', path: '/blog/' },
          ]),
          blogSchema({
            title: 'Casos de estudio Ralnext',
            description: 'Historias reales de software, infraestructura y seguridad electrónica para negocios de Charallave y los Valles del Tuy.',
            url: `${SITE.url}/blog`,
            posts: posts.map((p) => ({
              title: p.title,
              url: `${SITE.url}/blog/${p.slug}`,
              datePublished: p.date,
              author: p.author || 'Equipo Ralnext',
              image: p.cover,
            })),
          }),
        ]}
      />
      <BlogClient posts={posts} featuredPosts={featuredPosts} />
    </>
  );
}