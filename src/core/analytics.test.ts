import { describe, expect, it } from 'vitest';
import { track } from './analytics';

describe('track', () => {
  it('names the event', () => {
    expect(track('cv-download')).toEqual({ 'data-umami-event': 'cv-download' });
  });

  it('adds one data attribute per property', () => {
    expect(track('contact-click', { channel: 'gmail', location: 'contact' })).toEqual({
      'data-umami-event': 'contact-click',
      'data-umami-event-channel': 'gmail',
      'data-umami-event-location': 'contact',
    });
  });
});
