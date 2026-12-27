import { Reveal } from '@/components/ui/reveal/reveal';
import type { Project } from '@/core/content/types';
import styles from './project-highlights.module.scss';

type ProjectHighlightsProps = Pick<Project, 'name' | 'cover' | 'highlights'>;

/** Shows the project at a glance: its screenshot above its main points. */
export function ProjectHighlights({ name, cover, highlights }: ProjectHighlightsProps) {
  return (
    <Reveal as="section" className={styles['detail-block']}>
      {cover && (
        <img
          className={styles['detail-cover']}
          src={cover}
          alt={`${name} — screenshot`}
          width={1600}
          height={1000}
          loading="lazy"
          decoding="async"
        />
      )}

      <ul className={styles['highlights']} data-stagger="">
        {highlights.map((highlight) => (
          <li key={highlight} className={styles['highlight']}>
            {highlight}
          </li>
        ))}
      </ul>
    </Reveal>
  );
}
