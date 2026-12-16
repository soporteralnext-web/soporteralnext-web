import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import type {
  BlogPost,
  BlogPostMeta,
  BlogServiceSlug,
  NarrativeSection,
} from '@/lib/blog-types';

const CONTENT_DIR = path.join(process.cwd(), 'content', 'blog');

/** Servicios válidos para validación */
const VALID_SERVICES: BlogServiceSlug[] = [
  'desarrollo-software',
  'soporte-ti',
  'seguridad-electronica',
];

/** Lee y parsea un archivo MDX individual */
async function readPostFile(slug: string): Promise<BlogPost | null> {
  const filePath = path.join(CONTENT_DIR, `${slug}.mdx`);

  if (!fs.existsSync(filePath)) {
    return null;
  }

  const fileContent = fs.readFileSync(filePath, 'utf-8');
  const { data: frontmatter, content } = matter(fileContent);

  // Validar frontmatter requerido
  const requiredFields = ['slug', 'title', 'date', 'service', 'cover', 'coverAlt', 'summary', 'tags', 'sections'] as const;
  for (const field of requiredFields) {
    if (!frontmatter[field]) {
      console.warn(`Post ${slug}: campo requerido faltante: ${field}`);
      return null;
    }
  }

  // Validar servicio
  if (!VALID_SERVICES.includes(frontmatter.service)) {
    console.warn(`Post ${slug}: servicio inválido: ${frontmatter.service}`);
    return null;
  }

  // Validar secciones narrativas
  const sections = frontmatter.sections as NarrativeSection[];
  if (!Array.isArray(sections) || sections.length === 0) {
    console.warn(`Post ${slug}: secciones narrativas requeridas`);
    return null;
  }

  // Compilar MDX para obtener word count aproximado
  const wordCount = content.split(/\s+/).filter(Boolean).length;

  // Calcular tiempo de lectura (200 palabras/min)
  const readingTime = Math.max(1, Math.ceil(wordCount / 200));

  return {
    ...frontmatter,
    content,
    wordCount,
    readingTime: `${readingTime} min`,
  } as BlogPost;
}

/** Obtiene todos los posts ordenados por fecha (más recientes primero) */
export async function getAllPosts(): Promise<BlogPost[]> {
  if (!fs.existsSync(CONTENT_DIR)) {
    return [];
  }

  const files = fs.readdirSync(CONTENT_DIR)
    .filter((file) => file.endsWith('.mdx'))
    .map((file) => file.replace('.mdx', ''));

  const posts = await Promise.all(files.map(readPostFile));
  const validPosts = posts.filter((post): post is BlogPost => post !== null);

  // Ordenar por fecha descendente
  return validPosts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

/** Obtiene metadatos ligeros de todos los posts (para listados) */
export async function getAllPostsMeta(): Promise<BlogPostMeta[]> {
  const posts = await getAllPosts();
  return posts.map((post) => ({
    slug: post.slug,
    title: post.title,
    date: post.date,
    service: post.service,
    cover: post.cover,
    coverAlt: post.coverAlt,
    summary: post.summary,
    client: post.client,
    tags: post.tags,
    author: post.author,
    featured: post.featured,
    readingTime: post.readingTime,
  }));
}

/** Obtiene un post completo por slug */
export async function getPostBySlug(slug: string): Promise<BlogPost | null> {
  const posts = await getAllPosts();
  return posts.find((post) => post.slug === slug) ?? null;
}

/** Obtiene metadatos de un post por slug */
export async function getPostMetaBySlug(slug: string): Promise<BlogPostMeta | null> {
  const post = await getPostBySlug(slug);
  if (!post) return null;

  return {
    slug: post.slug,
    title: post.title,
    date: post.date,
    service: post.service,
    cover: post.cover,
    coverAlt: post.coverAlt,
    summary: post.summary,
    client: post.client,
    tags: post.tags,
    author: post.author,
    featured: post.featured,
    readingTime: post.readingTime,
  };
}

/** Obtiene posts filtrados por servicio */
export async function getPostsByService(service: BlogServiceSlug): Promise<BlogPost[]> {
  const posts = await getAllPosts();
  return posts.filter((post) => post.service === service);
}

/** Obtiene posts relacionados (mismo servicio, excluyendo el actual) */
export async function getRelatedPosts(currentSlug: string, limit = 3): Promise<BlogPostMeta[]> {
  const currentPost = await getPostMetaBySlug(currentSlug);
  if (!currentPost) return [];

  const posts = await getPostsByService(currentPost.service);
  return posts
    .filter((post) => post.slug !== currentSlug)
    .slice(0, limit)
    .map((post) => ({
      slug: post.slug,
      title: post.title,
      date: post.date,
      service: post.service,
      cover: post.cover,
      coverAlt: post.coverAlt,
      summary: post.summary,
      client: post.client,
      tags: post.tags,
      author: post.author,
      featured: post.featured,
      readingTime: post.readingTime,
    }));
}

/** Obtiene posts destacados */
export async function getFeaturedPosts(limit = 3): Promise<BlogPostMeta[]> {
  const posts = await getAllPosts();
  return posts
    .filter((post) => post.featured)
    .slice(0, limit)
    .map((post) => ({
      slug: post.slug,
      title: post.title,
      date: post.date,
      service: post.service,
      cover: post.cover,
      coverAlt: post.coverAlt,
      summary: post.summary,
      client: post.client,
      tags: post.tags,
      author: post.author,
      featured: post.featured,
      readingTime: post.readingTime,
    }));
}

/** Genera params estáticos para generateStaticParams */
export async function generateStaticPostParams(): Promise<{ slug: string }[]> {
  const posts = await getAllPostsMeta();
  return posts.map((post) => ({ slug: post.slug }));
}

/** Valida que un slug existe */
export async function validatePostSlug(slug: string): Promise<boolean> {
  const post = await getPostMetaBySlug(slug);
  return post !== null;
}
