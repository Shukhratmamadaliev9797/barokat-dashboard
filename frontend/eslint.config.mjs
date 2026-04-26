import nx from '@nx/eslint-plugin';
import { rules as typographyRules } from './tools/eslint/typography-rules.mjs';

export default [
  ...nx.configs['flat/base'],
  ...nx.configs['flat/typescript'],
  ...nx.configs['flat/javascript'],
  {
    ignores: [
      '**/dist',
      '**/out-tsc',
      '**/vite.config.*.timestamp*',
      '**/vitest.config.*.timestamp*',
      '**/test-output',
      '**/build',
      '**/.react-router',
      '**/.__mf__temp',
    ],
  },
  {
    files: ['**/*.ts', '**/*.tsx', '**/*.js', '**/*.jsx'],
    rules: {
      '@nx/enforce-module-boundaries': [
        'error',
        {
          enforceBuildableLibDependency: false,
          allow: ['^.*/eslint(\\.base)?\\.config\\.[cm]?[jt]s$'],
          depConstraints: [
            {
              sourceTag: 'type:app',
              onlyDependOnLibsWithTags: [
                'type:ui',
                'type:api',
                'type:shared',
                'type:store',
                'type:interfaces',
                'type:feature',
                'type:i18n',
              ],
            },
            {
              sourceTag: 'type:e2e',
              onlyDependOnLibsWithTags: ['type:app'],
            },
            {
              sourceTag: 'type:feature',
              onlyDependOnLibsWithTags: [
                'type:ui',
                'type:api',
                'type:shared',
                'type:store',
                'type:interfaces',
                'type:i18n',
              ],
            },
            {
              sourceTag: 'type:ui',
              onlyDependOnLibsWithTags: [
                'type:ui',
                'type:shared',
                'type:interfaces',
                'type:i18n',
              ],
            },
            {
              sourceTag: 'type:api',
              onlyDependOnLibsWithTags: [
                'type:api',
                'type:shared',
                'type:interfaces',
              ],
            },
            {
              sourceTag: 'type:store',
              onlyDependOnLibsWithTags: [
                'type:store',
                'type:shared',
                'type:interfaces',
                'type:api',
              ],
            },
            {
              sourceTag: 'type:shared',
              onlyDependOnLibsWithTags: ['type:shared', 'type:interfaces'],
            },
            {
              sourceTag: 'type:interfaces',
              onlyDependOnLibsWithTags: ['type:interfaces'],
            },
            {
              sourceTag: 'type:i18n',
              onlyDependOnLibsWithTags: [
                'type:i18n',
                'type:shared',
                'type:interfaces',
              ],
            },
          ],
        },
      ],
    },
  },
  {
    files: ['**/*.ts', '**/*.tsx', '**/*.js', '**/*.jsx'],
    ignores: ['**/libs/ui/src/lib/tokens/design.ts'],
    plugins: {
      'smart-city': {
        rules: typographyRules,
      },
    },
    rules: {
      'no-console': ['error', { allow: ['warn', 'error'] }],
      'smart-city/typography-only-text': 'error',
      'smart-city/i18n-require-t': 'error',
      'smart-city/no-raw-color-literals': 'error',
      'smart-city/component-max-lines': 'error',
      'smart-city/no-inline-api-paths': 'error',
      'smart-city/interfaces-require-dts': 'error',
      'smart-city/require-permission-guard': 'error',
    },
  },
  {
    files: [
      '**/*.ts',
      '**/*.tsx',
      '**/*.cts',
      '**/*.mts',
      '**/*.js',
      '**/*.jsx',
      '**/*.cjs',
      '**/*.mjs',
    ],
    // Override or add rules here
    rules: {},
  },
];
