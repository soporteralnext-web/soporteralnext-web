import { SITE } from '@/lib/site';

const STAR_POSITIONS = [
  [20, 37], [26, 32], [33, 28], [41, 26],
  [49, 26], [57, 28], [64, 32], [70, 37],
];

export function VenezuelaFlag() {
  return (
    <svg aria-hidden="true" viewBox="0 0 90 60" className="h-3 w-[18px] shrink-0 rounded-[2px]">
      <path fill="#ffcc00" d="M0 0h90v20H0z" />
      <path fill="#003893" d="M0 20h90v20H0z" />
      <path fill="#ce1126" d="M0 40h90v20H0z" />
      <g fill="#fff">
        {STAR_POSITIONS.map(([x, y]) => (
          <path
            key={x}
            transform={`translate(${x} ${y})`}
            d="M0-3.5 1-1.1 3.5-1.1 1.5.5 2.2 3 0 1.5-2.2 3-1.5.5-3.5-1.1-1-1.1Z"
          />
        ))}
      </g>
    </svg>
  );
}

export function WhatsAppNumber() {
  const { display, isVenezuelan } = SITE.contact.whatsapp;

  return (
    <span className="inline-flex items-center gap-1.5 whitespace-nowrap align-baseline">
      {isVenezuelan && <VenezuelaFlag />}
      {display}
    </span>
  );
}
