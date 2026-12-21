import { logoFor } from '@/core/content/projects';
import styles from './stack-chips.module.scss';

interface StackChipsProps {
  readonly stack: readonly string[];
  readonly limit?: number;
}

/** A row of logo chips for a tech stack, falling back to a text chip when there is no logo. */
export function StackChips({ stack, limit = stack.length }: StackChipsProps) {
  const visible = stack.slice(0, limit);
  const hidden = Math.max(0, stack.length - limit);

  return (
    <ul className={styles['stack']}>
      {visible.map((label) => {
        const logo = logoFor(label);
        return (
          <li
            key={label}
            className={`${styles['chip']} ${logo ? '' : styles['is-text']}`}
            title={label}
          >
            {logo ? (
              <img
                className={styles['icon']}
                src={logo}
                alt={label}
                width={18}
                height={18}
                loading="lazy"
                decoding="async"
              />
            ) : (
              <span>{label}</span>
            )}
          </li>
        );
      })}
      {hidden > 0 && (
        <li
          className={`${styles['chip']} ${styles['is-text']} ${styles['is-more']}`}
          title={`${hidden} more`}
        >
          <span>+{hidden}</span>
        </li>
      )}
    </ul>
  );
}
