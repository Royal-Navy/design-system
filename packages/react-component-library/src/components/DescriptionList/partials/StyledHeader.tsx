import { styled, css } from 'styled-components'
import { animation, themeColor, spacing } from '@royalnavy/design-tokens'

import { StyledAction } from './StyledAction'
import { StyledDescriptionListProps } from './StyledDescriptionList'
import { darkModeButtonReset } from '../../../styled-components'

export const StyledHeader = styled.button<StyledDescriptionListProps>`
  ${darkModeButtonReset}
  position: relative;
  padding: ${spacing('3')} ${spacing('0')} ${spacing('3')} ${spacing('2')};
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  border: none;
  pointer-events: none;
  z-index: 1;

  ${({ $isCollapsible }) =>
    $isCollapsible &&
    css`
      padding: ${spacing('3')} ${spacing('2')} ${spacing('3')} ${spacing('2')};
      background-color: ${themeColor('neutral', 'white')};
      border-bottom: 1px solid ${themeColor('neutral', '100')};
      transition: color ${animation('default')};
      cursor: pointer;
      outline: none;
      pointer-events: all;

      &:hover {
        background-color: ${themeColor('neutral', '000')};

        ${StyledAction} {
          background-color: ${themeColor('neutral', '200')};
        }
      }
    `}
`
