# Ralnext — SOFTWARE &lt;/&gt; Y SOLUCIONES TECNOLÓGICAS

Sitio web corporativo de **Ralnext** para Charallave, Valles del Tuy y Miranda, Venezuela.
Presenta tres líneas de servicio —desarrollo de software y automatización, soporte técnico e
infraestructura TI, y seguridad electrónica / CCTV— con portafolio modular, SEO local y un
formulario de cotización conectado a Supabase con respaldo directo a WhatsApp.

> Todo el proyecto está pensado para funcionar en la **capa gratuita**: Cloudflare Pages
> (alojamiento estático) + Supabase (PostgreSQL y API). No hay servicios de pago, servidores
> propios, funciones serverless ni modelos de IA locales.

---

## 1. Stack y decisiones de arquitectura

| Pieza | Elección | Motivo |
| --- | --- | --- |
| Framework | Next.js 15 (App Router) + React 19 + TypeScript estricto | Server Components por defecto, exportación estática y buen SEO |
| Estilos | Tailwind CSS v4 | Sin runtime de CSS y bundle pequeño |
| Datos | Supabase (`@supabase/supabase-js`) | PostgreSQL administrado + API REST con RLS |
| Despliegue | Cloudflare Pages, `output: 'export'` | Ancho de banda y cómputo gratuitos, sin adaptador Node |
| Formulario | Cliente Supabase diferido + enlace `wa.me` | Si falla la red o la base de datos no se pierde la solicitud |
| Fuentes | Stack del sistema | Cero descargas de fuentes y mejor rendimiento en equipos modestos |

Decisiones relevantes:

- **Exportación estática real** (`out/`), no `@cloudflare/next-on-pages`. No hay servidor Node ni
  `_worker.js`: Cloudflare Pages sirve HTML, CSS, JS e imágenes directamente.
- **`@supabase/supabase-js` se importa de forma dinámica** solo al enviar el formulario, así no
  suma al JavaScript inicial.
- **Solo se usa la clave publicable.** El build se detiene si detecta una `service_role` en una
  variable `NEXT_PUBLIC_*` (`scripts/check-env.mjs`).
- **La tabla solo admite INSERT anónimo acotado.** Sin políticas de lectura para el sitio.
- **No se usan imágenes rasterizadas para el portafolio**: las portadas son SVG propios de ~3 KB
  con `loading="lazy"`.

## 2. Inicio rápido

Requisitos: Node.js 20.9 o superior (recomendado 22, ver `.nvmrc`).

```bash
npm install
cp .env.example .env.local   # Windows: Copy-Item .env.example .env.local
npm run dev                  # http://localhost:3000
```

Para ver exactamente lo que se publica:

```bash
npm run build    # exporta a out/
npm run preview  # sirve out/ en http://127.0.0.1:4173
```

## 3. Variables de entorno

Todas las variables son **públicas** y quedan incrustadas en el bundle al compilar. Nunca pongas
aquí claves secretas.

| Variable | Obligatoria | Ejemplo / valor por defecto |
| --- | --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Sí, para registrar solicitudes | `https://ybdzphmotdtvphwkaovk.supabase.co` |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Sí, para registrar solicitudes | `sb_publishable_…` |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Alternativa heredada | JWT con rol `anon` |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | No | `584165237255` (+58 416-5237255) |
| `NEXT_PUBLIC_SITE_URL` | No | `https://ralnext.pages.dev` |

Notas:

- Si falta la URL o la clave, **el sitio compila igual** y el formulario degrada al enlace de
  WhatsApp con el mensaje ya redactado.
- `NEXT_PUBLIC_SITE_URL` define canonical, Open Graph y `sitemap.xml`. Cámbialo al conectar un
  dominio propio y vuelve a desplegar.
- El número de WhatsApp también tiene valor por defecto en `src/lib/site.ts`; la variable de
  entorno tiene prioridad.
- Las variables se aplican **en tiempo de build**. Cambiarlas en Cloudflare exige un nuevo
  despliegue.

## 4. Supabase: tabla y políticas RLS

1. Abre el proyecto en <https://supabase.com/dashboard>.
2. Ve a **SQL Editor** y ejecuta el contenido de
   [`supabase/migrations/20261130000000_create_solicitudes_contacto.sql`](supabase/migrations/20261130000000_create_solicitudes_contacto.sql).
3. En **Project Settings → API Keys** copia la clave **publicable** (`sb_publishable_…`).
4. Colócala en `.env.local` y en las variables de entorno de Cloudflare Pages.

Qué hace la migración:

- Crea `public.solicitudes_contacto` con restricciones de longitud, formato de teléfono,
  categoría permitida y estado/origen.
- Activa **RLS** y revoca todos los privilegios a `anon` y `authenticated`.
- Concede únicamente `INSERT` sobre las columnas del formulario a `anon`, con un `WITH CHECK`
  que repite las validaciones clave y exige `origen = 'web'`.
- **No crea políticas de SELECT/UPDATE/DELETE**: el sitio no puede leer, editar ni borrar
  solicitudes. La lectura queda para el panel de Supabase (`service_role` omite RLS) o para un
  usuario administrador que se defina a futuro.

