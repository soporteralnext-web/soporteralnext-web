/* eslint-disable no-undef */
/**
 * Servidor estático con soporte gzip opcional para simular compresión en local:
 *   npm run build && npm run preview
 */
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, resolve, sep } from 'node:path';
import { createGzip } from 'node:zlib';

const ROOT = resolve(process.argv[2] ?? 'out');
const PORT = Number(process.env.PORT ?? 4173);

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.webmanifest': 'application/manifest+json',
  '.woff2': 'font/woff2',
};

async function asFile(path) {
  try {
    const info = await stat(path);
    return info.isFile() ? path : null;
  } catch {
    return null;
  }
}

const server = createServer(async (request, response) => {
  try {
    const url = new URL(request.url ?? '/', 'http://localhost');
    const pathname = decodeURIComponent(url.pathname);
    const target = resolve(ROOT, `.${pathname}`);

    if (target !== ROOT && !target.startsWith(ROOT + sep)) {
      response.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
      response.end('Forbidden');
      return;
    }

    const file =
      (await asFile(target)) ??
      (await asFile(resolve(target, 'index.html'))) ??
      (await asFile(resolve(ROOT, '404.html')));

    if (!file) {
      response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      response.end('Not found');
      return;
    }

    const body = await readFile(file);
    const notFound = file.endsWith('404.html');
    const ext = extname(file).toLowerCase();
    const contentType = MIME[ext] ?? 'application/octet-stream';
    const acceptEncoding = request.headers['accept-encoding'] ?? '';

    const isCompressible = /text|javascript|json|xml|manifest/.test(contentType);

    if (isCompressible && acceptEncoding.includes('gzip')) {
      response.writeHead(notFound ? 404 : 200, {
        'Content-Type': contentType,
        'Content-Encoding': 'gzip',
        'Cache-Control': 'no-cache',
      });
      const gzip = createGzip();
      gzip.pipe(response);
      gzip.end(body);
    } else {
      response.writeHead(notFound ? 404 : 200, {
        'Content-Type': contentType,
        'Cache-Control': 'no-cache',
      });
      response.end(body);
    }
  } catch (error) {
    console.error(error);
    response.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
    response.end('Server error');
  }
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`Preview estático: http://127.0.0.1:${PORT}`);
});
