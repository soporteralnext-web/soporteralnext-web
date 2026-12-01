import Link from 'next/link';

export interface Crumb {
  name: string;
  path: string;
}

interface PageHeaderProps {
  eyebrow: string;
  title: React.ReactNode;
  description: string;
  breadcrumbs?: readonly Crumb[];
}

export function PageHeader({ eyebrow, title, description, breadcrumbs }: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden border-b border-line/60">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid opacity-50 [mask-image:radial-gradient(75%_80%_at_30%_0%,black,transparent)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-radial-fade"
      />

      <div className="container-page relative py-12 sm:py-16">
        {breadcrumbs && breadcrumbs.length > 0 ? (
          <nav aria-label="Ruta de navegación">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs text-mist">
              {breadcrumbs.map((crumb, index) => {
                const isLast = index === breadcrumbs.length - 1;
                return (
                  <li key={crumb.path} className="flex items-center gap-1.5">
                    {index > 0 ? (
                      <span aria-hidden="true" className="text-line-strong">
                        /
                      </span>
                    ) : null}
                    {isLast ? (
                      <span aria-current="page" className="text-mist-strong">
                        {crumb.name}
                      </span>
                    ) : (
                      <Link href={crumb.path} className="transition hover:text-aqua-300">
                        {crumb.name}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ol>
          </nav>
        ) : null}

        <p className="eyebrow mt-6">{eyebrow}</p>
        <h1 className="mt-3 max-w-3xl text-[2rem] font-semibold leading-[1.1] tracking-tight text-cloud text-balance sm:text-[2.75rem]">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-mist">{description}</p>
      </div>
    </section>
  );
}
