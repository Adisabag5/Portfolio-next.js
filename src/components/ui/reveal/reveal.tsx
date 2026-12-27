'use client';

import { useEffect, useRef, type ReactNode } from 'react';

interface RevealProps {
  readonly as?: 'div' | 'section' | 'header';
  readonly className?: string;
  readonly children: ReactNode;
}

/** Fades its children in the first time they scroll into view. */
export function Reveal({ as = 'div', className, children }: RevealProps) {
  // Typed as a div ref: it is also a valid ref for <section> and <header>.
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (!('IntersectionObserver' in window)) {
      el.classList.add('is-visible');
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            el.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const Tag = as;
  return (
    <Tag ref={ref} className={className} data-reveal="">
      {children}
    </Tag>
  );
}
