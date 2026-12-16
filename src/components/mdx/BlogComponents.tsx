import { ScrollSection, PinSection } from '@/components/blog/scrolly/ScrollSection';
import { RevealText, RevealLines } from '@/components/blog/scrolly/RevealText';
import { ParallaxImage, BleedImage } from '@/components/blog/scrolly/ParallaxImage';
import { MetricCounter, MetricsGrid } from '@/components/blog/scrolly/MetricCounter';
import { Stepper } from '@/components/blog/scrolly/Stepper';
import { PullQuote, SideNote } from '@/components/blog/scrolly/PullQuote';
import { TestimonialCard } from '@/components/blog/scrolly/TestimonialCard';
import { Gallery } from '@/components/blog/scrolly/Gallery';
import { DisplayHeadline, SectionHeader } from '@/components/blog/layout/DisplayHeadline';
import { AsymmetricGrid, GridItem, FeaturedItem, StandardItem, WideItem, AsideItem } from '@/components/blog/layout/AsymmetricGrid';

/** Componentes disponibles para usar en MDX */
export const blogComponents = {
  table: (props: React.TableHTMLAttributes<HTMLTableElement>) => (
    <div className="my-6 max-w-full overflow-x-auto"><table className="w-full text-left text-sm text-mist-strong" {...props} /></div>
  ),
  th: (props: React.ThHTMLAttributes<HTMLTableCellElement>) => (
    <th className="border-b border-line px-3 py-3 text-cloud" {...props} />
  ),
  td: (props: React.TdHTMLAttributes<HTMLTableCellElement>) => (
    <td className="border-b border-line/50 px-3 py-3" {...props} />
  ),
  // Scrollytelling
  ScrollSection,
  PinSection,
  RevealText,
  RevealLines,
  ParallaxImage,
  BleedImage,
  MetricCounter,
  MetricsGrid,
  Stepper,
  PullQuote,
  SideNote,
  TestimonialCard,
  Gallery,

  // Layout
  DisplayHeadline,
  SectionHeader,
  AsymmetricGrid,
  GridItem,
  FeaturedItem,
  StandardItem,
  WideItem,
  AsideItem,

  // HTML elements with enhanced defaults
  h1: ({ children, ...props }: Omit<React.HTMLAttributes<HTMLHeadingElement>, 'color'>) => (
    <DisplayHeadline as="h2" size="xl" weight={700} color="cloud" {...props}>{children}</DisplayHeadline>
  ),
  h2: ({ children, ...props }: Omit<React.HTMLAttributes<HTMLHeadingElement>, 'color'>) => (
    <DisplayHeadline as="h2" size="lg" weight={600} color="cloud" {...props}>{children}</DisplayHeadline>
  ),
  h3: ({ children, ...props }: Omit<React.HTMLAttributes<HTMLHeadingElement>, 'color'>) => (
    <DisplayHeadline as="h3" size="md" weight={600} color="cloud" {...props}>{children}</DisplayHeadline>
  ),
  p: ({ children, ...props }: React.HTMLAttributes<HTMLParagraphElement>) => (
    <RevealText as="p" {...props}>{children}</RevealText>
  ),
  blockquote: ({ children, ...props }: React.QuoteHTMLAttributes<HTMLQuoteElement>) => (
    <blockquote className="my-8 border-l-2 border-aqua-400 pl-6 italic text-mist-strong" {...props}>{children}</blockquote>
  ),
  img: ({ src, alt, ...props }: React.ImgHTMLAttributes<HTMLImageElement>) => (
    src ? <BleedImage src={String(src)} alt={alt || ''} bleed="wide" {...props} /> : null
  ),
  ul: (props: React.HTMLAttributes<HTMLUListElement>) => (
    <ul className="space-y-2 list-disc list-inside text-mist-strong" {...props} />
  ),
  ol: (props: React.HTMLAttributes<HTMLOListElement>) => (
    <ol className="space-y-2 list-decimal list-inside text-mist-strong" {...props} />
  ),
  li: (props: React.HTMLAttributes<HTMLLIElement>) => (
    <li className="leading-relaxed" {...props} />
  ),
  a: (props: React.AnchorHTMLAttributes<HTMLAnchorElement>) => (
    <a className="text-aqua-300 hover:text-aqua-200 underline underline-offset-2 transition-colors" {...props} />
  ),
  strong: (props: React.HTMLAttributes<HTMLElement>) => (
    <strong className="text-cloud font-semibold" {...props} />
  ),
  em: (props: React.HTMLAttributes<HTMLElement>) => (
    <em className="italic text-mist-strong" {...props} />
  ),
  code: (props: React.HTMLAttributes<HTMLElement>) => (
    <code className="font-mono text-sm bg-ink-900/50 px-1.5 py-0.5 rounded text-aqua-300" {...props} />
  ),
  pre: (props: React.HTMLAttributes<HTMLPreElement>) => (
    <pre className="bg-ink-950 border border-line rounded-xl p-4 overflow-x-auto text-sm" {...props} />
  ),
  hr: () => (
    <hr className="border-line/30 my-12" />
  ),
};

/** Tipo para los componentes MDX */
export type BlogMDXComponents = typeof blogComponents;
