// @ts-check
import eslint from '@eslint/js';
import eslintPluginPrettierRecommended from 'eslint-plugin-prettier/recommended';
import globals from 'globals';
import tseslint from 'typescript-eslint';
import featureStructurePlugin from './eslint-rules/feature-structure.mjs';

export default tseslint.config(
  {
    ignores: ['eslint.config.mjs', 'eslint-rules/**', 'scripts/**'],
  },
  eslint.configs.recommended,
  ...tseslint.configs.recommendedTypeChecked,
  eslintPluginPrettierRecommended,
  {
    languageOptions: {
      globals: {
        ...globals.node,
        ...globals.jest,
      },
      sourceType: 'commonjs',
      parserOptions: {
        projectService: true,
      },
    },
  },
  {
    rules: {
      '@typescript-eslint/no-explicit-any': 'off',
      'prettier/prettier': 'off',
      '@typescript-eslint/no-floating-promises': 'warn',
      '@typescript-eslint/no-unsafe-argument': 'warn',
      'feature-structure/enforce-feature-folders': 'error',
      'feature-structure/enforce-service-suffix': 'error',
      'feature-structure/enforce-singular-entity-table': 'error',
      'feature-structure/enforce-entity-extends-extender': 'error',
      'feature-structure/no-hard-delete-repository': 'error',
      'feature-structure/no-cross-module-imports': 'error',
      'feature-structure/no-repository-in-controllers': 'error',
      'feature-structure/enforce-controller-class-suffix': 'error',
      'feature-structure/enforce-service-class-suffix': 'error',
      'feature-structure/enforce-dto-class-suffix': 'error',
      'feature-structure/enforce-swagger-helper': 'error',
      'feature-structure/enforce-swagger-dto-decorators': 'error',
      'feature-structure/no-raw-error-throw': 'error',
      'max-len': [
        'error',
        {
          code: 120,
          ignoreUrls: true,
          ignoreStrings: false,
          ignoreTemplateLiterals: false,
          ignoreRegExpLiterals: true,
          ignoreComments: false,
        },
      ],
    },
    plugins: {
      'feature-structure': featureStructurePlugin,
    },
  },
);
