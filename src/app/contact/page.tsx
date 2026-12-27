import type { Metadata } from 'next';
import { Headline } from '@/components/headline/headline';
import { Icon } from '@/components/icon/icon';
import { Reveal } from '@/components/reveal/reveal';
import { PROFILE } from '@/core/content/profile';
import { track } from '@/core/analytics';
import type { IconName } from '@/core/icon-name';
import styles from './contact.module.scss';

export const metadata: Metadata = { title: 'Contact' };

interface Channel {
  readonly key: 'linkedin' | 'gmail' | 'whatsapp' | 'call';
  readonly name: string;
  readonly icon: IconName;
  readonly href: string;
  readonly external?: boolean;
}

const CHANNELS: readonly Channel[] = [
  { key: 'linkedin', name: 'LinkedIn', icon: 'linkedin', href: PROFILE.linkedin, external: true },
  { key: 'gmail', name: 'Gmail', icon: 'gmail', href: `mailto:${PROFILE.email}` },
  {
    key: 'whatsapp',
    name: 'WhatsApp',
    icon: 'whatsapp',
    href: PROFILE.whatsappHref,
    external: true,
  },
  { key: 'call', name: 'Call', icon: 'phone-call', href: PROFILE.phoneHref },
];

export default function ContactPage() {
  return (
    <section className={styles['contact']}>
      <Reveal className={styles['contact-inner']}>
        <span className="ds-eyebrow ds-eyebrow-center">Contact</span>
        <Headline as="h1" className={styles['contact-title']} lines={['Let’s talk']} />
        <p className={styles['contact-lead']}>{PROFILE.contactLead}</p>

        <div className={styles['contact-links']} data-stagger="">
          {CHANNELS.map((channel) => (
            <a
              key={channel.key}
              className={`${styles['contact-link']} ${styles[`contact-link-${channel.key}`]}`}
              href={channel.href}
              target={channel.external ? '_blank' : undefined}
              rel={channel.external ? 'noopener' : undefined}
              title={channel.name}
              aria-label={channel.name}
              {...track('contact-click', { channel: channel.key, location: 'contact' })}
            >
              <Icon name={channel.icon} size={34} />
            </a>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
