// @ts-check
import globals from 'globals';
import { defineConfig } from 'eslint/config';
import plugin from 'eslint-plugin-solid';
import { baseConfig } from './base.js';

const solidFlatTypescript = /** @type {import('eslint/config').Config} */ (
  /** @type {unknown} */ (plugin.configs['flat/typescript'])
);

/**
 * Config for SolidJS apps
 * @type {import("eslint").Linter.Config[]}
 */

export const solidJsAppConfig = defineConfig(
  ...baseConfig,
  {
    languageOptions: {
      globals: globals.browser,
    },
  },
  solidFlatTypescript
);
