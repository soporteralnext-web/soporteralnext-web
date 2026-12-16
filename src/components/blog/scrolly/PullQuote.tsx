'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { QuoteIcon } from '@/components/ui/icons';

interface PullQuoteProps {
  quote: string;
  author?: string;
  role?: string;
  float?: 'left' | 'right' | 'center';
  className?: string;
}

export function PullQuote({
  quote,
  author,
  role,
  float = 'center',
  className = '',
}: PullQuoteProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const floatClasses = {
    left: 'lg:-ml-20 lg:w-[calc(50%+10rem)]',
    right: 'lg:-mr-20 lg:w-[calc(50%+10rem)] lg:ml-auto',
    center: 'max-w-3xl mx-auto',
  };

  return (
    <motion.div
      ref={ref}
      className={`${floatClasses[float]} ${className}`}
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 30, scale: 0.95 }}
      transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      <blockquote className="relative">
        <div className="absolute -top-6 left-0 w-12 h-12 text-aqua-400/20" aria-hidden="true">
          <QuoteIcon className="size-full" />
        </div>
        <p className="relative font-display font-medium text-2xl sm:text-3xl lg:text-4xl leading-tight text-cloud">
          &ldquo;{quote}&rdquo;
        </p>
        {(author || role) && (
          <footer className="mt-6 flex items-center gap-4">
            <div className="w-1 h-12 bg-aqua-400/50 rounded-full" />
            <div>
              {author && <cite className="not-italic font-semibold text-mist">{author}</cite>}
              {role && (
                <p className="text-sm text-mist-strong mt-0.5">{role}</p>
              )}
            </div>
          </footer>
        )}
      </blockquote>
    </motion.div>
  );
}

interface SideNoteProps {
  children: React.ReactNode;
  side?: 'left' | 'right';
  className?: string;
}

export function SideNote({
  children,
  side = 'right',
  className = '',
}: SideNoteProps) {
  const sideClasses = {
    left: 'lg:-ml-24 lg:w-48 lg:pr-6 text-right',
    right: 'lg:-mr-24 lg:w-48 lg:pl-6 lg:ml-auto',
  };

  return (
    <aside className={`${sideClasses[side]} ${className}`} aria-label="Nota lateral">
      <div className="text-xs font-mono uppercase tracking-wider text-aqua-400/70 mb-1">
        Nota
      </div>
      <p className="text-sm text-mist/80 leading-relaxed border-l-2 border-aqua-400/30 pl-3">
        {children}
      </p>
    </aside>
  );
}