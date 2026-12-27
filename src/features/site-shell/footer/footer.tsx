import Link from 'next/link';
import { Brand } from '@/features/site-shell/brand/brand';
import { PROFILE } from '@/core/content/profile';
import { track } from '@/core/analytics';
import styles from './footer.module.scss';

const PAGE_LINKS = [
  { label: 'Work', path: '/work' },
  { label: 'Projects', path: '/projects' },
  { label: 'Contact', path: '/contact' },
] as const;

export function Footer() {
  return (
    <footer className={styles['footer']}>
      <div className={styles['footer-top']}>
        <Brand />

        <nav className={styles['footer-links']} aria-label="Footer">
          {PAGE_LINKS.map((link) => (
            <Link key={link.path} href={link.path}>
              {link.label}
            </Link>
          ))}
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener"
            {...track('outbound-click', { target: 'linkedin', location: 'footer' })}
          >
            LinkedIn
          </a>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener"
            {...track('outbound-click', { target: 'github', location: 'footer' })}
          >
            GitHub
          </a>
        </nav>
      </div>

      <div className={styles['footer-bottom']}>
        <span>
          © {new Date().getFullYear()} {PROFILE.name}, {PROFILE.title}, Tel Aviv.
        </span>
        <span>Built with React and Next.js.</span>
      </div>
    </footer>
  );
}
