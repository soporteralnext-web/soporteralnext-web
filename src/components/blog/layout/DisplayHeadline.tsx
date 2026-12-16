'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

interface DisplayHeadlineProps {
  children: React.ReactNode;
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  weight?: 400 | 500 | 600 | 700 | 800;
  lineHeight?: 'tight' | 'snug' | 'normal';
  letterSpacing?: 'tight' | 'normal' | 'wide';
  color?: 'cloud' | 'aqua' | 'gradient';
  delay?: number;
  stagger?: boolean;
  as?: 'h1' | 'h2' | 'h3';
}

const sizeClasses = {
  sm: 'text-3xl sm:text-4xl lg:text-5xl',
  md: 'text-4xl sm:text-5xl lg:text-6xl xl:text-7xl',
  lg: 'text-3xl sm:text-5xl lg:text-6xl xl:text-7xl',
  xl: 'text-6xl sm:text-7xl lg:text-8xl xl:text-9xl',
  '2xl': 'text-4xl sm:text-5xl lg:text-6xl xl:text-7xl',
};

const weightClasses = {
  400: 'font-normal',
  500: 'font-medium',
  600: 'font-semibold',
  700: 'font-bold',
  800: 'font-extrabold',
};

const lineHeightClasses = {
  tight: 'leading-[1.02]',
  snug: 'leading-[1.05]',
  normal: 'leading-[1.1]',
};

const letterSpacingClasses = {
  tight: 'tracking-[-0.03em]',
  normal: 'tracking-[-0.01em]',
  wide: 'tracking-[0.02em]',
};

const colorClasses = {
  cloud: 'text-cloud',
  aqua: 'text-aqua-300',
  gradient: 'bg-gradient-to-r from-cloud via-aqua-300 to-cloud bg-clip-text text-transparent',
};

export function DisplayHeadline({
  children,
  className = '',
  size = 'lg',
  weight = 700,
  lineHeight = 'tight',
  letterSpacing = 'tight',
  color = 'cloud',
  delay = 0,
  stagger = false,
  as: Heading = 'h1',
}: DisplayHeadlineProps) {
  const ref = useRef<HTMLHeadingElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  const textChildren = typeof children === 'string' && stagger
    ? children.split(' ').map((word, i) => (
        <motion.span
          key={i}
          className="inline-block max-w-full [overflow-wrap:anywhere]"
          initial={{ opacity: 0, y: 0.5, filter: 'blur(4px)' }}
          animate={isInView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : { opacity: 0, y: 0.5, filter: 'blur(4px)' }}
          transition={{ delay: delay / 1000 + i * 0.05, duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          {word}{' '}
        </motion.span>
      ))
    : (
      <motion.span
        initial={{ opacity: 0, y: 20, filter: 'blur(4px)' }}
        animate={isInView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : { opacity: 0, y: 20, filter: 'blur(4px)' }}
        transition={{ delay: delay / 1000, duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        {children}
      </motion.span>
    );

  return (
    <Heading
      ref={ref}
      className={`
        font-display
        [overflow-wrap:anywhere]
        ${sizeClasses[size]}
        ${weightClasses[weight]}
        ${lineHeightClasses[lineHeight]}
        ${letterSpacingClasses[letterSpacing]}
        ${colorClasses[color]}
        ${className}
      `}
    >
      {textChildren}
    </Heading>
  );
}

interface SectionHeaderProps {
  eyebrow?: string;
  title: React.ReactNode;
  description?: string;
  className?: string;
  align?: 'left' | 'center';
  delay?: number;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  className = '',
  align = 'left',
  delay = 0,
}: SectionHeaderProps) {
  return (
    <div className={`max-w-3xl ${align === 'center' ? 'mx-auto' : ''} ${className}`}>
      {eyebrow && (
        <motion.p
          className="font-mono text-xs sm:text-sm uppercase tracking-[0.2em] text-aqua-400 mb-3"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: delay / 1000, duration: 0.5 }}
        >
          {eyebrow}
        </motion.p>
      )}
      <DisplayHeadline
        as="h2"
        size="lg"
        weight={700}
        lineHeight="tight"
        color="cloud"
        delay={delay + (eyebrow ? 100 : 0)}
        stagger={true}
      >
        {title}
      </DisplayHeadline>
      {description && (
        <motion.p
          className="mt-4 sm:mt-6 text-lg sm:text-xl leading-relaxed text-mist-strong"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: (delay + 200) / 1000, duration: 0.6 }}
        >
          {description}
        </motion.p>
      )}
    </div>
  );
}
