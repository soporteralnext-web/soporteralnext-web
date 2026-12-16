'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import Image from 'next/image';

interface ParallaxImageProps {
  src: string;
  alt: string;
  speed?: number; // 0.1 - 1.0 (cuánto se mueve relativo al scroll)
  className?: string;
  priority?: boolean;
  fill?: boolean;
  width?: number;
  height?: number;
  sizes?: string;
}

export function ParallaxImage({
  src,
  alt,
  speed = 0.3,
  className = '',
  priority = false,
  fill = false,
  width,
  height,
  sizes = '(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 80vw',
}: ParallaxImageProps) {
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const yTransform = useTransform(
    scrollYProgress,
    [0, 1],
    [`${-100 * speed}%`, `${100 * speed}%`]
  );

  const opacityTransform = useTransform(scrollYProgress, [0, 0.1, 0.9, 1], [0, 1, 1, 0]);

  return (
    <motion.div
      ref={ref}
      className={`relative overflow-hidden ${className}`}
      style={{
        width: fill ? '100%' : width,
        height: fill ? '100%' : height,
        aspectRatio: width && height ? `${width}/${height}` : '16/10',
      }}
    >
      <motion.div
        style={{
          transform: yTransform,
          opacity: opacityTransform,
          willChange: 'transform, opacity',
          width: '100%',
          height: '100%',
        }}
      >
        <Image
          src={src}
          alt={alt}
          fill={fill}
          width={width}
          height={height}
          sizes={sizes}
          priority={priority}
          className="w-full h-full object-cover transition-opacity duration-300"
          placeholder="blur"
          blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=="
        />
      </motion.div>
    </motion.div>
  );
}

interface BleedImageProps {
  src: string;
  alt: string;
  bleed?: 'full' | 'wide' | 'none';
  className?: string;
  priority?: boolean;
  sizes?: string;
}

export function BleedImage({
  src,
  alt,
  bleed = 'wide',
  className = '',
  priority = false,
  sizes = '(max-width: 768px) 100vw, (max-width: 1200px) 95vw, 90vw',
}: BleedImageProps) {
  const bleedClasses = {
    full: 'bleed-full',
    wide: 'bleed-wide',
    none: '',
  };

  return (
    <figure className={`${bleedClasses[bleed]} ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        className="w-full h-full object-cover rounded-xl"
        placeholder="blur"
        blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=="
      />
    </figure>
  );
}