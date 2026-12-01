import type { NextConfig } from 'next';

/**
 * Exportación 100 % estática: el resultado en `out/` se publica tal cual en
 * Cloudflare Pages (sin adaptador Node, sin servidor, sin costo de cómputo).
 * El formulario habla con Supabase desde el navegador con la clave pública y
 * las políticas RLS de `public.solicitudes_contacto`.
 */
const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    // No hay servidor de optimización en una exportación estática.
    unoptimized: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
