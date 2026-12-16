/* eslint-disable no-undef */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';

// El build puede terminar con éxito aunque una ruta exportada renderice notFound().
const sitemap = fs.readFileSync('out/sitemap.xml', 'utf8');
const slugs = new Set();
const files = fs.readdirSync('content/blog').filter((file) => file.endsWith('.mdx'));
for (const file of files) {
  const source = fs.readFileSync(path.join('content/blog', file), 'utf8');
  const { data: post } = matter(source);
  assert.match(post.slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/, `Slug inválido: ${file}`);
  assert(!slugs.has(post.slug), `Slug duplicado: ${post.slug}`);
  slugs.add(post.slug);
  const html = fs.readFileSync(path.join('out/blog', post.slug, 'index.html'), 'utf8')
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
  assert(!html.includes('NEXT_HTTP_ERROR_FALLBACK;404'), `Artículo exportado como 404: ${post.slug}`);
  assert(!html.includes('Esta página no existe'), `Artículo sin contenido: ${post.slug}`);
  assert(html.includes(post.title), `Título ausente: ${post.slug}`);
  assert.equal((html.match(/<h1[\s>]/g) ?? []).length, 1, `Debe haber un h1: ${post.slug}`);
  assert(sitemap.includes(`/blog/${post.slug}/</loc>`), `Artículo ausente del sitemap: ${post.slug}`);
  for (const [, asset] of source.matchAll(/"(\/blog\/[^"\s]+\.(?:svg|jpg|png|webp))"/g)) {
    const buffer = fs.readFileSync(path.join('out', asset));
    if (buffer.toString('utf8').trimStart().startsWith('<svg')) {
      assert(asset.endsWith('.svg'), `SVG con extensión incorrecta: ${asset}`);
    }
  }
}
for (const [, url] of sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)) {
  const pathname = new URL(url).pathname;
  assert(fs.existsSync(path.join('out', pathname, 'index.html')), `URL del sitemap inexistente: ${url}`);
}
console.log(`[export] ${slugs.size} artículos verificados: contenido, encabezados, imágenes y sitemap.`);
