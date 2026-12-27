import Link from 'next/link';
import { Headline } from '@/components/ui/headline/headline';
import { Icon } from '@/components/ui/icon/icon';
import { Reveal } from '@/components/ui/reveal/reveal';
import { PROFILE } from '@/core/content/profile';
import styles from './hero.module.scss';

export function Hero() {
  return (
    <section className={styles['hero']}>
      <Reveal className={styles['hero-inner']}>
        <div>
          <Headline as="h1" className={styles['hero-title']} lines={['Hi, it’s me', 'Adi']} />
          <p className={styles['hero-lead']}>{PROFILE.heroLead}</p>
          <div className={styles['hero-cta']}>
            <Link className="btn-grad" href="/work">
              View Work
              <Icon name="arrow-right" size={15} />
            </Link>
            <Link className="btn-ghost" href="/contact">
              Let&apos;s talk
            </Link>
          </div>
        </div>

        <div className={styles['hero-media']}>
          <div className={styles['hero-glow']} aria-hidden="true" />
          <div className={styles['hero-ring']} aria-hidden="true" />

          <img
            className={styles['hero-avatar']}
            src="/hero-avatar.png"
            alt={PROFILE.name}
            width={920}
            height={920}
            fetchPriority="high"
            decoding="async"
          />

          <div className={`${styles['tile']} ${styles['tile-react']}`} aria-hidden="true">
            <Icon name="react" size={30} />
          </div>
          <div className={`${styles['tile']} ${styles['tile-ts']}`} aria-hidden="true">
            TS
          </div>
          <div className={`${styles['tile']} ${styles['tile-nest']}`} aria-hidden="true">
            <Icon name="nestjs" size={28} />
          </div>
          <div className={`${styles['tile']} ${styles['tile-node']}`} aria-hidden="true">
            <Icon name="node" size={28} />
          </div>
        </div>
      </Reveal>
    </section>
  );
}
