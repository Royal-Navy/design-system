import { styled, css } from 'styled-components'
import { colorByMode, zIndex } from '@royalnavy/design-tokens'

import { StyledLayoutProps } from './types'

export const StyledHead = styled.thead<StyledLayoutProps>`
  background: ${colorByMode('neutral', '000', '100')};

  ${({ $hasScrolling }) =>
    $hasScrolling &&
    css`
      position: sticky;
      top: 0;
      z-index: ${zIndex('header', 1)};
    `}
`
