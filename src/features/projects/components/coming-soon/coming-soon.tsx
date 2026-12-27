import { Headline } from '@/components/ui/headline/headline';
import type { UpcomingProject } from '@/core/content/types';
import { UpcomingCard } from './upcoming-card';
import styles from './coming-soon.module.scss';

/** The projects still being built. */
export function ComingSoon({ projects }: { readonly projects: readonly UpcomingProject[] }) {
  return (
    <section className={styles['upcoming']}>
      <header>
        <span className="ds-eyebrow">Coming soon</span>
        <Headline className={styles['upcoming-title']} lines={['In the workshop']} />
      </header>

      <ul className={styles['upcoming-list']}>
        {projects.map((project) => (
          <UpcomingCard key={project.name} project={project} />
        ))}
      </ul>
    </section>
  );
}
