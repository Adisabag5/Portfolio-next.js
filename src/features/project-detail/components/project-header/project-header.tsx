import Link from 'next/link';
import { Headline } from '@/components/ui/headline/headline';
import { Icon } from '@/components/ui/icon/icon';
import { Reveal } from '@/components/ui/reveal/reveal';
import type { Project } from '@/core/content/types';
import { ProjectLinks } from './project-links';
import { StackList } from './stack-list';
import styles from './project-header.module.scss';

/** Introduces the project at the top of its page. */
export function ProjectHeader({ project }: { readonly project: Project }) {
  return (
    <Reveal as="header" className={styles['detail-head']}>
      <Link className={styles['back-link']} href="/projects">
        <Icon name="arrow-left" size={15} />
        <span>All projects</span>
      </Link>

      <div className={styles['detail-meta']}>
        <span className={styles['detail-year']}>{project.year}</span>
        <span aria-hidden="true">·</span>
        <span>{project.role}</span>
      </div>

      <Headline as="h1" className={styles['detail-title']} lines={[project.name]} highlight={1} />
      <p className={styles['detail-summary']}>{project.summary}</p>

      <ProjectLinks slug={project.slug} links={project.links} />
      <StackList stack={project.stack} />
    </Reveal>
  );
}