Verificación manual recomendada:

```sql
-- Debe funcionar con la clave publicable (o desde el formulario)
insert into public.solicitudes_contacto
  (nombre_cliente, telefono_whatsapp, email, categoria_servicio,
   descripcion_requerimiento, origen)
values
  ('Cliente de prueba', '+584121234567', null, 'soporte-ti',
   'Prueba de inserción con datos de ejemplo suficientemente largos.', 'web');

-- Debe fallar con la clave publicable (solo lectura administrativa)
select * from public.solicitudes_contacto;
```

> El entorno donde se construyó este proyecto no tenía la clave publicable, por lo que la
> inserción real contra Supabase queda como **prueba manual pendiente** (ver §9).

## 5. Estructura

```
src/
  app/                    Rutas del App Router, metadata, sitemap, robots, manifest, 404
    servicios/[slug]/     Detalle estático de cada servicio
  components/
    brand/                Logo y marca
    contact/              Formulario de cotización y datos de contacto
    layout/               Cabecera, pie de página y cabecera de páginas internas
    sections/             Hero, servicios, portafolio, proceso, FAQ, CTA, contacto
    seo/                  Componente JSON-LD
    ui/                    Botones, iconos, títulos de sección
  lib/
    site.ts               Datos de marca, contacto, ubicación y navegación
    services.ts           Contenido de las tres líneas de servicio
    projects.ts           Portafolio modular
    faqs.ts               Preguntas frecuentes de la home
    contact-schema.ts     Validación y normalización del formulario
    whatsapp.ts           Construcción y saneamiento del mensaje de WhatsApp
    supabase.ts           Cliente diferido, guardia de clave y errores amigables
    database.types.ts     Tipos de la tabla
    schema.ts             JSON-LD (ProfessionalService, WebSite, Service, FAQ, Breadcrumb)
    page-metadata.ts      Metadatos por página
public/
  brand/                  Logo oficial (marca y lockup con transparencia)
  proyectos/*.svg         Portadas del portafolio
  icons/                  Iconos PNG de la PWA
  og.png                  Imagen Open Graph (1200×630)
  _headers                Cabeceras de seguridad y caché para Cloudflare Pages
assets/brand/             Archivo original del logotipo (fuera del despliegue)
scripts/
  check-env.mjs           Guardia de claves secretas (prebuild)
  preview.mjs             Servidor estático local sin dependencias
  generate-og.py          Regenera og.png e iconos (requiere Pillow)
supabase/migrations/      SQL de tabla, restricciones y RLS
```

## 6. Personalización

| Qué cambiar | Dónde |
| --- | --- |
| Dominio, WhatsApp, correo, horario, ciudad | `src/lib/site.ts` y variables de entorno |
| Textos y FAQ de cada servicio | `src/lib/services.ts` |
| Proyectos del portafolio | `src/lib/projects.ts` (+ portada SVG en `public/proyectos/`) |
| Preguntas de la home | `src/lib/faqs.ts` |
| Paleta y tipografía | bloque `@theme` de `src/app/globals.css` |
| Logotipo | `public/brand/` (marca y lockup) + `src/components/brand/logo.tsx` |
| Imagen social e iconos | `python scripts/generate-og.py` (Pillow; usa la marca oficial) |

Correo de contacto confirmado: `soporte.ralnext@gmail.com`.

## 7. Scripts

| Comando | Qué hace |
| --- | --- |
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Verifica variables públicas y exporta el sitio a `out/` |
| `npm run preview` | Sirve `out/` en `http://127.0.0.1:4173` |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run lint` | ESLint 9 (flat config) |
| `npm run check` | typecheck + lint + build |

## 8. Cloudflare Pages

### Opción A — desde Git (recomendada)

1. Sube el repositorio a GitHub/GitLab.
2. Cloudflare Dashboard → **Workers & Pages → Create → Pages → Connect to Git**.
3. Configuración de build:
   - **Framework preset:** `Next.js (Static HTML Export)` o `None`.
   - **Build command:** `npm run build`
   - **Build output directory:** `out`
   - **Variable de entorno:** `NODE_VERSION=22`
4. En **Settings → Environment variables** agrega `NEXT_PUBLIC_SUPABASE_URL`,
   `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, `NEXT_PUBLIC_WHATSAPP_NUMBER` y
   `NEXT_PUBLIC_SITE_URL` tanto para Production como para Preview.
5. Despliega. Cada push a la rama principal genera una nueva versión.

### Opción B — carga directa del build

```bash
npm run build
npx wrangler pages deploy out --project-name=ralnext
```

### Consideraciones

- No se necesita adaptador Node ni `wrangler.toml`; es un sitio estático.
- `public/_headers` define CSP, HSTS y caché. La CSP permite `connect-src` a
  `https://*.supabase.co`; si usas otro backend, actualízala.
- Cloudflare comprime automáticamente HTML/CSS/JS (Brotli/gzip).
- Al conectar un dominio propio: actualiza `NEXT_PUBLIC_SITE_URL`, vuelve a desplegar y agrega
  el dominio en **Custom domains**.

