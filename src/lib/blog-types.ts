/** Servicios disponibles para categorizar posts */
export const BLOG_SERVICE_SLUGS = [
  'desarrollo-software',
  'soporte-ti',
  'seguridad-electronica',
] as const;

export type BlogServiceSlug = (typeof BLOG_SERVICE_SLUGS)[number];

/** Tipos de sección narrativa para scrollytelling */
export type SectionType = 'challenge' | 'process' | 'results';

/** Paso individual en sección de proceso */
export interface ProcessStep {
  title: string;
  image?: string;
  imageAlt?: string;
  copy: string;
}

/** Métrica de resultado con animación de contador */
export interface ResultMetric {
  label: string;
  value: string;
  prefix?: string;
  suffix?: string;
}

/** Testimonio del cliente */
export interface Testimonial {
  quote: string;
  author: string;
  role?: string;
  avatar?: string;
}

/** Sección narrativa completa */
export interface NarrativeSection {
  id: string;
  type: SectionType;
  headline: string;
  background?: string;
  backgroundAlt?: string;
  copy?: string;
  steps?: ProcessStep[];
  metrics?: ResultMetric[];
  testimonial?: Testimonial;
  gallery?: string[];
  galleryAlt?: string[];
}

/** Frontmatter del post MDX */
export interface BlogPostFrontmatter {
  slug: string;
  title: string;
  date: string; // ISO 8601
  service: BlogServiceSlug;
  cover: string;
  coverAlt: string;
  summary: string;
  client?: string;
  tags: string[];
  sections: NarrativeSection[];
  author?: string;
  featured?: boolean;
  readingTime: string; // calculado en build
}

/** Post completo con contenido compilado */
export interface BlogPost extends BlogPostFrontmatter {
  content: string; // MDX serializado
  wordCount: number;
}

/** Metadatos ligeros para listados */
export interface BlogPostMeta {
  slug: string;
  title: string;
  date: string;
  service: BlogServiceSlug;
  cover: string;
  coverAlt: string;
  summary: string;
  client?: string;
  tags: string[];
  author?: string;
  featured?: boolean;
  readingTime: string;
}

/** Props para componentes de scrollytelling */
export interface ScrollSectionProps {
  id: string;
  children: React.ReactNode;
  background?: string;
  backgroundAlt?: string;
  className?: string;
}

export interface RevealTextProps {
  children: React.ReactNode;
  delay?: number;
  stagger?: number;
  className?: string;
  as?: 'p' | 'h2' | 'h3' | 'span' | 'div';
}

export interface ParallaxImageProps {
  src: string;
  alt: string;
  speed?: number; // 0.1 - 1.0
  offset?: number;
  className?: string;
  priority?: boolean;
  fill?: boolean;
}

export interface MetricCounterProps {
  value: string;
  label: string;
  prefix?: string;
  suffix?: string;
  duration?: number;
  className?: string;
}

export interface StepperProps {
  steps: ProcessStep[];
  className?: string;
}

export interface PullQuoteProps {
  quote: string;
  author?: string;
  role?: string;
  float?: 'left' | 'right' | 'center';
  className?: string;
}

export interface TestimonialCardProps {
  data: Testimonial;
  className?: string;
}

export interface GalleryProps {
  images: string[];
  alts?: string[];
  className?: string;
}

/** Configuración de paginación */
export const BLOG_POSTS_PER_PAGE = 12;

/** Servicios con metadatos para UI */
export const BLOG_SERVICE_META: Record<BlogServiceSlug, {
  name: string;
  shortName: string;
  color: string;
  icon: 'code' | 'server' | 'camera';
}> = {
  'desarrollo-software': {
    name: 'Desarrollo de Software',
    shortName: 'Software',
    color: 'aqua',
    icon: 'code',
  },
  'soporte-ti': {
    name: 'Soporte TI',
    shortName: 'Soporte',
    color: 'amber',
    icon: 'server',
  },
  'seguridad-electronica': {
    name: 'Seguridad Electrónica',
    shortName: 'CCTV',
    color: 'rose',
    icon: 'camera',
  },
};