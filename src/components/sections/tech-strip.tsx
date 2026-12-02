import Image from 'next/image';
import { CameraIcon, WifiIcon, ZapIcon } from '@/components/ui/icons';

const TECHNOLOGY_LOGOS = [
  { name: 'Next.js', logo: 'nextjs' },
  { name: 'React', logo: 'react' },
  { name: 'TypeScript', logo: 'typescript' },
  { name: 'Python', logo: 'python' },
  { name: 'Node.js', logo: 'nodejs' },
  { name: 'PostgreSQL', logo: 'postgresql' },
  { name: 'Supabase', logo: 'supabase' },
  { name: 'Cloudflare', logo: 'cloudflare' },
];

const SERVICE_ICONS = [
  { name: 'Redes LAN / WiFi', Icon: WifiIcon, color: 'text-sky-300' },
  { name: 'CCTV IP', Icon: CameraIcon, color: 'text-teal-300' },
  { name: 'Automatización', Icon: ZapIcon, color: 'text-amber-300' },
];

const badgeClassName =
  'inline-flex min-h-8 items-center gap-1.5 whitespace-nowrap rounded-full border border-line/80 bg-ink-900/60 px-2.5 py-1 text-[11px] font-medium text-mist-strong';

export function TechStrip() {
  return (
    <section aria-label="Tecnologías y plataformas" className="border-b border-line/60 bg-ink-925/60">
      <div className="container-page flex flex-col gap-3 py-6 sm:flex-row sm:items-center sm:gap-6">
        <p className="shrink-0 font-mono text-[10px] uppercase tracking-[0.22em] text-mist">
          Construimos con
        </p>
        <ul className="flex flex-wrap gap-2">
          {TECHNOLOGY_LOGOS.map(({ name, logo }) => (
            <li key={name} className={badgeClassName}>
              <Image
                src={`/tech/${logo}.svg`}
                alt=""
                width={16}
                height={16}
                className={`size-4 shrink-0 object-contain${logo === 'nextjs' ? ' rounded-full bg-white' : ''}`}
              />
              {name}
            </li>
          ))}
          {SERVICE_ICONS.map(({ name, Icon, color }) => (
            <li key={name} className={badgeClassName}>
              <Icon className={`size-4 shrink-0 ${color}`} />
              {name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
