import Link from 'next/link';

import { cn } from '@/lib/utils';

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label="Ralnext, ir al inicio"
      className={cn(
        'group inline-flex min-w-0 items-center gap-2.5 rounded-xl py-1 pr-1 transition-opacity hover:opacity-90',
        className,
      )}
    >
      <span className="relative grid size-10 shrink-0 place-items-center overflow-hidden rounded-xl border border-aqua-400/25 bg-gradient-to-br from-aqua-400/15 via-ink-900 to-azure-500/20">
        <span
          aria-hidden="true"
          className="font-mono text-[13px] font-bold tracking-tighter text-aqua-300"
        >
          &lt;/&gt;
        </span>
      </span>
      <span className="flex min-w-0 flex-col leading-none">
        <span className="text-[17px] font-semibold tracking-tight text-cloud">ralnext</span>
        <span className="mt-1 truncate font-mono text-[9px] uppercase tracking-[0.2em] text-mist">
          software&lt;/&gt;leon
        </span>
      </span>
    </Link>
  );
}
