import { Headline } from '@/components/headline/headline';
import { Icon } from '@/components/icon/icon';
import { Reveal } from '@/components/reveal/reveal';
import { CONTACT_DETAILS, PROFILE } from '@/core/content/profile';
import { TOOLBOX } from '@/core/content/toolbox';
import { track } from '@/core/analytics';
import styles from './about.module.scss';

export function About() {
  const [titleTop, titleBottom] = PROFILE.aboutTitle;

  return (
    <section className={styles['about']}>
      <Reveal className={styles['about-inner']}>
        <div className={styles['about-intro']}>
          <span className="ds-eyebrow">About me</span>
          <Headline className={styles['about-title']} lines={[titleTop, titleBottom]} />
          <p className={styles['about-lead']}>{PROFILE.aboutLead}</p>

          <div className={styles['about-details']} data-stagger="">
            {CONTACT_DETAILS.map((detail) => {
              const content = (
                <>
                  <span className={styles['detail-icon']}>
                    <Icon name={detail.icon} size={18} />
                  </span>
                  <span className={styles['detail-label']}>{detail.label}</span>
                </>
              );

              return detail.href ? (
                <a
                  key={detail.label}
                  className={`${styles['detail']} ${styles['detail-link']}`}
                  href={detail.href}
                  target={detail.external ? '_blank' : undefined}
                  rel={detail.external ? 'noopener' : undefined}
                  {...track('contact-click', { channel: detail.icon, location: 'about' })}
                >
                  {content}
                </a>
              ) : (
                <div key={detail.label} className={styles['detail']}>
                  {content}
                </div>
              );
            })}
          </div>
        </div>

        <div className={styles['toolbox']} data-spotlight="">
          <span className="ds-eyebrow">Toolbox</span>
          <div className={styles['toolbox-grid']} data-stagger="">
            {TOOLBOX.map((tool) => (
              <span key={tool.name} className={styles['toolbox-item']} title={tool.name}>
                <img
                  className={styles['toolbox-logo']}
                  src={`/logos/${tool.logo}`}
                  alt={tool.name}
                  width={38}
                  height={38}
                  loading="lazy"
                  decoding="async"
                />
              </span>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
