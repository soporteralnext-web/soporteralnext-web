'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

import { Logo } from '@/components/brand/logo';
import { WhatsAppNumber } from '@/components/contact/whatsapp-number';
import { ButtonLink } from '@/components/ui/button';
import { ArrowRightIcon, CloseIcon, MenuIcon, WhatsAppIcon } from '@/components/ui/icons';
import { NAV_LINKS, SITE } from '@/lib/site';
import { cn, isActivePath } from '@/lib/utils';
import { buildWhatsAppUrl } from '@/lib/whatsapp';

const WHATSAPP_HREF = buildWhatsAppUrl(
  `Hola ${SITE.name}, quiero información sobre sus servicios.`,
);

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-ink-950/85 backdrop-blur-xl">
      <div className="container-page flex h-16 items-center justify-between gap-3 sm:h-[4.5rem]">
        <Logo />

        <nav aria-label="Navegación principal" className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => {
            const active = isActivePath(pathname, link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'rounded-full px-3.5 py-2 text-sm font-medium transition-colors',
                  active
                    ? 'bg-ink-850/90 text-cloud ring-1 ring-inset ring-line-strong'
                    : 'text-mist hover:bg-ink-900/70 hover:text-cloud',
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-1.5">
          <a
            href={WHATSAPP_HREF}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Escribir por WhatsApp al ${SITE.contact.whatsapp.display}`}
            className="hidden size-10 place-items-center rounded-full border border-line bg-ink-900/60 text-emerald-300 transition hover:border-emerald-400/40 hover:bg-emerald-400/10 lg:grid"
          >
            <WhatsAppIcon className="size-[18px]" />
          </a>
          <div className="hidden sm:block">
            <ButtonLink href="/contacto" size="sm">
              Solicitar cotización
            </ButtonLink>
          </div>
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="menu-movil"
            aria-label={open ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
            className="grid size-11 place-items-center rounded-xl border border-line bg-ink-900/70 text-cloud transition hover:bg-ink-850 md:hidden"
          >
            {open ? <CloseIcon className="size-5" /> : <MenuIcon className="size-5" />}
          </button>
        </div>
      </div>

      {open ? (
        <div id="menu-movil" className="border-t border-line/70 bg-ink-950/95 md:hidden">
          <nav aria-label="Navegación móvil" className="container-page py-4">
            <ul className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => {
                const active = isActivePath(pathname, link.href);
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={active ? 'page' : undefined}
                      className={cn(
                        'flex min-h-12 items-center justify-between gap-3 rounded-xl px-3 py-3 text-[15px] font-medium transition-colors',
                        active
                          ? 'bg-ink-850 text-cloud ring-1 ring-inset ring-line-strong'
                          : 'text-mist-strong hover:bg-ink-900',
                      )}
                    >
                      {link.label}
                      <ArrowRightIcon className="size-4 text-line-strong" />
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="mt-4 grid gap-2">
              <ButtonLink href="/contacto" size="md">
                Solicitar cotización
              </ButtonLink>
              <ButtonLink href={WHATSAPP_HREF} external variant="whatsapp" size="md">
                <WhatsAppIcon className="size-[18px]" />
                WhatsApp <WhatsAppNumber />
              </ButtonLink>
            </div>

            <p className="mt-4 px-1 text-xs text-mist">
              {SITE.location.locality}, {SITE.location.region} ·{' '}
              {SITE.location.countryName}
            </p>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
