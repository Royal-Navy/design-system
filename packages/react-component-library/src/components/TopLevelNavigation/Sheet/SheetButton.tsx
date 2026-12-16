import React from 'react'
import { styled } from 'styled-components'
import { spacing } from '@royalnavy/design-tokens'

import { ComponentWithClass } from '../../../common/ComponentWithClass'
import { darkModeButtonReset } from '../../../styled-components'

export interface SheetButtonProps extends ComponentWithClass {
  children?: React.ReactNode
  icon: React.ReactElement
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void
}

const StyledSheetButton = styled.button`
  ${darkModeButtonReset}
  background: transparent;
  border: none;
  cursor: pointer;
  display: block;
  line-height: 0;
  margin: 0 auto;
  padding: ${spacing('2')};
  position: relative;
`

export const SheetButton = ({
  children,
  className,
  icon,
  onClick,
  ...rest
}: SheetButtonProps) => {
  return (
    <StyledSheetButton
      aria-haspopup
      className={className}
      onClick={onClick}
      type="button"
      {...rest}
    >
      {icon}
      {children}
    </StyledSheetButton>
  )
}
