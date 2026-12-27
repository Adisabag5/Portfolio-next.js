'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Brand } from '@/features/site-shell/components/brand/brand';
import { Icon } from '@/components/ui/icon/icon';
import { ThemeToggle } from '@/features/site-shell/components/theme-toggle/theme-toggle';
import { PROFILE } from '@/core/content/profile';
import { useScrolled } from './use-scrolled';
import { track } from '@/core/analytics';
import { PAGE_LINKS, type PageLink } from '@/features/site-shell/utils/page-links';
import styles from './site-nav.module.scss';

interface NavLink extends PageLink {
  readonly exact?: boolean;
}

const NAV_LINKS: readonly NavLink[] = [{ label: 'Home', path: '/', exact: true }, ...PAGE_LINKS];

function isActive(pathname: string, link: NavLink): boolean {
  return link.exact
    ? pathname === link.path
    : pathname === link.path || pathname.startsWith(`${link.path}/`);
}

export function SiteNav() {
  const pathname = usePathname();
  const scrolled = useScrolled();

  return (
    <nav className={`${styles['nav']} ${scrolled ? styles['is-scrolled'] : ''}`} aria-label="Main">
      <div className={styles['nav-inner']}>
        <Link className={styles['brand-link']} href="/" aria-label={`${PROFILE.name} — home`}>
          <Brand />
        </Link>

        <div className={styles['nav-links']}>
          {NAV_LINKS.map((link) => {
            const active = isActive(pathname, link);
            return (
              <Link
                key={link.path}
                href={link.path}
                className={`${styles['nav-link']} ${active ? styles['is-active'] : ''}`}
                aria-current={active ? 'page' : undefined}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        <div className={styles['nav-actions']}>
          <a
            className={`btn-grad ${styles['nav-cv']}`}
            href={PROFILE.cvUrl}
            download
            aria-label="Download CV"
            {...track('cv-download', { location: 'nav' })}
          >
            <span className={styles['nav-cv-label']}>Download CV</span>
            <Icon name="download" size={15} />
          </a>
          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
}
