import type { IconName } from '@/core/icon-name';

export interface ProjectLink {
  readonly label: string;
  readonly url: string;
  readonly icon: 'github' | 'external-link';
}

export interface ProjectSection {
  readonly heading: string;
  readonly body: readonly string[];
}

export interface Project {
  readonly slug: string;
  readonly name: string;
  readonly tagline: string;
  readonly summary: string;
  readonly year: string;
  readonly role: string;
  readonly featured: boolean;
  readonly stack: readonly string[];
  readonly links: readonly ProjectLink[];
  readonly cover?: string;
  readonly highlights: readonly string[];
  readonly sections: readonly ProjectSection[];
}

export interface UpcomingProject {
  readonly name: string;
  readonly tagline: string;
  readonly stage: string;
  readonly progress: number;
  readonly stack: readonly string[];
}

export interface Role {
  readonly period: string;
  readonly current?: boolean;
  readonly title: string;
  readonly company: string;
  readonly about: string;
  readonly highlights: readonly string[];
  readonly tags: readonly string[];
}

export interface Fact {
  readonly label: string;
  readonly value: string;
  readonly detail?: string;
}

export interface ContactDetail {
  readonly icon: IconName;
  readonly label: string;
  readonly href?: string;
  readonly external?: boolean;
}

/** `key` also names the channel in analytics, so changing one splits its history. */
export interface ContactChannel {
  readonly key: 'linkedin' | 'gmail' | 'whatsapp' | 'call';
  readonly name: string;
  readonly icon: IconName;
  readonly href: string;
  readonly external?: boolean;
}

export interface Tool {
  readonly name: string;
  readonly logo: string;
}
