'use client';

import { motion } from 'framer-motion';
import { CalendarIcon, ClockIcon, UserIcon } from '@/components/ui/icons';
import { BLOG_SERVICE_META, formatPostDate } from '@/lib/blog.client';
import type { BlogPostMeta, BlogPostFrontmatter } from '@/lib/blog-types';

interface PostMetaProps {
  post: BlogPostMeta | BlogPostFrontmatter;
  className?: string;
  showAuthor?: boolean;
  showTags?: boolean;
  showReadingTime?: boolean;
  showDate?: boolean;
  compact?: boolean;
}

export function PostMeta({
  post,
  className = '',
  showAuthor = true,
  showTags = true,
  showReadingTime = true,
  showDate = true,
  compact = false,
}: PostMetaProps) {
  const serviceMeta = BLOG_SERVICE_META[post.service];

  const items = [
    showDate && (
      <motion.span
        key="date"
        className="flex items-center gap-1.5 font-mono text-xs text-mist"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <CalendarIcon className="size-3.5" aria-hidden="true" />
        <time dateTime={post.date}>{formatPostDate(post.date)}</time>
      </motion.span>
    ),
    showReadingTime && (
      <motion.span
        key="reading"
        className="flex items-center gap-1.5 font-mono text-xs text-mist"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
      >
        <ClockIcon className="size-3.5" aria-hidden="true" />
        <span>{post.readingTime}</span>
      </motion.span>
    ),
    showAuthor && post.author && (
      <motion.span
        key="author"
        className="flex items-center gap-1.5 font-mono text-xs text-mist"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <UserIcon className="size-3.5" aria-hidden="true" />
        <span>{post.author}</span>
      </motion.span>
    ),
  ].filter(Boolean);

  return (
    <div className={`flex flex-wrap items-center gap-4 ${compact ? 'gap-2 text-xs' : 'gap-4'} ${className}`}>
      <motion.span
        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-xs uppercase tracking-wider border ${
          serviceMeta.color === 'aqua' ? 'border-aqua-400/30 bg-aqua-400/10 text-aqua-300' :
          serviceMeta.color === 'amber' ? 'border-amber-400/30 bg-amber-400/10 text-amber-300' :
          'border-rose-400/30 bg-rose-400/10 text-rose-300'
        }`}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.05, type: 'spring', stiffness: 300, damping: 25 }}
      >
        {serviceMeta.icon === 'code' && <span className="text-[10px]">&#123;</span>}
        {serviceMeta.icon === 'server' && <span className="text-[10px]">███</span>}
        {serviceMeta.icon === 'camera' && <span className="text-[10px]">⬟</span>}
        <span>{serviceMeta.shortName}</span>
      </motion.span>

      <div className="flex flex-wrap items-center gap-3">
        {items}
      </div>

      {showTags && post.tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mt-2" aria-label="Etiquetas">
          {post.tags.map((tag) => (
            <motion.span
              key={tag}
              className="rounded-md border border-line bg-ink-950/50 px-2 py-0.5 font-mono text-[10px] text-mist hover:text-aqua-300 hover:border-aqua-400/30 transition-colors"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
            >
              {tag}
            </motion.span>
          ))}
        </div>
      )}
    </div>
  );
}

interface ShareButtonsProps {
  url: string;
  title: string;
  className?: string;
}

export function ShareButtons({ url, title, className = '' }: ShareButtonsProps) {
  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);

  const shareLinks = [
    { href: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`, label: 'Compartir en X', icon: 'twitter' },
    { href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`, label: 'Compartir en LinkedIn', icon: 'linkedin' },
    { href: `https://wa.me/?text=${encodedTitle}%20${encodedUrl}`, label: 'Compartir por WhatsApp', icon: 'whatsapp' },
    { href: `mailto:?subject=${encodedTitle}&body=${encodedUrl}`, label: 'Enviar por email', icon: 'email' },
  ];

  return (
    <div className={`flex items-center gap-2 ${className}`} role="group" aria-label="Compartir artículo">
      {shareLinks.map((link) => (
        <a
          key={link.icon}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          className="p-2 rounded-lg bg-ink-900/50 border border-line hover:border-aqua-400/30 hover:bg-ink-800/50 text-mist hover:text-aqua-300 transition-colors"
          aria-label={link.label}
        >
          <span className="sr-only">{link.label}</span>
          {link.icon === 'twitter' && <svg className="size-5" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 9.724h-3.304l-7.124-8.177-8.29 9.537h-3.308l7.227-8.26L1.218 2.25h3.308l7.124 8.177 8.29-9.537z"/></svg>}
          {link.icon === 'linkedin' && <svg className="size-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>}
          {link.icon === 'whatsapp' && <svg className="size-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.471.099-.173.05-.372-.025-.52-.075-.149-.669-1.611-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.372-.01-.57-.01-.198 0-.42.01-.643.078-.223.068-.482.176-.745.33-.527.324-1.017 1.028-1.077 2.127-.047.843-.24 1.708-.452 2.47-.208.764-.52 1.681-.793 2.476-.273.81-.556 1.584-.792 2.275-.237.69-.395 1.33-.424 1.499-.03.173-.123.198-.27.149-.173-.05-.446-.2-.72-.472-.366-.367-.646-.84-1.03-1.163-.384-.323-.768-.52-1.195-.614-.446-.099-.902-.124-1.364-.124-.373 0-.746.025-1.118.124-.372.099-.744.297-1.066.569-.33.272-.586.717-.75 1.164-.174.471-.24 1.005-.174 1.49.067.47.297 1.067.592 1.64.294.574 1.048 2.253 2.08 3.398.888 1.03 1.842 2.045 2.213 2.537.372.491.717 1.177 1.077 2.08.36.903.735 1.886 1.257 2.78.524.89 1.106 1.808 1.81 2.56.705.75 1.586 1.323 2.466 1.323.472 0 .944-.05 1.416-.15.472-.1 1.123-.472 1.64-.94.518-.468.917-1.093 1.174-1.522.257-.428.33-.892.305-1.272-.024-.372-.226-.744-.52-.94-.297-.199-.917-.792-1.733-1.38-.816-.588-1.573-1.165-2.19-1.6-.617-.435-1.193-.892-1.732-1.37-.54-.478-1.032-.957-1.484-1.412-.452-.455-.856-.93-1.206-1.45-.35-.52-.61-1.094-.87-1.678-.26-.584-.407-1.218-.448-1.382-.043-.173-.272-.372-.51-.446-.239-.074-.51-.074-.788-.074-.277 0-.55.05-.788.1-.493.1-.987.347-1.48.823-.493.477-.885 1.11-1.173 1.836-.288.725-.42 1.463-.42 2.207 0 .768.174 1.516.492 2.253.33.75.977 1.78 1.87 2.62.893.84 2.04 1.513 3.042 1.513.977 0 1.978-.672 2.707-2.017.73-1.345.87-2.81.87-4.114 0-.249-.025-.5-.074-.724-.05-.223-.148-.446-.297-.644z"/></svg>}
          {link.icon === 'email' && <svg className="size-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>}
        </a>
      ))}
    </div>
  );
}