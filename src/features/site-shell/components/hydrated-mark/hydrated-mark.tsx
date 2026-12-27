'use client';

import { useEffect } from 'react';
import { HYDRATED_ATTR } from '@/core/theme';

/**
 * Marks <html> as hydrated. Without the mark, the theme boot script's failsafe turns the
 * scroll animations off after 4 seconds. Renders nothing.
 */
export function HydratedMark() {
  useEffect(() => {
    document.documentElement.setAttribute(HYDRATED_ATTR, '');
  }, []);

  return null;
}
