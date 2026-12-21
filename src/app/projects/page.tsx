import type { Metadata } from 'next';
import { ComingSoon } from '@/features/projects/coming-soon/coming-soon';
import { Headline } from '@/components/headline/headline';
import { ProjectCard } from '@/components/project-card/project-card';
import { Reveal } from '@/components/reveal/reveal';
import { PROJECTS, UPCOMING } from '@/core/content/projects';
import styles from './projects.module.scss';

export const metadata: Metadata = { title: 'Projects' };

export default function ProjectsPage() {
  return (
    <section className={styles['projects']}>
      <Reveal className={styles['projects-inner']}>
        <header className={styles['projects-head']}>
          <span className="ds-eyebrow">Projects</span>
          <Headline as="h1" className={styles['projects-title']} lines={['Things I’ve built']} />
          <p className={styles['projects-lead']}>
            A few of the things I&apos;ve designed, shipped and maintained. Each write-up covers why
            it was built the way it was, not only how it looks.
          </p>
        </header>

        <div className={styles['projects-grid']} data-stagger="">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.slug} project={project} headingLevel="h2" />
          ))}
        </div>

        {UPCOMING.length > 0 && <ComingSoon projects={UPCOMING} />}
      </Reveal>
    </section>
  );
}
