import { Icon } from '@/components/ui/icon/icon';
import { track } from '@/core/analytics';
import type { ContactChannel } from '@/core/content/types';
import styles from './contact-link.module.scss';

/** One way to get in touch, as a large icon in its brand colour. */
export function ContactLink({ channel }: { readonly channel: ContactChannel }) {
  return (
    <a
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
  );
}
