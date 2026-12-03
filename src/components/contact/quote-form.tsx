'use client';

import type { CountryCode } from 'libphonenumber-js/min';
import Link from 'next/link';
import { useId, useRef, useState, type FormEvent } from 'react';

import { PhoneCountrySelect } from '@/components/contact/phone-country-select';
import { WhatsAppNumber } from '@/components/contact/whatsapp-number';
import { buttonClass } from '@/components/ui/button';
import {
  AlertIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
  CheckCircleIcon,
  SpinnerIcon,
  WhatsAppIcon,
} from '@/components/ui/icons';
import {
  CONTACT_LIMITS,
  DEFAULT_PHONE_COUNTRY,
  EMPTY_CONTACT_FORM,
  SERVICE_CATEGORY_OPTIONS,
  getServiceCategoryLabel,
  validateContactForm,
  type ContactField,
  type ContactFieldErrors,
  type ContactFormValues,
  type ContactPayload,
} from '@/lib/contact-schema';
import { submitContactRequest } from '@/lib/supabase';
import { cn } from '@/lib/utils';
import { buildWhatsAppUrlForPayload } from '@/lib/whatsapp';

type FormStatus = 'idle' | 'submitting' | 'success' | 'fallback' | 'error';

const FIELD_ORDER: ContactField[] = [
  'nombre_cliente',
  'telefono_whatsapp',
  'email',
  'categoria_servicio',
  'descripcion_requerimiento',
];

const INPUT_BASE =
  'block w-full min-w-0 rounded-xl border bg-ink-950/70 px-3.5 py-3 text-[15px] text-cloud outline-none transition placeholder:text-mist/50 focus:border-aqua-400/70 focus:ring-2 focus:ring-aqua-400/20';
const INPUT_NORMAL = 'border-line hover:border-line-strong';
const INPUT_INVALID = 'border-rose-400/70 focus:border-rose-400 focus:ring-rose-400/20';

