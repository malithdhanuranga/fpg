export type SliceIconKey =
  | 'server'
  | 'cloud'
  | 'security'
  | 'mobility'
  | 'energy'
  | 'logistics'
  | 'partners'
  | 'network'
  | 'sourcing'
  | 'supply'
  | 'lifecycle';

export interface SliceItem {
  id: number;
  sliceId: number;
  sortOrder: number;
  title: string;
  description: string;
}

export interface WheelSlice {
  id: number;
  sortOrder: number;
  title: string;
  icon: SliceIconKey;
  items: SliceItem[];
}

export interface NavLink {
  id: number;
  sortOrder: number;
  label: string;
  href: string;
  description: string;
}

export interface SiteSettings {
  id: number;
  hubTitle: string;
  companyName: string;
  railLabel: string;
  backdropUrl: string;
  contactEmail: string;
  contactPhone: string;
  headquarters: string;
  ctaLabel: string;
  ctaHref: string;
}

export interface CmsContent {
  settings: SiteSettings;
  slices: WheelSlice[];
  navLinks: NavLink[];
  source?: 'mysql' | 'fallback';
}
