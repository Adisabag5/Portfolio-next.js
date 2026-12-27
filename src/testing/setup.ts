import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';
import { stubMatchMedia } from './match-media';

// jsdom has no matchMedia; every test starts with a light, mouse-less system.
stubMatchMedia({});

afterEach(() => {
  cleanup();
  localStorage.clear();
  document.documentElement.removeAttribute('data-theme');
  document.documentElement.className = '';
  stubMatchMedia({});
});
