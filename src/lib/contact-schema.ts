/**
 * Esquema de validación del formulario de cotización y del registro en
 * `public.solicitudes_contacto`.
 *
 * Sin dependencias externas: se ejecuta tanto en el navegador (feedback
 * inmediato) como en las pruebas, con el mismo resultado en ambos lados.
 */

export const SERVICE_CATEGORIES = [
  'desarrollo-software',
  'soporte-ti',
  'seguridad-electronica',
  'otro',
] as const;

export type ServiceCategory = (typeof SERVICE_CATEGORIES)[number];

export type ServiceSlug = Exclude<ServiceCategory, 'otro'>;

export const SERVICE_CATEGORY_OPTIONS: ReadonlyArray<{
  value: ServiceCategory;
  label: string;
  shortLabel: string;
}> = [
  {
    value: 'desarrollo-software',
    label: 'Desarrollo de software y web',
    shortLabel: 'Software y web',
  },
  {
    value: 'soporte-ti',
    label: 'Soporte técnico e infraestructura TI',
    shortLabel: 'Soporte TI',
  },
  {
    value: 'seguridad-electronica',
    label: 'Seguridad electrónica y CCTV',
    shortLabel: 'CCTV',
  },
  { value: 'otro', label: 'Otro / no estoy seguro', shortLabel: 'Otro' },
];

export function getServiceCategoryLabel(value: string): string {
  return SERVICE_CATEGORY_OPTIONS.find((option) => option.value === value)?.label ?? 'Otro';
}

export function isServiceCategory(value: unknown): value is ServiceCategory {
  return typeof value === 'string' && (SERVICE_CATEGORIES as readonly string[]).includes(value);
}

export const CONTACT_LIMITS = {
  nombre: { min: 3, max: 80 },
  telefono: { minDigits: 7, maxDigits: 15, maxLength: 24 },
  email: { maxLength: 120 },
  descripcion: { min: 20, max: 1200 },
} as const;

export type ContactField =
  | 'nombre_cliente'
  | 'telefono_whatsapp'
  | 'email'
  | 'categoria_servicio'
  | 'descripcion_requerimiento';

export type ContactFormValues = Record<ContactField, string>;

export type ContactFieldErrors = Partial<Record<ContactField, string>>;

/** Datos ya normalizados y listos para Supabase o WhatsApp. */
export interface ContactPayload {
  nombre_cliente: string;
  /** Formato E.164 simplificado, p. ej. `+584121234567`. */
  telefono_whatsapp: string;
  /** `null` cuando el usuario no deja correo (campo opcional). */
  email: string | null;
  categoria_servicio: ServiceCategory;
  descripcion_requerimiento: string;
}

export type ContactValidation =
  | { ok: true; data: ContactPayload }
  | { ok: false; errors: ContactFieldErrors };

export const EMPTY_CONTACT_FORM: ContactFormValues = {
  nombre_cliente: '',
  telefono_whatsapp: '',
  email: '',
  categoria_servicio: '',
  descripcion_requerimiento: '',
};

// eslint-disable-next-line no-control-regex -- se eliminan a propósito los caracteres de control
const CONTROL_CHARS = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;

/** Colapsa espacios sin tocar los saltos de línea del mensaje. */
export function normalizeWhitespace(value: string): string {
  return value.replace(/\r\n?/g, '\n').replace(/[ \t]+/g, ' ').replace(/\n{3,}/g, '\n\n').trim();
}

/**
 * Normaliza teléfonos venezolanos escritos en formato local:
 * `0412-1234567`, `4121234567` y `+58 412 1234567` producen `+584121234567`.
 * Los números de otros países se conservan tal como se escribieron.
 */
export function normalizePhone(value: string): string {
  const raw = value.trim();
  const digits = raw.replace(/\D/g, '');
  if (!digits) return '';

  if (digits.startsWith('58') && digits.length >= 11) return `+${digits}`;
  if (digits.startsWith('0') && digits.length === 11) return `+58${digits.slice(1)}`;
  if (digits.length === 10 && /^[24]/.test(digits)) return `+58${digits}`;
  return `+${digits}`;
}

