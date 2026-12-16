'use client';

import { motion } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import Image from 'next/image';
import type { ProcessStep } from '@/lib/blog-types';

interface StepperProps {
  steps: ProcessStep[];
  className?: string;
  vertical?: boolean;
}

export function Stepper({
  steps,
  className = '',
  vertical = true,
}: StepperProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  // Track scroll position for vertical mode
  useEffect(() => {
    if (!vertical || !containerRef.current) return;

    const handleScroll = () => {
      const container = containerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const progress = Math.max(0, Math.min(1, (viewportHeight - rect.top) / (rect.height - viewportHeight)));
      const stepProgress = 1 / steps.length;
      const index = Math.min(Math.floor(progress / stepProgress), steps.length - 1);
      setActiveIndex(Math.max(0, index));
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial check
    return () => window.removeEventListener('scroll', handleScroll);
  }, [vertical, steps.length]);

  if (vertical) {
    return (
      <div ref={containerRef} className={`relative lg:grid lg:grid-cols-2 lg:gap-10 ${className}`}>
        {/* Imagen fija a la izquierda */}
        <div className="hidden lg:block lg:sticky lg:top-24 lg:h-[70vh] lg:self-start overflow-hidden rounded-2xl">
          {steps.map((step, i) => (
            <motion.div
              key={step.title}
              className="absolute inset-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: activeIndex === i ? 1 : 0 }}
              transition={{ duration: 0.5, ease: 'easeInOut' }}
            >
              {step.image && (
                <Image
                  src={step.image}
                  alt={step.imageAlt || step.title}
                  fill
                  priority={i === 0}
                  className="w-full h-full object-cover"
                  sizes="50vw"
                  placeholder="blur"
                  blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=="
                />
              )}
            </motion.div>
          ))}
        </div>

        {/* Contenido scrollable a la derecha */}
        <div className="relative z-10 min-w-0 lg:pr-6">
          <div className="space-y-20 lg:space-y-24 pb-20 lg:pb-32">
            {steps.map((step, i) => (
              <motion.div
                key={step.title}
                className="min-h-[100vh] flex flex-col justify-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <motion.span
                    className="flex size-10 shrink-0 items-center justify-center rounded-full border border-aqua-400/30 bg-aqua-400/10 font-mono text-lg text-aqua-300"
                    initial={{ scale: 0, rotate: -90 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ delay: 0.2, type: 'spring', stiffness: 200, damping: 20 }}
                  >
                    {String(i + 1).padStart(2, '0')}
                  </motion.span>
                  <h3 className="font-display font-semibold text-2xl sm:text-3xl text-cloud">
                    {step.title}
                  </h3>
                </div>
                <div className="text-lg leading-relaxed text-mist-strong max-w-xl">
                  {step.copy.split('\n\n').map((paragraph, pIndex) => (
                    <motion.p
                      key={pIndex}
                      className="mt-4"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 + pIndex * 0.1 }}
                    >
                      {paragraph}
                    </motion.p>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Indicador de progreso lateral */}
        <motion.div className="hidden lg:block absolute right-0 top-1/2 -translate-y-1/2 z-20">
          <div className="flex flex-col items-end gap-4">
            {steps.map((_, i) => (
              <motion.div
                key={i}
                className="w-2 h-2 rounded-full transition-all duration-300"
                animate={{
                  backgroundColor: activeIndex >= i ? '#00d4aa' : '#1e2a3a',
                  borderColor: activeIndex === i ? '#00d4aa' : 'transparent',
                  scale: activeIndex === i ? 1.5 : 1,
                  boxShadow: activeIndex === i ? '0 0 20px #00d4aa' : 'none',
                }}
              />
            ))}
          </div>
        </motion.div>
      </div>
    );
  }

  // Versión horizontal (para móviles)
  return (
    <div ref={containerRef} className={className}>
      <div className="overflow-x-auto pb-4 snap-x snap-mandatory flex gap-6" role="region" aria-label="Pasos del proceso">
        {steps.map((step, i) => (
          <motion.div
            key={step.title}
            className="flex-shrink-0 snap-start w-[300px] sm:w-[350px] lg:w-[400px]"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
          >
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-ink-850 mb-4">
              {step.image && (
                <Image
                  src={step.image}
                  alt={step.imageAlt || step.title}
                  fill
                  className="object-cover"
                  sizes="350px"
                  placeholder="blur"
                  blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=="
                />
              )}
            </div>
            <div className="flex items-start gap-3">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-aqua-400/30 bg-aqua-400/10 font-mono text-sm text-aqua-300">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div>
                <h4 className="font-semibold text-lg text-cloud">{step.title}</h4>
                <p className="mt-2 text-sm text-mist leading-relaxed">{step.copy}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
