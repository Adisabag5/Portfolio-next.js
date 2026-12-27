import { PROFILE } from '@/core/content/profile';
import styles from './brand.module.scss';

export function Brand() {
  return (
    <span className={styles['brand']}>
      <span className={styles['brand-mark']} aria-hidden="true" />
      <span className={styles['brand-name']}>{PROFILE.name}</span>
    </span>
  );
}
