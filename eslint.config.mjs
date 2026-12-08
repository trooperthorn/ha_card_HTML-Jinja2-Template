import { defineConfig } from 'eslint/config';
import tseslint from 'typescript-eslint';
import prettierRecommended from 'eslint-plugin-prettier/recommended';

// Flat config replacing .eslintrc.js: ESLint 8 and typescript-eslint 7 carried
// npm audit findings and are end of life. Same rule set as before: the
// typescript-eslint recommended rules plus Prettier.
export default defineConfig(
  { ignores: ['dist/**', 'node_modules/**'] },
  tseslint.configs.recommended,
  prettierRecommended,
);
