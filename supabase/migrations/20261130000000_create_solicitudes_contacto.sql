-- =============================================================================
-- Ralnext · solicitudes de cotización
-- Tabla pública de solo inserción para el formulario del sitio.
--
-- Aplicar en Supabase (SQL Editor) o con:
--   supabase db push        (si usas Supabase CLI)
--
-- Principios:
--   * El rol `anon` SOLO puede insertar determinadas columnas y valores válidos.
--   * No existen políticas de SELECT/UPDATE/DELETE para `anon` ni
--     `authenticated`: nadie puede leer o modificar solicitudes desde el sitio.
--   * La lectura queda para el panel de Supabase con `service_role`
--     (que omite RLS) o para un usuario administrador autorizado.
-- =============================================================================

create table if not exists public.solicitudes_contacto (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default timezone('utc', now()),
  nombre_cliente text not null,
  telefono_whatsapp text not null,
  email text,
  categoria_servicio text not null,
  descripcion_requerimiento text not null,
  estado text not null default 'nuevo',
  origen text not null default 'web',

  constraint solicitudes_contacto_nombre_longitud
    check (char_length(btrim(nombre_cliente)) between 3 and 80),

  constraint solicitudes_contacto_telefono_formato
    check (telefono_whatsapp ~ '^\+[0-9]{7,15}$'),

  constraint solicitudes_contacto_email_longitud
    check (email is null or char_length(btrim(email)) between 5 and 120),

  constraint solicitudes_contacto_categoria_valida
    check (categoria_servicio in (
      'desarrollo-software',
      'soporte-ti',
      'seguridad-electronica',
      'otro'
    )),

  constraint solicitudes_contacto_descripcion_longitud
    check (char_length(btrim(descripcion_requerimiento)) between 20 and 1200),

  constraint solicitudes_contacto_estado_valido
    check (estado in ('nuevo', 'contactado', 'cerrado')),

  constraint solicitudes_contacto_origen_valido
    check (origen in ('web', 'whatsapp', 'manual'))
);

comment on table public.solicitudes_contacto is
  'Solicitudes de cotización recibidas desde ralnext. Escritura anónima acotada; lectura solo administrativa.';

create index if not exists solicitudes_contacto_created_at_idx
  on public.solicitudes_contacto (created_at desc);

create index if not exists solicitudes_contacto_estado_idx
  on public.solicitudes_contacto (estado);

create index if not exists solicitudes_contacto_telefono_idx
  on public.solicitudes_contacto (telefono_whatsapp);

-- -----------------------------------------------------------------------------
-- Seguridad a nivel de fila
-- -----------------------------------------------------------------------------
alter table public.solicitudes_contacto enable row level security;
alter table public.solicitudes_contacto force row level security;

-- Sin privilegios por defecto y sin lectura pública.
revoke all on table public.solicitudes_contacto from anon, authenticated;
grant usage on schema public to anon;

-- Solo inserción de las columnas que envía el formulario.
grant insert (
  nombre_cliente,
  telefono_whatsapp,
  email,
  categoria_servicio,
  descripcion_requerimiento,
  origen
) on table public.solicitudes_contacto to anon;

drop policy if exists "anon_puede_crear_solicitud" on public.solicitudes_contacto;

create policy "anon_puede_crear_solicitud"
  on public.solicitudes_contacto
  for insert
  to anon
  with check (
    char_length(btrim(nombre_cliente)) between 3 and 80
    and telefono_whatsapp ~ '^\+[0-9]{7,15}$'
    and (
      email is null
      or (
        char_length(btrim(email)) between 5 and 120
        and btrim(email) ~* '^[^\s@]+@[^\s@]+\.[a-z]{2,}$'
      )
    )
    and categoria_servicio in (
      'desarrollo-software',
      'soporte-ti',
      'seguridad-electronica',
      'otro'
    )
    and char_length(btrim(descripcion_requerimiento)) between 20 and 1200
    and origen = 'web'
  );

-- No se crean políticas de SELECT/UPDATE/DELETE para anon ni authenticated.
-- Si en el futuro se requiere un panel propio, usa service_role únicamente en
-- el servidor (nunca en NEXT_PUBLIC_*) o crea un rol autenticado con políticas
-- explícitas y allowlist de usuarios.

-- -----------------------------------------------------------------------------
-- Prueba rápida (debe funcionar con la clave publicable y fallar al leer):
-- -----------------------------------------------------------------------------
-- insert into public.solicitudes_contacto
--   (nombre_cliente, telefono_whatsapp, email, categoria_servicio,
--    descripcion_requerimiento, origen)
-- values
--   ('Cliente de prueba', '+584121234567', null, 'soporte-ti',
--    'Prueba de inserción desde el SQL Editor con datos de ejemplo.', 'web');
--
-- select * from public.solicitudes_contacto;  -- solo admin / service_role
