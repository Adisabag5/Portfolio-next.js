import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Headline } from './headline';

describe('Headline', () => {
  it('reads as one heading across its lines', () => {
    render(<Headline as="h1" lines={['Hi, it’s me', 'Adi']} />);
    expect(screen.getByRole('heading', { level: 1, name: 'Hi, it’s me Adi' })).toBeInTheDocument();
  });

  it('is an h2 by default', () => {
    render(<Headline lines={['Selected work']} />);
    expect(screen.getByRole('heading', { level: 2, name: 'Selected work' })).toBeInTheDocument();
  });

  it('keeps every word when only part is highlighted', () => {
    render(<Headline lines={['I own features from', 'idea to deploy']} highlight={0.5} />);
    expect(
      screen.getByRole('heading', { name: 'I own features from idea to deploy' }),
    ).toBeInTheDocument();
  });
});
