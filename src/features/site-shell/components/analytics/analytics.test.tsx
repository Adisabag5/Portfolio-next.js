import { render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

// next/script adds its tag to the page by itself; here it only shows what it was given.
vi.mock('next/script', () => ({
  default: (props: { src: string; 'data-domains': string }) => (
    <div data-testid="tracker" data-src={props.src} data-domains={props['data-domains']} />
  ),
}));

/** The settings are read once, when the module loads. */
async function renderAnalytics() {
  vi.resetModules();
  const { Analytics } = await import('./analytics');
  render(<Analytics />);
  return screen.getByTestId('tracker');
}

afterEach(() => vi.unstubAllEnvs());

describe('Analytics', () => {
  it("loads Umami's own script by default, for the live site only", async () => {
    vi.stubEnv('NEXT_PUBLIC_UMAMI_SCRIPT_URL', undefined);
    vi.stubEnv('NEXT_PUBLIC_UMAMI_DOMAINS', undefined);
    const tracker = await renderAnalytics();
    expect(tracker).toHaveAttribute('data-src', 'https://cloud.umami.is/script.js');
    expect(tracker).toHaveAttribute('data-domains', 'adisabag.vercel.app');
  });

  it('loads the configured script instead (P-07)', async () => {
    vi.stubEnv('NEXT_PUBLIC_UMAMI_SCRIPT_URL', 'https://stats.example/tracker.js');
    const tracker = await renderAnalytics();
    expect(tracker).toHaveAttribute('data-src', 'https://stats.example/tracker.js');
  });
});
