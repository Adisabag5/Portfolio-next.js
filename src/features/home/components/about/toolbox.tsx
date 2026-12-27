import type { Tool } from '@/core/content/types';
import styles from './toolbox.module.scss';

/** The panel of technology logos. */
export function Toolbox({ tools }: { readonly tools: readonly Tool[] }) {
  return (
    <div className={styles['toolbox']} data-spotlight="">
      <span className="ds-eyebrow">Toolbox</span>
      <div className={styles['toolbox-grid']} data-stagger="">
        {tools.map((tool) => (
          <span key={tool.name} className={styles['toolbox-item']} title={tool.name}>
            <img
              className={styles['toolbox-logo']}
              src={`/logos/${tool.logo}`}
              alt={tool.name}
              width={38}
              height={38}
              loading="lazy"
              decoding="async"
            />
          </span>
        ))}
      </div>
    </div>
  );
}
