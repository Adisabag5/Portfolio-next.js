import type { Project } from '@/core/content/types';
import { NextProjectLink } from '@/features/project-detail/components/next-project-link/next-project-link';
import { ProjectHeader } from '@/features/project-detail/components/project-header/project-header';
import { ProjectHighlights } from '@/features/project-detail/components/project-highlights/project-highlights';
import { ProjectSections } from '@/features/project-detail/components/project-sections/project-sections';
import styles from './project-detail-page.module.scss';

interface ProjectDetailPageProps {
  readonly project: Project;
  readonly next: Project | undefined;
}

export function ProjectDetailPage({ project, next }: ProjectDetailPageProps) {
  return (
    <article className={styles['detail']}>
      <ProjectHeader project={project} />
      <ProjectHighlights
        name={project.name}
        cover={project.cover}
        highlights={project.highlights}
      />
      <ProjectSections sections={project.sections} />
      {next && <NextProjectLink project={next} />}
    </article>
  );
}
