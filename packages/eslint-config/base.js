// @ts-check
import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import { defineConfig, globalIgnores } from 'eslint/config';
import eslintConfigPrettier from 'eslint-config-prettier';
import turbo from 'eslint-plugin-turbo';

/** @type {import("eslint").Linter.Config} */
const turboRecommended = /** @type {any} */ (turbo.configs?.['flat/recommended']);

/**
 * Base eslint config for all projects
 * @type {import("eslint").Linter.Config[]}
 */
export const baseConfig = defineConfig(
  globalIgnores(['dist/**', 'dev-dist/**', '**/routeTree.gen.ts', '**/pnpm-lock.yaml']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended,
      ...tseslint.configs.strictTypeChecked,
      ...tseslint.configs.stylisticTypeChecked,
    ],
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
    rules: {
      'no-unused-vars': 'off',
      '@typescript-eslint/no-unused-vars': 'off',
    },
  },
  {
    files: ['**/*.{js,jsx,mjs,cjs}'],
    extends: [js.configs.recommended],
    languageOptions: {
      parserOptions: {
        ecmaFeatures: { jsx: true },
      },
    },
  },
  turboRecommended,
  eslintConfigPrettier
);
