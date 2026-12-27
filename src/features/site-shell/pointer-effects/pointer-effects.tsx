'use client';

import { useEffect } from 'react';
import { HYDRATED_ATTR } from '@/core/theme';

const TILT_X = 7;
const TILT_Y = 9;

/**
 * One pointer listener for the whole site, active only with a mouse or trackpad:
 * - moves the ambient light in `.app-light` to follow the cursor (through
 *   `--light-x` / `--light-y`; the stylesheet does the transform, P-04),
 * - feeds `--mx` / `--my` to the `[data-spotlight]` element under it,
 * - tilts the `[data-tilt]` element under it (skipped when motion is reduced).
 * It also marks <html> as hydrated, which cancels the boot script's reveal failsafe.
 * Renders nothing.
 */
export function PointerEffects() {
  useEffect(() => {
    document.documentElement.setAttribute(HYDRATED_ATTR, '');
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const light = document.querySelector<HTMLElement>('.app-light');
    let tilted: HTMLElement | null = null;
    let frame = 0;
    let last: PointerEvent | null = null;

    const resetTilt = () => {
      if (!tilted) return;
      tilted.style.removeProperty('--rx');
      tilted.style.removeProperty('--ry');
      tilted = null;
    };

    // A move that is still waiting for its frame must not run after the pointer has left.
    const cancelPendingUpdate = () => {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      last = null;
    };

    const update = () => {
      frame = 0;
      const event = last;
      if (!event) return;
      const { clientX: x, clientY: y } = event;
      const target = event.target instanceof Element ? event.target : null;

      if (light && !reduceMotion.matches) {
        light.style.setProperty('--light-x', `${x}px`);
        light.style.setProperty('--light-y', `${y}px`);
        light.classList.add('is-on');
      }

      const spot = target?.closest<HTMLElement>('[data-spotlight]');
      if (spot) {
        const rect = spot.getBoundingClientRect();
        spot.style.setProperty('--mx', `${x - rect.left}px`);
        spot.style.setProperty('--my', `${y - rect.top}px`);
      }

      const tilt = reduceMotion.matches ? null : target?.closest<HTMLElement>('[data-tilt]');
      if (tilt !== tilted) resetTilt();
      if (tilt) {
        const rect = tilt.getBoundingClientRect();
        const nx = (x - rect.left) / rect.width - 0.5;
        const ny = (y - rect.top) / rect.height - 0.5;
        tilt.style.setProperty('--rx', `${(-ny * TILT_X).toFixed(2)}deg`);
        tilt.style.setProperty('--ry', `${(nx * TILT_Y).toFixed(2)}deg`);
        tilted = tilt;
      }
    };

    const onMove = (event: PointerEvent) => {
      last = event;
      if (!frame) frame = requestAnimationFrame(update);
    };

    const onLeave = () => {
      cancelPendingUpdate();
      resetTilt();
      light?.classList.remove('is-on');
    };

    document.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);

    return () => {
      document.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      cancelPendingUpdate();
      resetTilt();
    };
  }, []);

  return null;
}
