const { fixupConfigRules } = require('@eslint/compat')
const { FlatCompat } = require('@eslint/eslintrc')
const tsPlugin = require('@typescript-eslint/eslint-plugin')
const prettierConfig = require('eslint-config-prettier')
const jestPlugin = require('eslint-plugin-jest')
const prettierPlugin = require('eslint-plugin-prettier')
const globals = require('globals')

const compat = new FlatCompat({ baseDirectory: __dirname })

module.exports = [
  { files: ['**/*.{js,jsx,ts,tsx}'] },
  ...fixupConfigRules(compat.extends('airbnb', 'airbnb/hooks')),
  ...tsPlugin.configs['flat/recommended'],
  prettierConfig,
  jestPlugin.configs['flat/recommended'],
  {
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.jest,
        ...globals.es2015,
      },
      parserOptions: {
        project: './tsconfig.json',
      },
    },
    plugins: {
      prettier: prettierPlugin,
    },
    rules: {
      'arrow-body-style': 0,
      camelCase: 0,
      curly: ['error', 'all'],
      'import/no-extraneous-dependencies': 0,
      'import/no-unresolved': 0,
      'import/prefer-default-export': 0,
      'jest/no-alias-methods': 1,
      'jsx-a11y/label-has-for': 0,
      'no-underscore-dangle': ['error', { allow: ['__typename'] }],
      'no-use-before-define': 0,
      'prefer-destructuring': 0,
      'prettier/prettier': 0,
      'react/button-has-type': 0,
      'react/destructuring-assignment': 0,
      'react/function-component-definition': 0,
      'react/jsx-filename-extension': [
        1,
        { extensions: ['.js', '.jsx', '.tsx'] },
      ],
      'react/jsx-no-useless-fragment': [2, { allowExpressions: true }],
      'react/jsx-one-expression-per-line': 0,
      'react/jsx-props-no-spreading': 0,
      'react/jsx-wrap-multilines': 0,
      'react/prop-types': 0,
      'react/require-default-props': 0,
      '@typescript-eslint/ban-ts-ignore': 0,
      '@typescript-eslint/ban-ts-comment': 0,
      '@typescript-eslint/explicit-function-return-type': 0,
      '@typescript-eslint/no-empty-object-type': [
        'error',
        { allowInterfaces: 'with-single-extends' },
      ],
      '@typescript-eslint/no-unused-vars': [
        1,
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
      ],
      '@typescript-eslint/no-use-before-define': [1],
      // https://github.com/benmosher/eslint-plugin-import/issues/1615
      'import/extensions': [
        'error',
        'ignorePackages',
        {
          js: 'never',
          mjs: 'never',
          jsx: 'never',
          ts: 'never',
          tsx: 'never',
          json: 'never',
          'd.ts': 'never',
        },
      ],
    },
    settings: {
      'import/resolver': {
        node: {
          extensions: ['.js', '.mjs', '.jsx', '.ts', '.tsx', '.json', '.d.ts'],
        },
      },
    },
  },
]
