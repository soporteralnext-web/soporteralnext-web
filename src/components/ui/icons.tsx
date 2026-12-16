import type { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement>;

const strokeDefaults = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.7,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  viewBox: '0 0 24 24',
  'aria-hidden': true,
};

export function ArrowRightIcon({ className = 'size-5', ...props }: IconProps) {
  return (
    <svg {...strokeDefaults} className={className} {...props}>
      <path d="M4.5 12h15M13 5.5l6.5 6.5-6.5 6.5" />
    </svg>
  );
}

export function ArrowUpRightIcon({ className = 'size-5', ...props }: IconProps) {
  return (
    <svg {...strokeDefaults} className={className} {...props}>
      <path d="M7 17 17 7M8.5 7H17v8.5" />
    </svg>
  );
}

export function CheckIcon({ className = 'size-5', ...props }: IconProps) {
  return (
    <svg {...strokeDefaults} strokeWidth={2} className={className} {...props}>
      <path d="m5 12.5 4.5 4.5L19 7" />
    </svg>
  );
}

export function CheckCircleIcon({ className = 'size-5', ...props }: IconProps) {
  return (
    <svg {...strokeDefaults} className={className} {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="m8 12 2.8 2.8L16.5 9" />
    </svg>
  );
}

export function CodeIcon({ className = 'size-5', ...props }: IconProps) {
  return (
    <svg {...strokeDefaults} className={className} {...props}>
      <path d="m8.5 8-4 4 4 4M15.5 8l4 4-4 4M13.3 5.2l-2.6 13.6" />
    </svg>
  );
}

export function ServerIcon({ className = 'size-5', ...props }: IconProps) {
  return (
    <svg {...strokeDefaults} className={className} {...props}>
      <rect x="3" y="4" width="18" height="7" rx="2" />
      <rect x="3" y="13" width="18" height="7" rx="2" />
      <path d="M7 7.5h.01M7 16.5h.01" />
    </svg>
  );
}

export function WifiIcon({ className = 'size-5', ...props }: IconProps) {
  return (
    <svg {...strokeDefaults} className={className} {...props}>
      <path d="M2.5 8.5a15 15 0 0 1 19 0M5.5 12a10 10 0 0 1 13 0M9 15.5a4.5 4.5 0 0 1 6 0" />
      <circle cx="12" cy="19" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function CameraIcon({ className = 'size-5', ...props }: IconProps) {
  return (
    <svg {...strokeDefaults} className={className} {...props}>
      <path d="M3.5 8.5h2.8L7.5 6h6l1.2 2.5h5.8a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H3.5a1 1 0 0 1-1-1v-8a1 1 0 0 1 1-1Z" />
      <circle cx="10.5" cy="13.5" r="3.2" />
      <path d="M18 10.5h.01" />
    </svg>
  );
}

export function MapPinIcon({ className = 'size-5', ...props }: IconProps) {
  return (
    <svg {...strokeDefaults} className={className} {...props}>
      <path d="M12 21s7-5.4 7-11a7 7 0 1 0-14 0c0 5.6 7 11 7 11Z" />
      <circle cx="12" cy="10" r="2.6" />
    </svg>
  );
}

export function MailIcon({ className = 'size-5', ...props }: IconProps) {
  return (
    <svg {...strokeDefaults} className={className} {...props}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3.5 7 8.5 6 8.5-6" />
    </svg>
  );
}

export function ClockIcon({ className = 'size-5', ...props }: IconProps) {
  return (
    <svg {...strokeDefaults} className={className} {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7.5V12l3 2" />
    </svg>
  );
}

export function ShieldCheckIcon({ className = 'size-5', ...props }: IconProps) {
  return (
    <svg {...strokeDefaults} className={className} {...props}>
      <path d="M12 3 5 6v5.5c0 4.4 3 8 7 9.5 4-1.5 7-5.1 7-9.5V6l-7-3Z" />
      <path d="m9 12 2.2 2.2L15.5 10" />
    </svg>
  );
}

export function ZapIcon({ className = 'size-5', ...props }: IconProps) {
  return (
    <svg {...strokeDefaults} className={className} {...props}>
      <path d="M13 3 5 13.5h5.5L11 21l8-10.5h-5.5L13 3Z" />
    </svg>
  );
}

export function MessageIcon({ className = 'size-5', ...props }: IconProps) {
  return (
    <svg {...strokeDefaults} className={className} {...props}>
      <path d="M20.5 11.5a8 8 0 0 1-8.5 8 9 9 0 0 1-3.4-.7L4 20.5l1.7-4.4a8 8 0 0 1-.9-3.6 8 8 0 0 1 8-8 8 8 0 0 1 7.7 7Z" />
    </svg>
  );
}

export function MenuIcon({ className = 'size-5', ...props }: IconProps) {
  return (
    <svg {...strokeDefaults} strokeWidth={1.9} className={className} {...props}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

export function CloseIcon({ className = 'size-5', ...props }: IconProps) {
  return (
    <svg {...strokeDefaults} strokeWidth={1.9} className={className} {...props}>
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}

export function PlusIcon({ className = 'size-5', ...props }: IconProps) {
  return (
    <svg {...strokeDefaults} strokeWidth={1.9} className={className} {...props}>
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

export function AlertIcon({ className = 'size-5', ...props }: IconProps) {
  return (
    <svg {...strokeDefaults} className={className} {...props}>
      <path d="M12 4 2.8 20h18.4L12 4Z" />
      <path d="M12 10v4M12 17.2h.01" />
    </svg>
  );
}

export function SpinnerIcon({ className = 'size-5', ...props }: IconProps) {
  return (
    <svg {...strokeDefaults} className={`animate-spin ${className}`} {...props}>
      <path d="M12 3a9 9 0 1 0 9 9" />
    </svg>
  );
}

export function CalendarIcon({ className = 'size-5', ...props }: IconProps) {
  return (
    <svg {...strokeDefaults} className={className} {...props}>
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  );
}

export function TagIcon({ className = 'size-5', ...props }: IconProps) {
  return (
    <svg {...strokeDefaults} className={className} {...props}>
      <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
      <line x1="7" y1="7" x2="7.01" y2="7" />
    </svg>
  );
}

export function UserIcon({ className = 'size-5', ...props }: IconProps) {
  return (
    <svg {...strokeDefaults} className={className} {...props}>
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}

export function ExternalLinkIcon({ className = 'size-5', ...props }: IconProps) {
  return (
    <svg {...strokeDefaults} className={className} {...props}>
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  );
}

export function QuoteIcon({ className = 'size-5', ...props }: IconProps) {
  return (
    <svg {...strokeDefaults} className={className} {...props}>
      <path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V21" />
      <path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4 2.75 4v1" />
    </svg>
  );
}

export function StarIcon({ className = 'size-5', ...props }: IconProps) {
  return (
    <svg {...strokeDefaults} className={className} {...props}>
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
}

export function XIcon({ className = 'size-5', ...props }: IconProps) {
  return (
    <svg {...strokeDefaults} className={className} {...props}>
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}

export function ChevronLeftIcon({ className = 'size-5', ...props }: IconProps) {
  return (
    <svg {...strokeDefaults} className={className} {...props}>
      <polyline points="15 18 9 12 15 6" />
    </svg>
  );
}

export function ChevronRightIcon({ className = 'size-5', ...props }: IconProps) {
  return (
    <svg {...strokeDefaults} className={className} {...props}>
      <polyline points="9 18 15 12 9 6" />
    </svg>
  );
}

export function ExpandIcon({ className = 'size-5', ...props }: IconProps) {
  return (
    <svg {...strokeDefaults} className={className} {...props}>
      <polyline points="15 3 21 3 21 9" />
      <polyline points="9 21 3 21 3 15" />
      <line x1="21" y1="3" x2="14" y2="10" />
      <line x1="3" y1="21" x2="10" y2="14" />
    </svg>
  );
}

/** Glifo de WhatsApp (relleno). */
export function WhatsAppIcon({ className = 'size-5', ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.23-.64.08-.3-.15-1.26-.46-2.4-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.01-1.04 2.48 0 1.46 1.07 2.87 1.21 3.07.15.2 2.1 3.2 5.08 4.49.7.3 1.26.48 1.69.62.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.18-1.42-.08-.12-.28-.2-.57-.34M12.05 21.8h-.01a9.9 9.9 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.89 9.89-9.89 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.89 6.99c0 5.45-4.43 9.89-9.88 9.89m8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.14 1.59 5.94L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.69 1.45h.01c6.55 0 11.89-5.34 11.89-11.9 0-3.17-1.23-6.16-3.49-8.4" />
    </svg>
  );
}
