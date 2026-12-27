import type { CSSProperties } from 'react';
import { StackChips } from '@/components/stack-chips/stack-chips';
import type { UpcomingProject } from '@/core/content/types';
import styles from './upcoming-card.module.scss';

/** One project still being built, with how far along it is. */
export function UpcomingCard({ project }: { readonly project: UpcomingProject }) {
  const progress = Math.min(100, Math.max(0, Math.round(project.progress)));

  return (
    <li className={styles['upcoming-card']} data-spotlight="">
      <div className={styles['upcoming-meta']}>
        <span className={styles['upcoming-stage']}>{project.stage}</span>
        <span className={styles['upcoming-percent']}>{progress}%</span>
      </div>

      <h3 className={styles['upcoming-name']}>{project.name}</h3>
      <p className={styles['upcoming-tagline']}>{project.tagline}</p>

      <div
        className={styles['upcoming-track']}
        role="progressbar"
        aria-label={`${project.name} — ${project.stage}`}
        aria-valuenow={progress}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <span
          className={styles['upcoming-fill']}
          style={{ '--progress': `${progress}%` } as CSSProperties}
        />
      </div>

      {project.stack.length > 0 && (
        <div className={styles['upcoming-stack']}>
          <StackChips stack={project.stack} />
        </div>
      )}
    </li>
  );
}
