import { Icon } from '@/components/ui/icon/icon';
import { track } from '@/core/analytics';
import type { ProjectLink } from '@/core/content/types';
import styles from './project-links.module.scss';

interface ProjectLinksProps {
  /** Names the project in analytics. */
  readonly slug: string;
  readonly links: readonly ProjectLink[];
}

/** The project's outside links, such as its source code. */
export function ProjectLinks({ slug, links }: ProjectLinksProps) {
  return (
    <div className={styles['detail-links']}>
      {links.map((link) => (
        <a
          key={link.url}
          className={styles['detail-link']}
          href={link.url}
          target="_blank"
          rel="noopener"
          {...track('project-link', { project: slug, link: link.label })}
        >
          <Icon name={link.icon} size={16} />
          <span>{link.label}</span>
        </a>
      ))}
    </div>
  );
}
