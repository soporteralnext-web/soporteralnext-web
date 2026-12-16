'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { QuoteIcon, StarIcon } from '@/components/ui/icons';
import Image from 'next/image';
import type { Testimonial } from '@/lib/blog-types';

interface TestimonialCardProps {
  data: Testimonial;
  className?: string;
  variant?: 'default' | 'featured';
}

export function TestimonialCard({
  data,
  className = '',
  variant = 'default',
}: TestimonialCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  if (variant === 'featured') {
    return (
      <motion.div
        ref={ref}
        className={`relative rounded-3xl bg-gradient-to-br from-ink-900/60 to-ink-850/60 border border-aqua-400/20 p-8 sm:p-12 ${className}`}
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
        transition={{ duration: 0.7 }}
      >
        <div className="absolute top-6 right-6 text-aqua-400/20" aria-hidden="true">
          <QuoteIcon className="size-16" />
        </div>
        <div className="relative z-10 flex flex-col sm:flex-row gap-8 items-start sm:items-center">
          {data.avatar && (
            <div className="shrink-0 size-20 sm:size-24 rounded-full overflow-hidden border-2 border-aqua-400/30">
              <Image
                src={data.avatar}
                alt={data.author}
                fill
                className="object-cover"
                sizes="96px"
              />
            </div>
          )}
          <div className="flex-1 min-w-0">
            <p className="font-display font-medium text-2xl sm:text-3xl leading-tight text-cloud">
              &ldquo;{data.quote}&rdquo;
            </p>
            <div className="mt-6 flex items-center gap-4">
              <div className="flex gap-0.5" aria-label="5 estrellas">
                {[...Array(5)].map((_, i) => (
                  <StarIcon key={i} className="size-5 text-amber-400" />
                ))}
              </div>
              <div>
                <p className="font-semibold text-mist">{data.author}</p>
                {data.role && <p className="text-sm text-mist-strong">{data.role}</p>}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      ref={ref}
      className={`relative rounded-2xl bg-ink-900/60 border border-line p-6 sm:p-8 ${className}`}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.6 }}
    >
      <QuoteIcon className="size-8 text-aqua-400/30 mb-4" aria-hidden="true" />
      <p className="text-lg sm:text-xl leading-relaxed text-cloud mb-6">
        &ldquo;{data.quote}&rdquo;
      </p>
      <div className="flex items-center gap-3">
        {data.avatar && (
          <div className="shrink-0 size-10 rounded-full overflow-hidden border border-line">
            <Image
              src={data.avatar}
              alt={data.author}
              fill
              className="object-cover"
              sizes="40px"
            />
          </div>
        )}
        <div>
          <p className="font-medium text-mist">{data.author}</p>
          {data.role && <p className="text-xs text-mist-strong">{data.role}</p>}
        </div>
      </div>
    </motion.div>
  );
}