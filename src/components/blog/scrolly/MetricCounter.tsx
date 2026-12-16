'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';

interface MetricCounterProps {
  value: string;
  label: string;
  prefix?: string;
  suffix?: string;
  duration?: number;
  className?: string;
  delay?: number;
}

export function MetricCounter({
  value,
  label,
  prefix = '',
  suffix = '',
  duration = 2000,
  className = '',
  delay = 0,
}: MetricCounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);

  // Extraer número del valor (ej: "92%" -> 92, "2h" -> 2, "15" -> 15)
  const match = value.match(/^(\d+(?:\.\d+)?)([%a-zA-Z ]*)$/);
  const numericValue = match ? Number(match[1]) : null;
  const unit = match?.[2] ?? '';

  useEffect(() => {
    if (numericValue !== null && isInView && !hasAnimated) {
      setHasAnimated(true);
      const startTime = Date.now() + delay;

      const animate = () => {
        const elapsed = Date.now() - startTime;
        if (elapsed < 0) {
          requestAnimationFrame(animate);
          return;
        }

        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
        const current = Math.floor(numericValue * eased);
        setCount(current);

        if (progress < 1) {
          requestAnimationFrame(animate);
        } else {
          setCount(numericValue);
        }
      };

      requestAnimationFrame(animate);
    }
  }, [isInView, hasAnimated, delay, duration, numericValue]);

  return (
    <motion.div
      ref={ref}
      className={`flex min-w-0 flex-col items-center gap-2 ${className}`}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.6, delay: delay / 1000 }}
    >
      <div className="max-w-full text-center [overflow-wrap:anywhere] font-display font-bold tabular-nums text-3xl sm:text-4xl lg:text-5xl text-cloud">
        <span className="text-aqua-300">{prefix}</span>
        {numericValue === null ? value : count.toLocaleString('es-VE')}
        <span className="text-aqua-300">{suffix}{unit}</span>
      </div>
      <div className="text-center text-sm sm:text-base text-mist leading-snug max-w-xs">
        {label}
      </div>
    </motion.div>
  );
}

interface MetricsGridProps {
  metrics: Array<{
    label: string;
    value: string;
    prefix?: string;
    suffix?: string;
  }>;
  className?: string;
  columns?: 2 | 3 | 4;
}

export function MetricsGrid({
  metrics,
  className = '',
  columns = 3,
}: MetricsGridProps) {
  const columnClasses = {
    2: 'grid-cols-2',
    3: 'grid-cols-2 md:grid-cols-3',
    4: 'grid-cols-2 md:grid-cols-4',
  };

  return (
    <div className={`grid gap-6 sm:gap-8 ${columnClasses[columns]} ${className}`}>
      {metrics.map((metric, i) => (
        <MetricCounter
          key={`${metric.label}-${i}`}
          {...metric}
          delay={i * 150}
        />
      ))}
    </div>
  );
}
