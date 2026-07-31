// @ts-check
import { defineConfig } from 'eslint/config';
import pluginRouter from '@tanstack/eslint-plugin-router';

const routerFlat = pluginRouter.configs['flat/recommended'];

/**
 * Config for Tanstack libs
 * @type {import("eslint").Linter.Config[]}
 */

export const tanstackConfig = defineConfig(routerFlat, {
  files: ['**/*.{ts,tsx}'],
  rules: {
    '@typescript-eslint/only-throw-error': [
      'error',
      {
        allow: [
          {
            from: 'package',
            package: '@tanstack/router-core',
            name: 'Redirect',
          },
          {
            from: 'package',
            package: '@tanstack/router-core',
            name: 'NotFoundError',
          },
        ],
      },
    ],
  },
});
