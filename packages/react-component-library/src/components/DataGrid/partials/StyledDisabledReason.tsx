import { styled } from 'styled-components'
import { fontSize, spacing, themeColor } from '@royalnavy/design-tokens'

export const StyledDisabledReason = styled.div`
  max-width: 20rem;
  padding: ${spacing('4')} ${spacing('6')};
  font-size: ${fontSize('s')};
  // Whole-pixel line heights stop the arrow rounding off centre
  line-height: 1.5;
  color: ${themeColor('neutral', '400')};
  white-space: normal;
`

// Keeps the checkbox level with the rest of the column
export const StyledDisabledReasonWrapper = styled.span`
  display: flex;
  margin-top: 1px;
`

export const StyledDisabledReasonTarget = styled.span`
  display: flex;

  // Removes the checkbox's baseline gap so the arrow centres on it
  & > * {
    display: flex;
  }
`
