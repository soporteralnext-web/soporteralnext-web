'use client';

import { motion, useInView } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { XIcon, ChevronLeftIcon, ChevronRightIcon, ExpandIcon } from '@/components/ui/icons';

interface GalleryProps {
  images: string[];
  alts?: string[];
  className?: string;
  columns?: 1 | 2 | 3;
}

export function Gallery({
  images,
  alts,
  className = '',
  columns = 3,
}: GalleryProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const isOpen = openIndex !== null;

  useEffect(() => {
    if (!isOpen) return;
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    dialogRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      if (previousFocus instanceof HTMLElement) previousFocus.focus();
    };
  }, [isOpen]);

  if (images.length === 0) return null;

  const columnClasses = {
    1: 'grid-cols-1',
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (openIndex === null) return;
    if (e.key === 'Tab') {
      const buttons = dialogRef.current?.querySelectorAll<HTMLButtonElement>('button');
      const visible = buttons ? Array.from(buttons).filter((button) => button.getClientRects().length) : [];
      const first = visible[0];
      const last = visible[visible.length - 1];
      if (e.shiftKey && (document.activeElement === first || document.activeElement === dialogRef.current)) {
        e.preventDefault();
        last?.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first?.focus();
      }
    }
    if (e.key === 'Escape') setOpenIndex(null);
    if (e.key === 'ArrowLeft') setOpenIndex((i) => (i === null ? null : (i - 1 + images.length) % images.length));
    if (e.key === 'ArrowRight') setOpenIndex((i) => (i === null ? null : (i + 1) % images.length));
  };

  return (
    <>
      <motion.div
        ref={ref}
        className={`grid gap-4 ${columnClasses[columns]} ${className}`}
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.5, staggerChildren: 0.1 }}
      >
        {images.map((src, i) => (
          <motion.button
            type="button"
            aria-label={`Ampliar ${alts?.[i] || `imagen ${i + 1}`}`}
            key={src}
            className="group relative aspect-[4/3] rounded-xl overflow-hidden cursor-zoom-in bg-ink-850"
            whileHover={{ scale: 1.01 }}
            transition={{ duration: 0.2 }}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={() => setOpenIndex(i)}
          >
            <Image
              src={src}
              alt={alts?.[i] || `Imagen ${i + 1} de la galería`}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              placeholder="blur"
              blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=="
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
              <ExpandIcon className="size-6 text-aqua-300 mx-auto" aria-hidden="true" />
            </div>
          </motion.button>
        ))}
      </motion.div>

      {/* Lightbox Modal */}
      {openIndex !== null && (
        <motion.div
          ref={dialogRef}
          tabIndex={-1}
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink-950/95 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setOpenIndex(null)}
          onKeyDown={handleKeyDown}
          role="dialog"
          aria-modal="true"
          aria-label={`Imagen ${openIndex + 1} de ${images.length}`}
        >
          <button
            className="absolute top-6 right-6 z-10 p-2 rounded-full bg-ink-900/80 hover:bg-ink-800 text-mist transition-colors"
            onClick={(e) => { e.stopPropagation(); setOpenIndex(null); }}
            aria-label="Cerrar galería"
          >
            <XIcon className="size-6" />
          </button>

          <button
            className="absolute left-6 z-10 p-3 rounded-full bg-ink-900/80 hover:bg-ink-800 text-mist transition-colors hidden sm:flex"
            onClick={(e) => { e.stopPropagation(); setOpenIndex((i) => (i === null ? null : (i - 1 + images.length) % images.length)); }}
            aria-label="Imagen anterior"
          >
            <ChevronLeftIcon className="size-6" />
          </button>

          <motion.div
            key={openIndex}
            className="relative max-w-[90vw] max-h-[85vh]"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={images[openIndex]}
              alt={alts?.[openIndex] || `Imagen ${openIndex + 1} de ${images.length}`}
              width={1200}
              height={675}
              className="rounded-xl object-contain"
              priority
            />
            <div className="mt-4 text-center text-sm text-mist-strong">
              {openIndex + 1} / {images.length}
            </div>
          </motion.div>

          <button
            className="absolute right-6 z-10 p-3 rounded-full bg-ink-900/80 hover:bg-ink-800 text-mist transition-colors hidden sm:flex"
            onClick={(e) => { e.stopPropagation(); setOpenIndex((i) => (i === null ? null : (i + 1) % images.length)); }}
            aria-label="Imagen siguiente"
          >
            <ChevronRightIcon className="size-6" />
          </button>
        </motion.div>
      )}
    </>
  );
}
