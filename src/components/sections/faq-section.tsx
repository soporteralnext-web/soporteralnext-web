import { PlusIcon } from '@/components/ui/icons';
import { SectionHeading } from '@/components/ui/section-heading';
import type { FaqItem } from '@/lib/faqs';

interface FaqSectionProps {
  items: readonly FaqItem[];
  title?: React.ReactNode;
  description?: string;
  eyebrow?: string;
  id?: string;
  headingAction?: React.ReactNode;
}

export function FaqSection({
  items,
  title = (
    <>
      Preguntas <span className="text-gradient">frecuentes</span>
    </>
  ),
  description = 'Si tu duda no está aquí, escríbenos por WhatsApp y la resolvemos sin compromiso.',
  eyebrow = 'Dudas',
  id,
  headingAction,
}: FaqSectionProps) {
  return (
    <section id={id} className="border-b border-line/60 py-16 sm:py-20 lg:py-24">
      <div className="container-page">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <div className="min-w-0">
            <SectionHeading
              eyebrow={eyebrow}
              title={title}
              description={description}
              action={headingAction}
            />
          </div>

          <div className="min-w-0 border-t border-line/70">
            {items.map((item) => (
              <details key={item.question} className="group border-b border-line/70">
                <summary className="flex min-h-14 list-none cursor-pointer items-center justify-between gap-4 py-4 text-left text-[15px] font-medium text-cloud [&::-webkit-details-marker]:hidden">
                  <span className="min-w-0">{item.question}</span>
                  <span className="grid size-7 shrink-0 place-items-center rounded-full border border-line text-mist transition group-open:rotate-45 group-open:border-aqua-400/40 group-open:text-aqua-300">
                    <PlusIcon className="size-4" />
                  </span>
                </summary>
                <p className="max-w-2xl pb-5 pr-8 text-sm leading-relaxed text-mist">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
