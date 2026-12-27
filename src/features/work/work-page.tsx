import { Headline } from '@/components/ui/headline/headline';
import { Reveal } from '@/components/ui/reveal/reveal';
import { FACTS, ROLES } from '@/core/content/experience';
import { FactList } from '@/features/work/components/fact-list/fact-list';
import { RoleItem } from '@/features/work/components/role-item/role-item';
import styles from './work-page.module.scss';

export function WorkPage() {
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
            <RoleItem key={role.company} role={role} />
          ))}
        </div>

        <FactList facts={FACTS} />
      </Reveal>
    </section>
  );
}
