import { builtinModules } from 'node:module';
import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';
import prettier from 'eslint-config-prettier/flat';
import boundaries from 'eslint-plugin-boundaries';
import tseslint from 'typescript-eslint';
import { featureRules } from './eslint.features.mjs';

// jsx-a11y ships inside eslint-config-next (which turns on only a few of its rules).
// Reuse that plugin instance for the full recommended set instead of installing a
// second copy: its own peer range does not accept ESLint 10 yet.
const jsxA11y = nextVitals.find((config) => config.plugins?.['jsx-a11y'])?.plugins['jsx-a11y'];
if (!jsxA11y) throw new Error('eslint-config-next no longer provides jsx-a11y');

// Folder boundaries from the React + Next standard, §3 (ST-1…ST-6).
const ELEMENTS = [
  { type: 'app', pattern: 'src/app' },
  { type: 'feature', pattern: 'src/features/*', capture: ['feature'] },
  { type: 'components', pattern: 'src/components' },
  { type: 'server', pattern: 'src/server' },
  { type: 'browser', pattern: 'src/browser' },
  { type: 'core', pattern: 'src/core' },
  { type: 'i18n', pattern: 'src/i18n' },
  { type: 'styles', pattern: 'src/styles' },
  { type: 'testing', pattern: 'src/testing' },
];

const ALL_BUT_TESTING = [
  'app',
  'feature',
  'components',
  'server',
  'browser',
  'core',
  'i18n',
  'styles',
];
const allowTo = (...types) => ({ to: { element: { types } } });

// The architecture rules cover every source extension, so a new .js or .mts file can't
// step around them.
const SOURCE = '*.{js,jsx,mjs,ts,tsx,mts,cts}';
const TESTS = '**/*.test.{ts,tsx}';

// Restricted imports. ESLint keeps only the last `no-restricted-imports` that matches a
// file, so core/ repeats the alias rule beside its own.
const ALIAS_ACROSS_FOLDERS = {
  regex: String.raw`^\.\.(/|$)`,
  message: "Use the '@/' alias to import from another folder (ST-4).",
};
// Anchored regexes, so a local './path' or '@/core/path' is not mistaken for Node's 'path'.
const NODE_BUILT_INS = {
  regex: `^(node:.*|(${builtinModules.join('|')})(/.*)?)$`,
  message: 'core/ is pure TypeScript (no Node built-ins).',
};

export default defineConfig([
  ...nextVitals,
  ...nextTs,

  // Typed linting (TO-1), TypeScript files only.
  {
    files: ['**/*.{ts,tsx,mts,cts}'],
    extends: [tseslint.configs.recommendedTypeCheckedOnly],
    languageOptions: { parserOptions: { projectService: true } },
    rules: {
      '@typescript-eslint/no-floating-promises': 'error',
      '@typescript-eslint/no-explicit-any': 'error',
    },
  },

  // Accessibility (UI-11…UI-14): the full recommended jsx-a11y set.
  {
    files: ['**/*.{jsx,tsx}'],
    rules: jsxA11y.flatConfigs.recommended.rules,
  },

  // Import boundaries and no cycles (ST-1…ST-6). Tests may import anything (§3 table).
  {
    files: [`src/**/${SOURCE}`],
    ignores: [TESTS],
    plugins: { boundaries },
    settings: { 'boundaries/elements': ELEMENTS },
    rules: {
      'import/no-cycle': 'error',
      'no-restricted-imports': ['error', { patterns: [ALIAS_ACROSS_FOLDERS] }],
      'boundaries/no-unknown-files': 'error',
      'boundaries/dependencies': [
        'error',
        {
          default: 'disallow',
          policies: [
            { from: { element: { type: 'app' } }, allow: allowTo(...ALL_BUT_TESTING) },
            // ST-1: a feature imports itself, never another feature. It may use server/
            // only from server files; this static site has no server/, so that
            // permission is left out until it is needed.
            {
              from: { element: { type: 'feature' } },
              allow: [
                {
                  to: {
                    element: {
                      type: 'feature',
                      captured: { feature: '{{ from.element.captured.feature }}' },
                    },
                  },
                },
                allowTo('components', 'core', 'i18n', 'browser'),
              ],
            },
            {
              from: { element: { type: 'components' } },
              allow: allowTo('components', 'core', 'i18n'),
            },
            { from: { element: { type: 'server' } }, allow: allowTo('server', 'core') },
            { from: { element: { type: 'browser' } }, allow: allowTo('core') },
            { from: { element: { type: 'core' } }, allow: allowTo('core') },
            { from: { element: { types: ['i18n', 'styles'] } }, allow: allowTo('core') },
            {
              from: { element: { type: 'testing' } },
              allow: allowTo(...ALL_BUT_TESTING, 'testing'),
            },
          ],
        },
      ],
    },
  },

  // core/ is pure TypeScript: no React, Next, I/O, window or environment (§3 table).
  {
    files: [`src/core/**/${SOURCE}`],
    ignores: [TESTS],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            ALIAS_ACROSS_FOLDERS,
            NODE_BUILT_INS,
            {
              group: ['react', 'react-*', 'next', 'next/*'],
              message: 'core/ is pure TypeScript (no React or Next).',
            },
          ],
        },
      ],
      'no-restricted-globals': ['error', 'window', 'document', 'localStorage', 'fetch'],
      'no-restricted-properties': [
        'error',
        { object: 'process', property: 'env', message: 'core/ never reads the environment.' },
      ],
    },
  },

  // The inside of a feature: main file, private parts, forms and actions (code guide, §3 and §7).
  ...featureRules,

  {
    // Static export: every image is pre-sized in /public and served as is, so
    // next/image would add nothing but a wrapper (exception UI-9 in CLAUDE.md).
    rules: { '@next/next/no-img-element': 'off' },
  },
  prettier,
  globalIgnores(['.next/**', 'out/**', 'next-env.d.ts', 'playwright-report/**', 'test-results/**']),
]);
