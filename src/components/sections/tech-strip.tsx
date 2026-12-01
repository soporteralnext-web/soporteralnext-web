const TECHNOLOGIES = [
  'Next.js',
  'React',
  'TypeScript',
  'Node.js',
  'PostgreSQL',
  'Supabase',
  'Cloudflare',
  'Redes LAN / WiFi',
  'CCTV IP',
  'Automatización',
] as const;

export function TechStrip() {
  return (
    <section aria-label="Tecnologías y plataformas" className="border-b border-line/60 bg-ink-925/60">
      <div className="container-page flex flex-col gap-3 py-6 sm:flex-row sm:items-center sm:gap-6">
        <p className="shrink-0 font-mono text-[10px] uppercase tracking-[0.22em] text-mist">
          Construimos con
        </p>
        <ul className="flex flex-wrap gap-2">
          {TECHNOLOGIES.map((technology) => (
            <li
              key={technology}
              className="rounded-full border border-line/80 bg-ink-900/60 px-3 py-1 text-[11px] font-medium text-mist-strong"
            >
              {technology}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
