import { ESLint } from 'eslint';
import { describe, expect, it } from 'vitest';

// The architecture rules of eslint.config.mjs really fail on bad code. Each case lints a
// snippet as if it were the content of an existing file, so the real config, the folder
// boundaries and typed linting all apply, and nothing is written to disk.
const CORE = 'src/core/theme.ts';
const BROWSER = 'src/browser/theme.ts';
const SHARED = 'src/components/ui/icon/icon.tsx';
const FEATURE = 'src/features/home/components/hero/hero.tsx';
const ROUTE = 'src/app/page.tsx';
const TEST_FILE = 'src/core/theme.test.ts';

const PACKAGES = 'no-restricted-imports';
const BOUNDARIES = 'boundaries/dependencies';
const ARCHITECTURE_RULES = [PACKAGES, BOUNDARIES];

const eslint = new ESLint();

/** The architecture rules broken when `file` imports `source`. */
async function brokenRules(file: string, source: string): Promise<(string | null)[]> {
  const code = `import * as imported from '${source}';\nexport const used = imported;\n`;
  const [result] = await eslint.lintText(code, { filePath: file });
  const messages = result?.messages ?? [];
  expect(messages.filter((message) => message.fatal)).toEqual([]);
  return messages
    .map((message) => message.ruleId)
    .filter((rule) => rule !== null && ARCHITECTURE_RULES.includes(rule));
}

describe('architecture lint rules', { timeout: 60_000 }, () => {
  it.each([
    'fs',
    'fs/promises',
    'node:fs',
    'node:fs/promises',
    'path',
    'node:path',
    'node:test',
    'react',
    'react/jsx-runtime',
    'react-dom',
    'next',
    'next/navigation',
  ])('core/ may not import %s', async (source) => {
    expect(await brokenRules(CORE, source)).toEqual([PACKAGES]);
  });

  it.each([
    ['core/', CORE],
    ['browser/', BROWSER],
    ['components/', SHARED],
    ['a feature', FEATURE],
    ['a route', ROUTE],
  ])('%s may not import testing/', async (_name, file) => {
    expect(await brokenRules(file, '@/testing/match-media')).toEqual([BOUNDARIES]);
  });

  it.each([
    ['a feature', 'another feature', FEATURE, '@/features/site-shell/components/brand/brand'],
    ['components/', 'browser/', SHARED, '@/browser/theme'],
    ['components/', 'a feature', SHARED, '@/features/site-shell/components/brand/brand'],
    ['core/', 'browser/', CORE, '@/browser/theme'],
    ['core/', 'components/', CORE, '@/components/ui/icon/icon'],
  ])('%s may not import %s', async (_from, _to, file, source) => {
    expect(await brokenRules(file, source)).toEqual([BOUNDARIES]);
  });

  it.each([
    ['core/', CORE, '../browser/theme', [PACKAGES, BOUNDARIES]],
    ['a feature', FEATURE, '../../../../core/site', [PACKAGES]],
  ])('%s uses the @/ alias to leave its folder (ST-4)', async (_name, file, source, rules) => {
    expect((await brokenRules(file, source)).sort()).toEqual([...rules].sort());
  });

  it.each([
    ['core/ to core/, by alias', CORE, '@/core/site'],
    ['core/ to core/, in the same folder', CORE, './site'],
    ['core/ to a local module named like a Node built-in', CORE, './path'],
    ['core/ to an aliased module named like a Node built-in', CORE, '@/core/path'],
    ['a feature to core/', FEATURE, '@/core/site'],
    ['a feature to browser/', FEATURE, '@/browser/theme'],
    ['a feature to its own parts', FEATURE, '@/features/home/components/about/about'],
    ['a route to a feature', ROUTE, '@/features/home/home-page'],
    ['a core/ test to testing/', TEST_FILE, '@/testing/match-media'],
    ['a core/ test to Node', TEST_FILE, 'node:fs'],
  ])('allows %s', async (_name, file, source) => {
    expect(await brokenRules(file, source)).toEqual([]);
  });

  it.each(['js', 'jsx', 'mjs', 'ts', 'tsx', 'mts', 'cts'])(
    'covers .%s files',
    async (extension) => {
      const config = (await eslint.calculateConfigForFile(`src/core/example.${extension}`)) as {
        rules: Record<string, unknown[]>;
      };
      for (const rule of [...ARCHITECTURE_RULES, 'no-restricted-globals']) {
        expect(config.rules[rule]?.[0], rule).toBe(2);
      }
    },
  );
});
