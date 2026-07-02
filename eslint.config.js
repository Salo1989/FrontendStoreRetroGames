import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  // Ignore generated production build output during linting.
  globalIgnores(['dist']),
  {
    // Apply lint rules to all JavaScript and JSX source files.
    files: ['**/*.{js,jsx}'],
    extends: [
      js.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      // Browser globals allow DOM APIs like document and window.
      globals: globals.browser,
      // Enable JSX parsing for React component files.
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
  },
])
