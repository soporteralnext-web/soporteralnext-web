import { getServiceCategoryLabel, type ContactPayload } from '@/lib/contact-schema';
import { SITE } from '@/lib/site';

/** Límite prudente para que el enlace de WhatsApp no se trunque en ningún cliente. */
const MAX_MESSAGE_LENGTH = 1600;
const MAX_FIELD_LENGTH = 420;

/**
 * Sanea texto libre antes de insertarlo en un enlace:
 * elimina caracteres de control y de ancho cero, normaliza saltos de línea y
 * recorta la longitud. El resultado siempre pasa por `encodeURIComponent`.
 */
export function sanitizeWhatsAppText(value: string, maxLength = MAX_FIELD_LENGTH): string {
  return value
    // eslint-disable-next-line no-control-regex -- se eliminan a propósito los caracteres de control
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .replace(/[\u200B-\u200D\u2060\uFEFF]/g, '')
    .replace(/\r\n?/g, '\n')
    .replace(/[ \t]+/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
    .slice(0, maxLength)
    .trim();
}

export function buildWhatsAppMessage(payload: ContactPayload): string {
  const lines = [
    'Hola Ralnext, quiero solicitar una cotización.',
    '',
    `Nombre: ${sanitizeWhatsAppText(payload.nombre_cliente, 80)}`,
    `WhatsApp: ${sanitizeWhatsAppText(payload.telefono_whatsapp, 24)}`,
  ];

  if (payload.email) {
    lines.push(`Correo: ${sanitizeWhatsAppText(payload.email, 120)}`);
  }

  lines.push(
    `Servicio: ${sanitizeWhatsAppText(getServiceCategoryLabel(payload.categoria_servicio), 80)}`,
    '',
    'Detalle del requerimiento:',
    sanitizeWhatsAppText(payload.descripcion_requerimiento, MAX_FIELD_LENGTH),
    '',
    `Enviado desde ${SITE.url.replace(/^https?:\/\//, '')}`,
  );

  return lines.join('\n').slice(0, MAX_MESSAGE_LENGTH);
}

/** Construye `https://wa.me/<numero>?text=...`; sin número abre el selector de WhatsApp. */
export function buildWhatsAppUrl(message: string): string {
  const digits = SITE.contact.whatsapp.digits.replace(/\D/g, '');
  const base = digits ? `https://wa.me/${digits}` : 'https://wa.me/';
  return `${base}?text=${encodeURIComponent(message.slice(0, MAX_MESSAGE_LENGTH))}`;
}

export function buildWhatsAppUrlForPayload(payload: ContactPayload): string {
  return buildWhatsAppUrl(buildWhatsAppMessage(payload));
}
