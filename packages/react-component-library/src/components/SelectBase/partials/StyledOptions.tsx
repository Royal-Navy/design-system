import { styled, css } from 'styled-components'
import { fontSize } from '@royalnavy/design-tokens'

import { COMPONENT_SIZE, ComponentSizeType } from '../../Forms'
import { TEXT_INPUT_INPUT_HEIGHT } from '../../TextInput/partials/StyledInput'
import {
  OPTIONS_MAX_HEIGHT,
  VIRTUALISED_OPTIONS_HEIGHT_PROPERTY,
} from '../constants'
import { StyledOption } from './StyledOption'

interface StyledOptionsProps {
  $isVirtualised?: boolean
  $size?: ComponentSizeType
}

export const StyledOptions = styled.ul<StyledOptionsProps>`
  max-height: ${OPTIONS_MAX_HEIGHT}px;
  overflow-y: auto;
  list-style-type: none;
  padding-left: 0;
  margin-left: 0;

  &:focus {
    outline: none;
  }

  ${({ $size }) =>
    $size === COMPONENT_SIZE.SMALL &&
    css`
      ${StyledOption} {
        height: ${TEXT_INPUT_INPUT_HEIGHT[COMPONENT_SIZE.SMALL]};
        font-size: ${fontSize('base')};
      }
    `}

  ${({ $isVirtualised }) =>
    $isVirtualised &&
    css`
      position: relative;

      &::before {
        content: '';
        display: block;
        height: var(${VIRTUALISED_OPTIONS_HEIGHT_PROPERTY});
      }

      ${StyledOption} {
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
      }
    `}
`