export function QuoteForm() {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const fieldId = (field: ContactField) => `${uid}-${field}`;
  const errorId = (field: ContactField) => `${uid}-${field}-error`;

  const [values, setValues] = useState<ContactFormValues>(EMPTY_CONTACT_FORM);
  const [phoneCountry, setPhoneCountry] = useState<CountryCode>(DEFAULT_PHONE_COUNTRY);
  const [errors, setErrors] = useState<ContactFieldErrors>({});
  const [status, setStatus] = useState<FormStatus>('idle');
  const [feedback, setFeedback] = useState<string | null>(null);
  const [payload, setPayload] = useState<ContactPayload | null>(null);
  const [alreadyRegistered, setAlreadyRegistered] = useState(false);
  const [honeypot, setHoneypot] = useState('');
  const submittingRef = useRef(false);

  const isSubmitting = status === 'submitting';
  const whatsappHref = payload ? buildWhatsAppUrlForPayload(payload) : null;

  function updateField(field: ContactField, value: string) {
    setValues((previous) => ({ ...previous, [field]: value }));

    setErrors((previous) => {
      if (!previous[field]) return previous;
      const next = { ...previous };
      delete next[field];
      return next;
    });

    // Si estaba en error, al corregir volvemos a estado neutro sin borrar datos.
    if (status === 'error' || status === 'fallback') {
      setStatus('idle');
      setFeedback(null);
    }
  }

  function focusFirstError(fieldErrors: ContactFieldErrors) {
    const first = FIELD_ORDER.find((field) => fieldErrors[field]);
    if (!first) return;
    requestAnimationFrame(() => {
      document.getElementById(fieldId(first))?.focus();
    });
  }

  function resetForm() {
    setValues(EMPTY_CONTACT_FORM);
    setPhoneCountry(DEFAULT_PHONE_COUNTRY);
    setErrors({});
    setStatus('idle');
    setFeedback(null);
    setPayload(null);
    setAlreadyRegistered(false);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (submittingRef.current) return;

    // Honeypot: los bots completan el campo oculto. No se envía nada.
    if (honeypot.trim().length > 0) {
      setStatus('success');
      setAlreadyRegistered(false);
      setPayload(null);
      return;
    }

    const validation = validateContactForm(values, phoneCountry);
    if (!validation.ok) {
      setErrors(validation.errors);
      setStatus('idle');
      setFeedback(null);
      focusFirstError(validation.errors);
      return;
    }

    submittingRef.current = true;
    setPayload(validation.data);
    setErrors({});
    setFeedback(null);
    setStatus('submitting');

    const result = await submitContactRequest(validation.data);

    submittingRef.current = false;

    if (result.ok) {
      setAlreadyRegistered(true);
      setStatus('success');
      return;
    }

    setFeedback(result.message);
    setStatus(result.reason === 'not-configured' ? 'fallback' : 'error');
  }

  if (status === 'success') {
    return (
      <div className="surface-card min-w-0 rounded-2xl p-6 sm:p-8">
        <div role="status" aria-live="polite" className="flex flex-col gap-4">
          <span className="grid size-12 place-items-center rounded-2xl border border-emerald-400/30 bg-emerald-400/10 text-emerald-300">
            <CheckCircleIcon className="size-6" />
          </span>
          <div>
            <h2 className="text-xl font-semibold text-cloud">Solicitud recibida</h2>
            <p className="mt-2 text-sm leading-relaxed text-mist">
              {payload
                ? `Gracias, ${payload.nombre_cliente}. ${
                    alreadyRegistered
                      ? 'Registramos tu solicitud'
                      : 'Preparamos tu solicitud'
                  } para ${getServiceCategoryLabel(payload.categoria_servicio)}.`
                : 'Gracias por escribirnos.'}
            </p>
            {payload ? (
              <p className="mt-1.5 text-sm leading-relaxed text-mist">
                Te contactaremos por WhatsApp al{' '}
                <span className="font-medium text-cloud">{payload.telefono_whatsapp}</span> en
                horario de atención.
              </p>
            ) : null}
          </div>

          {whatsappHref ? (
            <div className="rounded-xl border border-line bg-ink-950/60 p-4">
              <p className="text-xs leading-relaxed text-mist">
                ¿Quieres adelantar la conversación? Abre WhatsApp con el resumen de tu solicitud
                ya escrito.
              </p>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClass('whatsapp', 'sm', 'mt-3')}
              >
                <WhatsAppIcon className="size-[18px]" />
                Enviar resumen por WhatsApp
              </a>
            </div>
          ) : null}

          <button
            type="button"
            onClick={resetForm}
            className={buttonClass('secondary', 'sm', 'self-start')}
          >
            Enviar otra solicitud
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-busy={isSubmitting}
      className="surface-card relative min-w-0 overflow-hidden rounded-2xl p-5 sm:p-7"
    >
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-aqua-400/60 to-transparent"
      />

      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="eyebrow">Cotización</p>
          <h2 className="mt-2 text-xl font-semibold tracking-tight text-cloud">
            Cuéntanos qué necesitas
          </h2>
          <p className="mt-1.5 text-sm text-mist">
            Completa los datos y te respondemos por WhatsApp.
          </p>
        </div>
        <span className="hidden size-11 shrink-0 place-items-center rounded-xl border border-line bg-ink-950/60 text-aqua-300 sm:grid">
          <WhatsAppIcon className="size-5" />
        </span>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="min-w-0 sm:col-span-2">
          <label htmlFor={fieldId('nombre_cliente')} className="block text-[13px] font-medium text-cloud">
            Nombre completo <span className="text-aqua-300">*</span>
          </label>
          <input
            id={fieldId('nombre_cliente')}
            name="nombre_cliente"
            type="text"
            autoComplete="name"
            required
            maxLength={CONTACT_LIMITS.nombre.max}
            value={values.nombre_cliente}
            onChange={(event) => updateField('nombre_cliente', event.target.value)}
            aria-invalid={Boolean(errors.nombre_cliente)}
            aria-describedby={errors.nombre_cliente ? errorId('nombre_cliente') : undefined}
            placeholder="Ej. María Rodríguez"
            className={cn(INPUT_BASE, errors.nombre_cliente ? INPUT_INVALID : INPUT_NORMAL, 'mt-1.5')}
          />
          {errors.nombre_cliente ? (
            <p id={errorId('nombre_cliente')} role="alert" className="mt-1.5 text-xs text-rose-300">
              {errors.nombre_cliente}
            </p>
          ) : null}
        </div>

        <div className="min-w-0">
          <label htmlFor={fieldId('telefono_whatsapp')} className="block text-[13px] font-medium text-cloud">
            WhatsApp <span className="text-aqua-300">*</span>
          </label>
          <div className="mt-1.5 flex gap-2">
            <PhoneCountrySelect
              country={phoneCountry}
              onChange={(country) => {
                setPhoneCountry(country);
                updateField('telefono_whatsapp', values.telefono_whatsapp);
              }}
            />
            <input
              id={fieldId('telefono_whatsapp')}
              name="telefono_whatsapp"
              type="tel"
              inputMode="tel"
              autoComplete="tel-national"
              required
              maxLength={CONTACT_LIMITS.telefono.maxLength}
              value={values.telefono_whatsapp}
              onChange={(event) => updateField('telefono_whatsapp', event.target.value)}
              aria-invalid={Boolean(errors.telefono_whatsapp)}
              aria-describedby={
                errors.telefono_whatsapp ? errorId('telefono_whatsapp') : undefined
              }
              placeholder={phoneCountry === DEFAULT_PHONE_COUNTRY ? '0412-1234567' : 'Número nacional'}
              className={cn(INPUT_BASE, errors.telefono_whatsapp ? INPUT_INVALID : INPUT_NORMAL)}
            />
          </div>
          {errors.telefono_whatsapp ? (
            <p
              id={errorId('telefono_whatsapp')}
              role="alert"
              className="mt-1.5 text-xs text-rose-300"
            >
              {errors.telefono_whatsapp}
            </p>
          ) : null}
        </div>

        <div className="min-w-0">
          <label htmlFor={fieldId('email')} className="block text-[13px] font-medium text-cloud">
            Correo <span className="text-xs font-normal text-mist">(opcional)</span>
          </label>
          <input
            id={fieldId('email')}
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            maxLength={CONTACT_LIMITS.email.maxLength}
            value={values.email}
            onChange={(event) => updateField('email', event.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? errorId('email') : undefined}
            placeholder="tu@correo.com"
            className={cn(INPUT_BASE, errors.email ? INPUT_INVALID : INPUT_NORMAL, 'mt-1.5')}
          />
          {errors.email ? (
            <p id={errorId('email')} role="alert" className="mt-1.5 text-xs text-rose-300">
              {errors.email}
            </p>
          ) : null}
        </div>

        <div className="min-w-0 sm:col-span-2">
          <label htmlFor={fieldId('categoria_servicio')} className="block text-[13px] font-medium text-cloud">
            Servicio <span className="text-aqua-300">*</span>
          </label>
          <select
            id={fieldId('categoria_servicio')}
            name="categoria_servicio"
            required
            value={values.categoria_servicio}
            onChange={(event) => updateField('categoria_servicio', event.target.value)}
            aria-invalid={Boolean(errors.categoria_servicio)}
            aria-describedby={
              errors.categoria_servicio ? errorId('categoria_servicio') : undefined
            }
            className={cn(
              INPUT_BASE,
              errors.categoria_servicio ? INPUT_INVALID : INPUT_NORMAL,
              'mt-1.5 appearance-none bg-[length:14px] bg-[right_1rem_center] bg-no-repeat pr-10',
              values.categoria_servicio === '' && 'text-mist/70',
            )}
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%239db0cf' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")",
            }}
          >
            <option value="" disabled>
              Selecciona un servicio
            </option>
            {SERVICE_CATEGORY_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          {errors.categoria_servicio ? (
            <p
              id={errorId('categoria_servicio')}
              role="alert"
              className="mt-1.5 text-xs text-rose-300"
            >
              {errors.categoria_servicio}
            </p>
          ) : null}
        </div>

        <div className="min-w-0 sm:col-span-2">
          <div className="flex items-baseline justify-between gap-3">
            <label
              htmlFor={fieldId('descripcion_requerimiento')}
              className="block text-[13px] font-medium text-cloud"
            >
              ¿Qué necesitas? <span className="text-aqua-300">*</span>
            </label>
            <span className="shrink-0 font-mono text-[10px] text-mist" aria-hidden="true">
              {values.descripcion_requerimiento.length}/{CONTACT_LIMITS.descripcion.max}
            </span>
          </div>
          <textarea
            id={fieldId('descripcion_requerimiento')}
            name="descripcion_requerimiento"
            required
            rows={5}
            maxLength={CONTACT_LIMITS.descripcion.max}
            value={values.descripcion_requerimiento}
            onChange={(event) => updateField('descripcion_requerimiento', event.target.value)}
            aria-invalid={Boolean(errors.descripcion_requerimiento)}
            aria-describedby={
              errors.descripcion_requerimiento
                ? errorId('descripcion_requerimiento')
                : undefined
            }
            placeholder="Ej. Necesito un sistema para controlar inventario y ventas, y cámaras para el local."
            className={cn(
              INPUT_BASE,
              errors.descripcion_requerimiento ? INPUT_INVALID : INPUT_NORMAL,
              'mt-1.5 resize-y',
            )}
          />
          {errors.descripcion_requerimiento ? (
            <p
              id={errorId('descripcion_requerimiento')}
              role="alert"
              className="mt-1.5 text-xs text-rose-300"
            >
              {errors.descripcion_requerimiento}
            </p>
          ) : null}
        </div>
      </div>

      {/* Honeypot anti-spam: invisible para personas, ignorado si llega con datos. */}
      <div aria-hidden="true" className="pointer-events-none absolute -left-[9999px] top-auto h-px w-px overflow-hidden">
        <label htmlFor={`${uid}-website`}>No completar este campo</label>
        <input
          id={`${uid}-website`}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(event) => setHoneypot(event.target.value)}
        />
      </div>

      {status === 'error' || status === 'fallback' ? (
        <div
          role="alert"
          className="mt-5 rounded-xl border border-amber-400/30 bg-amber-400/[0.07] p-4"
        >
          <div className="flex gap-2.5">
            <AlertIcon className="mt-0.5 size-5 shrink-0 text-amber-300" />
            <div className="min-w-0">
              <p className="text-sm font-medium text-amber-200">
                {status === 'fallback'
                  ? 'El registro automático no está disponible'
                  : 'No pudimos registrar la solicitud'}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-mist-strong">{feedback}</p>
              {whatsappHref ? (
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonClass('whatsapp', 'sm', 'mt-3')}
                >
                  <WhatsAppIcon className="size-[18px]" />
                  Enviar por WhatsApp
                  <ArrowUpRightIcon className="size-4" />
                </a>
              ) : null}
              <p className="mt-2 text-[11px] text-mist">
                Tus datos siguen en el formulario: puedes reintentar sin volver a escribirlos.
              </p>
            </div>
          </div>
        </div>
      ) : null}

      <div className="mt-5">
        <button
          type="submit"
          disabled={isSubmitting}
          className={buttonClass('primary', 'lg', 'w-full')}
        >
          {isSubmitting ? (
            <>
              <SpinnerIcon className="size-4" />
              Enviando…
            </>
          ) : (
            <>
              Enviar solicitud
              <ArrowRightIcon className="size-4" />
            </>
          )}
        </button>
        <p className="mt-3 text-center text-[11px] leading-relaxed text-mist">
          Al enviar aceptas nuestra{' '}
          <Link href="/privacidad" className="text-mist-strong underline underline-offset-2 hover:text-aqua-300">
            política de privacidad
          </Link>
          . Si el registro falla, podrás enviar el resumen por WhatsApp sin perder tus datos.
        </p>
        <p className="mt-2 text-center text-[11px] text-mist">
          ¿Prefieres WhatsApp?{' '}
          <span className="whitespace-nowrap text-mist-strong">
            <WhatsAppNumber />
          </span>
        </p>
      </div>
    </form>
  );
}
