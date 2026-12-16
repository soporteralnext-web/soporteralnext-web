'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

interface RevealTextProps {
  children: React.ReactNode;
  delay?: number;
  stagger?: number;
  className?: string;
  as?: 'p' | 'h2' | 'h3' | 'span' | 'div' | 'blockquote';
  once?: boolean;
  threshold?: number;
}

const tagMap: Record<string, React.ElementType> = {
  p: 'p',
  h2: 'h2',
  h3: 'h3',
  span: 'span',
  div: 'div',
  blockquote: 'blockquote',
};

export function RevealText({
  children,
  delay = 0,
  stagger = 0.05,
  className = '',
  as = 'p',
  once = true,
  threshold = 0.1,
}: RevealTextProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once, amount: threshold });

  const ChildTag = tagMap[as] || 'p';

  return (
    <motion.div
      ref={ref}
      className={className}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            delay,
            staggerChildren: stagger,
          },
        },
      }}
    >
      <ChildTag
        className="text-mist-strong leading-relaxed"
        style={{ willChange: 'opacity, transform' }}
      >
        {typeof children === 'string' ? (
          children.split(' ').map((word, i) => (
            <motion.span
              key={i}
              variants={{
                hidden: { opacity: 0, y: 10 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] },
                },
              }}
            >
              {word}{' '}
            </motion.span>
          ))
        ) : (
          <motion.span
            variants={{
              hidden: { opacity: 0, y: 10 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] },
              },
            }}
          >
            {children}
          </motion.span>
        )}
      </ChildTag>
    </motion.div>
  );
}

interface RevealLinesProps {
  lines: string[];
  delay?: number;
  stagger?: number;
  className?: string;
}

export function RevealLines({
  lines,
  delay = 0,
  stagger = 0.1,
  className = '',
}: RevealLinesProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <motion.div
      ref={ref}
      className={className}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      variants={{
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: { staggerChildren: stagger, delayChildren: delay },
        },
      }}
    >
      {lines.map((line, i) => (
        <motion.p
          key={i}
          className="text-mist-strong leading-relaxed"
          variants={{
            hidden: { opacity: 0, y: 15 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] },
            },
          }}
        >
          {line}
        </motion.p>
      ))}
    </motion.div>
  );
}