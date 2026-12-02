import { themeColor } from '@royalnavy/design-tokens'
import { styled } from 'styled-components'

import { darkModeButtonReset } from '../../../styled-components'

export const StyledCloseButton = styled.button`
  ${darkModeButtonReset}
  display: inline-flex;
  width: 24px;
  height: 24px;
  align-items: center;
  justify-content: center;
  padding: unset;
  background: ${themeColor('neutral', '000')};
  border-radius: 1000px;
  border: 1px transparent;
  cursor: pointer;

  &:hover,
  &:focus {
    background: ${themeColor('neutral', '100')};
    outline: 0;
  }
`
