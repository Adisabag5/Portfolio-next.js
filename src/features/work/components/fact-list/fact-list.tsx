import type { Fact } from '@/core/content/types';
import styles from './fact-list.module.scss';

/** Short facts below the jobs, such as education and languages. */
export function FactList({ facts }: { readonly facts: readonly Fact[] }) {
  return (
    <dl className={styles['facts']}>
      {facts.map((fact) => (
        <div key={fact.label}>
          <dt className="ds-label">{fact.label}</dt>
          <dd className={styles['fact-value']}>{fact.value}</dd>
          {fact.detail && <dd className={styles['fact-detail']}>{fact.detail}</dd>}
        </div>
      ))}
    </dl>
  );
}
