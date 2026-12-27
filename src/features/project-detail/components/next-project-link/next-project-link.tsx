import Link from 'next/link';
import { Icon } from '@/components/ui/icon/icon';
import type { Project } from '@/core/content/types';
import styles from './next-project-link.module.scss';

/** Leads to the next project's page. */
export function NextProjectLink({ project }: { readonly project: Pick<Project, 'slug' | 'name'> }) {
  return (
    <Link className={styles['next-project']} href={`/projects/${project.slug}`} data-spotlight="">
      <span className="ds-label">Next project</span>
      <span className={styles['next-name']}>{project.name}</span>
      <Icon name="arrow-right" size={18} />
    </Link>
  );
}
