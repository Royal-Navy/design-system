import React from 'react'
import { render } from '@testing-library/react'
import { darkTheme, lightTheme } from '@royalnavy/design-tokens'
import { styled } from 'styled-components'

import { GlobalStyleProvider } from '../GlobalStyle'
import { darkModeButtonReset } from './darkModeButtonReset'

const StyledButton = styled.button`
  ${darkModeButtonReset}
  border: none;
`

describe('darkModeButtonReset', () => {
  it('inherits the text colour on a transparent fill in dark mode', () => {
    const { getByRole } = render(
      <GlobalStyleProvider theme={darkTheme} unstable_colorModes>
        <StyledButton>Label</StyledButton>
      </GlobalStyleProvider>
    )

    const button = getByRole('button')

    expect(button).toHaveStyleRule('color', 'inherit')
    expect(button).toHaveStyleRule('background-color', 'transparent')
  })

  it.each([
    ['colour modes are enabled with the light theme', lightTheme, true],
    [
      'the dark theme is provided without enabling colour modes',
      darkTheme,
      false,
    ],
  ])('leaves native button styles alone when %s', (_, theme, isEnabled) => {
    const { getByRole } = render(
      <GlobalStyleProvider theme={theme} unstable_colorModes={isEnabled}>
        <StyledButton>Label</StyledButton>
      </GlobalStyleProvider>
    )

    const button = getByRole('button')

    expect(button).not.toHaveStyleRule('color', 'inherit')
    expect(button).not.toHaveStyleRule('background-color', 'transparent')
  })
})
