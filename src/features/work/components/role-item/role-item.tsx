import type { Role } from '@/core/content/types';
import styles from './role-item.module.scss';

/** One job on the timeline. */
export function RoleItem({ role }: { readonly role: Role }) {
  return (
    <article className={`${styles['role']} ${role.current ? styles['is-current'] : ''}`}>
      <div className={styles['role-period']}>
        {role.current && <span className={styles['role-dot']} aria-hidden="true" />}
        {role.period}
      </div>

      <div>
        <h2 className={styles['role-title']}>{role.title}</h2>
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
  );
}
