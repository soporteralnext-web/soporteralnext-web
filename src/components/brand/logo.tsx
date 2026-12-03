import Link from 'next/link';

import { cn } from '@/lib/utils';

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn(
        'group inline-flex min-w-0 items-center gap-2.5 rounded-xl py-1 pr-1 transition-opacity hover:opacity-90',
        className,
      )}
    >
      <img
        src="/brand/ralnext-mark-128.png"
        alt=""
        width={128}
        height={99}
        loading="eager"
        fetchPriority="high"
        decoding="async"
        className="h-9 w-auto shrink-0 sm:h-10"
      />
      <span className="flex min-w-0 flex-col leading-none">
        <span className="text-[17px] font-semibold tracking-tight text-cloud">ralnext</span>
        <span className="mt-1 truncate font-mono text-[9px] uppercase tracking-[0.2em] text-mist">
          software&lt;/&gt;leon
        </span>
      </span>
      <span className="sr-only">— ir al inicio</span>
    </Link>
  );
}
