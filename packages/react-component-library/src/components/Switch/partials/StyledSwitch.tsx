import { styled, css } from 'styled-components'
import { colorByMode, themeColor, fontSize } from '@royalnavy/design-tokens'

import { StyledContainer } from './StyledContainer'
import { StyledSwitchOption } from './StyledSwitchOption'
import { StyledLegend } from './StyledLegend'
import { ComponentSizeType, COMPONENT_SIZE } from '../../Forms'

interface StyledSwitchProps {
  $size?: ComponentSizeType
  $isDisabled?: boolean
  $isFullWidth?: boolean
  $isInvalid?: boolean
}

export const StyledSwitch = styled.div<StyledSwitchProps>`
  position: relative;
  z-index: 0;
  font-size: ${fontSize('m')};

  ${({ $size }) =>
    $size === COMPONENT_SIZE.SMALL &&
    css`
      & {
        font-size: ${fontSize('s')};

        ${StyledContainer} {
          height: 33px;
        }

        ${StyledSwitchOption} {
          &:first-of-type {
            border-top-left-radius: 10px;
            border-bottom-left-radius: 10px;
          }

          &:last-of-type {
            border-top-right-radius: 10px;
            border-bottom-right-radius: 10px;
          }

          &:focus-within,
          &:active {
            box-shadow: 0 0 0 1px var(--switch-focus-color),
              0 0 0 3px var(--switch-focus-halo-color);
          }
        }
      }
    `}

  ${({ $isFullWidth }) =>
    $isFullWidth &&
    css`
      ${StyledContainer} {
        display: flex;
        width: 100%;
      }

      ${StyledSwitchOption} {
        flex: 1 1 0;
      }
    `}

  ${({ $isDisabled }) =>
    $isDisabled &&
    css`
      ${StyledContainer} {
        background-color: ${themeColor('neutral', '000')};
      }
    `}

  ${({ $isInvalid }) =>
    $isInvalid &&
    css`
      & {
        ${StyledContainer} {
          box-shadow: 0 0 0 2px ${themeColor('danger', '800')};
        }

        ${StyledLegend} {
          color: ${colorByMode('danger', '800', '900')};
        }

        ${StyledSwitchOption} {
          border-top-color: ${themeColor('danger', '800')};
          border-bottom-color: ${themeColor('danger', '800')};

          &:first-of-type {
            border-left-color: ${themeColor('danger', '800')};
          }

          &:last-of-type {
            border-right-color: ${themeColor('danger', '800')};
          }

          &:focus-within,
          &:active {
            z-index: 2;
            outline: none;
            border-color: var(--switch-focus-color);
            box-shadow: 0 0 0 2px var(--switch-focus-color),
              0 0 0 5px var(--switch-focus-halo-color);
            clip-path: inset(-5px -2px);
          }

          &:first-of-type:focus-within,
          &:first-of-type:active {
            clip-path: inset(-5px -2px -5px -5px);
          }

          &:last-of-type:focus-within,
          &:last-of-type:active {
            clip-path: inset(-5px -5px -5px -2px);
          }

          &:only-of-type:focus-within,
          &:only-of-type:active {
            clip-path: none;
          }
        }
      }
    `}
`
