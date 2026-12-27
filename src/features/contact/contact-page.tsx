import { Headline } from '@/components/ui/headline/headline';
import { Reveal } from '@/components/ui/reveal/reveal';
import { CONTACT_CHANNELS, PROFILE } from '@/core/content/profile';
import { ContactLink } from '@/features/contact/components/contact-link/contact-link';
import styles from './contact-page.module.scss';

export function ContactPage() {
  return (
    <section className={styles['contact']}>
      <Reveal className={styles['contact-inner']}>
        <span className="ds-eyebrow ds-eyebrow-center">Contact</span>
        <Headline as="h1" className={styles['contact-title']} lines={['Let’s talk']} />
        <p className={styles['contact-lead']}>{PROFILE.contactLead}</p>

        <div className={styles['contact-links']} data-stagger="">
          {CONTACT_CHANNELS.map((channel) => (
            <ContactLink key={channel.key} channel={channel} />
          ))}
        </div>
      </Reveal>
    </section>
  );
}
