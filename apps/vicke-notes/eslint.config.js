// @ts-check
import { solidJsAppConfig } from '@vickevire909/eslint-config/solid-js-app';
import { tanstackConfig } from '@vickevire909/eslint-config/tanstack';
import { defineConfig } from 'eslint/config';

/** @type {import("eslint").Linter.Config[]} */
export default defineConfig(solidJsAppConfig, tanstackConfig);
