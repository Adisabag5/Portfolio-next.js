import { Fragment, type CSSProperties } from 'react';
import styles from './headline.module.scss';

interface HeadlineProps {
  readonly as?: 'h1' | 'h2';
  readonly className?: string;
  /** One string per line. */
  readonly lines: readonly string[];
  /**
   * How much of the title, from its first word, gets the gradient: 0.7 paints
   * about the first 70% (ending on a word boundary); 1 paints all of it.
   */
  readonly highlight?: number;
}

interface LinePart {
  readonly highlighted: string;
  readonly rest: string;
  /** Where this line's highlighted text starts within all highlighted text, in characters. */
  readonly offset: number;
}

const letters = (text: string) => text.replace(/\s/g, '').length;

/** Counts how many leading words to highlight: the word boundary closest to `ratio`. */
function highlightedWordCount(words: readonly string[], ratio: number): number {
  if (ratio >= 1 || words.length < 2) return words.length;

  const total = letters(words.join(''));
  let best = 1;
  let bestGap = Infinity;
  let running = 0;

  // Leave at least one word plain, so the gradient always hands over to ink.
  for (let count = 1; count < words.length; count++) {
    running += letters(words[count - 1] ?? '');
    const gap = Math.abs(running / total - ratio);
    if (gap < bestGap) {
      best = count;
      bestGap = gap;
    }
  }
  return best;
}

function splitLines(lines: readonly string[], ratio: number): { parts: LinePart[]; total: number } {
  const lineWords = lines.map((line) => line.split(' ').filter(Boolean));
  let remaining = highlightedWordCount(lineWords.flat(), ratio);
  let offset = 0;

  const parts = lineWords.map((words) => {
    const take = Math.min(remaining, words.length);
    remaining -= take;
    const highlighted = words.slice(0, take).join(' ');
    const part = { highlighted, rest: words.slice(take).join(' '), offset };
    offset += letters(highlighted);
    return part;
  });

  return { parts, total: offset };
}

/**
 * A page title whose lines slide up from behind a mask, one after another. The
 * opening ~70% carries a gradient that brightens from dark to light as the line
 * lands, then drifts slowly. A highlight split across lines stays one continuous
 * gradient: each line shows its own slice of it. Inside a <Reveal>, the
 * animation waits until the block scrolls into view.
 */
export function Headline({ as: Tag = 'h2', className, lines, highlight = 0.7 }: HeadlineProps) {
  const { parts, total } = splitLines(lines, highlight);

  return (
    <Tag className={`${styles['headline']} ${className ?? ''}`}>
      {parts.map((part, index) => {
        const length = letters(part.highlighted);
        const sliceStyle = {
          '--hl-size': `${((total / Math.max(length, 1)) * 100).toFixed(2)}%`,
          '--hl-pos': `${total > length ? ((part.offset / (total - length)) * 100).toFixed(2) : 0}%`,
        } as CSSProperties;

        return (
          <Fragment key={index}>
            {/* The space keeps the accessible name readable across lines. */}
            {index > 0 && ' '}
            <span className={styles['line']} style={{ '--i': index } as CSSProperties}>
              <span className={styles['line-inner']}>
                {part.highlighted && (
                  <span className={styles['hl']} style={sliceStyle}>
                    {part.highlighted}
                  </span>
                )}
                {part.highlighted && part.rest && ' '}
                {part.rest}
              </span>
            </span>
          </Fragment>
        );
      })}
    </Tag>
  );
}
