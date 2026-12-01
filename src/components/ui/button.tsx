import Link from 'next/link';

import { cn } from '@/lib/utils';

export type ButtonVariant = 'primary' | 'secondary' | 'whatsapp' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

const BASE =
  'inline-flex items-center justify-center gap-2 rounded-full font-semibold transition duration-200 disabled:cursor-not-allowed disabled:opacity-60';

const VARIANTS: Record<ButtonVariant, string> = {
  primary:
    'bg-gradient-to-r from-aqua-400 to-azure-500 text-ink-950 shadow-lg shadow-aqua-500/20 hover:from-aqua-300 hover:to-azure-400',
  secondary:
    'border border-line-strong bg-ink-900/70 text-cloud hover:border-aqua-400/45 hover:bg-ink-850',
  whatsapp:
    'border border-emerald-400/30 bg-emerald-400/10 text-emerald-200 hover:border-emerald-400/50 hover:bg-emerald-400/15',
  ghost: 'text-mist hover:bg-ink-900/70 hover:text-cloud',
};

const SIZES: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-[13px]',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-6 py-3 text-[15px]',
};

export function buttonClass(
  variant: ButtonVariant = 'primary',
  size: ButtonSize = 'md',
  className?: string,
): string {
  return cn(BASE, VARIANTS[variant], SIZES[size], className);
}

interface ButtonLinkProps {
  href: string;
  children: React.ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  /** Fuerza una etiqueta accesible distinta al texto visible. */
  ariaLabel?: string;
  external?: boolean;
  prefetch?: boolean;
}

export function ButtonLink({
  href,
  children,
  variant = 'primary',
  size = 'md',
  className,
  ariaLabel,
  external = false,
  prefetch,
}: ButtonLinkProps) {
  const classes = buttonClass(variant, size, className);

  if (external || href.startsWith('http') || href.startsWith('mailto:')) {
    return (
      <a
        href={href}
        className={classes}
        aria-label={ariaLabel}
        {...(external || href.startsWith('http')
          ? { target: '_blank', rel: 'noopener noreferrer' }
          : {})}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} aria-label={ariaLabel} prefetch={prefetch}>
      {children}
    </Link>
  );
}
