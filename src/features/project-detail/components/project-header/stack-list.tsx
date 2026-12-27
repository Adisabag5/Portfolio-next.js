import { logoFor } from '@/core/content/projects';
import styles from './stack-list.module.scss';

/** Every technology by name, with its logo when there is one. <StackChips> is the short, logo-only row. */
export function StackList({ stack }: { readonly stack: readonly string[] }) {
  return (
    <ul className={styles['stack-strip']}>
      {stack.map((label) => {
        const logo = logoFor(label);
        return (
          <li key={label} className={styles['stack-item']}>
            {logo && (
              <img
                className={styles['stack-logo']}
                src={logo}
                alt=""
                aria-hidden="true"
                width={15}
                height={15}
              />
            )}
            <span>{label}</span>
          </li>
        );
      })}
    </ul>
  );
}
