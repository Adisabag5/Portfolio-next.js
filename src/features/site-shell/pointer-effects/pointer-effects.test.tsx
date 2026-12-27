import { render } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { stubMatchMedia } from '@/testing/match-media';
import { PointerEffects } from './pointer-effects';

function setup(reduceMotion: boolean) {
  stubMatchMedia({
    '(hover: hover) and (pointer: fine)': true,
    '(prefers-reduced-motion: reduce)': reduceMotion,
  });
  document.body.innerHTML =
    '<div class="app-light"></div><article data-tilt=""><p id="inside">card</p></article>';
  const card = document.querySelector<HTMLElement>('[data-tilt]')!;
  card.getBoundingClientRect = () => ({ left: 0, top: 0, width: 200, height: 100 }) as DOMRect;
  const { unmount } = render(<PointerEffects />);
  const light = document.querySelector<HTMLElement>('.app-light')!;
  /** Moves the pointer; the update waits for the next animation frame. */
  const queueMove = (x: number, y: number) => {
    const event = new MouseEvent('pointermove', { bubbles: true, clientX: x, clientY: y });
    document.getElementById('inside')!.dispatchEvent(event);
  };
  const runFrame = () => vi.runAllTimers();
  const move = (x: number, y: number) => {
    queueMove(x, y);
    runFrame();
  };
  const leave = () => document.documentElement.dispatchEvent(new MouseEvent('pointerleave'));
  return { card, light, move, queueMove, runFrame, leave, unmount };
}

beforeEach(() => {
  vi.useFakeTimers({ toFake: ['requestAnimationFrame', 'cancelAnimationFrame'] });
});
afterEach(() => vi.useRealTimers());

describe('PointerEffects', () => {
  it('moves the light with CSS variables, never an inline transform (P-04)', () => {
    const { light, move } = setup(false);
    move(150, 60);
    expect(light.style.getPropertyValue('--light-x')).toBe('150px');
    expect(light.style.getPropertyValue('--light-y')).toBe('60px');
    expect(light.style.transform).toBe('');
    expect(light).toHaveClass('is-on');
  });

  it('tilts the card under the pointer', () => {
    const { card, move } = setup(false);
    move(150, 60);
    expect(card.style.getPropertyValue('--ry')).not.toBe('');
  });

  it('with reduced motion: no tilt and no moving light (P-03)', () => {
    const { card, light, move } = setup(true);
    move(150, 60);
    expect(card.style.getPropertyValue('--rx')).toBe('');
    expect(card.style.getPropertyValue('--ry')).toBe('');
    expect(light.style.getPropertyValue('--light-x')).toBe('');
    expect(light).not.toHaveClass('is-on');
  });

  it('a move still waiting for its frame does nothing once the pointer leaves (P-10)', () => {
    const { card, light, move, queueMove, runFrame, leave } = setup(false);
    move(150, 60);
    queueMove(20, 10);
    leave();
    runFrame();
    expect(light).not.toHaveClass('is-on');
    expect(light.style.getPropertyValue('--light-x')).toBe('150px');
    expect(card.style.getPropertyValue('--rx')).toBe('');
    expect(card.style.getPropertyValue('--ry')).toBe('');
  });

  it('follows the pointer again when it comes back (P-10)', () => {
    const { card, light, move, queueMove, runFrame, leave } = setup(false);
    queueMove(20, 10);
    leave();
    runFrame();
    move(150, 60);
    expect(light).toHaveClass('is-on');
    expect(light.style.getPropertyValue('--light-x')).toBe('150px');
    expect(card.style.getPropertyValue('--ry')).not.toBe('');
  });

  it('unmounting cancels the waiting move, clears the tilt and stops listening (P-10)', () => {
    const { card, light, move, queueMove, runFrame, unmount } = setup(false);
    move(150, 60);
    queueMove(20, 10);
    unmount();
    expect(vi.getTimerCount()).toBe(0);
    runFrame();
    move(30, 30);
    expect(light.style.getPropertyValue('--light-x')).toBe('150px');
    expect(card.style.getPropertyValue('--rx')).toBe('');
  });
});
