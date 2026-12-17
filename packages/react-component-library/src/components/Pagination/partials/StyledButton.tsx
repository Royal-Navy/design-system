import { styled, css } from 'styled-components'
import { animation, colorByMode, spacing } from '@royalnavy/design-tokens'

interface StyledButtonProps {
  $isDisabled: boolean
}

export const StyledButton = styled.button<StyledButtonProps>`
  cursor: pointer;
  padding: ${spacing('2')} ${spacing('4')};
  outline: none;
  transition: all ${animation('default')};

  background-color: ${colorByMode('neutral', '000', '100')};
  color: ${({ $isDisabled }) =>
    colorByMode(
      'neutral',
      $isDisabled ? '200' : '400',
      $isDisabled ? '300' : '600'
    )};
  border: 1px solid transparent;
  border-radius: 4px;
  height: 33px;
  width: 33px;

  &:hover {
    ${({ $isDisabled }) =>
      !$isDisabled &&
      css`
        background-color: ${colorByMode('neutral', '100', '200')};
      `}
  }

  & > svg {
    position: relative;
    top: 2px;
    left: -1px;
  }
`
