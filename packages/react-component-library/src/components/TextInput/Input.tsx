'use client'

import React from 'react'

import { ComponentWithClass } from '../../common/ComponentWithClass'
import { ComponentSizeType } from '../Forms'
import { StyledInput } from './partials/StyledInput'
import { StyledLabel } from './partials/StyledLabel'
import { useExternalId } from '../../hooks/useExternalId'
import { useInputValue } from '../../hooks/useInputValue'

export interface InputProps extends ComponentWithClass {
  autoComplete?: 'off' | 'on'
  hasFocus: boolean
  id?: string
  isDisabled?: boolean
  label?: string
  name: string
  onBlur: (event: React.FormEvent) => void
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void
  onFocus: (event: React.FormEvent) => void
  onKeyDown?: (event: React.KeyboardEvent<HTMLInputElement>) => void
  size: ComponentSizeType
  type?: string
  value?: string
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      hasFocus,
      id: externalId,
      isDisabled,
      label,
      onChange,
      size,
      value,
      ...rest
    },
    ref
  ) => {
    const id = useExternalId('text-input', externalId)
    const { committedValue, hasValue, onValueChange } = useInputValue(value)

    return (
      <>
        <StyledLabel
          $hasContent={hasValue}
          $hasFocus={hasFocus}
          $size={size}
          htmlFor={id}
          data-testid="text-input-label"
        >
          {label}
        </StyledLabel>
        <StyledInput
          $hasLabel
          $size={size}
          ref={ref}
          data-testid="text-input-input"
          disabled={isDisabled}
          id={id}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
            onValueChange(e)
            if (onChange) {
              onChange(e)
            }
          }}
          value={committedValue}
          {...rest}
        />
      </>
    )
  }
)

Input.displayName = 'ComponentName'
