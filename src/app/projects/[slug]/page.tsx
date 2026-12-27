import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Headline } from '@/components/headline/headline';
import { Icon } from '@/components/icon/icon';
import { Reveal } from '@/components/reveal/reveal';
import { PROJECTS, logoFor, projectAfter, projectBySlug } from '@/core/content/projects';
import { track } from '@/core/analytics';
import styles from './project-detail.module.scss';

export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata(props: PageProps<'/projects/[slug]'>): Promise<Metadata> {
  const { slug } = await props.params;
  const project = projectBySlug(slug);
  return project
    ? {
        title: project.name,
        description: project.tagline,
        openGraph: { images: project.cover ? [project.cover] : undefined },
      }
    : { title: 'Project not found' };
}

export default async function ProjectDetailPage(props: PageProps<'/projects/[slug]'>) {
  const { slug } = await props.params;
  const project = projectBySlug(slug);
  if (!project) notFound();

  const next = projectAfter(slug);

  return (
    <article className={styles['detail']}>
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

        <div className={styles['detail-links']}>
          {project.links.map((link) => (
            <a
              key={link.url}
              className={styles['detail-link']}
              href={link.url}
              target="_blank"
              rel="noopener"
              {...track('project-link', { project: project.slug, link: link.label })}
            >
              <Icon name={link.icon} size={16} />
              <span>{link.label}</span>
            </a>
          ))}
        </div>

        <ul className={styles['stack-strip']}>
          {project.stack.map((label) => {
            const logo = logoFor(label);
            return (
              <li key={label} className={styles['stack-item']}>
                {logo && (
                  <img
                    className={styles['stack-logo']}
                    src={logo}
                    alt=""
                    aria-hidden="true"
                    width={15}
                    height={15}
                  />
                )}
                <span>{label}</span>
              </li>
            );
          })}
        </ul>
      </Reveal>

      <Reveal as="section" className={styles['detail-block']}>
        {project.cover && (
          <img
            className={styles['detail-cover']}
            src={project.cover}
            alt={`${project.name} — screenshot`}
            width={1600}
            height={1000}
            loading="lazy"
            decoding="async"
          />
        )}

        <ul className={styles['highlights']} data-stagger="">
          {project.highlights.map((highlight) => (
            <li key={highlight} className={styles['highlight']}>
              {highlight}
            </li>
          ))}
        </ul>
      </Reveal>

      <Reveal className={styles['detail-body']}>
        {project.sections.map((section) => (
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

      {next && (
        <Link className={styles['next-project']} href={`/projects/${next.slug}`} data-spotlight="">
          <span className="ds-label">Next project</span>
          <span className={styles['next-name']}>{next.name}</span>
          <Icon name="arrow-right" size={18} />
        </Link>
      )}
    </article>
  );
}
