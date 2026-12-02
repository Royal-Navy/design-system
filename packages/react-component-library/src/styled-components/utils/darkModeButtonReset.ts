import { isDarkColorMode, Theme } from '@royalnavy/design-tokens'
import { css } from 'styled-components'

// Native button text and fill ignore the dark colour set; place first so component styles win
export const darkModeButtonReset = css`
  ${({ theme }) =>
    isDarkColorMode(theme as Theme) &&
    css`
      color: inherit;
      background-color: transparent;
    `}
`