export function phoneDigits(value: string): string {
  return value.replace(/\D/g, '');
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;

export function isValidEmail(value: string): boolean {
  const email = value.trim();
  return email.length > 0 && email.length <= CONTACT_LIMITS.email.maxLength && EMAIL_PATTERN.test(email);
}

/**
 * Valida y normaliza el formulario completo. Devuelve todos los errores a la
 * vez para que la interfaz pueda señalarlos por campo.
 */
export function validateContactForm(values: ContactFormValues): ContactValidation {
  const errors: ContactFieldErrors = {};

  const nombre = normalizeWhitespace(values.nombre_cliente);
  if (nombre.length === 0) {
    errors.nombre_cliente = 'Escribe tu nombre para saber cómo llamarte.';
  } else if (nombre.length < CONTACT_LIMITS.nombre.min) {
    errors.nombre_cliente = `Usa al menos ${CONTACT_LIMITS.nombre.min} caracteres.`;
  } else if (nombre.length > CONTACT_LIMITS.nombre.max) {
    errors.nombre_cliente = `Máximo ${CONTACT_LIMITS.nombre.max} caracteres.`;
  }

  const telefono = normalizePhone(values.telefono_whatsapp);
  const telDigits = phoneDigits(telefono);
  if (!telefono || telDigits.length === 0) {
    errors.telefono_whatsapp = 'Escribe un número de WhatsApp con código de país.';
  } else if (telDigits.length < CONTACT_LIMITS.telefono.minDigits) {
    errors.telefono_whatsapp = 'El número parece muy corto: revisa el código de área.';
  } else if (telDigits.length > CONTACT_LIMITS.telefono.maxDigits) {
    errors.telefono_whatsapp = 'El número parece muy largo: usa entre 7 y 15 dígitos.';
  } else if (values.telefono_whatsapp.trim().length > CONTACT_LIMITS.telefono.maxLength) {
    errors.telefono_whatsapp = 'El número tiene demasiados caracteres.';
  }

  const emailRaw = normalizeWhitespace(values.email);
  if (emailRaw.length > 0 && !isValidEmail(emailRaw)) {
    errors.email = 'Revisa el correo: ejemplo@dominio.com.';
  }

  const categoria = values.categoria_servicio.trim();
  if (!categoria) {
    errors.categoria_servicio = 'Selecciona el servicio que necesitas.';
  } else if (!isServiceCategory(categoria)) {
    errors.categoria_servicio = 'Selecciona una opción de la lista.';
  }

  const descripcion = normalizeWhitespace(values.descripcion_requerimiento);
  if (descripcion.length === 0) {
    errors.descripcion_requerimiento = 'Cuéntanos brevemente qué necesitas.';
  } else if (descripcion.length < CONTACT_LIMITS.descripcion.min) {
    errors.descripcion_requerimiento = `Escribe al menos ${CONTACT_LIMITS.descripcion.min} caracteres para entender tu caso.`;
  } else if (descripcion.length > CONTACT_LIMITS.descripcion.max) {
    errors.descripcion_requerimiento = `Máximo ${CONTACT_LIMITS.descripcion.max} caracteres.`;
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    data: {
      nombre_cliente: nombre,
      telefono_whatsapp: telefono,
      email: emailRaw.length > 0 ? emailRaw.toLowerCase() : null,
      categoria_servicio: categoria as ServiceCategory,
      descripcion_requerimiento: descripcion,
    },
  };
}

export function sanitizeInput(value: string): string {
  return normalizeWhitespace(value.replace(CONTROL_CHARS, ''));
}

/** Longitud del texto saneado, útil para el contador de caracteres. */
export function cleanedLength(value: string): number {
  return sanitizeInput(value).length;
}
