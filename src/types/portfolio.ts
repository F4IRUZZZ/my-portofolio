export type Localized<T = string> = { en: T; id: T };

export interface SkillItem {
  name: string;
  level: number;
  tag: string;
}

export interface SkillDomain {
  eyebrow: string;
  count: string;
  title: Localized;
  desc: Localized;
  items: SkillItem[];
}

export interface VideoVersion {
  id: string;
  label: Localized;
  src: string;
  poster: string;
}

export interface Exhibit {
  index: string;
  counter: string;
  year: string;
  category: string;
  status: string;
  cover: string;
  /** Posisi fokus cover (object-position). Default 'top'. */
  coverPosition?: string;
  title: string;
  summary: Localized;
  highlights: Localized<string[]>;
  stack: string[];
  type: 'web' | 'game' | 'video';
  short: string;
  url?: string;
  repo?: string;
  videoSrc?: string;
  videoVersions?: VideoVersion[];
  comingSoon?: boolean;
  caseStudy: { problem: Localized; solution: Localized; impact: Localized };
}

export type MilestoneCategory = 'internship' | 'award' | 'education';
export type MilestoneFilter = 'all' | MilestoneCategory;
export type View = 'overview' | 'timeline' | 'catalog' | 'github';

export interface Milestone {
  id: string;
  category: MilestoneCategory;
  typeLabel: Localized;
  date: Localized;
  shortDate: string;
  title: Localized;
  org: string;
  summary: Localized;
  outcomes: Localized<string[]>;
  tags: string[];
  certId?: string;
  exhibitIndex?: number;
}

export interface Certificate {
  eyebrow: string;
  badge: Localized;
  date: Localized;
  title: Localized;
  desc: Localized;
  no: string;
  issuer: string;
  img?: string;
  pages?: { img: string; fallback?: string; label?: Localized; [key: string]: unknown }[];
}
