import { render, screen, within } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { SiteNav } from './site-nav';

const pathname = vi.hoisted(() => ({ current: '/' }));
vi.mock('next/navigation', () => ({ usePathname: () => pathname.current }));

function navLinks() {
  return within(screen.getByRole('navigation', { name: 'Main' }));
}

describe('SiteNav', () => {
  beforeEach(() => {
    document.documentElement.dataset.theme = 'light';
  });

  it('marks Home as the current page only on /', () => {
    pathname.current = '/';
    render(<SiteNav />);
    expect(navLinks().getByRole('link', { name: 'Home' })).toHaveAttribute('aria-current', 'page');
    expect(navLinks().getByRole('link', { name: 'Projects' })).not.toHaveAttribute('aria-current');
  });

  it('keeps a section current on its sub-pages', () => {
    pathname.current = '/projects/beat-it';
    render(<SiteNav />);
    expect(navLinks().getByRole('link', { name: 'Projects' })).toHaveAttribute(
      'aria-current',
      'page',
    );
    expect(navLinks().getByRole('link', { name: 'Home' })).not.toHaveAttribute('aria-current');
  });

  it('does not treat a path that only starts with the same letters as a sub-page', () => {
    pathname.current = '/workshop';
    render(<SiteNav />);
    expect(navLinks().getByRole('link', { name: 'Work' })).not.toHaveAttribute('aria-current');
  });

  it('offers the CV as a download and the theme switch', () => {
    render(<SiteNav />);
    const cv = screen.getByRole('link', { name: 'Download CV' });
    expect(cv).toHaveAttribute('href', '/Adi-Sabag-CV.pdf');
    expect(cv).toHaveAttribute('download');
    expect(cv).toHaveAttribute('data-umami-event', 'cv-download');
    expect(screen.getByRole('button', { name: 'Switch to dark theme' })).toBeInTheDocument();
  });

  it('links the brand home', () => {
    render(<SiteNav />);
    expect(screen.getByRole('link', { name: 'Adi Sabag — home' })).toHaveAttribute('href', '/');
  });
});
