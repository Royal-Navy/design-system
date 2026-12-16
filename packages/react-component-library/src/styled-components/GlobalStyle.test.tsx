import React from 'react'

import { renderToString } from 'react-dom/server'
import { ServerStyleSheet } from 'styled-components'
import {
  color,
  colorByMode,
  darkTheme,
  lightTheme,
  themeColor,
} from '@royalnavy/design-tokens'

import { GlobalStyleProvider } from './GlobalStyle'

const DARK_COLOR_SCHEME = 'color-scheme:dark'

const GLOBAL_BUTTON_RESET =
  'button{color:inherit;background-color:transparent;}'

function hyperlinkRule(value: string): string {
  return `a{color:${value};`.replace(/\s+/g, '')
}

function renderGlobalCss(element: React.ReactElement): string {
  const sheet = new ServerStyleSheet()

  try {
    renderToString(sheet.collectStyles(element))
    return sheet.getStyleTags().replace(/\s+/g, '')
  } finally {
    sheet.seal()
  }
}

describe('GlobalStyleProvider', () => {
  let css: string

  describe.each([
    ['no theme is provided', <GlobalStyleProvider />],
    [
      'the dark theme is provided without enabling colour modes',
      <GlobalStyleProvider theme={darkTheme} />,
    ],
  ])('when %s', (_, element) => {
    beforeEach(() => {
      css = renderGlobalCss(element)
    })

    it('does not declare colour variables', () => {
      expect(css).not.toMatch(/--rn-color-[\w-]+:/)
    })

    it('does not apply the dark mode resets', () => {
      expect(css).not.toContain(DARK_COLOR_SCHEME)
    })

    it('leaves the choice of hyperlink shade to CSS', () => {
      expect(css).toContain(hyperlinkRule(colorByMode('action', '500', '400')))
    })
  })

  describe('when colour modes are enabled with the light theme', () => {
    beforeEach(() => {
      css = renderGlobalCss(
        <GlobalStyleProvider theme={lightTheme} unstable_colorModes />
      )
    })

    it('declares the light colour variables', () => {
      expect(css).toContain(
        `--rn-color-action-500:${color('action', '500', lightTheme)};`
      )
    })

    it('does not declare the variables that switch on the dark shades', () => {
      expect(css).not.toMatch(/--rn-color-dark-[\w-]+:/)
    })

    it('does not apply the dark mode resets', () => {
      expect(css).not.toContain(DARK_COLOR_SCHEME)
    })
  })

  describe('when colour modes are enabled with the dark theme', () => {
    beforeEach(() => {
      css = renderGlobalCss(
        <GlobalStyleProvider theme={darkTheme} unstable_colorModes />
      )
    })

    it('declares the dark colour variables', () => {
      expect(css).toContain(
        `--rn-color-neutral-white:${color('neutral', 'white', darkTheme)};`
      )
    })

    it('leaves buttons it does not own unstyled', () => {
      expect(css).not.toContain(GLOBAL_BUTTON_RESET)
    })

    it('paints the page with the dark colour scheme and background', () => {
      const pageRule = `html{color-scheme:dark;color:${themeColor(
        'neutral',
        '600'
      )};background-color:${themeColor('neutral', '000')};}`

      expect(css).toContain(pageRule.replace(/\s+/g, ''))
    })

    it('declares the variables that switch on the dark shades', () => {
      expect(css).toContain(
        `--rn-color-dark-action-400:${color('action', '400', darkTheme)};`
      )
    })
  })
})
