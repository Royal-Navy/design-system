import { themeColor, color } from '@royalnavy/design-tokens'
import { rgba } from 'polished'
import { styled } from 'styled-components'

import { MAIN_HEIGHT } from './constants'
import { darkModeButtonReset } from '../../../../styled-components'

interface StyledOptionProps {
  $isActive?: boolean
}

export const StyledOption = styled.button<StyledOptionProps>`
  ${darkModeButtonReset}
  display: flex;
  align-items: center;
  justify-content: center;
  height: ${MAIN_HEIGHT};
  width: ${MAIN_HEIGHT};
  margin: 0;

  text-decoration: none;
  background-color: ${({ $isActive }) =>
    themeColor('neutral', $isActive ? '400' : 'white')};
  border: none;
  cursor: pointer;

  &:focus {
    box-shadow: 0 0 0 0.2rem ${rgba(color('action', '700'), 0.5)};
  }

  > svg {
    fill: ${({ $isActive }) =>
      themeColor('neutral', $isActive ? 'white' : '400')};
  }
`
