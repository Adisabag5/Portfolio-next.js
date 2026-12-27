import { Icon } from '@/components/ui/icon/icon';
import { track } from '@/core/analytics';
import type { ContactDetail } from '@/core/content/types';
import styles from './contact-detail-item.module.scss';

/** One contact detail with its icon, as a link when it leads somewhere. */
export function ContactDetailItem({ detail }: { readonly detail: ContactDetail }) {
  const content = (
    <>
      <span className={styles['detail-icon']}>
        <Icon name={detail.icon} size={18} />
      </span>
      <span className={styles['detail-label']}>{detail.label}</span>
    </>
  );

  if (!detail.href) return <div className={styles['detail']}>{content}</div>;

  return (
    <a
      className={`${styles['detail']} ${styles['detail-link']}`}
      href={detail.href}
      target={detail.external ? '_blank' : undefined}
      rel={detail.external ? 'noopener' : undefined}
      {...track('contact-click', { channel: detail.icon, location: 'about' })}
    >
      {content}
    </a>
  );
}
