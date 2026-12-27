import { Reveal } from '@/components/ui/reveal/reveal';
import type { ProjectSection } from '@/core/content/types';
import styles from './project-sections.module.scss';

/** The project's write-up. */
export function ProjectSections({ sections }: { readonly sections: readonly ProjectSection[] }) {
  return (
    <Reveal className={styles['detail-body']}>
      {sections.map((section) => (
        <section key={section.heading} className={styles['detail-section']}>
          <h2 className={styles['section-heading']}>{section.heading}</h2>
          {section.body.map((paragraph, index) => (
            <p key={index} className={styles['section-paragraph']}>
              {paragraph}
            </p>
          ))}
        </section>
      ))}
    </Reveal>
  );
}
