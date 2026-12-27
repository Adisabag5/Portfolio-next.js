import { existsSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { featureFolderProblems, pathInside } from './feature-folders';
import notConverted from './features-not-converted.json';

const NOT_CONVERTED: readonly string[] = notConverted;

const root = path.resolve(import.meta.dirname, '../features');
const features = readdirSync(root, { withFileTypes: true })
  // zz-…: the temporary feature of feature-rules.test.ts, which may run at the same time.
  .filter((entry) => entry.isDirectory() && !entry.name.startsWith('zz-'))
  .map((entry) => entry.name);

function filesOf(feature: string): string[] {
  const dir = path.join(root, feature);
  return readdirSync(dir, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => pathInside(dir, path.join(entry.parentPath, entry.name)));
}

const GOOD = [
  'menu-page.tsx',
  'menu-page.test.tsx',
  'menu-page.module.scss',
  'actions.ts',
  'types.ts',
  'components/order-bar.tsx',
  'components/dish-card/dish-card.tsx',
  'components/dish-card/dish-photo.tsx',
  'forms/order-form/order-form.tsx',
  'forms/order-form/use-order-form.ts',
  'hooks/use-cart.ts',
];

describe('feature folders', () => {
  it('every converted feature has the agreed shape', () => {
    const problems = features
      .filter((feature) => !NOT_CONVERTED.includes(feature))
      .flatMap((feature) =>
        featureFolderProblems(feature, filesOf(feature)).map((p) => `${feature}: ${p}`),
      );
    expect(problems).toEqual([]);
  });

  it('the not-converted list names only features that exist', () => {
    expect(NOT_CONVERTED.filter((name) => !existsSync(path.join(root, name)))).toEqual([]);
  });

  it('accepts a good feature', () => {
    expect(featureFolderProblems('menu', GOOD)).toEqual([]);
  });

  it('accepts a good feature on Windows', () => {
    const dir = 'C:\\site\\src\\features\\menu';
    const files = GOOD.map((file) => pathInside(dir, path.win32.join(dir, file), path.win32));
    expect(files).toContain('components/dish-card/dish-card.tsx');
    expect(featureFolderProblems('menu', files)).toEqual([]);
  });

  it.each([
    ['no page', GOOD.filter((f) => f !== 'menu-page.tsx'), 'main file'],
    ['two main files', [...GOOD, 'menu-layout.tsx'], 'main file'],
    ['a loose file at the top', [...GOOD, 'sheet.tsx'], 'sit at the top'],
    ['a loose stylesheet at the top', [...GOOD, 'sheet.module.scss'], 'sit at the top'],
    [
      "styles of a main file that isn't there",
      [...GOOD, 'menu-layout.module.scss'],
      'sit at the top',
    ],
    ['an unknown folder', [...GOOD, 'helpers/x.ts'], 'unknown folder'],
    ['folders too deep', [...GOOD, 'components/a/b/c.tsx'], 'too many folders'],
    [
      'a folder without its main component',
      [...GOOD, 'components/tabs/tab.tsx'],
      'has no tabs.tsx',
    ],
    ['a form without a folder', [...GOOD, 'forms/x-form.tsx'], 'own folder'],
    ['a form without its hook', [...GOOD, 'forms/x-form/x-form.tsx'], 'has no use-x-form.ts'],
  ])('rejects: %s', (_label, files, problem) => {
    expect(featureFolderProblems('menu', files).join('\n')).toContain(problem);
  });
});
