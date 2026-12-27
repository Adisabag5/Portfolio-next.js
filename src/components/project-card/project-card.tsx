import Link from 'next/link';
import { StackChips } from '@/components/stack-chips/stack-chips';
import type { Project } from '@/core/content/types';
import styles from './project-card.module.scss';

const VISIBLE_STACK = 6;

function initials(name: string): string {
  return name
    .split(' ')
    .filter((word) => /[a-z]/i.test(word))
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase();
}

interface ProjectCardProps {
  readonly project: Project;
  /** The card title's heading level, one below the section's own heading. */
  readonly headingLevel?: 'h2' | 'h3';
}

export function ProjectCard({ project, headingLevel: Title = 'h3' }: ProjectCardProps) {
  return (
    <Link
      className={styles['card']}
      href={`/projects/${project.slug}`}
      data-spotlight=""
      data-tilt=""
    >
      <div className={styles['card-media']}>
        {project.cover ? (
          <img
            className={styles['card-cover']}
            src={project.cover}
            alt={`${project.name} — screenshot`}
            loading="lazy"
          />
        ) : (
          <span className={styles['card-monogram']} aria-hidden="true">
            {initials(project.name)}
          </span>
        )}
      </div>

      <div className={styles['card-body']}>
        <div className={styles['card-meta']}>
          <span>{project.year}</span>
          <span aria-hidden="true">·</span>
          <span>{project.role}</span>
        </div>

        <Title className={styles['card-name']}>{project.name}</Title>
        <p className={styles['card-tagline']}>{project.tagline}</p>

        <div className={styles['card-stack']}>
          <StackChips stack={project.stack} limit={VISIBLE_STACK} />
        </div>
      </div>
    </Link>
  );
}
