const royalNavyConfig = require('@royalnavy/eslint-config-react')

module.exports = [
  {
    ignores: [
      'src/tokens',
      'src/flat.ts',
      'babel.config.js',
      'build-dictionary.js',
    ],
  },
  ...royalNavyConfig,
  {
    rules: {
      'import/extensions': [
        'error',
        {
          json: 'always',
        },
      ],
    },
  },
]
