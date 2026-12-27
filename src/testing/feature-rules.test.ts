import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { ESLint } from 'eslint';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { pathInside } from './feature-folders';

// The rules of eslint.features.mjs really fail. The files are real while the
// test runs (typed linting needs them on disk) and are removed afterwards.
const root = path.resolve(import.meta.dirname, '../..');
const FEATURE = `zz-rules-${process.pid}`;
const RULE = '@typescript-eslint/no-restricted-imports';
const at = `@/features/${FEATURE}`;
const useState = 'import { useState } from "react";\nexport const x = useState;\n';
const action = `import { save } from "${at}/actions";\nexport const x = save;\n`;

const loadPrivatePart = `export const x = () => import("${at}/components/card/photo");\n`;

const GOOD: Record<string, string> = {
  'actions.ts': 'export const save = 1;\nexport type Saved = number;\n',
  'components/card/photo.tsx': 'export const Photo = 1;\n',
  'components/card/card.tsx': 'export { Photo as Card } from "./photo";\n',
  'components/typed.tsx': `import type { Saved } from "${at}/actions";\nexport const x: Saved = 1;\n`,
  'components/stateful.tsx': useState,
  'forms/x-form/use-x-form.ts': useState + `export { save } from "${at}/actions";\n`,
  'forms/x-form/x-form.tsx': 'export { x as XForm } from "./use-x-form";\n',
  'hooks/use-save.ts': action,
  'hooks/use-loaded-action.ts': `export const x = () => import("${at}/actions");\n`,
  'components/typed-by-import.ts': `export type X = import("${at}/actions").Saved;\n`,
  'components/loaded-main-component.ts': `export const x = () => import("${at}/components/card/card");\n`,
  [`${FEATURE}-page.tsx`]: `export { Card } from "${at}/components/card/card";\nexport { XForm } from "${at}/forms/x-form/x-form";\n`,
};
const BAD: Record<string, string> = {
  'components/private-part.tsx': `export { Photo } from "${at}/components/card/photo";\n`,
  'hooks/private-form-hook.ts': `export { x } from "${at}/forms/x-form/use-x-form";\n`,
  'components/calls-action.tsx': action,
  'components/calls-action-too.ts': action,
  'utils/calls-action.ts': action,
  'hooks/not-a-hook.ts': action,
  'forms/x-form/not-a-hook.ts': action,
  'components/with-extension.ts': `import { save } from "${at}/actions.js";\nexport const x = save;\n`,
  'components/loads-action.ts': `export const x = () => import("${at}/actions");\n`,
  'components/loads-private-part.ts': loadPrivatePart,
  'hooks/use-loads-private-part.ts': loadPrivatePart,
  'forms/x-form/loads-private-part.tsx': loadPrivatePart,
  'forms/x-form/calls-action.tsx': action,
  'forms/x-form/holds-state.tsx': useState,
};
const GOOD_APP: Record<string, string> = {
  'good.tsx': `export { Card } from "${at}/${FEATURE}-page";\n`,
  'loaded-page.tsx': `export const x = () => import("${at}/${FEATURE}-page");\n`,
};
const BAD_APP: Record<string, string> = {
  'bad.tsx': `export { Card } from "${at}/components/card/card";\n`,
  'loads-component.tsx': `export const x = () => import("${at}/components/card/card");\n`,
};
const inApp = (files: Record<string, string>) => Object.keys(files).map((name) => `app:${name}`);

const featureDir = path.join(root, 'src/features', FEATURE);
const appDir = path.join(root, 'src/app', FEATURE);
const broken = new Map<string, string[]>();

function write(dir: string, files: Record<string, string>) {
  for (const [name, code] of Object.entries(files)) {
    mkdirSync(path.dirname(path.join(dir, name)), { recursive: true });
    writeFileSync(path.join(dir, name), code);
  }
}

describe('feature rules', { timeout: 120_000 }, () => {
  beforeAll(async () => {
    write(featureDir, { ...GOOD, ...BAD });
    write(appDir, { ...GOOD_APP, ...BAD_APP });
    const results = await new ESLint({ cwd: root, ignore: false }).lintFiles([featureDir, appDir]);
    for (const r of results) {
      const dir = r.filePath.startsWith(appDir) ? appDir : featureDir;
      const name = (dir === appDir ? 'app:' : '') + pathInside(dir, r.filePath);
      broken.set(
        name,
        r.messages.map((m) => m.ruleId ?? m.message),
      );
    }
  }, 120_000);
  afterAll(() => {
    rmSync(featureDir, { recursive: true, force: true });
    rmSync(appDir, { recursive: true, force: true });
  });

  it.each([...Object.keys(BAD), ...inApp(BAD_APP)])('fails: %s', (name) => {
    expect(broken.get(name)).toEqual([name.includes('loads-') ? 'no-restricted-syntax' : RULE]);
  });
  it.each([...Object.keys(GOOD), ...inApp(GOOD_APP)])('passes: %s', (name) => {
    expect(broken.get(name)).toEqual([]);
  });
  it('finds every file by its name on Windows too', () => {
    const dir = 'C:\\site\\src\\features\\menu';
    for (const name of [...Object.keys(GOOD), ...Object.keys(BAD)]) {
      expect(pathInside(dir, path.win32.join(dir, name), path.win32)).toBe(name);
    }
  });
});