## 9. Pruebas ejecutadas en este entorno

| Verificación | Resultado |
| --- | --- |
| `npx tsc --noEmit` | ✅ sin errores |
| `npm run lint` | ✅ sin errores ni advertencias |
| `npm run build` | ✅ 16 rutas estáticas, exportación a `out/` (≈2,8 MB) |
| Navegador real (Chrome headless + Playwright) | ✅ **175/175** comprobaciones |
| Anchos probados | 320, 390, 768 y 1280 px en `/`, `/servicios`, detalle de servicio, `/proyectos`, `/contacto`, `/privacidad` |
| Desbordamiento horizontal | ✅ ninguno en 320 px (ni en el resto) |
| Formulario vacío / inválido | ✅ 4 errores por campo, foco en el primero, datos conservados |
| Fallo o ausencia de Supabase | ✅ aviso claro + enlace de WhatsApp con nombre, teléfono normalizado, servicio y detalle |
| Flujo con Supabase configurado (API interceptada) | ✅ **30/30**: payload, cabeceras, éxito, RLS 42501, red caída, offline, doble envío y honeypot |
| Accesibilidad (axe-core, WCAG 2.1 A/AA) | ✅ **0 violaciones** en 12 vistas (6 rutas × 390 y 1280 px) |
| Menú móvil | ✅ abre, `aria-expanded`, cierra con Escape |
| Metadatos / JSON-LD | ✅ `lang="es-VE"`, canonical, OG/Twitter, `ProfessionalService`, `WebSite`, `FAQPage` |
| Enlaces internos | ✅ todos responden < 400 |
| Imágenes | ✅ portadas SVG cargan y usan `loading="lazy"` |
| Secretos | ✅ sin `service_role`, `sb_secret_` ni JWT en `out/` |

No verificado por falta de credenciales/acceso en este entorno:

- Inserción real contra el proyecto Supabase (no había clave publicable): el flujo completo se
  verificó con una compilación de prueba y la API interceptada, incluida RLS, red caída y modo
  offline. Falta la prueba final con la base de datos real.
- Prueba en dispositivos físicos y renderizado en Safari/Firefox (se validó con Chrome).
- Lighthouse no se ejecutó; la accesibilidad se cubrió con axe-core y no quedan violaciones
  graves/críticas.

## 10. Riesgos y pendientes antes de publicar

1. **Configurar la clave publicable de Supabase** en `.env.local` y en Cloudflare Pages. Sin
   ella, el formulario solo ofrece WhatsApp.
2. **Correo de contacto confirmado**: `soporte.ralnext@gmail.com`.
3. **Sustituir los casos del portafolio** por proyectos reales autorizados; hoy son casos
   representativos de cada línea de servicio.
4. **Anti-spam limitado**: el formulario incluye honeypot y restricciones en la base, pero no
   CAPTCHA ni rate limiting. Si aparece spam, se puede añadir Cloudflare Turnstile (gratuito).
5. **Capa gratuita de Supabase**: los proyectos gratuitos pueden pausarse por inactividad;
   reactívalos desde el panel antes de una campaña. Revisa también los límites de la capa
   gratuita si el tráfico crece.
6. **CSP con `'unsafe-inline'`** en `script-src` y `style-src` por los scripts inline que genera
   la exportación estática de Next. Se puede endurecer con hashes más adelante.
7. **Exportación estática**: no hay rutas API ni ISR. Si se necesita backend propio, habría que
   pasar a un adaptador (por ejemplo OpenNext para Cloudflare) y revisar costos.
8. **Datos del portafolio y testimonios**: no se inventaron clientes ni métricas; se describen
   capacidades. Mantén esa línea al añadir contenido.

## 11. Reversión

- **Cloudflare Pages:** Dashboard → proyecto → **Deployments** → menú del despliegue anterior →
  **Rollback**. También puedes volver a desplegar un commit anterior.
- **Git:** `git revert <commit>` y push; el build se regenera automáticamente.
- **Carga directa:** conserva el directorio `out/` de la versión anterior y vuelve a ejecutar
  `npx wrangler pages deploy out --project-name=ralnext`.
- Las variables de entorno no se revierten con el código: revísalas si el cambio las incluía.

## Verificación del blog antes de desplegar

Se utiliza npm y `package-lock.json` como instalación reproducible (`npm ci`).
`npm run check` ejecuta TypeScript, ESLint, la exportación y `scripts/check-export.mjs`.
La verificación falla si un artículo se exporta como 404, falta su título, hay encabezados
principales duplicados, las imágenes SVG tienen extensión incorrecta o el sitemap apunta
a páginas inexistentes. Las URLs del blog se toman del campo `slug` del frontmatter; los
nombres de archivo pueden conservar sus prefijos de fecha.

Las imágenes del blog son ilustraciones SVG provisionales. Las cifras y testimonios de
los artículos requieren confirmación editorial del propietario antes de presentarlos
como resultados verificados. El workflow de GitHub publica únicamente si pasa `npm run check`.
