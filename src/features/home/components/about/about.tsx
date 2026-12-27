import { Headline } from '@/components/ui/headline/headline';
import { Reveal } from '@/components/ui/reveal/reveal';
import { CONTACT_DETAILS, PROFILE } from '@/core/content/profile';
import { TOOLBOX } from '@/core/content/toolbox';
import { ContactDetailItem } from './contact-detail-item';
import { Toolbox } from './toolbox';
import styles from './about.module.scss';

/** Introduces Adi: a short text, contact details and the toolbox. */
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
            {CONTACT_DETAILS.map((detail) => (
              <ContactDetailItem key={detail.label} detail={detail} />
            ))}
          </div>
        </div>

        <Toolbox tools={TOOLBOX} />
      </Reveal>
    </section>
  );
}
