import { styled } from 'styled-components'
import { color } from '@royalnavy/design-tokens'

import { StyledNav } from './StyledNav'

export const StyledSecondaryNav = styled.div`
  flex-shrink: 0;
  border-top: 1px solid ${color('neutral', '500')};

  ${StyledNav} {
    height: auto;
  }
`
