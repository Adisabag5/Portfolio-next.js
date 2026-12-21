import type { Metadata } from 'next';
import { Headline } from '@/components/headline/headline';
import { Reveal } from '@/components/reveal/reveal';
import { FACTS, ROLES } from '@/core/content/experience';
import styles from './work.module.scss';

export const metadata: Metadata = { title: 'Work' };

export default function WorkPage() {
  return (
    <section className={styles['work']}>
      <img
        className={styles['work-figure']}
        src="/work-figure.png"
        alt=""
        aria-hidden="true"
        width={768}
        height={1365}
        loading="lazy"
        decoding="async"
      />

      <Reveal className={styles['work-inner']}>
        <header className={styles['work-head']}>
          <span className="ds-eyebrow">Experience</span>
          <Headline as="h1" className={styles['work-title']} lines={['Where I’ve shipped']} />
        </header>

        <div className={styles['timeline']} data-stagger="">
          {ROLES.map((role) => (
            <article
              key={role.company}
              className={`${styles['role']} ${role.current ? styles['is-current'] : ''}`}
            >
              <div className={styles['role-period']}>
                {role.current && <span className={styles['role-dot']} aria-hidden="true" />}
                {role.period}
              </div>

              <div>
                <h3 className={styles['role-title']}>{role.title}</h3>
                <div className={styles['role-company']}>{role.company}</div>
                <p className={styles['role-about']}>{role.about}</p>
                <ul className={styles['role-highlights']}>
                  {role.highlights.map((highlight) => (
                    <li key={highlight} className={styles['role-highlight']}>
                      {highlight}
                    </li>
                  ))}
                </ul>
                <div className={styles['role-tags']}>
                  {role.tags.map((tag) => (
                    <span key={tag} className="tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        <dl className={styles['facts']}>
          {FACTS.map((fact) => (
            <div key={fact.label} className={styles['fact']}>
              <dt className="ds-label">{fact.label}</dt>
              <dd className={styles['fact-value']}>{fact.value}</dd>
              {fact.detail && <dd className={styles['fact-detail']}>{fact.detail}</dd>}
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  );
}
