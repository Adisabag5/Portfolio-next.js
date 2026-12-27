import Link from 'next/link';
import { Headline } from '@/components/ui/headline/headline';
import { Icon } from '@/components/ui/icon/icon';
import { ProjectCard } from '@/components/project-card/project-card';
import { Reveal } from '@/components/ui/reveal/reveal';
import { FEATURED } from '@/core/content/projects';
import styles from './projects-teaser.module.scss';

export function ProjectsTeaser() {
  return (
    <section className={styles['teaser']}>
      <Reveal className={styles['teaser-inner']}>
        <header className={styles['teaser-head']}>
          <div>
            <span className="ds-eyebrow">Projects</span>
            <Headline className={styles['teaser-title']} lines={['Selected work']} />
          </div>

          <Link className={styles['teaser-all']} href="/projects">
            <span>View all</span>
            <Icon name="arrow-right" size={16} />
          </Link>
        </header>

        <div className={styles['teaser-grid']} data-stagger="">
          {FEATURED.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </Reveal>
    </section>
  );
}
