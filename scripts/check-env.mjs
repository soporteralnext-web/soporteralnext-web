/* eslint-disable no-undef */
/**
 * Guardia de build: evita publicar una clave secreta de Supabase en el bundle
 * del navegador. Se ejecuta automáticamente como `prebuild`.
 *
 * NEXT_PUBLIC_* se incrusta en el JavaScript del cliente, así que una
 * service_role aquí quedaría expuesta para cualquiera. Mejor romper el build.
 */
for (const file of ['.env.local', '.env']) {
  try {
    if (typeof process.loadEnvFile === 'function') process.loadEnvFile(file);
  } catch {
    // El archivo no existe: en CI las variables llegan por el entorno.
  }
}

const key = (
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  ''
).trim();
const url = (process.env.NEXT_PUBLIC_SUPABASE_URL || '').trim();
const whatsapp = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '').trim();

function jwtRole(token) {
  if (!token.startsWith('eyJ')) return null;
  const payload = token.split('.')[1];
  if (!payload) return null;
  try {
    const json = Buffer.from(payload, 'base64url').toString('utf8');
    const parsed = JSON.parse(json);
    return typeof parsed.role === 'string' ? parsed.role : null;
  } catch {
    return null;
  }
}

const role = jwtRole(key);
const looksSecret =
  key.startsWith('sb_secret_') || role === 'service_role' || role === 'authenticated';

if (looksSecret) {
  console.error(
    '\n[env] ERROR: se detectó una clave NO pública de Supabase en una variable NEXT_PUBLIC_*.\n' +
      '      Esa clave quedaría visible en el navegador. Sustitúyela por la clave\n' +
      '      publicable (sb_publishable_…) del panel de Supabase.\n',
  );
  process.exit(1);
}

if (key && !role && !key.startsWith('sb_publishable_')) {
  console.warn(
    '[env] Aviso: la clave de Supabase no tiene el formato esperado ' +
      '(sb_publishable_… o un JWT con rol "anon"). Se ignorará en tiempo de ejecución.',
  );
}

if (url && !/^https:\/\/[a-z0-9-]+\.supabase\.co\/?$/i.test(url)) {
  console.warn(
    `[env] Aviso: NEXT_PUBLIC_SUPABASE_URL no parece una URL de Supabase (${url}).`,
  );
}

if (whatsapp && !/^\d{8,15}$/.test(whatsapp)) {
  console.warn(
    '[env] Aviso: NEXT_PUBLIC_WHATSAPP_NUMBER debe tener solo dígitos (8 a 15), con código de país.',
  );
}

if (!key) {
  console.log(
    '[env] Sin clave de Supabase: el formulario degradará al respaldo de WhatsApp.',
  );
} else {
  console.log('[env] Clave pública de Supabase verificada.');
}
