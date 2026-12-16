'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

interface ScrollSectionProps {
  id: string;
  children: React.ReactNode;
  background?: string;
  className?: string;
  height?: number; // viewport multiples (1 = 100vh)
}

export function ScrollSection({
  id,
  children,
  background,
  className = '',
  height = 1.5,
}: ScrollSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const yTransform = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const opacityTransform = useTransform(scrollYProgress, [0, 0.1, 0.9, 1], [0, 1, 1, 0]);

  return (
    <motion.div
      ref={containerRef}
      id={id}
      className={`relative overflow-hidden ${className}`}
      style={{ height: `${height * 100}vh`, minHeight: '100vh' }}
    >
      {background && (
        <motion.div
          className="absolute inset-0 -z-10"
          style={{
            backgroundImage: `url(${background})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundAttachment: 'fixed',
            willChange: 'transform',
          }}
          aria-hidden="true"
        >
          <motion.div
            style={{
              transform: yTransform,
              opacity: opacityTransform,
              filter: 'brightness(0.4)',
              width: '100%',
              height: '100%',
            }}
          />
        </motion.div>
      )}

      <div
        ref={contentRef}
        className="relative z-10 flex flex-col justify-center min-h-full"
        style={{ paddingTop: '10vh', paddingBottom: '10vh' }}
      >
        <div className="container-page">{children}</div>
      </div>
    </motion.div>
  );
}

interface PinSectionProps {
  id: string;
  children: React.ReactNode;
  background?: string;
  className?: string;
  pinHeight?: number; // viewport multiples for pin duration
}

export function PinSection({
  id,
  children,
  background,
  className = '',
  pinHeight = 2,
}: PinSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const yTransform = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);
  const scaleTransform = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  return (
    <motion.div
      ref={containerRef}
      id={id}
      className={`relative ${className}`}
      style={{ height: `${pinHeight * 100}vh`, minHeight: '100vh' }}
    >
      {background && (
        <motion.div
          className="absolute inset-0 -z-10"
          style={{
            backgroundImage: `url(${background})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundAttachment: 'fixed',
            willChange: 'transform',
            filter: 'brightness(0.35)',
            y: yTransform,
            scale: scaleTransform,
          }}
          transition={{ type: 'spring', stiffness: 100, damping: 30 }}
          aria-hidden="true"
        />
      )}

      <div className="relative z-10 flex flex-col justify-center min-h-full">
        <div className="container-page">{children}</div>
      </div>
    </motion.div>
  );
}