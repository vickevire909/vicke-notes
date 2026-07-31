// @ts-check
import pluginReactHooks from 'eslint-plugin-react-hooks';
import pluginReact from 'eslint-plugin-react';
import globals from 'globals';
import { baseConfig } from './base.js';
import { defineConfig } from 'eslint/config';

/**
 * Config for libraries that use React
 * @type {import("eslint").Linter.Config[]}
 */

export const reactLibraryConfig = defineConfig(
  ...baseConfig,
  {
    extends: [pluginReact.configs.flat.recommended ?? []],
    settings: {
      react: {
        version: 'detect',
      },
    },
  },
  {
    languageOptions: {
      ...pluginReact.configs.flat.recommended?.languageOptions,
      globals: {
        ...globals.serviceworker,
        ...globals.browser,
      },
    },
  },
  pluginReactHooks.configs.flat.recommended
);
