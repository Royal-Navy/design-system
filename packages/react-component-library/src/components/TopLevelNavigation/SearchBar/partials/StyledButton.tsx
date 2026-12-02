import { styled } from 'styled-components'
import { themeColor, color, spacing } from '@royalnavy/design-tokens'
import { rgba } from 'polished'

import { darkModeButtonReset } from '../../../../styled-components'

export const StyledButton = styled.button`
  ${darkModeButtonReset}
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 0;
  height: 36px;
  background: ${themeColor('neutral', '300')};
  border-radius: 3px;
  margin: 0 ${spacing('6')};
  text-align: center;
  padding: 0 13.5px;
  cursor: pointer;

  > svg {
    color: ${color('neutral', 'white')};
  }

  &:focus {
    box-shadow: 0 0 0 0.2rem ${rgba(color('action', '700'), 0.5)};
    outline: 0;
  }
`
