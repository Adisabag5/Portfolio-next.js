import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { TOOLBOX } from './toolbox';

describe('TOOLBOX', () => {
  it('points every logo at a file in public/logos', () => {
    for (const tool of TOOLBOX) {
      expect(existsSync(join(process.cwd(), 'public', 'logos', tool.logo)), tool.logo).toBe(true);
    }
  });
});
