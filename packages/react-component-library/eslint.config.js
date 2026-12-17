const globals = require('globals')
const royalNavyConfig = require('@royalnavy/eslint-config-react')
const playwrightPlugin = require('eslint-plugin-playwright')
const storybookPlugin = require('eslint-plugin-storybook')

const inheritedRestrictedSyntax = royalNavyConfig
  .map(({ rules }) => rules?.['no-restricted-syntax'])
  .filter(Array.isArray)
  .at(-1)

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
    files: ['src/**/*.ts', 'src/**/*.tsx'],
    ignores: ['src/styled-components/GlobalStyle.tsx', '**/*.stories.tsx'],
    rules: {
      'no-restricted-syntax': [
        ...(inheritedRestrictedSyntax ?? ['error']),
        {
          selector: "BinaryExpression > MemberExpression[property.name='mode']",
          message:
            'Use colorByMode() or darkModeColor(), or isDarkColorMode(theme) in client components, so dark styles stay behind unstable_colorModes.',
        },
      ],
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
