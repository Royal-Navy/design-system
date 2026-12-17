import { styled, css } from 'styled-components'
import { themeColor, spacing, color } from '@royalnavy/design-tokens'

interface StyledNavItemProps {
  $isActive?: boolean
}

export const StyledNavItem = styled.div<StyledNavItemProps>`
  display: flex;
  align-items: center;
  margin: ${spacing('4')} 0;
  border-radius: 2px;

  > *:first-child {
    display: flex;
    align-items: center;
    width: 100%;
  }

  > button:first-child {
    padding: 0;
    border: none;
    background: none;
    color: inherit;
    font: inherit;
    cursor: pointer;
  }

  ${({ $isActive }) =>
    $isActive &&
    css`
      background-color: ${themeColor('action', '500')};

      &:hover {
        background-color: ${themeColor('action', '500')};
      }
    `}

  &:hover {
    background-color: ${color('neutral', '400')};

    > * {
      text-decoration: none;
    }
  }
`
