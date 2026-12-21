import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { DARK_QUERY } from '@/core/theme';
import { stubMatchMedia } from '@/testing/match-media';
import { ThemeToggle } from './theme-toggle';

const root = document.documentElement;

describe('ThemeToggle', () => {
  it('shows the theme already on the page', () => {
    root.dataset.theme = 'dark';
    render(<ThemeToggle />);
    expect(screen.getByRole('button', { name: 'Switch to light theme' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
  });

  it('switches the theme and remembers the choice', async () => {
    const user = userEvent.setup();
    root.dataset.theme = 'light';
    render(<ThemeToggle />);

    await user.click(screen.getByRole('button', { name: 'Switch to dark theme' }));

    expect(root.dataset.theme).toBe('dark');
    expect(localStorage.getItem('theme')).toBe('dark');
    expect(screen.getByRole('button', { name: 'Switch to light theme' })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Switch to light theme' }));
    expect(root.dataset.theme).toBe('light');
    expect(localStorage.getItem('theme')).toBe('light');
  });

  it('works from the keyboard', async () => {
    const user = userEvent.setup();
    root.dataset.theme = 'light';
    render(<ThemeToggle />);

    await user.tab();
    expect(screen.getByRole('button')).toHaveFocus();
    await user.keyboard('{Enter}');
    expect(root.dataset.theme).toBe('dark');
  });

  it('follows the OS until the visitor picks a theme', async () => {
    const setSystem = stubMatchMedia({ [DARK_QUERY]: false });
    root.dataset.theme = 'light';
    render(<ThemeToggle />);

    act(() => setSystem(DARK_QUERY, true));
    expect(root.dataset.theme).toBe('dark');
    expect(screen.getByRole('button', { name: 'Switch to light theme' })).toBeInTheDocument();

    await userEvent.setup().click(screen.getByRole('button'));
    act(() => setSystem(DARK_QUERY, true));
    expect(root.dataset.theme).toBe('light');
  });
});
