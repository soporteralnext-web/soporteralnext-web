'use client';

import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface AsymmetricGridProps {
  children: ReactNode;
  className?: string;
  gap?: string;
  columns?: 12;
}

export function AsymmetricGrid({
  children,
  className = '',
  gap = '1.5rem',
  columns = 12,
}: AsymmetricGridProps) {
  return (
    <motion.div
      className={`grid gap-[${gap}] ${className}`}
      style={{
        gridTemplateColumns: `repeat(${columns}, 1fr)`,
      }}
      initial="hidden"
      animate="visible"
      variants={{
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: { staggerChildren: 0.1 },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

interface GridItemProps {
  children: ReactNode;
  className?: string;
  colStart?: number;
  colEnd?: number;
  rowStart?: number;
  rowEnd?: number;
  colSpan?: number;
  rowSpan?: number;
  bleed?: 'none' | 'left' | 'right' | 'full';
}

export function GridItem({
  children,
  className = '',
  colStart,
  colEnd,
  rowStart,
  rowEnd,
  colSpan,
  rowSpan,
  bleed = 'none',
}: GridItemProps) {
  const bleedStyles: Record<string, React.CSSProperties> = {
    none: {},
    left: { marginLeft: 'calc(50% - 50vw)' },
    right: { marginRight: 'calc(50% - 50vw)' },
    full: { marginLeft: 'calc(50% - 50vw)', marginRight: 'calc(50% - 50vw)', width: '100vw' },
  };

  const gridStyle: React.CSSProperties = {
    ...bleedStyles[bleed],
    gridColumnStart: colStart,
    gridColumnEnd: colEnd,
    gridRowStart: rowStart,
    gridRowEnd: rowEnd,
    gridColumn: colSpan ? `span ${colSpan}` : undefined,
    gridRow: rowSpan ? `span ${rowSpan}` : undefined,
  };

  return (
    <div style={gridStyle} className={className}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {children}
      </motion.div>
    </div>
  );
}

/* Componentes de conveniencia para layouts comunes */

export function FeaturedItem({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <GridItem colSpan={8} rowSpan={2} bleed="right" className={className}>
      {children}
    </GridItem>
  );
}

export function StandardItem({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <GridItem colSpan={6} className={className}>{children}</GridItem>;
}

export function WideItem({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <GridItem colSpan={12} bleed="full" className={className}>{children}</GridItem>;
}

export function AsideItem({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <GridItem colSpan={4} colStart={9} className={className}>{children}</GridItem>;
}