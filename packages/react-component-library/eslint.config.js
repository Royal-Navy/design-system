const globals = require('globals')
const royalNavyConfig = require('@royalnavy/eslint-config-react')
const playwrightPlugin = require('eslint-plugin-playwright')
const storybookPlugin = require('eslint-plugin-storybook')

module.exports = [
  {
    ignores: [
      'webpack',
      '.storybook',
      'jest.config.js',
      'babel.config.js',
      '**/*.d.ts',
    ],
  },
  ...royalNavyConfig,
  ...storybookPlugin.configs['flat/recommended'],
  {
    languageOptions: {
      parserOptions: {
        tsconfigRootDir: __dirname,
        project: './tsconfig.eslint.json',
      },
    },
  },
  {
    files: ['**/*.stories.tsx'],
    rules: {
      'jsx-a11y/anchor-is-valid': 'off',
      'react/no-unknown-property': ['error', { ignore: ['css'] }],
    },
  },
  {
    files: ['**/*.test.tsx'],
    rules: {
      'no-promise-executor-return': 'off',
    },
  },
  {
    files: ['*.js'],
    languageOptions: {
      parserOptions: {
        project: null,
      },
    },
  },
  {
    files: ['e2e/**/*.ts'],
    languageOptions: {
      globals: globals['shared-node-browser'],
    },
    plugins: {
      playwright: playwrightPlugin,
    },
    rules: {
      'no-empty-pattern': 'off',
      'playwright/missing-playwright-await': 'error',
      'playwright/no-page-pause': 'warn',
      'playwright/no-element-handle': 'warn',
      'playwright/no-eval': 'warn',
      'playwright/no-focused-test': 'error',
      'playwright/no-skipped-test': 'warn',
      'playwright/no-wait-for-timeout': 'warn',
      'playwright/no-force-option': 'warn',
      'playwright/max-nested-describe': 'warn',
      'playwright/no-conditional-in-test': 'warn',
      'playwright/no-useless-not': 'warn',
      'playwright/valid-expect': 'error',
    },
  },
]
