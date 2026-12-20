import type { SliceIconKey } from '../types/cms';

interface SliceIconProps {
  icon: SliceIconKey;
  size?: number;
  className?: string;
}

export function SliceIcon({ icon, size = 24, className = '' }: SliceIconProps) {
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.65,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    className,
    'aria-hidden': true,
  };

  switch (icon) {
    case 'server':
      return (
        <svg {...common}>
          <rect x="3" y="3" width="18" height="6" rx="1.5" />
          <rect x="3" y="11" width="18" height="6" rx="1.5" />
          <circle cx="7" cy="6" r="0.8" fill="currentColor" stroke="none" />
          <circle cx="7" cy="14" r="0.8" fill="currentColor" stroke="none" />
          <line x1="12" y1="6" x2="17" y2="6" />
          <line x1="12" y1="14" x2="17" y2="14" />
          <line x1="7" y1="21" x2="17" y2="21" />
          <line x1="12" y1="17" x2="12" y2="21" />
        </svg>
      );
    case 'cloud':
      return (
        <svg {...common}>
          <path d="M6.5 18.5h11a4 4 0 0 0 .8-7.92A5.5 5.5 0 0 0 7.6 8.8 3.8 3.8 0 0 0 6.5 18.5z" />
          <circle cx="10" cy="14" r="1" fill="currentColor" stroke="none" />
          <circle cx="14.5" cy="12.5" r="1" fill="currentColor" stroke="none" />
          <line x1="10.8" y1="13.7" x2="13.7" y2="12.8" />
        </svg>
      );
    case 'security':
      return (
        <svg {...common}>
          <path d="M12 3l7.5 3.2v5.4c0 4.6-3.1 7.9-7.5 9.4-4.4-1.5-7.5-4.8-7.5-9.4V6.2L12 3z" />
          <polyline points="8.8 12.2 11 14.4 15.5 9.8" />
        </svg>
      );
    case 'mobility':
      return (
        <svg {...common}>
          <rect x="3" y="4.5" width="12.5" height="9.5" rx="1.5" />
          <line x1="1.5" y1="16.5" x2="13" y2="16.5" />
          <rect x="14.5" y="9" width="6.5" height="11" rx="1.4" />
          <circle cx="17.75" cy="17.6" r="0.65" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'energy':
      return (
        <svg {...common}>
          <polygon points="13 2.5 5.5 13 11.5 13 10.5 21.5 18.5 11 12.5 11 13 2.5" />
        </svg>
      );
    case 'network':
      return (
        <svg {...common}>
          <circle cx="12" cy="5" r="2.2" />
          <circle cx="5" cy="18" r="2.2" />
          <circle cx="19" cy="18" r="2.2" />
          <line x1="12" y1="7.2" x2="12" y2="12" />
          <line x1="12" y1="12" x2="6.6" y2="16.4" />
          <line x1="12" y1="12" x2="17.4" y2="16.4" />
          <circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'sourcing':
      return (
        <svg {...common}>
          <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z" />
          <path d="M12 12l8-4.5" />
          <path d="M12 12v9" />
          <path d="M12 12L4 7.5" />
          <path d="M8 5.25l8 4.5" />
        </svg>
      );
    case 'logistics':
      return (
        <svg {...common}>
          <rect x="2" y="6" width="13" height="10" rx="1.5" />
          <path d="M15 9h4l3 3.5V16h-7V9z" />
          <circle cx="7" cy="17.5" r="2" />
          <circle cx="18" cy="17.5" r="2" />
        </svg>
      );
    case 'supply':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="8.5" />
          <circle cx="12" cy="12" r="4.5" />
          <circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none" />
          <line x1="12" y1="3.5" x2="12" y2="7.5" />
          <line x1="20.5" y1="12" x2="16.5" y2="12" />
        </svg>
      );
    case 'partners':
      return (
        <svg {...common}>
          <path d="M16 11a3 3 0 1 0-3-3 3 3 0 0 0 3 3z" />
          <path d="M8 12a2.5 2.5 0 1 0-2.5-2.5A2.5 2.5 0 0 0 8 12z" />
          <path d="M11 20v-1.5a4.5 4.5 0 0 1 9 0V20" />
          <path d="M3 20v-1a3.5 3.5 0 0 1 5.5-2.9" />
        </svg>
      );
    case 'lifecycle':
      return (
        <svg {...common}>
          <path d="M20 11a8 8 0 0 0-14.5-4.6L4 8" />
          <polyline points="4 4 4 8 8 8" />
          <path d="M4 13a8 8 0 0 0 14.5 4.6L20 16" />
          <polyline points="20 20 20 16 16 16" />
        </svg>
      );
  }
}

export const SLICE_ICON_OPTIONS: { value: SliceIconKey; label: string }[] = [
  { value: 'server', label: 'Enterprise Infrastructure' },
  { value: 'cloud', label: 'Cloud & AI' },
  { value: 'security', label: 'Cybersecurity' },
  { value: 'mobility', label: 'Endpoint & Mobility' },
  { value: 'energy', label: 'Energy & Renewables' },
  { value: 'logistics', label: 'Supply Chain & Logistics' },
  { value: 'partners', label: 'Partner Ecosystem' },
  { value: 'network', label: 'Networking & Fiber' },
  { value: 'sourcing', label: 'OEM Sourcing' },
  { value: 'supply', label: 'Supply Chain Control' },
  { value: 'lifecycle', label: 'Lifecycle & RMA' },
];
