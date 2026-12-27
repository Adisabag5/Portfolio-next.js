import type { Metadata } from 'next';
import Link from 'next/link';
import { Headline } from '@/components/ui/headline/headline';
import { Icon } from '@/components/ui/icon/icon';
import styles from './not-found.module.scss';

export const metadata: Metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <section className={styles['not-found']}>
      <div className={styles['not-found-inner']}>
        <span className="ds-eyebrow">404</span>
        <Headline
          as="h1"
          className={styles['not-found-title']}
          lines={['This page went missing']}
        />
        <p className={styles['not-found-body']}>
          The link you followed doesn&apos;t lead anywhere on this site. It may have moved, or it
          may never have existed.
        </p>

        <Link className="btn-grad" href="/">
          <span>Back home</span>
          <Icon name="arrow-right" size={15} />
        </Link>
      </div>
    </section>
  );
}
