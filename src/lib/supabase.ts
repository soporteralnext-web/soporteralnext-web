import type { SupabaseClient } from '@supabase/supabase-js';

import type { ContactPayload } from '@/lib/contact-schema';
import type { Database } from '@/lib/database.types';

/**
 * Cliente público de Supabase.
 *
 * - Solo se usa la clave publicable (`publishable` o la `anon` heredada).
 * - Si se detecta una clave secreta, el cliente NO se crea: la app degrada al
 *   canal de WhatsApp. `scripts/check-env.mjs` además corta el build.
 * - `@supabase/supabase-js` se importa de forma diferida: no suma peso al
 *   JavaScript inicial de la página.
 */

const SUPABASE_URL = (process.env.NEXT_PUBLIC_SUPABASE_URL ?? '').trim();
const PUBLISHABLE_KEY = (process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? '').trim();
const LEGACY_ANON_KEY = (process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? '').trim();
const PUBLIC_KEY = PUBLISHABLE_KEY || LEGACY_ANON_KEY;

type KeyKind = 'public' | 'secret' | 'unknown';

function decodeJwtPayload(token: string): Record<string, unknown> | null {
  const parts = token.split('.');
  if (parts.length < 2) return null;
  try {
    const base64 = parts[1].replace(/-/g, '+').replace(/_/g, '/');
    const padded = base64.padEnd(Math.ceil(base64.length / 4) * 4, '=');
    const json = atob(padded);
    const parsed: unknown = JSON.parse(json);
    return typeof parsed === 'object' && parsed !== null ? (parsed as Record<string, unknown>) : null;
  } catch {
    return null;
  }
}

function inspectKey(key: string): KeyKind {
  if (!key) return 'unknown';
  if (key.startsWith('sb_secret_')) return 'secret';
  if (key.startsWith('sb_publishable_')) return 'public';
  if (key.startsWith('eyJ')) {
    const role = decodeJwtPayload(key)?.role;
    if (typeof role === 'string') return role === 'anon' ? 'public' : 'secret';
    return 'unknown';
  }
  return 'unknown';
}

function isHttpsUrl(value: string): boolean {
  try {
    return new URL(value).protocol === 'https:';
  } catch {
    return false;
  }
}

const keyKind = inspectKey(PUBLIC_KEY);

if (keyKind === 'secret') {
  // Nunca debe llegar aquí: las claves service_role viven solo en el servidor.
  console.error(
    '[Ralnext] Se detectó una clave NO pública en NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY. ' +
      'El registro en Supabase se desactivó; usa la clave publicable (sb_publishable_…).',
  );
}

export const isSupabaseConfigured =
  isHttpsUrl(SUPABASE_URL) && PUBLIC_KEY.length > 0 && keyKind === 'public';

let clientPromise: Promise<SupabaseClient<Database>> | null = null;

function getSupabaseClient(): Promise<SupabaseClient<Database>> | null {
  if (!isSupabaseConfigured) return null;

  if (!clientPromise) {
    clientPromise = import('@supabase/supabase-js').then(({ createClient }) =>
      createClient<Database>(SUPABASE_URL, PUBLIC_KEY, {
        auth: {
          persistSession: false,
          autoRefreshToken: false,
          detectSessionInUrl: false,
        },
        global: { headers: { 'x-application-name': 'ralnext-web' } },
      }),
    );
  }

  return clientPromise;
}

class TimeoutError extends Error {
  constructor() {
    super('Timeout');
    this.name = 'TimeoutError';
  }
}

function withTimeout<T>(promise: PromiseLike<T>, ms: number): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const timer = setTimeout(() => reject(new TimeoutError()), ms);
    Promise.resolve(promise).then(
      (value) => {
        clearTimeout(timer);
        resolve(value);
      },
      (error: unknown) => {
        clearTimeout(timer);
        reject(error);
      },
    );
  });
}

export type ContactFailureReason =
  | 'not-configured'
  | 'offline'
  | 'timeout'
  | 'permission'
  | 'validation'
  | 'network'
  | 'unknown';

export type ContactSubmitResult =
  | { ok: true }
  | { ok: false; reason: ContactFailureReason; message: string };

const FAILURE_MESSAGES: Record<ContactFailureReason, string> = {
  'not-configured':
    'El registro automático todavía no está activo en este sitio. Puedes enviar tu solicitud por WhatsApp sin perder lo que escribiste.',
  offline:
    'No detectamos conexión a internet. Tus datos siguen aquí: envíalos por WhatsApp cuando tengas señal.',
  timeout:
    'El servicio de registro tardó demasiado en responder. Puedes reintentar o enviar la solicitud por WhatsApp.',
  permission:
    'El registro rechazó la solicitud por permisos. Escríbenos por WhatsApp y la atendemos directamente.',
  validation:
    'Los datos no cumplen las reglas del registro. Revisa el formulario o envíalo por WhatsApp.',
  network:
    'No pudimos conectar con el servicio de registro. Tus datos no se perdieron: envíalos por WhatsApp o reintenta.',
  unknown:
    'Ocurrió un error al registrar la solicitud. Tus datos siguen en el formulario; puedes reintentar o usar WhatsApp.',
};

function failure(reason: ContactFailureReason, message?: string): ContactSubmitResult {
  return { ok: false, reason, message: message ?? FAILURE_MESSAGES[reason] };
}

/**
 * Inserta la solicitud en `public.solicitudes_contacto`.
 * No pide filas de vuelta (no se solicita `select`), así la política RLS solo
 * necesita permiso de INSERT.
 */
export async function submitContactRequest(payload: ContactPayload): Promise<ContactSubmitResult> {
  const pendingClient = getSupabaseClient();
  if (!pendingClient) return failure('not-configured');

  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    return failure('offline');
  }

  try {
    const client = await withTimeout(pendingClient, 12_000);
    const { error, status } = await withTimeout(
      client.from('solicitudes_contacto').insert({
        nombre_cliente: payload.nombre_cliente,
        telefono_whatsapp: payload.telefono_whatsapp,
        email: payload.email,
        categoria_servicio: payload.categoria_servicio,
        descripcion_requerimiento: payload.descripcion_requerimiento,
        origen: 'web',
      }),
      15_000,
    );

    if (!error) return { ok: true };

    // El detalle técnico queda en la consola del navegador; al usuario solo se
    // le muestra un mensaje accionable.
    console.error('[Ralnext] Error al insertar la solicitud:', error.code, error.message);

    // postgrest-js convierte un fallo de fetch (red caída, DNS, CORS) en un
    // error con status 0 en lugar de rechazar la promesa.
    if (status === 0) return failure('network');

    switch (error.code) {
      case '42501':
        return failure('permission');
      case '23514':
      case '22001':
        return failure('validation');
      case '42P01':
      case 'PGRST205':
        return failure('not-configured');
      default:
        return failure('unknown');
    }
  } catch (error) {
    if (error instanceof TimeoutError) return failure('timeout');
    console.error('[Ralnext] Fallo de red al registrar la solicitud:', error);
    return failure('network');
  }
}
