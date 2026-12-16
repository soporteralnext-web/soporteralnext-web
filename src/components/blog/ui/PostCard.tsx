'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { formatPostDate, BLOG_SERVICE_META } from '@/lib/blog.client';
import type { BlogPostMeta } from '@/lib/blog-types';
import { ArrowRightIcon } from '@/components/ui/icons';

interface PostCardProps {
  post: BlogPostMeta;
  variant?: 'default' | 'featured' | 'compact';
  className?: string;
  layoutId?: string;
}

export function PostCard({
  post,
  variant = 'default',
  className = '',
  layoutId,
}: PostCardProps) {
  const serviceMeta = BLOG_SERVICE_META[post.service];

  const variants = {
    default: {
      container: 'group relative flex flex-col overflow-hidden rounded-2xl border border-line bg-ink-900/60 transition-all duration-500 hover:border-aqua-400/30 hover:bg-ink-850/60',
      imageWrapper: 'relative aspect-[16/10] overflow-hidden',
      content: 'flex flex-1 flex-col p-6',
    },
    featured: {
      container: 'group relative flex flex-col overflow-hidden rounded-3xl border border-line bg-ink-900/60 transition-all duration-500 hover:border-aqua-400/30 hover:bg-ink-850/60',
      imageWrapper: 'relative aspect-[16/9] overflow-hidden',
      content: 'flex flex-1 flex-col p-8',
    },
    compact: {
      container: 'group relative flex min-w-0 flex-col overflow-hidden rounded-xl border border-line bg-ink-900/60 transition-all duration-500 hover:border-aqua-400/30 hover:bg-ink-850/60',
      imageWrapper: 'relative aspect-[16/10] w-full overflow-hidden',
      content: 'flex min-w-0 flex-1 flex-col p-4',
    },
  };

  const v = variants[variant];

  return (
    <motion.article
      layoutId={layoutId}
      className={`${v.container} ${className}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5 }}
    >
      <Link
        href={`/blog/${post.slug}`}
        className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua-400 focus-visible:ring-offset-2 focus-visible:ring-offset-ink-950"
        aria-label={`Leer caso de estudio: ${post.title}`}
      >
        <div className={v.imageWrapper}>
          <Image
            src={post.cover}
            alt={post.coverAlt}
            fill
            priority={variant === 'featured'}
            sizes={variant === 'featured' ? '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw' : '(max-width: 768px) 100vw, 50vw'}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            placeholder="blur"
            blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=="
          />
          <div className="absolute left-3 top-3 flex gap-2">
            <span className={`rounded-full border px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider ${serviceMeta.color === 'aqua' ? 'border-aqua-400/30 bg-aqua-400/10 text-aqua-300' : serviceMeta.color === 'amber' ? 'border-amber-400/30 bg-amber-400/10 text-amber-300' : 'border-rose-400/30 bg-rose-400/10 text-rose-300'}`}>
              {serviceMeta.shortName}
            </span>
            {post.featured && (
              <span className="rounded-full border border-amber-400/30 bg-amber-400/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-amber-300">
                Destacado
              </span>
            )}
          </div>
        </div>

        <div className={v.content}>
          <div className="flex items-center gap-3 text-xs font-mono text-mist mb-3">
            <time dateTime={post.date}>{formatPostDate(post.date)}</time>
            <span aria-hidden="true">·</span>
            <span>{post.readingTime}</span>
          </div>

          <h3 className={`font-display font-semibold leading-snug tracking-tight text-cloud group-hover:text-aqua-300 transition-colors ${variant === 'featured' ? 'text-2xl sm:text-3xl' : variant === 'compact' ? 'text-lg' : 'text-xl'}`}>
            {post.title}
          </h3>

          {post.client && (
            <p className="mt-2 text-sm text-mist-strong font-medium">{post.client}</p>
          )}

          <p className={`mt-3 leading-relaxed text-mist ${variant === 'compact' ? 'text-sm line-clamp-2' : 'text-base line-clamp-3'}`}>
            {post.summary}
          </p>

          <div className="mt-auto flex items-center justify-between pt-4 border-t border-line/50">
            <div className="flex flex-wrap gap-1.5">
              {post.tags.slice(0, 3).map((tag) => (
                <span key={tag} className="rounded-md border border-line bg-ink-950/50 px-2 py-0.5 font-mono text-[10px] text-mist">
                  {tag}
                </span>
              ))}
              {post.tags.length > 3 && (
                <span className="rounded-md border border-line bg-ink-950/50 px-2 py-0.5 font-mono text-[10px] text-mist/60">
                  +{post.tags.length - 3}
                </span>
              )}
            </div>
            <span className="inline-flex items-center gap-1.5 text-sm font-medium text-aqua-300 group-hover:gap-3 transition-all">
              Leer caso
              <ArrowRightIcon className="size-4" aria-hidden="true" />
            </span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}

interface PostCardGridProps {
  posts: BlogPostMeta[];
  className?: string;
  columns?: 1 | 2 | 3;
  variant?: 'default' | 'featured' | 'compact';
}

export function PostCardGrid({
  posts,
  className = '',
  columns = 3,
  variant = 'default',
}: PostCardGridProps) {
  const columnClasses = {
    1: 'grid-cols-1',
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
  };

  return (
    <motion.div
      className={`grid gap-6 ${columnClasses[columns]} ${className}`}
      initial="hidden"
      animate="visible"
      variants={{
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
      }}
    >
      {posts.map((post) => (
        <PostCard key={post.slug} post={post} variant={variant} layoutId={`post-${post.slug}`} />
      ))}
    </motion.div>
  );
}
